import { t } from 'elysia'

export const PartSchema = t.Object({
  includeInMultiple: t.Boolean({
    description: 'Indicates if the bet can be used in a multiple bet',
  }),
  priceDen: t.Integer({
    maximum: 9007199254740991,
    description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
  }),
  priceNum: t.Integer({
    maximum: 9007199254740991,
    description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
  }),
  priceType: t.Integer({
    maximum: 9007199254740991,
    description: 'The type of price selected. For example - ‘L’ (Fixed)',
  }),
  selectionId: t.Integer({ maximum: 9007199254740991, description: 'The selection identifier' }),
})

export const LegSchema = t.Object({
  parts: t.Array(PartSchema),
  sort: t.Optional(
    t.String({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: t.String({
    description:
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export const BetSchema = t.Object({
  delayedBetId: t.Optional(t.String({ description: 'The delayed bet identifier' })),
  freeBetId: t.Optional(
    t.String({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    }),
  ),
  legs: t.Array(LegSchema),
  number: t.Integer({ maximum: 9007199254740991, description: 'The bet number' }),
  stake: t.Number({ format: 'double', description: 'The amount of the stake placed on the bet' }),
  typeCode: t.String({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
})

export const BetDelayedSchema = t.Object({
  delayPeriodSeconds: t.Integer({
    maximum: 9007199254740991,
    description:
      'The delay time period of the bet in seconds. The resubmission of the bet has to wait for the length of time (in seconds) returned in the delayPeriod before submitting the second request.',
  }),
  delayedBetId: t.String({
    description:
      'The unique identifier of the delayed bet. After the initial response is received, containing the delayPeriod and the delayBetId, the request is then resubmitted using the same delayBetId token that came in that initial response. Check the example below to see how to resend a delayed bet payload.',
  }),
  id: t.String({ description: 'The number of the bet' }),
  number: t.Optional(
    t.Number({ description: 'Number of the bet if this is part of a multiple bet' }),
  ),
})

export const BetDelayedResponseSchema = t.Array(BetDelayedSchema, { title: 'delayedBets' })

export const PriceFormattedSchema = t.Object({
  american: t.Optional(t.String({ description: 'The price in American format' })),
  decimal: t.Optional(
    t.Number({ format: 'double', description: 'The decimal format of the price' }),
  ),
  fractional: t.Optional(
    t.String({ description: 'The fractional format of the price or EVS when the price evens.' }),
  ),
})

export const PlacedBetPartSchema = t.Object({
  description: t.String({ description: 'Human-friendly description of the bet' }),
  eachWayDen: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  eachWayNum: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  eachWayPlaces: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The Each-way places available for the bet',
    }),
  ),
  eventDescription: t.String({ description: 'The description of the event' }),
  eventId: t.String({ pattern: '^(OB_EV\\d+)$', description: 'Unique identifier of the event' }),
  eventMarketDescription: t.Optional(
    t.String({ description: 'The description of the market within an event' }),
  ),
  eventTypeDescription: t.Optional(
    t.String({ description: 'The description of type of the event' }),
  ),
  handicap: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Denotes if the bet is part of a handicap market. For example: -1 if the selection starts on -1 goals (in football)',
    }),
  ),
  number: t.Integer({ maximum: 9007199254740991, description: 'The number of the bet' }),
  priceDen: t.Integer({
    maximum: 9007199254740991,
    description:
      'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
  }),
  priceFormatted: t.Optional(PriceFormattedSchema),
  priceNum: t.Integer({
    maximum: 9007199254740991,
    description:
      'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
  }),
  priceType: t.String({
    description: 'The price type chosen when the bet was placed. For example: L (Win)',
  }),
  result: t.String({
    description:
      'The outcome of the bet/event. Can be one of the following values: W - Won; L - Lost; V - Void; - Result not yet available',
  }),
  rule4Deductions: t.Optional(
    t.Number({
      format: 'double',
      description: 'The official scale of deductions that apply when a runner is withdrawn',
    }),
  ),
  selectionId: t.Optional(
    t.String({ pattern: '^(OB_OU\\d+)$', description: 'Unique identifier of the selection' }),
  ),
  startDateTime: t.String({
    description: 'Time the event will start. For example: 2013-01-30 11:01:01',
  }),
})

export const PlacedBetLegSchema = t.Object({
  number: t.Integer({ maximum: 9007199254740991, description: 'The leg number of the bet' }),
  parts: t.Array(PlacedBetPartSchema),
  sort: t.Optional(
    t.String({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: t.String({
    description:
      'The leg type. One of the following values: W - Win or E- Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export const PlacedBetSchema = t.Object({
  cashinValue: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The cash in value of the bet. For example £0.88. When no value is given or no value is present, no cash in is available',
    }),
  ),
  estimatedReturns: t.Number({
    format: 'double',
    description:
      'The estimated value of the returns if the bet is successful. Note: when an estimated return isn’t available, as in the case of a bet placed on a horse at SP (starting price) where the actual price is unknown when the bet is placed, ‘NOT_AVAILABLE’ will appear in the response field.',
  }),
  freeBetValue: t.Optional(
    t.Number({
      format: 'double',
      description: 'If a free bet token is used for the bet, this element represents the value',
    }),
  ),
  id: t.String({ description: 'The unique identifier of the bet' }),
  legs: t.Optional(t.Array(PlacedBetLegSchema)),
  numLines: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of lines of bets' }),
  ),
  numSelections: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of selections that the bet is made of',
    }),
  ),
  receipt: t.Optional(
    t.String({ description: 'The unique identifier of the receipt for the bet' }),
  ),
  settled: t.Boolean({ description: 'Whether the bet is settled' }),
  stake: t.Number({
    format: 'double',
    description: 'The bet stake, which represents the total value of the bet. For example: £ 12.34',
  }),
  stakePerLine: t.Optional(
    t.Number({
      format: 'double',
      description: 'The individual stake on each line of the bet. For example: £ 6.17',
    }),
  ),
  status: t.String({
    description:
      'The status of the bet. Can be one of the following: A - Active, S - suspended, C - Cashed Out',
  }),
  transDateTime: t.String({ description: 'The time the bet was placed' }),
  typeCode: t.String({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
  typeName: t.String({ description: 'The name of the bet type. For example: Double' }),
  winnings: t.Number({
    format: 'double',
    description: 'Actual value of the returns from this bet',
  }),
})

export const HistoryBetsSchema = t.Array(PlacedBetSchema)

export const BetHistoryResponseSchema = t.Object({ bets: t.Optional(HistoryBetsSchema) })

export const BetPlacedSchema = t.Object({
  id: t.Optional(t.String({ description: 'The bet id' })),
  numLines: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of lines the bet consists of',
    }),
  ),
  number: t.Optional(
    t.Number({ description: 'Number of the bet if this is part of a multiple bet' }),
  ),
  placedDateTime: t.Optional(
    t.String({
      description:
        'The time the bet was placed. For example: 2013-01-30TT13:34:20. The value of this element can be replaced with the current timestamp if it was missing.',
    }),
  ),
  receipt: t.String({ description: 'The unique ID of the bet receipt' }),
  totalStake: t.Optional(
    t.Number({ format: 'double', description: 'The total amount staked on the bet' }),
  ),
})

export const BetPlacedResponseSchema = t.Array(BetPlacedSchema, { title: 'placedBets' })

export const BetSlipRequestSchema = t.Object({ legs: t.Optional(t.Array(LegSchema)) })

export const FreeBetDetailSchema = t.Object({
  awardDateTime: t.Optional(
    t.String({
      description: 'The time the free bet was awarded. For example 2014-11-013T23:59:10',
    }),
  ),
  displayText: t.Optional(
    t.String({
      description:
        'The message explaining the offer displayed to the customer along with the free bet',
    }),
  ),
  expiryDateTime: t.Optional(
    t.String({ description: 'The time the free bet expired. For example 2014-11-013T23:59:10' }),
  ),
  id: t.Integer({ maximum: 9007199254740991, description: 'The identifier of the free bet' }),
  offerDesc: t.Optional(
    t.String({
      description: 'The description of the offer that enabled the customer to place a free bet',
    }),
  ),
  offerId: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The identifier of the offer' }),
  ),
  offerName: t.String({
    description: 'The name of the offer that enabled the customer to place a free bet',
  }),
  startDateTime: t.Optional(
    t.String({
      description: 'The time the free bet offer started. For example 2014-11-013T23:59:10',
    }),
  ),
  value: t.Number({ description: 'The value of the free bet' }),
})

export const BetslippartSchema = t.Object({
  eachWayAvailable: t.Optional(
    t.Boolean({ description: 'Indicates whether each way is available' }),
  ),
  includeInMultiple: t.Boolean({
    description: 'Indicates if the bet can be used in a multiple bet',
  }),
  legGroup: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'To organise a number of outcome selections into one or more bet groups, such as a Single bet, a Double bet, a Trixie, etc',
    }),
  ),
  priceChanged: t.Optional(
    t.Boolean({ description: 'Indicates if there has been a change in the price' }),
  ),
  priceDen: t.Integer({
    maximum: 9007199254740991,
    description: 'Price denominator - will be ignored for types other than L (Fixed Price)',
  }),
  priceNum: t.Integer({
    maximum: 9007199254740991,
    description: 'Price numerator - will be ignored for types other than L (Fixed Price)',
  }),
  priceType: t.Integer({
    maximum: 9007199254740991,
    description: 'The type of price selected. For example - ‘L’ (Fixed)',
  }),
  selectionId: t.Integer({ maximum: 9007199254740991, description: 'The selection identifier' }),
  singleAvailable: t.Optional(
    t.Boolean({ description: 'Indicates whether the bet can be used in a single bet' }),
  ),
  startingPriceAvailable: t.Optional(
    t.Boolean({ description: 'Indicates whether starting prices are available' }),
  ),
  status: t.Optional(
    t.String({ pattern: '(A|S)', description: 'Indicates the current status of the bet' }),
  ),
  statusChanged: t.Optional(
    t.Boolean({ description: 'Indicates whether the status of the bet has changed' }),
  ),
})

export const BetsliplegSchema = t.Object({
  parts: t.Array(BetslippartSchema),
  sort: t.Optional(
    t.String({
      description:
        'The leg sort. This element is present for complex bets but not for single bets.',
    }),
  ),
  type: t.String({
    description:
      'Type of leg that was placed on the bet, such as Win or Each-way. Even though the priceNum and priceDen are required for the bets with type value W (win), it is just optional from the endpoint point of view. There are requests / bets like outcomes with starting price but do not have a specific price. Generally prices can change, so if the type is win you have to resubmit and thus verify the price that the customer saw on the screen initially. The API will check if it matches the current price of William Hill. Note that if you send a wrong / outdated price you will receive the error message - Price changed.',
  }),
})

export const BetslipbetSchema = t.Object({
  betMultiplier: t.Optional(
    t.Number({
      description: 'The total aggregated odds, as a decimal, of the multiple bet placed',
    }),
  ),
  freeBets: t.Optional(
    t.Array(FreeBetDetailSchema, { description: 'Free bets that can be used with this bet' }),
  ),
  legs: t.Array(BetsliplegSchema),
  maxStake: t.Optional(
    t.Number({
      format: 'double',
      description: 'Maximum stake allowable on the bet. For example: 2500.00 (GBP)',
    }),
  ),
  minStake: t.Optional(
    t.Number({
      format: 'double',
      description: 'Minumum stake allowable on the bet. For example: 0.05 (GBP)',
    }),
  ),
  numLines: t.Optional(t.Number({ description: 'The number of lines (selections) of a bet' })),
  number: t.Integer({ maximum: 9007199254740991, description: 'The bet number' }),
  typeCode: t.String({ description: 'The bet type code of the bet. For example: TBL (Treble)' }),
  typeName: t.Optional(
    t.String({ description: 'The TypeCode of the bet. For example: TBL (Treble)' }),
  ),
})

export const BetSlipResponseSchema = t.Object({ betslip: t.Optional(t.Array(BetslipbetSchema)) })

export const CashInResponseSchema = t.Object({
  success: t.Boolean({ description: 'Indicates whether the bet has been cashed-in.' }),
})

export const ComplexBetRequestBodySchema = t.Object({
  bets: t.Optional(t.Array(BetSchema, { description: 'A collection of bets' })),
})

export const SolutionSchema = t.Object({
  betNum: t.Optional(t.String({ description: 'The bet number' })),
  eventId: t.Optional(
    t.String({ pattern: '^(OB_EV\\d+)$', description: 'The identifier of the event' }),
  ),
  handicap: t.Optional(t.String({ description: 'The updated handicap' })),
  handicapPrecision: t.Optional(t.String({ description: 'The handicap precision' })),
  priceDen: t.Optional(
    t.String({
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  priceNum: t.Optional(
    t.String({
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  selectionHandicap: t.Optional(t.String({ description: 'The selection handicap' })),
  selectionId: t.Optional(
    t.String({ pattern: '^(OB_OU\\d+)$', description: 'The identifier of the selection' }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.String({ description: 'A unique William Hill identifier for the error' })),
  field: t.Optional(
    t.String({ description: 'To help pinpoint the exact parameter where a request has failed' }),
  ),
  message: t.Optional(
    t.String({
      description:
        'A unique William Hill text string to enable you to identify the error (in English only)',
    }),
  ),
  solution: t.Optional(SolutionSchema),
})

export const ErrorsSchema = t.Object({ errors: t.Optional(t.Array(ErrorSchema)) })

export const FreeBetSchema = t.Array(FreeBetDetailSchema)

export const SingleBetRequestBodySchema = t.Object({
  delayedBetId: t.Optional(t.String({ description: 'The delayed bet identifier' })),
  freeBetId: t.Optional(
    t.String({
      description: 'The ID number of the free bet token if used in conjunction with this bet',
    }),
  ),
  priceDen: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
    }),
  ),
  priceNum: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
    }),
  ),
  priceType: t.String({
    pattern: '^(L|S|G)$',
    description:
      'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
  }),
  selectionId: t.String({
    pattern: '^(OB_OU\\d+)$',
    description: 'The unique ID for the selection of the bet',
  }),
  stake: t.Number({ format: 'double', description: 'The amount of the stake placed on the bet' }),
  type: t.String({
    pattern: '^(W|E)$',
    description: 'The type of bet placed. Can be one of the following: W - Win or E- EachWay',
  }),
})
