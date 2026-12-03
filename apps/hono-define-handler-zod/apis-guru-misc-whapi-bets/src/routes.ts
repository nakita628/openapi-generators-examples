import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PartSchema = z.object({
  includeInMultiple: z
    .boolean()
    .meta({ description: 'Indicates if the bet can be used in a multiple bet' }),
  priceDen: z
    .int()
    .meta({
      description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
    }),
  priceNum: z
    .int()
    .meta({
      description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
    }),
  priceType: z.int().meta({ description: 'The type of price selected. For example - ‘L’ (Fixed)' }),
  selectionId: z.int().meta({ description: 'The selection identifier' }),
})

export type Part = z.infer<typeof PartSchema>

export const LegSchema = z.object({
  parts: z.array(PartSchema),
  sort: z
    .string()
    .meta({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
})

export type Leg = z.infer<typeof LegSchema>

export const BetSchema = z.object({
  delayedBetId: z.string().meta({ description: 'The delayed bet identifier' }).exactOptional(),
  freeBetId: z
    .string()
    .meta({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    })
    .exactOptional(),
  legs: z.array(LegSchema),
  number: z.int().meta({ description: 'The bet number' }),
  stake: z.number().meta({ description: 'The amount of the stake placed on the bet' }),
  typeCode: z
    .string()
    .meta({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
})

export type Bet = z.infer<typeof BetSchema>

export const BetDelayedSchema = z.object({
  delayPeriodSeconds: z
    .int()
    .meta({
      description:
        'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
    }),
  delayedBetId: z
    .string()
    .meta({
      description:
        'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
    }),
  id: z.string().meta({ description: 'The number of the bet' }),
  number: z
    .number()
    .meta({ description: 'Number of the bet if this is part of a multiple bet' })
    .exactOptional(),
})

export type BetDelayed = z.infer<typeof BetDelayedSchema>

export const BetDelayedResponseSchema = z.array(BetDelayedSchema)

export type BetDelayedResponse = z.infer<typeof BetDelayedResponseSchema>

export const PriceFormattedSchema = z.object({
  american: z.string().meta({ description: 'The price in American format' }).exactOptional(),
  decimal: z.number().meta({ description: 'The decimal format of the price' }).exactOptional(),
  fractional: z
    .string()
    .meta({ description: 'The fractional format of the price or EVS when the price evens.' })
    .exactOptional(),
})

export type PriceFormatted = z.infer<typeof PriceFormattedSchema>

export const PlacedBetPartSchema = z.object({
  description: z.string().meta({ description: 'Human-friendly description of the bet' }),
  eachWayDen: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    })
    .exactOptional(),
  eachWayNum: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    })
    .exactOptional(),
  eachWayPlaces: z
    .int()
    .meta({ description: 'The Each-way places available for the bet' })
    .exactOptional(),
  eventDescription: z.string().meta({ description: 'The description of the event' }),
  eventId: z
    .string()
    .regex(/^(OB_EV\d+)$/)
    .meta({ description: 'Unique identifier of the event' }),
  eventMarketDescription: z
    .string()
    .meta({ description: 'The description of the market within an event' })
    .exactOptional(),
  eventTypeDescription: z
    .string()
    .meta({ description: 'The description of type of the event' })
    .exactOptional(),
  handicap: z
    .number()
    .meta({
      description:
        'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
    })
    .exactOptional(),
  number: z.int().meta({ description: 'The number of the bet' }),
  priceDen: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  priceFormatted: PriceFormattedSchema.exactOptional(),
  priceNum: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  priceType: z
    .string()
    .meta({ description: 'The price type chosen when the bet was placed. For example: L (Win)' }),
  result: z
    .string()
    .meta({
      description:
        'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
    }),
  rule4Deductions: z
    .number()
    .meta({ description: 'The official scale of deductions that apply when a runner is withdrawn' })
    .exactOptional(),
  selectionId: z
    .string()
    .regex(/^(OB_OU\d+)$/)
    .meta({ description: 'Unique identifier of the selection' })
    .exactOptional(),
  startDateTime: z
    .string()
    .meta({ description: 'Time the event will start. For example: 2013-01-30 11:01:01' }),
})

export type PlacedBetPart = z.infer<typeof PlacedBetPartSchema>

export const PlacedBetLegSchema = z.object({
  number: z.int().meta({ description: 'The leg number of the bet' }),
  parts: z.array(PlacedBetPartSchema),
  sort: z
    .string()
    .meta({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
})

export type PlacedBetLeg = z.infer<typeof PlacedBetLegSchema>

export const PlacedBetSchema = z.object({
  cashinValue: z
    .number()
    .meta({
      description:
        'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
    })
    .exactOptional(),
  estimatedReturns: z
    .number()
    .meta({
      description:
        'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
    }),
  freeBetValue: z
    .number()
    .meta({
      description: 'If a free bet token is used for the bet, this element represents the value',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the bet' }),
  legs: z.array(PlacedBetLegSchema).exactOptional(),
  numLines: z.int().meta({ description: 'Number of lines of bets' }).exactOptional(),
  numSelections: z
    .int()
    .meta({ description: 'Number of selections that the bet is made of' })
    .exactOptional(),
  receipt: z
    .string()
    .meta({ description: 'The unique identifier of the receipt for the bet' })
    .exactOptional(),
  settled: z.boolean().meta({ description: 'Whether the bet is settled' }),
  stake: z
    .number()
    .meta({
      description:
        'The bet stake, which represents the total value of the bet. For example: £ 12.34',
    }),
  stakePerLine: z
    .number()
    .meta({ description: 'The individual stake on each line of the bet. For example: £ 6.17' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
    }),
  transDateTime: z.string().meta({ description: 'The time the bet was placed' }),
  typeCode: z
    .string()
    .meta({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
  typeName: z.string().meta({ description: 'The name of the bet type. For example: Double' }),
  winnings: z.number().meta({ description: 'Actual value of the returns from this bet' }),
})

export type PlacedBet = z.infer<typeof PlacedBetSchema>

export const HistoryBetsSchema = z.array(PlacedBetSchema)

export type HistoryBets = z.infer<typeof HistoryBetsSchema>

export const BetHistoryResponseSchema = z.object({ bets: HistoryBetsSchema.exactOptional() })

export type BetHistoryResponse = z.infer<typeof BetHistoryResponseSchema>

export const BetPlacedSchema = z.object({
  id: z.string().meta({ description: 'The bet id' }).exactOptional(),
  numLines: z
    .int()
    .meta({ description: 'The number of lines the bet consists of' })
    .exactOptional(),
  number: z
    .number()
    .meta({ description: 'Number of the bet if this is part of a multiple bet' })
    .exactOptional(),
  placedDateTime: z
    .string()
    .meta({
      description:
        'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
    })
    .exactOptional(),
  receipt: z.string().meta({ description: 'The unique ID of the bet receipt' }),
  totalStake: z
    .number()
    .meta({ description: 'The total amount staked on the bet' })
    .exactOptional(),
})

export type BetPlaced = z.infer<typeof BetPlacedSchema>

export const BetPlacedResponseSchema = z.array(BetPlacedSchema)

export type BetPlacedResponse = z.infer<typeof BetPlacedResponseSchema>

export const BetSlipRequestSchema = z.object({ legs: z.array(LegSchema).exactOptional() })

export type BetSlipRequest = z.infer<typeof BetSlipRequestSchema>

export const FreeBetDetailSchema = z.object({
  awardDateTime: z
    .string()
    .meta({ description: 'The time the free bet was awarded. For example 2014-11-013T23:59:10' })
    .exactOptional(),
  displayText: z
    .string()
    .meta({
      description:
        'The message explaining the offer displayed to the customer along with the free bet',
    })
    .exactOptional(),
  expiryDateTime: z
    .string()
    .meta({ description: 'The time the free bet expired. For example 2014-11-013T23:59:10' })
    .exactOptional(),
  id: z.int().meta({ description: 'The identifier of the free bet' }),
  offerDesc: z
    .string()
    .meta({
      description: 'The description of the offer that enabled the customer to place a free bet',
    })
    .exactOptional(),
  offerId: z.int().meta({ description: 'The identifier of the offer' }).exactOptional(),
  offerName: z
    .string()
    .meta({ description: 'The name of the offer that enabled the customer to place a free bet' }),
  startDateTime: z
    .string()
    .meta({ description: 'The time the free bet offer started. For example 2014-11-013T23:59:10' })
    .exactOptional(),
  value: z.number().meta({ description: 'The value of the free bet' }),
})

export type FreeBetDetail = z.infer<typeof FreeBetDetailSchema>

export const BetslippartSchema = z.object({
  eachWayAvailable: z
    .boolean()
    .meta({ description: 'Indicates whether each way is available' })
    .exactOptional(),
  includeInMultiple: z
    .boolean()
    .meta({ description: 'Indicates if the bet can be used in a multiple bet' }),
  legGroup: z
    .int()
    .meta({
      description:
        'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
    })
    .exactOptional(),
  priceChanged: z
    .boolean()
    .meta({ description: 'Indicates if there has been a change in the price' })
    .exactOptional(),
  priceDen: z
    .int()
    .meta({
      description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
    }),
  priceNum: z
    .int()
    .meta({
      description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
    }),
  priceType: z.int().meta({ description: 'The type of price selected. For example - ‘L’ (Fixed)' }),
  selectionId: z.int().meta({ description: 'The selection identifier' }),
  singleAvailable: z
    .boolean()
    .meta({ description: 'Indicates whether the bet can be used in a single bet' })
    .exactOptional(),
  startingPriceAvailable: z
    .boolean()
    .meta({ description: 'Indicates whether starting prices are available' })
    .exactOptional(),
  status: z
    .string()
    .regex(/(A|S)/)
    .meta({ description: 'Indicates the current status of the bet' })
    .exactOptional(),
  statusChanged: z
    .boolean()
    .meta({ description: 'Indicates whether the status of the bet has changed' })
    .exactOptional(),
})

export type Betslippart = z.infer<typeof BetslippartSchema>

export const BetsliplegSchema = z.object({
  parts: z.array(BetslippartSchema),
  sort: z
    .string()
    .meta({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
    }),
})

export type Betslipleg = z.infer<typeof BetsliplegSchema>

export const BetslipbetSchema = z.object({
  betMultiplier: z
    .number()
    .meta({ description: 'The total aggregated odds, as a decimal, of the multiple bet placed' })
    .exactOptional(),
  freeBets: z
    .array(FreeBetDetailSchema)
    .meta({ description: 'Free bets that can be used with this bet' })
    .exactOptional(),
  legs: z.array(BetsliplegSchema),
  maxStake: z
    .number()
    .meta({ description: 'Maximum stake allowable on the bet. For example: 2500.00 (GBP)' })
    .exactOptional(),
  minStake: z
    .number()
    .meta({ description: 'Minumum stake allowable on the bet. For example: 0.05 (GBP)' })
    .exactOptional(),
  numLines: z
    .number()
    .meta({ description: 'The number of lines (selections) of a bet' })
    .exactOptional(),
  number: z.int().meta({ description: 'The bet number' }),
  typeCode: z
    .string()
    .meta({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
  typeName: z
    .string()
    .meta({ description: 'The TypeCode of the bet. For example: TBL (Treble)' })
    .exactOptional(),
})

export type Betslipbet = z.infer<typeof BetslipbetSchema>

export const BetSlipResponseSchema = z.object({
  betslip: z.array(BetslipbetSchema).exactOptional(),
})

export type BetSlipResponse = z.infer<typeof BetSlipResponseSchema>

export const CashInResponseSchema = z.object({
  success: z.boolean().meta({ description: 'Indicates whether the bet has been cashed-in.' }),
})

export type CashInResponse = z.infer<typeof CashInResponseSchema>

export const ComplexBetRequestBodySchema = z.object({
  bets: z.array(BetSchema).meta({ description: 'A collection of bets' }).exactOptional(),
})

export type ComplexBetRequestBody = z.infer<typeof ComplexBetRequestBodySchema>

export const SolutionSchema = z.object({
  betNum: z.string().meta({ description: 'The bet number' }).exactOptional(),
  eventId: z
    .string()
    .regex(/^(OB_EV\d+)$/)
    .meta({ description: 'The identifier of the event' })
    .exactOptional(),
  handicap: z.string().meta({ description: 'The updated handicap' }).exactOptional(),
  handicapPrecision: z.string().meta({ description: 'The handicap precision' }).exactOptional(),
  priceDen: z
    .string()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    })
    .exactOptional(),
  priceNum: z
    .string()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    })
    .exactOptional(),
  selectionHandicap: z.string().meta({ description: 'The selection handicap' }).exactOptional(),
  selectionId: z
    .string()
    .regex(/^(OB_OU\d+)$/)
    .meta({ description: 'The identifier of the selection' })
    .exactOptional(),
})

export type Solution = z.infer<typeof SolutionSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ description: 'A unique William Hill identifier for the error' })
    .exactOptional(),
  field: z
    .string()
    .meta({ description: 'To help pinpoint the exact parameter where a request has failed' })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'A unique William Hill text string to enable you to identify the error (in English only)',
    })
    .exactOptional(),
  solution: SolutionSchema.exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z.object({ errors: z.array(ErrorSchema).exactOptional() })

export type Errors = z.infer<typeof ErrorsSchema>

export const FreeBetSchema = z.array(FreeBetDetailSchema)

export type FreeBet = z.infer<typeof FreeBetSchema>

export const SingleBetRequestBodySchema = z.object({
  delayedBetId: z.string().meta({ description: 'The delayed bet identifier' }).exactOptional(),
  freeBetId: z
    .string()
    .meta({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    })
    .exactOptional(),
  priceDen: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    })
    .exactOptional(),
  priceNum: z
    .int()
    .meta({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    })
    .exactOptional(),
  priceType: z
    .string()
    .regex(/^(L|S|G)$/)
    .meta({
      description:
        'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
    }),
  selectionId: z
    .string()
    .regex(/^(OB_OU\d+)$/)
    .meta({ description: 'The unique ID for the selection of the bet' }),
  stake: z.number().meta({ description: 'The amount of the stake placed on the bet' }),
  type: z
    .string()
    .regex(/^(W|E)$/)
    .meta({
      description: 'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
    }),
})

export type SingleBetRequestBody = z.infer<typeof SingleBetRequestBodySchema>

export const ParamApiKeyParamsSchema = z.string().regex(/^[a-zA-Z0-9]{19,50}$/)
export const ParamApiSecretParamsSchema = z.string().regex(/^[a-zA-Z0-9]{19,50}$/)
export const ParamApiTicketParamsSchema = z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)
export const ParamBetIdParamsSchema = z.string()
export const ParamExcludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ParamExpandedParamsSchema = z.string()
export const ParamFieldsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ParamFromDateTimeParamsSchema = z
  .string()
  .regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/)
export const ParamIncludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ParamPageParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(1)
export const ParamPageSizeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(100)
export const ParamSortParamsSchema = z.string().default('transDateTime,asc')
export const ParamToDateTimeParamsSchema = z
  .string()
  .regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/)

export const postBetComplexHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
  }),
  json: ComplexBetRequestBodySchema,
  response: z.union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
})

export const postBetSingleHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
  }),
  json: SingleBetRequestBodySchema,
  response: z.union([BetPlacedResponseSchema, BetDelayedResponseSchema]),
})

export const postBetslipsHandler = defineHandler({
  query: z.object({ expanded: z.string().exactOptional() }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
  }),
  json: BetSlipRequestSchema,
  response: BetSlipResponseSchema,
})

export const getFreebetsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
  }),
  response: FreeBetSchema,
})

export const getHistoryHandler = defineHandler({
  query: z.object({
    dateFrom: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
    dateTo: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().default('transDateTime,asc').exactOptional(),
    settled: z.stringbool().exactOptional(),
  }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
  }),
  response: BetHistoryResponseSchema,
})

export const putBetIdCashinHandler = defineHandler({
  param: z.object({ betId: z.string() }),
  query: z.object({
    cashInValue: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    cashinBetDelayId: z.string(),
  }),
  header: z.object({
    apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
  }),
  response: CashInResponseSchema,
})
