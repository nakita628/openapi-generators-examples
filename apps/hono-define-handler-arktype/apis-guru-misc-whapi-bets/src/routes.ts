import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PartSchema = type({
  includeInMultiple: type('boolean').describe('Indicates if the bet can be used in a multiple bet'),
  priceDen: type('number.integer').describe(
    'Price denominator - will be ignored for types other than L (Fixed Price)',
  ),
  priceNum: type('number.integer').describe(
    'Price numerator - will be ignored for types other than L (Fixed Price)',
  ),
  priceType: type('number.integer').describe(
    'The type of price selected. For example - ‘L’ (Fixed)',
  ),
  selectionId: type('number.integer').describe('The selection identifier'),
})

export type Part = typeof PartSchema.infer

export const LegSchema = type({
  parts: type(PartSchema).array(),
  'sort?': type('string').describe(
    'The leg sort. This element is present for complex bets but not for single bets.',
  ),
  type: type('string').describe(
    'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  ),
})

export type Leg = typeof LegSchema.infer

export const BetSchema = type({
  'delayedBetId?': type('string').describe('The delayed bet identifier'),
  'freeBetId?': type('string').describe(
    'The ID number of the free bet token if used in conjunction with this bet',
  ),
  legs: type(LegSchema).array(),
  number: type('number.integer').describe('The bet number'),
  stake: type('number').describe('The amount of the stake placed on the bet'),
  typeCode: type('string').describe('The bet type code of the bet. For example: TBL (Treble)'),
})

export type Bet = typeof BetSchema.infer

export const BetDelayedSchema = type({
  delayPeriodSeconds: type('number.integer').describe(
    'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
  ),
  delayedBetId: type('string').describe(
    'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
  ),
  id: type('string').describe('The number of the bet'),
  'number?': type('number').describe('Number of the bet if this is part of a multiple bet'),
})

export type BetDelayed = typeof BetDelayedSchema.infer

export const BetDelayedResponseSchema = type(BetDelayedSchema).array()

export type BetDelayedResponse = typeof BetDelayedResponseSchema.infer

export const PriceFormattedSchema = type({
  'american?': type('string').describe('The price in American format'),
  'decimal?': type('number').describe('The decimal format of the price'),
  'fractional?': type('string').describe(
    'The fractional format of the price or EVS when the price evens.',
  ),
})

export type PriceFormatted = typeof PriceFormattedSchema.infer

export const PlacedBetPartSchema = type({
  description: type('string').describe('Human-friendly description of the bet'),
  'eachWayDen?': type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  ),
  'eachWayNum?': type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  ),
  'eachWayPlaces?': type('number.integer').describe('The Each-way places available for the bet'),
  eventDescription: type('string').describe('The description of the event'),
  eventId: type('string')
    .and(/^(OB_EV\d+)$/)
    .describe('Unique identifier of the event'),
  'eventMarketDescription?': type('string').describe(
    'The description of the market within an event',
  ),
  'eventTypeDescription?': type('string').describe('The description of type of the event'),
  'handicap?': type('number').describe(
    'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
  ),
  number: type('number.integer').describe('The number of the bet'),
  priceDen: type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  ),
  'priceFormatted?': PriceFormattedSchema,
  priceNum: type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  ),
  priceType: type('string').describe(
    'The price type chosen when the bet was placed. For example: L (Win)',
  ),
  result: type('string').describe(
    'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
  ),
  'rule4Deductions?': type('number').describe(
    'The official scale of deductions that apply when a runner is withdrawn',
  ),
  'selectionId?': type('string')
    .and(/^(OB_OU\d+)$/)
    .describe('Unique identifier of the selection'),
  startDateTime: type('string').describe(
    'Time the event will start. For example: 2013-01-30 11:01:01',
  ),
})

export type PlacedBetPart = typeof PlacedBetPartSchema.infer

export const PlacedBetLegSchema = type({
  number: type('number.integer').describe('The leg number of the bet'),
  parts: type(PlacedBetPartSchema).array(),
  'sort?': type('string').describe(
    'The leg sort. This element is present for complex bets but not for single bets.',
  ),
  type: type('string').describe(
    'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  ),
})

export type PlacedBetLeg = typeof PlacedBetLegSchema.infer

export const PlacedBetSchema = type({
  'cashinValue?': type('number').describe(
    'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
  ),
  estimatedReturns: type('number').describe(
    'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
  ),
  'freeBetValue?': type('number').describe(
    'If a free bet token is used for the bet, this element represents the value',
  ),
  id: type('string').describe('The unique identifier of the bet'),
  'legs?': type(PlacedBetLegSchema).array(),
  'numLines?': type('number.integer').describe('Number of lines of bets'),
  'numSelections?': type('number.integer').describe('Number of selections that the bet is made of'),
  'receipt?': type('string').describe('The unique identifier of the receipt for the bet'),
  settled: type('boolean').describe('Whether the bet is settled'),
  stake: type('number').describe(
    'The bet stake, which represents the total value of the bet. For example: £ 12.34',
  ),
  'stakePerLine?': type('number').describe(
    'The individual stake on each line of the bet. For example: £ 6.17',
  ),
  status: type('string').describe(
    'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
  ),
  transDateTime: type('string').describe('The time the bet was placed'),
  typeCode: type('string').describe('The bet type code of the bet. For example: TBL (Treble)'),
  typeName: type('string').describe('The name of the bet type. For example: Double'),
  winnings: type('number').describe('Actual value of the returns from this bet'),
})

export type PlacedBet = typeof PlacedBetSchema.infer

export const HistoryBetsSchema = type(PlacedBetSchema).array()

export type HistoryBets = typeof HistoryBetsSchema.infer

export const BetHistoryResponseSchema = type({ 'bets?': HistoryBetsSchema })

export type BetHistoryResponse = typeof BetHistoryResponseSchema.infer

export const BetPlacedSchema = type({
  'id?': type('string').describe('The bet id'),
  'numLines?': type('number.integer').describe('The number of lines the bet consists of'),
  'number?': type('number').describe('Number of the bet if this is part of a multiple bet'),
  'placedDateTime?': type('string').describe(
    'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
  ),
  receipt: type('string').describe('The unique ID of the bet receipt'),
  'totalStake?': type('number').describe('The total amount staked on the bet'),
})

export type BetPlaced = typeof BetPlacedSchema.infer

export const BetPlacedResponseSchema = type(BetPlacedSchema).array()

export type BetPlacedResponse = typeof BetPlacedResponseSchema.infer

export const BetSlipRequestSchema = type({ 'legs?': type(LegSchema).array() })

export type BetSlipRequest = typeof BetSlipRequestSchema.infer

export const FreeBetDetailSchema = type({
  'awardDateTime?': type('string').describe(
    'The time the free bet was awarded. For example 2014-11-013T23:59:10',
  ),
  'displayText?': type('string').describe(
    'The message explaining the offer displayed to the customer along with the free bet',
  ),
  'expiryDateTime?': type('string').describe(
    'The time the free bet expired. For example 2014-11-013T23:59:10',
  ),
  id: type('number.integer').describe('The identifier of the free bet'),
  'offerDesc?': type('string').describe(
    'The description of the offer that enabled the customer to place a free bet',
  ),
  'offerId?': type('number.integer').describe('The identifier of the offer'),
  offerName: type('string').describe(
    'The name of the offer that enabled the customer to place a free bet',
  ),
  'startDateTime?': type('string').describe(
    'The time the free bet offer started. For example 2014-11-013T23:59:10',
  ),
  value: type('number').describe('The value of the free bet'),
})

export type FreeBetDetail = typeof FreeBetDetailSchema.infer

export const BetslippartSchema = type({
  'eachWayAvailable?': type('boolean').describe('Indicates whether each way is available'),
  includeInMultiple: type('boolean').describe('Indicates if the bet can be used in a multiple bet'),
  'legGroup?': type('number.integer').describe(
    'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
  ),
  'priceChanged?': type('boolean').describe('Indicates if there has been a change in the price'),
  priceDen: type('number.integer').describe(
    'Price denominator - will be ignored for types other than L (Fixed Price)',
  ),
  priceNum: type('number.integer').describe(
    'Price numerator - will be ignored for types other than L (Fixed Price)',
  ),
  priceType: type('number.integer').describe(
    'The type of price selected. For example - ‘L’ (Fixed)',
  ),
  selectionId: type('number.integer').describe('The selection identifier'),
  'singleAvailable?': type('boolean').describe(
    'Indicates whether the bet can be used in a single bet',
  ),
  'startingPriceAvailable?': type('boolean').describe(
    'Indicates whether starting prices are available',
  ),
  'status?': type('string').and(/(A|S)/).describe('Indicates the current status of the bet'),
  'statusChanged?': type('boolean').describe('Indicates whether the status of the bet has changed'),
})

export type Betslippart = typeof BetslippartSchema.infer

export const BetsliplegSchema = type({
  parts: type(BetslippartSchema).array(),
  'sort?': type('string').describe(
    'The leg sort. This element is present for complex bets but not for single bets.',
  ),
  type: type('string').describe(
    'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  ),
})

export type Betslipleg = typeof BetsliplegSchema.infer

export const BetslipbetSchema = type({
  'betMultiplier?': type('number').describe(
    'The total aggregated odds, as a decimal, of the multiple bet placed',
  ),
  'freeBets?': type(FreeBetDetailSchema)
    .array()
    .describe('Free bets that can be used with this bet'),
  legs: type(BetsliplegSchema).array(),
  'maxStake?': type('number').describe(
    'Maximum stake allowable on the bet. For example: 2500.00 (GBP)',
  ),
  'minStake?': type('number').describe(
    'Minumum stake allowable on the bet. For example: 0.05 (GBP)',
  ),
  'numLines?': type('number').describe('The number of lines (selections) of a bet'),
  number: type('number.integer').describe('The bet number'),
  typeCode: type('string').describe('The bet type code of the bet. For example: TBL (Treble)'),
  'typeName?': type('string').describe('The TypeCode of the bet. For example: TBL (Treble)'),
})

export type Betslipbet = typeof BetslipbetSchema.infer

export const BetSlipResponseSchema = type({ 'betslip?': type(BetslipbetSchema).array() })

export type BetSlipResponse = typeof BetSlipResponseSchema.infer

export const CashInResponseSchema = type({
  success: type('boolean').describe('Indicates whether the bet has been cashed-in.'),
})

export type CashInResponse = typeof CashInResponseSchema.infer

export const ComplexBetRequestBodySchema = type({
  'bets?': type(BetSchema).array().describe('A collection of bets'),
})

export type ComplexBetRequestBody = typeof ComplexBetRequestBodySchema.infer

export const SolutionSchema = type({
  'betNum?': type('string').describe('The bet number'),
  'eventId?': type('string')
    .and(/^(OB_EV\d+)$/)
    .describe('The identifier of the event'),
  'handicap?': type('string').describe('The updated handicap'),
  'handicapPrecision?': type('string').describe('The handicap precision'),
  'priceDen?': type('string').describe(
    'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  ),
  'priceNum?': type('string').describe(
    'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  ),
  'selectionHandicap?': type('string').describe('The selection handicap'),
  'selectionId?': type('string')
    .and(/^(OB_OU\d+)$/)
    .describe('The identifier of the selection'),
})

export type Solution = typeof SolutionSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('A unique William Hill identifier for the error'),
  'field?': type('string').describe(
    'To help pinpoint the exact parameter where a request has failed',
  ),
  'message?': type('string').describe(
    'A unique William Hill text string to enable you to identify the error (in English only)',
  ),
  'solution?': SolutionSchema,
})

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type({ 'errors?': type(ErrorSchema).array() })

export type Errors = typeof ErrorsSchema.infer

export const FreeBetSchema = type(FreeBetDetailSchema).array()

export type FreeBet = typeof FreeBetSchema.infer

export const SingleBetRequestBodySchema = type({
  'delayedBetId?': type('string').describe('The delayed bet identifier'),
  'freeBetId?': type('string').describe(
    'The ID number of the free bet token if used in conjunction with this bet',
  ),
  'priceDen?': type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  ),
  'priceNum?': type('number.integer').describe(
    'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  ),
  priceType: type('string')
    .and(/^(L|S|G)$/)
    .describe(
      'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
    ),
  selectionId: type('string')
    .and(/^(OB_OU\d+)$/)
    .describe('The unique ID for the selection of the bet'),
  stake: type('number').describe('The amount of the stake placed on the bet'),
  type: type('string')
    .and(/^(W|E)$/)
    .describe('The type of bet placed. Can be one of the following: W - Win or E- EachWay'),
})

export type SingleBetRequestBody = typeof SingleBetRequestBodySchema.infer

export const ParamApiKeyParamsSchema = type('string').and(/^[a-zA-Z0-9]{19,50}$/)
export const ParamApiSecretParamsSchema = type('string').and(/^[a-zA-Z0-9]{19,50}$/)
export const ParamApiTicketParamsSchema = type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)
export const ParamBetIdParamsSchema = type('string')
export const ParamExcludeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ParamExpandedParamsSchema = type('string')
export const ParamFieldsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ParamFromDateTimeParamsSchema = type('string').and(
  /^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/,
)
export const ParamIncludeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ParamPageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const ParamPageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const ParamSortParamsSchema = type('string')
export const ParamToDateTimeParamsSchema = type('string').and(
  /^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/,
)

export const postBetComplexHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    })['~standard'],
  },
  json: { '~standard': ComplexBetRequestBodySchema['~standard'] },
  response: {
    '~standard': type(BetPlacedResponseSchema).or(BetDelayedResponseSchema)['~standard'],
  },
})

export const postBetSingleHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    })['~standard'],
  },
  json: { '~standard': SingleBetRequestBodySchema['~standard'] },
  response: {
    '~standard': type(BetPlacedResponseSchema).or(BetDelayedResponseSchema)['~standard'],
  },
})

export const postBetslipsHandler = defineHandler({
  query: { '~standard': type({ 'expanded?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
    })['~standard'],
  },
  json: { '~standard': BetSlipRequestSchema['~standard'] },
  response: { '~standard': BetSlipResponseSchema['~standard'] },
})

export const getFreebetsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    })['~standard'],
  },
  response: { '~standard': FreeBetSchema['~standard'] },
})

export const getHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      dateFrom: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      dateTo: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
      'settled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    })['~standard'],
  },
  response: { '~standard': BetHistoryResponseSchema['~standard'] },
})

export const putBetIdCashinHandler = defineHandler({
  param: { '~standard': type({ betId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      cashInValue: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      cashinBetDelayId: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    })['~standard'],
  },
  response: { '~standard': CashInResponseSchema['~standard'] },
})
