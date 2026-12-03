import * as z from 'zod'

export const RequestMessageSchema = z
  .object({
    id: z
      .int32()
      .meta({
        description: 'Client generated unique id to link request with response (like json rpc)',
      })
      .exactOptional(),
    op: z.string().meta({ description: 'The operation type' }).exactOptional(),
  })
  .meta({ ref: 'RequestMessage' })

export type RequestMessage = z.infer<typeof RequestMessageSchema>

export const AuthenticationMessageSchema = z
  .intersection(
    RequestMessageSchema,
    z.object({ appKey: z.string().exactOptional(), session: z.string().exactOptional() }),
  )
  .meta({ ref: 'AuthenticationMessage' })

export type AuthenticationMessage = z.infer<typeof AuthenticationMessageSchema>

export const HeartbeatMessageSchema = z
  .intersection(RequestMessageSchema, z.object({}))
  .meta({ ref: 'HeartbeatMessage' })

export type HeartbeatMessage = z.infer<typeof HeartbeatMessageSchema>

export const MarketDataFilterSchema = z
  .object({
    fields: z
      .array(
        z.enum([
          'EX_BEST_OFFERS_DISP',
          'EX_BEST_OFFERS',
          'EX_ALL_OFFERS',
          'EX_TRADED',
          'EX_TRADED_VOL',
          'EX_LTP',
          'EX_MARKET_DEF',
          'SP_TRADED',
          'SP_PROJECTED',
        ]),
      )
      .exactOptional(),
    ladderLevels: z.int32().exactOptional(),
  })
  .meta({ ref: 'MarketDataFilter' })

export type MarketDataFilter = z.infer<typeof MarketDataFilterSchema>

export const MarketFilterSchema = z
  .object({
    bettingTypes: z
      .array(
        z.enum([
          'ODDS',
          'LINE',
          'RANGE',
          'ASIAN_HANDICAP_DOUBLE_LINE',
          'ASIAN_HANDICAP_SINGLE_LINE',
        ]),
      )
      .exactOptional(),
    bspMarket: z.boolean().exactOptional(),
    countryCodes: z.array(z.string()).exactOptional(),
    eventIds: z.array(z.string()).exactOptional(),
    eventTypeIds: z.array(z.string()).exactOptional(),
    marketIds: z.array(z.string()).exactOptional(),
    marketTypes: z.array(z.string()).exactOptional(),
    raceTypes: z.array(z.string()).exactOptional(),
    turnInPlayEnabled: z.boolean().exactOptional(),
    venues: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'MarketFilter' })

export type MarketFilter = z.infer<typeof MarketFilterSchema>

export const MarketSubscriptionMessageSchema = z
  .intersection(
    RequestMessageSchema,
    z.object({
      clk: z
        .string()
        .meta({
          description:
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
        })
        .exactOptional(),
      conflateMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        })
        .exactOptional(),
      heartbeatMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        })
        .exactOptional(),
      initialClk: z
        .string()
        .meta({
          description:
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
        })
        .exactOptional(),
      marketDataFilter: MarketDataFilterSchema.exactOptional(),
      marketFilter: MarketFilterSchema.exactOptional(),
      segmentationEnabled: z
        .boolean()
        .meta({
          description:
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'MarketSubscriptionMessage' })

export type MarketSubscriptionMessage = z.infer<typeof MarketSubscriptionMessageSchema>

export const OrderFilterSchema = z
  .object({
    accountIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
      })
      .exactOptional(),
    customerStrategyRefs: z
      .array(z.string())
      .meta({
        description:
          'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
      })
      .exactOptional(),
    includeOverallPosition: z
      .boolean()
      .meta({
        description:
          'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
      })
      .exactOptional(),
    partitionMatchedByStrategyRef: z
      .boolean()
      .meta({
        description:
          'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OrderFilter' })

export type OrderFilter = z.infer<typeof OrderFilterSchema>

export const OrderSubscriptionMessageSchema = z
  .intersection(
    RequestMessageSchema,
    z.object({
      clk: z
        .string()
        .meta({
          description:
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
        })
        .exactOptional(),
      conflateMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        })
        .exactOptional(),
      heartbeatMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        })
        .exactOptional(),
      initialClk: z
        .string()
        .meta({
          description:
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
        })
        .exactOptional(),
      orderFilter: OrderFilterSchema.exactOptional(),
      segmentationEnabled: z
        .boolean()
        .meta({
          description:
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OrderSubscriptionMessage' })

export type OrderSubscriptionMessage = z.infer<typeof OrderSubscriptionMessageSchema>

export const AllRequestTypesExampleSchema = z
  .object({
    authentication: AuthenticationMessageSchema.exactOptional(),
    heartbeat: HeartbeatMessageSchema.exactOptional(),
    marketSubscription: MarketSubscriptionMessageSchema.exactOptional(),
    opTypes: z
      .enum(['heartbeat', 'authentication', 'marketSubscription', 'orderSubscription'])
      .exactOptional(),
    orderSubscriptionMessage: OrderSubscriptionMessageSchema.exactOptional(),
  })
  .meta({ ref: 'AllRequestTypesExample' })

export type AllRequestTypesExample = z.infer<typeof AllRequestTypesExampleSchema>

export const ResponseMessageSchema = z
  .object({
    id: z
      .int32()
      .meta({
        description: 'Client generated unique id to link request with response (like json rpc)',
      })
      .exactOptional(),
    op: z.string().meta({ description: 'The operation type' }).exactOptional(),
  })
  .meta({ ref: 'ResponseMessage' })

export type ResponseMessage = z.infer<typeof ResponseMessageSchema>

export const ConnectionMessageSchema = z
  .intersection(
    ResponseMessageSchema,
    z.object({
      connectionId: z.string().meta({ description: 'The connection id' }).exactOptional(),
    }),
  )
  .meta({ ref: 'ConnectionMessage' })

export type ConnectionMessage = z.infer<typeof ConnectionMessageSchema>

export const KeyLineSelectionSchema = z
  .object({
    hc: z.number().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'KeyLineSelection' })

export type KeyLineSelection = z.infer<typeof KeyLineSelectionSchema>

export const KeyLineDefinitionSchema = z
  .object({ kl: z.array(KeyLineSelectionSchema).exactOptional() })
  .meta({ ref: 'KeyLineDefinition' })

export type KeyLineDefinition = z.infer<typeof KeyLineDefinitionSchema>

export const PriceLadderDefinitionSchema = z
  .object({ type: z.enum(['CLASSIC', 'FINEST', 'LINE_RANGE']).exactOptional() })
  .meta({ ref: 'PriceLadderDefinition' })

export type PriceLadderDefinition = z.infer<typeof PriceLadderDefinitionSchema>

export const RunnerDefinitionSchema = z
  .object({
    adjustmentFactor: z.number().exactOptional(),
    bsp: z.number().exactOptional(),
    hc: z
      .number()
      .meta({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Selection Id - the id of the runner (selection)' })
      .exactOptional(),
    removalDate: z.iso.datetime({ offset: true }).exactOptional(),
    sortPriority: z.int32().exactOptional(),
    status: z
      .enum(['ACTIVE', 'WINNER', 'LOSER', 'REMOVED', 'REMOVED_VACANT', 'HIDDEN', 'PLACED'])
      .exactOptional(),
  })
  .meta({ ref: 'RunnerDefinition' })

export type RunnerDefinition = z.infer<typeof RunnerDefinitionSchema>

export const MarketDefinitionSchema = z
  .object({
    betDelay: z.int32().exactOptional(),
    bettingType: z
      .enum(['ODDS', 'LINE', 'RANGE', 'ASIAN_HANDICAP_DOUBLE_LINE', 'ASIAN_HANDICAP_SINGLE_LINE'])
      .exactOptional(),
    bspMarket: z.boolean().exactOptional(),
    bspReconciled: z.boolean().exactOptional(),
    complete: z.boolean().exactOptional(),
    countryCode: z.string().exactOptional(),
    crossMatching: z.boolean().exactOptional(),
    discountAllowed: z.boolean().exactOptional(),
    eachWayDivisor: z.number().exactOptional(),
    eventId: z.string().exactOptional(),
    eventTypeId: z
      .string()
      .meta({ description: 'The Event Type the market is contained within.' })
      .exactOptional(),
    inPlay: z.boolean().exactOptional(),
    keyLineDefinition: KeyLineDefinitionSchema.exactOptional(),
    lineInterval: z
      .number()
      .meta({
        description:
          'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
      })
      .exactOptional(),
    lineMaxUnit: z
      .number()
      .meta({
        description:
          'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
      })
      .exactOptional(),
    lineMinUnit: z
      .number()
      .meta({
        description:
          'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
      })
      .exactOptional(),
    marketBaseRate: z.number().exactOptional(),
    marketTime: z.iso.datetime({ offset: true }).exactOptional(),
    marketType: z.string().exactOptional(),
    numberOfActiveRunners: z.int32().exactOptional(),
    numberOfWinners: z.int32().exactOptional(),
    openDate: z.iso.datetime({ offset: true }).exactOptional(),
    persistenceEnabled: z.boolean().exactOptional(),
    priceLadderDefinition: PriceLadderDefinitionSchema.exactOptional(),
    raceType: z.string().exactOptional(),
    regulators: z.array(z.string()).meta({ description: 'The market regulators.' }).exactOptional(),
    runners: z.array(RunnerDefinitionSchema).exactOptional(),
    runnersVoidable: z.boolean().exactOptional(),
    settledTime: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.enum(['INACTIVE', 'OPEN', 'SUSPENDED', 'CLOSED']).exactOptional(),
    suspendTime: z.iso.datetime({ offset: true }).exactOptional(),
    timezone: z.string().exactOptional(),
    turnInPlayEnabled: z.boolean().exactOptional(),
    venue: z.string().exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'MarketDefinition' })

export type MarketDefinition = z.infer<typeof MarketDefinitionSchema>

export const RunnerChangeSchema = z
  .object({
    atb: z
      .array(z.array(z.number()))
      .meta({
        description: 'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
      })
      .exactOptional(),
    atl: z
      .array(z.array(z.number()))
      .meta({
        description: 'Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)',
      })
      .exactOptional(),
    batb: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      })
      .exactOptional(),
    batl: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      })
      .exactOptional(),
    bdatb: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      })
      .exactOptional(),
    bdatl: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      })
      .exactOptional(),
    hc: z
      .number()
      .meta({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Selection Id - the id of the runner (selection)' })
      .exactOptional(),
    ltp: z
      .number()
      .meta({ description: 'Last Traded Price - The last traded price (or null if un-changed)' })
      .exactOptional(),
    spb: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
      })
      .exactOptional(),
    spf: z
      .number()
      .meta({ description: 'Starting Price Far - The far starting price (or null if un-changed)' })
      .exactOptional(),
    spl: z
      .array(z.array(z.number()))
      .meta({
        description: 'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
      })
      .exactOptional(),
    spn: z
      .number()
      .meta({ description: 'Starting Price Near - The far starting price (or null if un-changed)' })
      .exactOptional(),
    trd: z
      .array(z.array(z.number()))
      .meta({ description: 'Traded - PriceVol tuple delta of price changes (0 vol is remove)' })
      .exactOptional(),
    tv: z
      .number()
      .meta({ description: 'The total amount matched. This value is truncated at 2dp.' })
      .exactOptional(),
  })
  .meta({ ref: 'RunnerChange' })

export type RunnerChange = z.infer<typeof RunnerChangeSchema>

export const MarketChangeSchema = z
  .object({
    con: z
      .boolean()
      .meta({
        description:
          'Conflated - have more than a single change been combined (or null if not conflated)',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Market Id - the id of the market' }).exactOptional(),
    img: z
      .boolean()
      .meta({
        description:
          'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
      })
      .exactOptional(),
    marketDefinition: MarketDefinitionSchema.exactOptional(),
    rc: z
      .array(RunnerChangeSchema)
      .meta({
        description: 'Runner Changes - a list of changes to runners (or null if un-changed)',
      })
      .exactOptional(),
    tv: z
      .number()
      .meta({
        description:
          'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MarketChange' })

export type MarketChange = z.infer<typeof MarketChangeSchema>

export const MarketChangeMessageSchema = z
  .intersection(
    ResponseMessageSchema,
    z.object({
      clk: z
        .string()
        .meta({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        })
        .exactOptional(),
      conflateMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        })
        .exactOptional(),
      ct: z
        .enum(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT'])
        .meta({
          description:
            'Change Type - set to indicate the type of change - if null this is a delta)',
        })
        .exactOptional(),
      heartbeatMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        })
        .exactOptional(),
      initialClk: z
        .string()
        .meta({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        })
        .exactOptional(),
      mc: z
        .array(MarketChangeSchema)
        .meta({
          description: 'MarketChanges - the modifications to markets (will be null on a heartbeat',
        })
        .exactOptional(),
      pt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        })
        .exactOptional(),
      segmentType: z
        .enum(['SEG_START', 'SEG', 'SEG_END'])
        .meta({
          description:
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        })
        .exactOptional(),
      status: z
        .int32()
        .meta({
          description:
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'MarketChangeMessage' })

export type MarketChangeMessage = z.infer<typeof MarketChangeMessageSchema>

export const StrategyMatchChangeSchema = z
  .object({
    mb: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
      })
      .exactOptional(),
    ml: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StrategyMatchChange' })

export type StrategyMatchChange = z.infer<typeof StrategyMatchChangeSchema>

export const OrderSchema = z
  .object({
    avp: z
      .number()
      .meta({
        description:
          'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
      })
      .exactOptional(),
    bsp: z
      .number()
      .meta({
        description:
          'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
      })
      .exactOptional(),
    cd: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Bet Id - the id of the order' }).exactOptional(),
    ld: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Lapsed Date - the date the order was lapsed (null if the order is not lapsed)',
      })
      .exactOptional(),
    lsrc: z
      .string()
      .meta({
        description:
          'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
      })
      .exactOptional(),
    md: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Matched Date - the date the order was matched (null if the order is not matched)',
      })
      .exactOptional(),
    ot: z
      .enum(['L', 'LOC', 'MOC'])
      .meta({
        description:
          'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
      })
      .exactOptional(),
    p: z
      .number()
      .meta({
        description:
          'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
      })
      .exactOptional(),
    pd: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Placed Date - the date the order was placed' })
      .exactOptional(),
    pt: z
      .enum(['L', 'P', 'MOC'])
      .meta({
        description:
          'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
      })
      .exactOptional(),
    rac: z
      .string()
      .meta({ description: 'Regulator Auth Code - the auth code returned by the regulator' })
      .exactOptional(),
    rc: z
      .string()
      .meta({ description: 'Regulator Code - the regulator of the order' })
      .exactOptional(),
    rfo: z
      .string()
      .meta({
        description:
          "Order Reference - the customer's order reference for this order (empty string if one was not set)",
      })
      .exactOptional(),
    rfs: z
      .string()
      .meta({
        description:
          "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
      })
      .exactOptional(),
    s: z
      .number()
      .meta({ description: 'Size - the original placed size of the order' })
      .exactOptional(),
    sc: z
      .number()
      .meta({ description: 'Size Cancelled - the amount of the order that has been cancelled' })
      .exactOptional(),
    side: z
      .enum(['B', 'L'])
      .meta({
        description:
          "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
      })
      .exactOptional(),
    sl: z
      .number()
      .meta({ description: 'Size Lapsed - the amount of the order that has been lapsed' })
      .exactOptional(),
    sm: z
      .number()
      .meta({ description: 'Size Matched - the amount of the order that has been matched' })
      .exactOptional(),
    sr: z
      .number()
      .meta({ description: 'Size Remaining - the amount of the order that is remaining unmatched' })
      .exactOptional(),
    status: z
      .enum(['E', 'EC'])
      .meta({
        description: 'Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)',
      })
      .exactOptional(),
    sv: z
      .number()
      .meta({ description: 'Size Voided - the amount of the order that has been voided' })
      .exactOptional(),
  })
  .meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const OrderRunnerChangeSchema = z
  .object({
    fullImage: z.boolean().exactOptional(),
    hc: z
      .number()
      .meta({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Selection Id - the id of the runner (selection)' })
      .exactOptional(),
    mb: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
      })
      .exactOptional(),
    ml: z
      .array(z.array(z.number()))
      .meta({
        description:
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
      })
      .exactOptional(),
    smc: z
      .record(z.string(), StrategyMatchChangeSchema)
      .meta({
        description:
          'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
      })
      .exactOptional(),
    uo: z
      .array(OrderSchema)
      .meta({
        description:
          'Unmatched Orders - orders on this runner (selection) that are not fully matched',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OrderRunnerChange' })

export type OrderRunnerChange = z.infer<typeof OrderRunnerChangeSchema>

export const OrderMarketChangeSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    closed: z.boolean().exactOptional(),
    fullImage: z.boolean().exactOptional(),
    id: z
      .string()
      .meta({ description: 'Market Id - the id of the market the order is on' })
      .exactOptional(),
    orc: z
      .array(OrderRunnerChangeSchema)
      .meta({ description: 'Order Changes - a list of changes to orders on a selection' })
      .exactOptional(),
  })
  .meta({ ref: 'OrderMarketChange' })

export type OrderMarketChange = z.infer<typeof OrderMarketChangeSchema>

export const OrderChangeMessageSchema = z
  .intersection(
    ResponseMessageSchema,
    z.object({
      clk: z
        .string()
        .meta({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        })
        .exactOptional(),
      conflateMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        })
        .exactOptional(),
      ct: z
        .enum(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT'])
        .meta({
          description:
            'Change Type - set to indicate the type of change - if null this is a delta)',
        })
        .exactOptional(),
      heartbeatMs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        })
        .exactOptional(),
      initialClk: z
        .string()
        .meta({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        })
        .exactOptional(),
      oc: z
        .array(OrderMarketChangeSchema)
        .meta({
          description:
            "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
        })
        .exactOptional(),
      pt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        })
        .exactOptional(),
      segmentType: z
        .enum(['SEG_START', 'SEG', 'SEG_END'])
        .meta({
          description:
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        })
        .exactOptional(),
      status: z
        .int32()
        .meta({
          description:
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OrderChangeMessage' })

export type OrderChangeMessage = z.infer<typeof OrderChangeMessageSchema>

export const StatusMessageSchema = z
  .intersection(
    ResponseMessageSchema,
    z.object({
      connectionClosed: z
        .boolean()
        .meta({ description: 'Is the connection now closed' })
        .exactOptional(),
      connectionId: z.string().meta({ description: 'The connection id' }).exactOptional(),
      connectionsAvailable: z
        .int32()
        .meta({
          description:
            'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
        })
        .exactOptional(),
      errorCode: z
        .enum([
          'NO_APP_KEY',
          'INVALID_APP_KEY',
          'NO_SESSION',
          'INVALID_SESSION_INFORMATION',
          'NOT_AUTHORIZED',
          'INVALID_INPUT',
          'INVALID_CLOCK',
          'UNEXPECTED_ERROR',
          'TIMEOUT',
          'SUBSCRIPTION_LIMIT_EXCEEDED',
          'INVALID_REQUEST',
          'CONNECTION_FAILED',
          'MAX_CONNECTION_LIMIT_EXCEEDED',
          'TOO_MANY_REQUESTS',
        ])
        .meta({ description: 'The type of error in case of a failure' })
        .exactOptional(),
      errorMessage: z
        .string()
        .meta({ description: 'Additional message in case of a failure' })
        .exactOptional(),
      statusCode: z
        .enum(['SUCCESS', 'FAILURE'])
        .meta({ description: 'The status of the last request' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'StatusMessage' })

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const AllResponseTypesExampleSchema = z
  .object({
    connection: ConnectionMessageSchema.exactOptional(),
    marketChangeMessage: MarketChangeMessageSchema.exactOptional(),
    opTypes: z.enum(['connection', 'status', 'mcm', 'ocm']).exactOptional(),
    orderChangeMessage: OrderChangeMessageSchema.exactOptional(),
    status: StatusMessageSchema.exactOptional(),
  })
  .meta({ ref: 'AllResponseTypesExample' })

export type AllResponseTypesExample = z.infer<typeof AllResponseTypesExampleSchema>
