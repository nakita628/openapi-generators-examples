import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PartSchema = v.object({
  includeInMultiple: v.pipe(
    v.boolean(),
    v.description('Indicates if the bet can be used in a multiple bet'),
  ),
  priceDen: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price denominator - will be ignored for types other than L (Fixed Price)'),
  ),
  priceNum: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price numerator - will be ignored for types other than L (Fixed Price)'),
  ),
  priceType: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The type of price selected. For example - ‘L’ (Fixed)'),
  ),
  selectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The selection identifier')),
})

export type Part = v.InferOutput<typeof PartSchema>

export const LegSchema = v.object({
  parts: v.array(PartSchema),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The leg sort. This element is present for complex bets but not for single bets.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    ),
  ),
})

export type Leg = v.InferOutput<typeof LegSchema>

export const BetSchema = v.object({
  delayedBetId: v.optional(v.pipe(v.string(), v.description('The delayed bet identifier'))),
  freeBetId: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID number of the free bet token if used in conjunction with this bet'),
    ),
  ),
  legs: v.array(LegSchema),
  number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bet number')),
  stake: v.pipe(v.number(), v.description('The amount of the stake placed on the bet')),
  typeCode: v.pipe(
    v.string(),
    v.description('The bet type code of the bet. For example: TBL (Treble)'),
  ),
})

export type Bet = v.InferOutput<typeof BetSchema>

export const BetDelayedSchema = v.object({
  delayPeriodSeconds: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
    ),
  ),
  delayedBetId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The number of the bet')),
  number: v.optional(
    v.pipe(v.number(), v.description('Number of the bet if this is part of a multiple bet')),
  ),
})

export type BetDelayed = v.InferOutput<typeof BetDelayedSchema>

export const BetDelayedResponseSchema = v.array(BetDelayedSchema)

export type BetDelayedResponse = v.InferOutput<typeof BetDelayedResponseSchema>

export const PriceFormattedSchema = v.partial(
  v.object({
    american: v.pipe(v.string(), v.description('The price in American format')),
    decimal: v.pipe(v.number(), v.description('The decimal format of the price')),
    fractional: v.pipe(
      v.string(),
      v.description('The fractional format of the price or EVS when the price evens.'),
    ),
  }),
)

export type PriceFormatted = v.InferOutput<typeof PriceFormattedSchema>

export const PlacedBetPartSchema = v.object({
  description: v.pipe(v.string(), v.description('Human-friendly description of the bet')),
  eachWayDen: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      ),
    ),
  ),
  eachWayNum: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      ),
    ),
  ),
  eachWayPlaces: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Each-way places available for the bet'),
    ),
  ),
  eventDescription: v.pipe(v.string(), v.description('The description of the event')),
  eventId: v.pipe(
    v.pipe(v.string(), v.regex(/^(OB_EV\d+)$/)),
    v.description('Unique identifier of the event'),
  ),
  eventMarketDescription: v.optional(
    v.pipe(v.string(), v.description('The description of the market within an event')),
  ),
  eventTypeDescription: v.optional(
    v.pipe(v.string(), v.description('The description of type of the event')),
  ),
  handicap: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
      ),
    ),
  ),
  number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The number of the bet')),
  priceDen: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    ),
  ),
  priceFormatted: v.optional(PriceFormattedSchema),
  priceNum: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    ),
  ),
  priceType: v.pipe(
    v.string(),
    v.description('The price type chosen when the bet was placed. For example: L (Win)'),
  ),
  result: v.pipe(
    v.string(),
    v.description(
      'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
    ),
  ),
  rule4Deductions: v.optional(
    v.pipe(
      v.number(),
      v.description('The official scale of deductions that apply when a runner is withdrawn'),
    ),
  ),
  selectionId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^(OB_OU\d+)$/)),
      v.description('Unique identifier of the selection'),
    ),
  ),
  startDateTime: v.pipe(
    v.string(),
    v.description('Time the event will start. For example: 2013-01-30 11:01:01'),
  ),
})

export type PlacedBetPart = v.InferOutput<typeof PlacedBetPartSchema>

export const PlacedBetLegSchema = v.object({
  number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The leg number of the bet')),
  parts: v.array(PlacedBetPartSchema),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The leg sort. This element is present for complex bets but not for single bets.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    ),
  ),
})

export type PlacedBetLeg = v.InferOutput<typeof PlacedBetLegSchema>

export const PlacedBetSchema = v.object({
  cashinValue: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
      ),
    ),
  ),
  estimatedReturns: v.pipe(
    v.number(),
    v.description(
      'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
    ),
  ),
  freeBetValue: v.optional(
    v.pipe(
      v.number(),
      v.description('If a free bet token is used for the bet, this element represents the value'),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the bet')),
  legs: v.optional(v.array(PlacedBetLegSchema)),
  numLines: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of lines of bets')),
  ),
  numSelections: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of selections that the bet is made of'),
    ),
  ),
  receipt: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the receipt for the bet')),
  ),
  settled: v.pipe(v.boolean(), v.description('Whether the bet is settled')),
  stake: v.pipe(
    v.number(),
    v.description(
      'The bet stake, which represents the total value of the bet. For example: £ 12.34',
    ),
  ),
  stakePerLine: v.optional(
    v.pipe(
      v.number(),
      v.description('The individual stake on each line of the bet. For example: £ 6.17'),
    ),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
    ),
  ),
  transDateTime: v.pipe(v.string(), v.description('The time the bet was placed')),
  typeCode: v.pipe(
    v.string(),
    v.description('The bet type code of the bet. For example: TBL (Treble)'),
  ),
  typeName: v.pipe(v.string(), v.description('The name of the bet type. For example: Double')),
  winnings: v.pipe(v.number(), v.description('Actual value of the returns from this bet')),
})

export type PlacedBet = v.InferOutput<typeof PlacedBetSchema>

export const HistoryBetsSchema = v.array(PlacedBetSchema)

export type HistoryBets = v.InferOutput<typeof HistoryBetsSchema>

export const BetHistoryResponseSchema = v.partial(v.object({ bets: HistoryBetsSchema }))

export type BetHistoryResponse = v.InferOutput<typeof BetHistoryResponseSchema>

export const BetPlacedSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('The bet id'))),
  numLines: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of lines the bet consists of'),
    ),
  ),
  number: v.optional(
    v.pipe(v.number(), v.description('Number of the bet if this is part of a multiple bet')),
  ),
  placedDateTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
      ),
    ),
  ),
  receipt: v.pipe(v.string(), v.description('The unique ID of the bet receipt')),
  totalStake: v.optional(v.pipe(v.number(), v.description('The total amount staked on the bet'))),
})

export type BetPlaced = v.InferOutput<typeof BetPlacedSchema>

export const BetPlacedResponseSchema = v.array(BetPlacedSchema)

export type BetPlacedResponse = v.InferOutput<typeof BetPlacedResponseSchema>

export const BetSlipRequestSchema = v.partial(v.object({ legs: v.array(LegSchema) }))

export type BetSlipRequest = v.InferOutput<typeof BetSlipRequestSchema>

export const FreeBetDetailSchema = v.object({
  awardDateTime: v.optional(
    v.pipe(
      v.string(),
      v.description('The time the free bet was awarded. For example 2014-11-013T23:59:10'),
    ),
  ),
  displayText: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The message explaining the offer displayed to the customer along with the free bet',
      ),
    ),
  ),
  expiryDateTime: v.optional(
    v.pipe(
      v.string(),
      v.description('The time the free bet expired. For example 2014-11-013T23:59:10'),
    ),
  ),
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The identifier of the free bet')),
  offerDesc: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the offer that enabled the customer to place a free bet'),
    ),
  ),
  offerId: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('The identifier of the offer')),
  ),
  offerName: v.pipe(
    v.string(),
    v.description('The name of the offer that enabled the customer to place a free bet'),
  ),
  startDateTime: v.optional(
    v.pipe(
      v.string(),
      v.description('The time the free bet offer started. For example 2014-11-013T23:59:10'),
    ),
  ),
  value: v.pipe(v.number(), v.description('The value of the free bet')),
})

export type FreeBetDetail = v.InferOutput<typeof FreeBetDetailSchema>

export const BetslippartSchema = v.object({
  eachWayAvailable: v.optional(
    v.pipe(v.boolean(), v.description('Indicates whether each way is available')),
  ),
  includeInMultiple: v.pipe(
    v.boolean(),
    v.description('Indicates if the bet can be used in a multiple bet'),
  ),
  legGroup: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
      ),
    ),
  ),
  priceChanged: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if there has been a change in the price')),
  ),
  priceDen: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price denominator - will be ignored for types other than L (Fixed Price)'),
  ),
  priceNum: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price numerator - will be ignored for types other than L (Fixed Price)'),
  ),
  priceType: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The type of price selected. For example - ‘L’ (Fixed)'),
  ),
  selectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The selection identifier')),
  singleAvailable: v.optional(
    v.pipe(v.boolean(), v.description('Indicates whether the bet can be used in a single bet')),
  ),
  startingPriceAvailable: v.optional(
    v.pipe(v.boolean(), v.description('Indicates whether starting prices are available')),
  ),
  status: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/(A|S)/)),
      v.description('Indicates the current status of the bet'),
    ),
  ),
  statusChanged: v.optional(
    v.pipe(v.boolean(), v.description('Indicates whether the status of the bet has changed')),
  ),
})

export type Betslippart = v.InferOutput<typeof BetslippartSchema>

export const BetsliplegSchema = v.object({
  parts: v.array(BetslippartSchema),
  sort: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The leg sort. This element is present for complex bets but not for single bets.',
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    ),
  ),
})

export type Betslipleg = v.InferOutput<typeof BetsliplegSchema>

export const BetslipbetSchema = v.object({
  betMultiplier: v.optional(
    v.pipe(
      v.number(),
      v.description('The total aggregated odds, as a decimal, of the multiple bet placed'),
    ),
  ),
  freeBets: v.optional(
    v.pipe(v.array(FreeBetDetailSchema), v.description('Free bets that can be used with this bet')),
  ),
  legs: v.array(BetsliplegSchema),
  maxStake: v.optional(
    v.pipe(
      v.number(),
      v.description('Maximum stake allowable on the bet. For example: 2500.00 (GBP)'),
    ),
  ),
  minStake: v.optional(
    v.pipe(
      v.number(),
      v.description('Minumum stake allowable on the bet. For example: 0.05 (GBP)'),
    ),
  ),
  numLines: v.optional(
    v.pipe(v.number(), v.description('The number of lines (selections) of a bet')),
  ),
  number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bet number')),
  typeCode: v.pipe(
    v.string(),
    v.description('The bet type code of the bet. For example: TBL (Treble)'),
  ),
  typeName: v.optional(
    v.pipe(v.string(), v.description('The TypeCode of the bet. For example: TBL (Treble)')),
  ),
})

export type Betslipbet = v.InferOutput<typeof BetslipbetSchema>

export const BetSlipResponseSchema = v.partial(v.object({ betslip: v.array(BetslipbetSchema) }))

export type BetSlipResponse = v.InferOutput<typeof BetSlipResponseSchema>

export const CashInResponseSchema = v.object({
  success: v.pipe(v.boolean(), v.description('Indicates whether the bet has been cashed-in.')),
})

export type CashInResponse = v.InferOutput<typeof CashInResponseSchema>

export const ComplexBetRequestBodySchema = v.partial(
  v.object({ bets: v.pipe(v.array(BetSchema), v.description('A collection of bets')) }),
)

export type ComplexBetRequestBody = v.InferOutput<typeof ComplexBetRequestBodySchema>

export const SolutionSchema = v.partial(
  v.object({
    betNum: v.pipe(v.string(), v.description('The bet number')),
    eventId: v.pipe(
      v.pipe(v.string(), v.regex(/^(OB_EV\d+)$/)),
      v.description('The identifier of the event'),
    ),
    handicap: v.pipe(v.string(), v.description('The updated handicap')),
    handicapPrecision: v.pipe(v.string(), v.description('The handicap precision')),
    priceDen: v.pipe(
      v.string(),
      v.description(
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      ),
    ),
    priceNum: v.pipe(
      v.string(),
      v.description(
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      ),
    ),
    selectionHandicap: v.pipe(v.string(), v.description('The selection handicap')),
    selectionId: v.pipe(
      v.pipe(v.string(), v.regex(/^(OB_OU\d+)$/)),
      v.description('The identifier of the selection'),
    ),
  }),
)

export type Solution = v.InferOutput<typeof SolutionSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.description('A unique William Hill identifier for the error')),
    field: v.pipe(
      v.string(),
      v.description('To help pinpoint the exact parameter where a request has failed'),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A unique William Hill text string to enable you to identify the error (in English only)',
      ),
    ),
    solution: SolutionSchema,
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.partial(v.object({ errors: v.array(ErrorSchema) }))

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const FreeBetSchema = v.array(FreeBetDetailSchema)

export type FreeBet = v.InferOutput<typeof FreeBetSchema>

export const SingleBetRequestBodySchema = v.object({
  delayedBetId: v.optional(v.pipe(v.string(), v.description('The delayed bet identifier'))),
  freeBetId: v.optional(
    v.pipe(
      v.string(),
      v.description('The ID number of the free bet token if used in conjunction with this bet'),
    ),
  ),
  priceDen: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      ),
    ),
  ),
  priceNum: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      ),
    ),
  ),
  priceType: v.pipe(
    v.pipe(v.string(), v.regex(/^(L|S|G)$/)),
    v.description(
      'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
    ),
  ),
  selectionId: v.pipe(
    v.pipe(v.string(), v.regex(/^(OB_OU\d+)$/)),
    v.description('The unique ID for the selection of the bet'),
  ),
  stake: v.pipe(v.number(), v.description('The amount of the stake placed on the bet')),
  type: v.pipe(
    v.pipe(v.string(), v.regex(/^(W|E)$/)),
    v.description('The type of bet placed. Can be one of the following: W - Win or E- EachWay'),
  ),
})

export type SingleBetRequestBody = v.InferOutput<typeof SingleBetRequestBodySchema>

export const ParamApiKeyParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/))
export const ParamApiSecretParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/))
export const ParamApiTicketParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
)
export const ParamBetIdParamsSchema = v.string()
export const ParamExcludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ParamExpandedParamsSchema = v.string()
export const ParamFieldsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ParamFromDateTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
)
export const ParamIncludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ParamPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const ParamPageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const ParamSortParamsSchema = v.optional(v.string(), 'transDateTime,asc')
export const ParamToDateTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
)

export const postBetComplexHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
  }),
  json: ComplexBetRequestBodySchema,
  response: v.union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
})

export const postBetSingleHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
  }),
  json: SingleBetRequestBodySchema,
  response: v.union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
})

export const postBetslipsHandler = defineHandler({
  query: v.partial(v.object({ expanded: v.string() })),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
  }),
  json: BetSlipRequestSchema,
  response: BetSlipResponseSchema,
})

export const getFreebetsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
  }),
  response: FreeBetSchema,
})

export const getHistoryHandler = defineHandler({
  query: v.object({
    dateFrom: v.pipe(
      v.string(),
      v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
    ),
    dateTo: v.pipe(v.string(), v.regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/)),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    sort: v.optional(v.string(), 'transDateTime,asc'),
    settled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
  }),
  response: BetHistoryResponseSchema,
})

export const putBetIdCashinHandler = defineHandler({
  param: v.object({ betId: v.string() }),
  query: v.object({
    cashInValue: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    cashinBetDelayId: v.string(),
  }),
  header: v.object({
    apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
  }),
  response: CashInResponseSchema,
})
