import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PartSchema = Schema.Struct({
  includeInMultiple: Schema.Boolean.annotate({
    description: 'Indicates if the bet can be used in a multiple bet',
  }),
  priceDen: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
  }),
  priceNum: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
  }),
  priceType: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The type of price selected. For example - ‘L’ (Fixed)',
  }),
  selectionId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The selection identifier',
  }),
})

export type Part = Schema.Schema.Type<typeof PartSchema>

export const LegSchema = Schema.Struct({
  parts: Schema.Array(PartSchema),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export type Leg = Schema.Schema.Type<typeof LegSchema>

export const BetSchema = Schema.Struct({
  delayedBetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The delayed bet identifier' }),
  ),
  freeBetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    }),
  ),
  legs: Schema.Array(LegSchema),
  number: Schema.Number.check(Schema.isInt()).annotate({ description: 'The bet number' }),
  stake: Schema.Number.annotate({ description: 'The amount of the stake placed on the bet' }),
  typeCode: Schema.String.annotate({
    description: 'The bet type code of the bet. For example: TBL (Treble)',
  }),
})

export type Bet = Schema.Schema.Type<typeof BetSchema>

export const BetDelayedSchema = Schema.Struct({
  delayPeriodSeconds: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
  }),
  delayedBetId: Schema.String.annotate({
    description:
      'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
  }),
  id: Schema.String.annotate({ description: 'The number of the bet' }),
  number: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of the bet if this is part of a multiple bet' }),
  ),
})

export type BetDelayed = Schema.Schema.Type<typeof BetDelayedSchema>

export const BetDelayedResponseSchema = Schema.Array(BetDelayedSchema)

export type BetDelayedResponse = Schema.Schema.Type<typeof BetDelayedResponseSchema>

export const PriceFormattedSchema = Schema.Struct({
  american: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price in American format' }),
  ),
  decimal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The decimal format of the price' }),
  ),
  fractional: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fractional format of the price or EVS when the price evens.',
    }),
  ),
})

export type PriceFormatted = Schema.Schema.Type<typeof PriceFormattedSchema>

export const PlacedBetPartSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Human-friendly description of the bet' }),
  eachWayDen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  eachWayNum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  eachWayPlaces: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Each-way places available for the bet',
    }),
  ),
  eventDescription: Schema.String.annotate({ description: 'The description of the event' }),
  eventId: Schema.String.check(Schema.isPattern(/^(OB_EV\d+)$/)).annotate({
    description: 'Unique identifier of the event',
  }),
  eventMarketDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the market within an event' }),
  ),
  eventTypeDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of type of the event' }),
  ),
  handicap: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
    }),
  ),
  number: Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of the bet' }),
  priceDen: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  }),
  priceFormatted: Schema.optionalKey(PriceFormattedSchema),
  priceNum: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  }),
  priceType: Schema.String.annotate({
    description: 'The price type chosen when the bet was placed. For example: L (Win)',
  }),
  result: Schema.String.annotate({
    description:
      'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
  }),
  rule4Deductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The official scale of deductions that apply when a runner is withdrawn',
    }),
  ),
  selectionId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(OB_OU\d+)$/)).annotate({
      description: 'Unique identifier of the selection',
    }),
  ),
  startDateTime: Schema.String.annotate({
    description: 'Time the event will start. For example: 2013-01-30 11:01:01',
  }),
})

export type PlacedBetPart = Schema.Schema.Type<typeof PlacedBetPartSchema>

export const PlacedBetLegSchema = Schema.Struct({
  number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The leg number of the bet',
  }),
  parts: Schema.Array(PlacedBetPartSchema),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export type PlacedBetLeg = Schema.Schema.Type<typeof PlacedBetLegSchema>

export const PlacedBetSchema = Schema.Struct({
  cashinValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
    }),
  ),
  estimatedReturns: Schema.Number.annotate({
    description:
      'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
  }),
  freeBetValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'If a free bet token is used for the bet, this element represents the value',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier of the bet' }),
  legs: Schema.optionalKey(Schema.Array(PlacedBetLegSchema)),
  numLines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of lines of bets' }),
  ),
  numSelections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of selections that the bet is made of',
    }),
  ),
  receipt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the receipt for the bet' }),
  ),
  settled: Schema.Boolean.annotate({ description: 'Whether the bet is settled' }),
  stake: Schema.Number.annotate({
    description: 'The bet stake, which represents the total value of the bet. For example: £ 12.34',
  }),
  stakePerLine: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The individual stake on each line of the bet. For example: £ 6.17',
    }),
  ),
  status: Schema.String.annotate({
    description:
      'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
  }),
  transDateTime: Schema.String.annotate({ description: 'The time the bet was placed' }),
  typeCode: Schema.String.annotate({
    description: 'The bet type code of the bet. For example: TBL (Treble)',
  }),
  typeName: Schema.String.annotate({
    description: 'The name of the bet type. For example: Double',
  }),
  winnings: Schema.Number.annotate({ description: 'Actual value of the returns from this bet' }),
})

export type PlacedBet = Schema.Schema.Type<typeof PlacedBetSchema>

export const HistoryBetsSchema = Schema.Array(PlacedBetSchema)

export type HistoryBets = Schema.Schema.Type<typeof HistoryBetsSchema>

export const BetHistoryResponseSchema = Schema.Struct({
  bets: Schema.optionalKey(HistoryBetsSchema),
})

export type BetHistoryResponse = Schema.Schema.Type<typeof BetHistoryResponseSchema>

export const BetPlacedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The bet id' })),
  numLines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of lines the bet consists of',
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of the bet if this is part of a multiple bet' }),
  ),
  placedDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
    }),
  ),
  receipt: Schema.String.annotate({ description: 'The unique ID of the bet receipt' }),
  totalStake: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount staked on the bet' }),
  ),
})

export type BetPlaced = Schema.Schema.Type<typeof BetPlacedSchema>

export const BetPlacedResponseSchema = Schema.Array(BetPlacedSchema)

export type BetPlacedResponse = Schema.Schema.Type<typeof BetPlacedResponseSchema>

export const BetSlipRequestSchema = Schema.Struct({
  legs: Schema.optionalKey(Schema.Array(LegSchema)),
})

export type BetSlipRequest = Schema.Schema.Type<typeof BetSlipRequestSchema>

export const FreeBetDetailSchema = Schema.Struct({
  awardDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the free bet was awarded. For example 2014-11-013T23:59:10',
    }),
  ),
  displayText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message explaining the offer displayed to the customer along with the free bet',
    }),
  ),
  expiryDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the free bet expired. For example 2014-11-013T23:59:10',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier of the free bet',
  }),
  offerDesc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the offer that enabled the customer to place a free bet',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The identifier of the offer' }),
  ),
  offerName: Schema.String.annotate({
    description: 'The name of the offer that enabled the customer to place a free bet',
  }),
  startDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the free bet offer started. For example 2014-11-013T23:59:10',
    }),
  ),
  value: Schema.Number.annotate({ description: 'The value of the free bet' }),
})

export type FreeBetDetail = Schema.Schema.Type<typeof FreeBetDetailSchema>

export const BetslippartSchema = Schema.Struct({
  eachWayAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether each way is available' }),
  ),
  includeInMultiple: Schema.Boolean.annotate({
    description: 'Indicates if the bet can be used in a multiple bet',
  }),
  legGroup: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
    }),
  ),
  priceChanged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there has been a change in the price' }),
  ),
  priceDen: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
  }),
  priceNum: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
  }),
  priceType: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The type of price selected. For example - ‘L’ (Fixed)',
  }),
  selectionId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The selection identifier',
  }),
  singleAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the bet can be used in a single bet',
    }),
  ),
  startingPriceAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether starting prices are available' }),
  ),
  status: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/(A|S)/)).annotate({
      description: 'Indicates the current status of the bet',
    }),
  ),
  statusChanged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the status of the bet has changed' }),
  ),
})

export type Betslippart = Schema.Schema.Type<typeof BetslippartSchema>

export const BetsliplegSchema = Schema.Struct({
  parts: Schema.Array(BetslippartSchema),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export type Betslipleg = Schema.Schema.Type<typeof BetsliplegSchema>

export const BetslipbetSchema = Schema.Struct({
  betMultiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total aggregated odds, as a decimal, of the multiple bet placed',
    }),
  ),
  freeBets: Schema.optionalKey(
    Schema.Array(FreeBetDetailSchema).annotate({
      description: 'Free bets that can be used with this bet',
    }),
  ),
  legs: Schema.Array(BetsliplegSchema),
  maxStake: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Maximum stake allowable on the bet. For example: 2500.00 (GBP)',
    }),
  ),
  minStake: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minumum stake allowable on the bet. For example: 0.05 (GBP)',
    }),
  ),
  numLines: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of lines (selections) of a bet' }),
  ),
  number: Schema.Number.check(Schema.isInt()).annotate({ description: 'The bet number' }),
  typeCode: Schema.String.annotate({
    description: 'The bet type code of the bet. For example: TBL (Treble)',
  }),
  typeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The TypeCode of the bet. For example: TBL (Treble)' }),
  ),
})

export type Betslipbet = Schema.Schema.Type<typeof BetslipbetSchema>

export const BetSlipResponseSchema = Schema.Struct({
  betslip: Schema.optionalKey(Schema.Array(BetslipbetSchema)),
})

export type BetSlipResponse = Schema.Schema.Type<typeof BetSlipResponseSchema>

export const CashInResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the bet has been cashed-in.',
  }),
})

export type CashInResponse = Schema.Schema.Type<typeof CashInResponseSchema>

export const ComplexBetRequestBodySchema = Schema.Struct({
  bets: Schema.optionalKey(
    Schema.Array(BetSchema).annotate({ description: 'A collection of bets' }),
  ),
})

export type ComplexBetRequestBody = Schema.Schema.Type<typeof ComplexBetRequestBodySchema>

export const SolutionSchema = Schema.Struct({
  betNum: Schema.optionalKey(Schema.String.annotate({ description: 'The bet number' })),
  eventId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(OB_EV\d+)$/)).annotate({
      description: 'The identifier of the event',
    }),
  ),
  handicap: Schema.optionalKey(Schema.String.annotate({ description: 'The updated handicap' })),
  handicapPrecision: Schema.optionalKey(
    Schema.String.annotate({ description: 'The handicap precision' }),
  ),
  priceDen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  priceNum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  selectionHandicap: Schema.optionalKey(
    Schema.String.annotate({ description: 'The selection handicap' }),
  ),
  selectionId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(OB_OU\d+)$/)).annotate({
      description: 'The identifier of the selection',
    }),
  ),
})

export type Solution = Schema.Schema.Type<typeof SolutionSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique William Hill identifier for the error' }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'To help pinpoint the exact parameter where a request has failed',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique William Hill text string to enable you to identify the error (in English only)',
    }),
  ),
  solution: Schema.optionalKey(SolutionSchema),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Struct({ errors: Schema.optionalKey(Schema.Array(ErrorSchema)) })

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const FreeBetSchema = Schema.Array(FreeBetDetailSchema)

export type FreeBet = Schema.Schema.Type<typeof FreeBetSchema>

export const SingleBetRequestBodySchema = Schema.Struct({
  delayedBetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The delayed bet identifier' }),
  ),
  freeBetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    }),
  ),
  priceDen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  priceNum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  priceType: Schema.String.check(Schema.isPattern(/^(L|S|G)$/)).annotate({
    description:
      'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
  }),
  selectionId: Schema.String.check(Schema.isPattern(/^(OB_OU\d+)$/)).annotate({
    description: 'The unique ID for the selection of the bet',
  }),
  stake: Schema.Number.annotate({ description: 'The amount of the stake placed on the bet' }),
  type: Schema.String.check(Schema.isPattern(/^(W|E)$/)).annotate({
    description: 'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
  }),
})

export type SingleBetRequestBody = Schema.Schema.Type<typeof SingleBetRequestBodySchema>

export const ParamApiKeyParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/))
export const ParamApiSecretParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/),
)
export const ParamApiTicketParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
)
export const ParamBetIdParamsSchema = Schema.String
export const ParamExcludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ParamExpandedParamsSchema = Schema.String
export const ParamFieldsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ParamFromDateTimeParamsSchema = Schema.String.check(
  Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
)
export const ParamIncludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ParamPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const ParamPageSizeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const ParamSortParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('transDateTime,asc')),
)
export const ParamToDateTimeParamsSchema = Schema.String.check(
  Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
)

export const postBetComplexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(ComplexBetRequestBodySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
  ),
})

export const postBetSingleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(SingleBetRequestBodySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
  ),
})

export const postBetslipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expanded: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(BetSlipRequestSchema),
  response: Schema.toStandardSchemaV1(BetSlipResponseSchema),
})

export const getFreebetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(FreeBetSchema),
})

export const getHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dateFrom: Schema.String.check(
        Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      ),
      dateTo: Schema.String.check(
        Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('transDateTime,asc'))),
      settled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetHistoryResponseSchema),
})

export const putBetIdCashinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ betId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cashInValue: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      cashinBetDelayId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(CashInResponseSchema),
})
