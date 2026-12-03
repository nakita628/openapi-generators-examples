import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PartSchema = Type.Object(
  {
    includeInMultiple: Type.Boolean({
      description: 'Indicates if the bet can be used in a multiple bet',
    }),
    priceDen: Type.Integer({
      description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
    }),
    priceNum: Type.Integer({
      description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
    }),
    priceType: Type.Integer({
      description: 'The type of price selected. For example - ‘L’ (Fixed)',
    }),
    selectionId: Type.Integer({ description: 'The selection identifier' }),
  },
  { ref: 'part' },
)

export type Part = Static<typeof PartSchema>

export const LegSchema = Type.Object(
  {
    parts: Type.Array(PartSchema),
    sort: Type.Optional(
      Type.String({
        description:
          'The leg sort. This element is present for complex bets but not for single bets.',
      }),
    ),
    type: Type.String({
      description:
        'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
  },
  { ref: 'leg' },
)

export type Leg = Static<typeof LegSchema>

export const BetSchema = Type.Object(
  {
    delayedBetId: Type.Optional(Type.String({ description: 'The delayed bet identifier' })),
    freeBetId: Type.Optional(
      Type.String({
        description: 'The ID number of the free bet token if used in conjunction with this bet',
      }),
    ),
    legs: Type.Array(LegSchema),
    number: Type.Integer({ description: 'The bet number' }),
    stake: Type.Number({ description: 'The amount of the stake placed on the bet' }),
    typeCode: Type.String({
      description: 'The bet type code of the bet. For example: TBL (Treble)',
    }),
  },
  { ref: 'bet' },
)

export type Bet = Static<typeof BetSchema>

export const BetDelayedSchema = Type.Object(
  {
    delayPeriodSeconds: Type.Integer({
      description:
        'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
    }),
    delayedBetId: Type.String({
      description:
        'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
    }),
    id: Type.String({ description: 'The number of the bet' }),
    number: Type.Optional(
      Type.Number({ description: 'Number of the bet if this is part of a multiple bet' }),
    ),
  },
  { ref: 'betDelayed' },
)

export type BetDelayed = Static<typeof BetDelayedSchema>

export const BetDelayedResponseSchema = Type.Array(BetDelayedSchema, { ref: 'betDelayedResponse' })

export type BetDelayedResponse = Static<typeof BetDelayedResponseSchema>

export const PriceFormattedSchema = Type.Object(
  {
    american: Type.Optional(Type.String({ description: 'The price in American format' })),
    decimal: Type.Optional(Type.Number({ description: 'The decimal format of the price' })),
    fractional: Type.Optional(
      Type.String({
        description: 'The fractional format of the price or EVS when the price evens.',
      }),
    ),
  },
  { ref: 'priceFormatted' },
)

export type PriceFormatted = Static<typeof PriceFormattedSchema>

export const PlacedBetPartSchema = Type.Object(
  {
    description: Type.String({ description: 'Human-friendly description of the bet' }),
    eachWayDen: Type.Optional(
      Type.Integer({
        description:
          'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      }),
    ),
    eachWayNum: Type.Optional(
      Type.Integer({
        description:
          'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      }),
    ),
    eachWayPlaces: Type.Optional(
      Type.Integer({ description: 'The Each-way places available for the bet' }),
    ),
    eventDescription: Type.String({ description: 'The description of the event' }),
    eventId: Type.String({
      pattern: '^(OB_EV\\d+)$',
      description: 'Unique identifier of the event',
    }),
    eventMarketDescription: Type.Optional(
      Type.String({ description: 'The description of the market within an event' }),
    ),
    eventTypeDescription: Type.Optional(
      Type.String({ description: 'The description of type of the event' }),
    ),
    handicap: Type.Optional(
      Type.Number({
        description:
          'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
      }),
    ),
    number: Type.Integer({ description: 'The number of the bet' }),
    priceDen: Type.Integer({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
    priceFormatted: Type.Optional(PriceFormattedSchema),
    priceNum: Type.Integer({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
    priceType: Type.String({
      description: 'The price type chosen when the bet was placed. For example: L (Win)',
    }),
    result: Type.String({
      description:
        'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
    }),
    rule4Deductions: Type.Optional(
      Type.Number({
        description: 'The official scale of deductions that apply when a runner is withdrawn',
      }),
    ),
    selectionId: Type.Optional(
      Type.String({ pattern: '^(OB_OU\\d+)$', description: 'Unique identifier of the selection' }),
    ),
    startDateTime: Type.String({
      description: 'Time the event will start. For example: 2013-01-30 11:01:01',
    }),
  },
  { ref: 'placedBetPart' },
)

export type PlacedBetPart = Static<typeof PlacedBetPartSchema>

export const PlacedBetLegSchema = Type.Object(
  {
    number: Type.Integer({ description: 'The leg number of the bet' }),
    parts: Type.Array(PlacedBetPartSchema),
    sort: Type.Optional(
      Type.String({
        description:
          'The leg sort. This element is present for complex bets but not for single bets.',
      }),
    ),
    type: Type.String({
      description:
        'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
  },
  { ref: 'placedBetLeg' },
)

export type PlacedBetLeg = Static<typeof PlacedBetLegSchema>

export const PlacedBetSchema = Type.Object(
  {
    cashinValue: Type.Optional(
      Type.Number({
        description:
          'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
      }),
    ),
    estimatedReturns: Type.Number({
      description:
        'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
    }),
    freeBetValue: Type.Optional(
      Type.Number({
        description: 'If a free bet token is used for the bet, this element represents the value',
      }),
    ),
    id: Type.String({ description: 'The unique identifier of the bet' }),
    legs: Type.Optional(Type.Array(PlacedBetLegSchema)),
    numLines: Type.Optional(Type.Integer({ description: 'Number of lines of bets' })),
    numSelections: Type.Optional(
      Type.Integer({ description: 'Number of selections that the bet is made of' }),
    ),
    receipt: Type.Optional(
      Type.String({ description: 'The unique identifier of the receipt for the bet' }),
    ),
    settled: Type.Boolean({ description: 'Whether the bet is settled' }),
    stake: Type.Number({
      description:
        'The bet stake, which represents the total value of the bet. For example: £ 12.34',
    }),
    stakePerLine: Type.Optional(
      Type.Number({
        description: 'The individual stake on each line of the bet. For example: £ 6.17',
      }),
    ),
    status: Type.String({
      description:
        'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
    }),
    transDateTime: Type.String({ description: 'The time the bet was placed' }),
    typeCode: Type.String({
      description: 'The bet type code of the bet. For example: TBL (Treble)',
    }),
    typeName: Type.String({ description: 'The name of the bet type. For example: Double' }),
    winnings: Type.Number({ description: 'Actual value of the returns from this bet' }),
  },
  { ref: 'placedBet' },
)

export type PlacedBet = Static<typeof PlacedBetSchema>

export const HistoryBetsSchema = Type.Array(PlacedBetSchema, { ref: 'historyBets' })

export type HistoryBets = Static<typeof HistoryBetsSchema>

export const BetHistoryResponseSchema = Type.Object(
  { bets: Type.Optional(HistoryBetsSchema) },
  { ref: 'betHistoryResponse' },
)

export type BetHistoryResponse = Static<typeof BetHistoryResponseSchema>

export const BetPlacedSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The bet id' })),
    numLines: Type.Optional(
      Type.Integer({ description: 'The number of lines the bet consists of' }),
    ),
    number: Type.Optional(
      Type.Number({ description: 'Number of the bet if this is part of a multiple bet' }),
    ),
    placedDateTime: Type.Optional(
      Type.String({
        description:
          'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
      }),
    ),
    receipt: Type.String({ description: 'The unique ID of the bet receipt' }),
    totalStake: Type.Optional(Type.Number({ description: 'The total amount staked on the bet' })),
  },
  { ref: 'betPlaced' },
)

export type BetPlaced = Static<typeof BetPlacedSchema>

export const BetPlacedResponseSchema = Type.Array(BetPlacedSchema, { ref: 'betPlacedResponse' })

export type BetPlacedResponse = Static<typeof BetPlacedResponseSchema>

export const BetSlipRequestSchema = Type.Object(
  { legs: Type.Optional(Type.Array(LegSchema)) },
  { ref: 'betSlipRequest' },
)

export type BetSlipRequest = Static<typeof BetSlipRequestSchema>

export const FreeBetDetailSchema = Type.Object(
  {
    awardDateTime: Type.Optional(
      Type.String({
        description: 'The time the free bet was awarded. For example 2014-11-013T23:59:10',
      }),
    ),
    displayText: Type.Optional(
      Type.String({
        description:
          'The message explaining the offer displayed to the customer along with the free bet',
      }),
    ),
    expiryDateTime: Type.Optional(
      Type.String({
        description: 'The time the free bet expired. For example 2014-11-013T23:59:10',
      }),
    ),
    id: Type.Integer({ description: 'The identifier of the free bet' }),
    offerDesc: Type.Optional(
      Type.String({
        description: 'The description of the offer that enabled the customer to place a free bet',
      }),
    ),
    offerId: Type.Optional(Type.Integer({ description: 'The identifier of the offer' })),
    offerName: Type.String({
      description: 'The name of the offer that enabled the customer to place a free bet',
    }),
    startDateTime: Type.Optional(
      Type.String({
        description: 'The time the free bet offer started. For example 2014-11-013T23:59:10',
      }),
    ),
    value: Type.Number({ description: 'The value of the free bet' }),
  },
  { ref: 'freeBetDetail' },
)

export type FreeBetDetail = Static<typeof FreeBetDetailSchema>

export const BetslippartSchema = Type.Object(
  {
    eachWayAvailable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether each way is available' }),
    ),
    includeInMultiple: Type.Boolean({
      description: 'Indicates if the bet can be used in a multiple bet',
    }),
    legGroup: Type.Optional(
      Type.Integer({
        description:
          'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
      }),
    ),
    priceChanged: Type.Optional(
      Type.Boolean({ description: 'Indicates if there has been a change in the price' }),
    ),
    priceDen: Type.Integer({
      description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
    }),
    priceNum: Type.Integer({
      description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
    }),
    priceType: Type.Integer({
      description: 'The type of price selected. For example - ‘L’ (Fixed)',
    }),
    selectionId: Type.Integer({ description: 'The selection identifier' }),
    singleAvailable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the bet can be used in a single bet' }),
    ),
    startingPriceAvailable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether starting prices are available' }),
    ),
    status: Type.Optional(
      Type.String({ pattern: '(A|S)', description: 'Indicates the current status of the bet' }),
    ),
    statusChanged: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the status of the bet has changed' }),
    ),
  },
  { ref: 'betslippart' },
)

export type Betslippart = Static<typeof BetslippartSchema>

export const BetsliplegSchema = Type.Object(
  {
    parts: Type.Array(BetslippartSchema),
    sort: Type.Optional(
      Type.String({
        description:
          'The leg sort. This element is present for complex bets but not for single bets.',
      }),
    ),
    type: Type.String({
      description:
        'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
  },
  { ref: 'betslipleg' },
)

export type Betslipleg = Static<typeof BetsliplegSchema>

export const BetslipbetSchema = Type.Object(
  {
    betMultiplier: Type.Optional(
      Type.Number({
        description: 'The total aggregated odds, as a decimal, of the multiple bet placed',
      }),
    ),
    freeBets: Type.Optional(
      Type.Array(FreeBetDetailSchema, { description: 'Free bets that can be used with this bet' }),
    ),
    legs: Type.Array(BetsliplegSchema),
    maxStake: Type.Optional(
      Type.Number({
        description: 'Maximum stake allowable on the bet. For example: 2500.00 (GBP)',
      }),
    ),
    minStake: Type.Optional(
      Type.Number({ description: 'Minumum stake allowable on the bet. For example: 0.05 (GBP)' }),
    ),
    numLines: Type.Optional(
      Type.Number({ description: 'The number of lines (selections) of a bet' }),
    ),
    number: Type.Integer({ description: 'The bet number' }),
    typeCode: Type.String({
      description: 'The bet type code of the bet. For example: TBL (Treble)',
    }),
    typeName: Type.Optional(
      Type.String({ description: 'The TypeCode of the bet. For example: TBL (Treble)' }),
    ),
  },
  { ref: 'betslipbet' },
)

export type Betslipbet = Static<typeof BetslipbetSchema>

export const BetSlipResponseSchema = Type.Object(
  { betslip: Type.Optional(Type.Array(BetslipbetSchema)) },
  { ref: 'betSlipResponse' },
)

export type BetSlipResponse = Static<typeof BetSlipResponseSchema>

export const CashInResponseSchema = Type.Object(
  { success: Type.Boolean({ description: 'Indicates whether the bet has been cashed-in.' }) },
  { ref: 'cashInResponse' },
)

export type CashInResponse = Static<typeof CashInResponseSchema>

export const ComplexBetRequestBodySchema = Type.Object(
  { bets: Type.Optional(Type.Array(BetSchema, { description: 'A collection of bets' })) },
  { ref: 'complexBetRequestBody' },
)

export type ComplexBetRequestBody = Static<typeof ComplexBetRequestBodySchema>

export const SolutionSchema = Type.Object(
  {
    betNum: Type.Optional(Type.String({ description: 'The bet number' })),
    eventId: Type.Optional(
      Type.String({ pattern: '^(OB_EV\\d+)$', description: 'The identifier of the event' }),
    ),
    handicap: Type.Optional(Type.String({ description: 'The updated handicap' })),
    handicapPrecision: Type.Optional(Type.String({ description: 'The handicap precision' })),
    priceDen: Type.Optional(
      Type.String({
        description:
          'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      }),
    ),
    priceNum: Type.Optional(
      Type.String({
        description:
          'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      }),
    ),
    selectionHandicap: Type.Optional(Type.String({ description: 'The selection handicap' })),
    selectionId: Type.Optional(
      Type.String({ pattern: '^(OB_OU\\d+)$', description: 'The identifier of the selection' }),
    ),
  },
  { ref: 'solution' },
)

export type Solution = Static<typeof SolutionSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'A unique William Hill identifier for the error' }),
    ),
    field: Type.Optional(
      Type.String({
        description: 'To help pinpoint the exact parameter where a request has failed',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A unique William Hill text string to enable you to identify the error (in English only)',
      }),
    ),
    solution: Type.Optional(SolutionSchema),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ErrorSchema)) },
  { ref: 'errors' },
)

export type Errors = Static<typeof ErrorsSchema>

export const FreeBetSchema = Type.Array(FreeBetDetailSchema, { ref: 'freeBet' })

export type FreeBet = Static<typeof FreeBetSchema>

export const SingleBetRequestBodySchema = Type.Object(
  {
    delayedBetId: Type.Optional(Type.String({ description: 'The delayed bet identifier' })),
    freeBetId: Type.Optional(
      Type.String({
        description: 'The ID number of the free bet token if used in conjunction with this bet',
      }),
    ),
    priceDen: Type.Optional(
      Type.Integer({
        description:
          'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
      }),
    ),
    priceNum: Type.Optional(
      Type.Integer({
        description:
          'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
      }),
    ),
    priceType: Type.String({
      pattern: '^(L|S|G)$',
      description:
        'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
    }),
    selectionId: Type.String({
      pattern: '^(OB_OU\\d+)$',
      description: 'The unique ID for the selection of the bet',
    }),
    stake: Type.Number({ description: 'The amount of the stake placed on the bet' }),
    type: Type.String({
      pattern: '^(W|E)$',
      description: 'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
    }),
  },
  { ref: 'singleBetRequestBody' },
)

export type SingleBetRequestBody = Static<typeof SingleBetRequestBodySchema>

export const ParamApiKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' })),
)
export const ParamApiSecretParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' })),
)
export const ParamApiTicketParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' })),
)
export const ParamBetIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ParamExcludeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ParamExpandedParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ParamFieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ParamFromDateTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$' }),
  ),
)
export const ParamIncludeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ParamPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '1',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ParamPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '100',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ParamSortParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'transDateTime,asc' }))),
)
export const ParamToDateTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$' }),
  ),
)
