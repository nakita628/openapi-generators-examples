import { t } from 'elysia'

export const RequestMessageSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client generated unique id to link request with response (like json rpc)',
    }),
  ),
  op: t.Optional(t.String({ description: 'The operation type' })),
})

export const AuthenticationMessageSchema = t.Intersect([
  RequestMessageSchema,
  t.Object({ appKey: t.Optional(t.String()), session: t.Optional(t.String()) }),
])

export const HeartbeatMessageSchema = t.Intersect([RequestMessageSchema, t.Object({})])

export const MarketDataFilterSchema = t.Object({
  fields: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'EX_BEST_OFFERS_DISP',
          'EX_BEST_OFFERS',
          'EX_ALL_OFFERS',
          'EX_TRADED',
          'EX_TRADED_VOL',
          'EX_LTP',
          'EX_MARKET_DEF',
          'SP_TRADED',
          'SP_PROJECTED',
        ],
        { default: undefined },
      ),
    ),
  ),
  ladderLevels: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const MarketFilterSchema = t.Object({
  bettingTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        ['ODDS', 'LINE', 'RANGE', 'ASIAN_HANDICAP_DOUBLE_LINE', 'ASIAN_HANDICAP_SINGLE_LINE'],
        { default: undefined },
      ),
    ),
  ),
  bspMarket: t.Optional(t.Boolean()),
  countryCodes: t.Optional(t.Array(t.String())),
  eventIds: t.Optional(t.Array(t.String())),
  eventTypeIds: t.Optional(t.Array(t.String())),
  marketIds: t.Optional(t.Array(t.String())),
  marketTypes: t.Optional(t.Array(t.String())),
  raceTypes: t.Optional(t.Array(t.String())),
  turnInPlayEnabled: t.Optional(t.Boolean()),
  venues: t.Optional(t.Array(t.String())),
})

export const MarketSubscriptionMessageSchema = t.Intersect([
  RequestMessageSchema,
  t.Object({
    clk: t.Optional(
      t.String({
        description:
          'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    conflateMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
      }),
    ),
    heartbeatMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
      }),
    ),
    initialClk: t.Optional(
      t.String({
        description:
          'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    marketDataFilter: t.Optional(MarketDataFilterSchema),
    marketFilter: t.Optional(MarketFilterSchema),
    segmentationEnabled: t.Optional(
      t.Boolean({
        description:
          'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      }),
    ),
  }),
])

export const OrderFilterSchema = t.Object({
  accountIds: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
    }),
  ),
  customerStrategyRefs: t.Optional(
    t.Array(t.String(), {
      description:
        'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
    }),
  ),
  includeOverallPosition: t.Optional(
    t.Boolean({
      description:
        'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
    }),
  ),
  partitionMatchedByStrategyRef: t.Optional(
    t.Boolean({
      description:
        'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
    }),
  ),
})

export const OrderSubscriptionMessageSchema = t.Intersect([
  RequestMessageSchema,
  t.Object({
    clk: t.Optional(
      t.String({
        description:
          'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    conflateMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
      }),
    ),
    heartbeatMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
      }),
    ),
    initialClk: t.Optional(
      t.String({
        description:
          'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    orderFilter: t.Optional(OrderFilterSchema),
    segmentationEnabled: t.Optional(
      t.Boolean({
        description:
          'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      }),
    ),
  }),
])

export const AllRequestTypesExampleSchema = t.Object({
  authentication: t.Optional(AuthenticationMessageSchema),
  heartbeat: t.Optional(HeartbeatMessageSchema),
  marketSubscription: t.Optional(MarketSubscriptionMessageSchema),
  opTypes: t.Optional(
    t.UnionEnum(['heartbeat', 'authentication', 'marketSubscription', 'orderSubscription'], {
      default: undefined,
    }),
  ),
  orderSubscriptionMessage: t.Optional(OrderSubscriptionMessageSchema),
})

export const ResponseMessageSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client generated unique id to link request with response (like json rpc)',
    }),
  ),
  op: t.Optional(t.String({ description: 'The operation type' })),
})

export const ConnectionMessageSchema = t.Intersect([
  ResponseMessageSchema,
  t.Object({ connectionId: t.Optional(t.String({ description: 'The connection id' })) }),
])

export const KeyLineSelectionSchema = t.Object({
  hc: t.Optional(t.Number({ format: 'double' })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const KeyLineDefinitionSchema = t.Object({ kl: t.Optional(t.Array(KeyLineSelectionSchema)) })

export const PriceLadderDefinitionSchema = t.Object({
  type: t.Optional(t.UnionEnum(['CLASSIC', 'FINEST', 'LINE_RANGE'], { default: undefined })),
})

export const RunnerDefinitionSchema = t.Object({
  adjustmentFactor: t.Optional(t.Number({ format: 'double' })),
  bsp: t.Optional(t.Number({ format: 'double' })),
  hc: t.Optional(
    t.Number({
      format: 'double',
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Selection Id - the id of the runner (selection)',
    }),
  ),
  removalDate: t.Optional(t.Date()),
  sortPriority: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  status: t.Optional(
    t.UnionEnum(['ACTIVE', 'WINNER', 'LOSER', 'REMOVED', 'REMOVED_VACANT', 'HIDDEN', 'PLACED'], {
      default: undefined,
    }),
  ),
})

export const MarketDefinitionSchema = t.Object({
  betDelay: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  bettingType: t.Optional(
    t.UnionEnum(
      ['ODDS', 'LINE', 'RANGE', 'ASIAN_HANDICAP_DOUBLE_LINE', 'ASIAN_HANDICAP_SINGLE_LINE'],
      { default: undefined },
    ),
  ),
  bspMarket: t.Optional(t.Boolean()),
  bspReconciled: t.Optional(t.Boolean()),
  complete: t.Optional(t.Boolean()),
  countryCode: t.Optional(t.String()),
  crossMatching: t.Optional(t.Boolean()),
  discountAllowed: t.Optional(t.Boolean()),
  eachWayDivisor: t.Optional(t.Number({ format: 'double' })),
  eventId: t.Optional(t.String()),
  eventTypeId: t.Optional(
    t.String({ description: 'The Event Type the market is contained within.' }),
  ),
  inPlay: t.Optional(t.Boolean()),
  keyLineDefinition: t.Optional(KeyLineDefinitionSchema),
  lineInterval: t.Optional(
    t.Number({
      format: 'double',
      description:
        'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
    }),
  ),
  lineMaxUnit: t.Optional(
    t.Number({
      format: 'double',
      description:
        'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
    }),
  ),
  lineMinUnit: t.Optional(
    t.Number({
      format: 'double',
      description:
        'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
    }),
  ),
  marketBaseRate: t.Optional(t.Number({ format: 'double' })),
  marketTime: t.Optional(t.Date()),
  marketType: t.Optional(t.String()),
  numberOfActiveRunners: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  numberOfWinners: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  openDate: t.Optional(t.Date()),
  persistenceEnabled: t.Optional(t.Boolean()),
  priceLadderDefinition: t.Optional(PriceLadderDefinitionSchema),
  raceType: t.Optional(t.String()),
  regulators: t.Optional(t.Array(t.String(), { description: 'The market regulators.' })),
  runners: t.Optional(t.Array(RunnerDefinitionSchema)),
  runnersVoidable: t.Optional(t.Boolean()),
  settledTime: t.Optional(t.Date()),
  status: t.Optional(
    t.UnionEnum(['INACTIVE', 'OPEN', 'SUSPENDED', 'CLOSED'], { default: undefined }),
  ),
  suspendTime: t.Optional(t.Date()),
  timezone: t.Optional(t.String()),
  turnInPlayEnabled: t.Optional(t.Boolean()),
  venue: t.Optional(t.String()),
  version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RunnerChangeSchema = t.Object({
  atb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description: 'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  atl: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description: 'Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  batb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  batl: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  bdatb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  bdatl: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  hc: t.Optional(
    t.Number({
      format: 'double',
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Selection Id - the id of the runner (selection)',
    }),
  ),
  ltp: t.Optional(
    t.Number({
      format: 'double',
      description: 'Last Traded Price - The last traded price (or null if un-changed)',
    }),
  ),
  spb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description: 'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  spf: t.Optional(
    t.Number({
      format: 'double',
      description: 'Starting Price Far - The far starting price (or null if un-changed)',
    }),
  ),
  spl: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description: 'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  spn: t.Optional(
    t.Number({
      format: 'double',
      description: 'Starting Price Near - The far starting price (or null if un-changed)',
    }),
  ),
  trd: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description: 'Traded - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  tv: t.Optional(
    t.Number({
      format: 'double',
      description: 'The total amount matched. This value is truncated at 2dp.',
    }),
  ),
})

export const MarketChangeSchema = t.Object({
  con: t.Optional(
    t.Boolean({
      description:
        'Conflated - have more than a single change been combined (or null if not conflated)',
    }),
  ),
  id: t.Optional(t.String({ description: 'Market Id - the id of the market' })),
  img: t.Optional(
    t.Boolean({
      description:
        'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
    }),
  ),
  marketDefinition: t.Optional(MarketDefinitionSchema),
  rc: t.Optional(
    t.Array(RunnerChangeSchema, {
      description: 'Runner Changes - a list of changes to runners (or null if un-changed)',
    }),
  ),
  tv: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
    }),
  ),
})

export const MarketChangeMessageSchema = t.Intersect([
  ResponseMessageSchema,
  t.Object({
    clk: t.Optional(
      t.String({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    conflateMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
      }),
    ),
    ct: t.Optional(
      t.UnionEnum(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT'], {
        description: 'Change Type - set to indicate the type of change - if null this is a delta)',
        default: undefined,
      }),
    ),
    heartbeatMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
      }),
    ),
    initialClk: t.Optional(
      t.String({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    mc: t.Optional(
      t.Array(MarketChangeSchema, {
        description: 'MarketChanges - the modifications to markets (will be null on a heartbeat',
      }),
    ),
    pt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Publish Time (in millis since epoch) that the changes were generated',
      }),
    ),
    segmentType: t.Optional(
      t.UnionEnum(['SEG_START', 'SEG', 'SEG_END'], {
        description:
          'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      }),
    ),
  }),
])

export const StrategyMatchChangeSchema = t.Object({
  mb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
    }),
  ),
  ml: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
    }),
  ),
})

export const OrderSchema = t.Object({
  avp: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
    }),
  ),
  bsp: t.Optional(
    t.Number({
      format: 'double',
      description:
        'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
    }),
  ),
  cd: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
    }),
  ),
  id: t.Optional(t.String({ description: 'Bet Id - the id of the order' })),
  ld: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Lapsed Date - the date the order was lapsed (null if the order is not lapsed)',
    }),
  ),
  lsrc: t.Optional(
    t.String({
      description:
        'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
    }),
  ),
  md: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Matched Date - the date the order was matched (null if the order is not matched)',
    }),
  ),
  ot: t.Optional(
    t.UnionEnum(['L', 'LOC', 'MOC'], {
      description:
        'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
      default: undefined,
    }),
  ),
  p: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
    }),
  ),
  pd: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Placed Date - the date the order was placed',
    }),
  ),
  pt: t.Optional(
    t.UnionEnum(['L', 'P', 'MOC'], {
      description:
        'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
      default: undefined,
    }),
  ),
  rac: t.Optional(
    t.String({ description: 'Regulator Auth Code - the auth code returned by the regulator' }),
  ),
  rc: t.Optional(t.String({ description: 'Regulator Code - the regulator of the order' })),
  rfo: t.Optional(
    t.String({
      description:
        "Order Reference - the customer's order reference for this order (empty string if one was not set)",
    }),
  ),
  rfs: t.Optional(
    t.String({
      description:
        "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
    }),
  ),
  s: t.Optional(
    t.Number({ format: 'double', description: 'Size - the original placed size of the order' }),
  ),
  sc: t.Optional(
    t.Number({
      format: 'double',
      description: 'Size Cancelled - the amount of the order that has been cancelled',
    }),
  ),
  side: t.Optional(
    t.UnionEnum(['B', 'L'], {
      description:
        "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
      default: undefined,
    }),
  ),
  sl: t.Optional(
    t.Number({
      format: 'double',
      description: 'Size Lapsed - the amount of the order that has been lapsed',
    }),
  ),
  sm: t.Optional(
    t.Number({
      format: 'double',
      description: 'Size Matched - the amount of the order that has been matched',
    }),
  ),
  sr: t.Optional(
    t.Number({
      format: 'double',
      description: 'Size Remaining - the amount of the order that is remaining unmatched',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['E', 'EC'], {
      description: 'Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)',
      default: undefined,
    }),
  ),
  sv: t.Optional(
    t.Number({
      format: 'double',
      description: 'Size Voided - the amount of the order that has been voided',
    }),
  ),
})

export const OrderRunnerChangeSchema = t.Object({
  fullImage: t.Optional(t.Boolean()),
  hc: t.Optional(
    t.Number({
      format: 'double',
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Selection Id - the id of the runner (selection)',
    }),
  ),
  mb: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
    }),
  ),
  ml: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' })), {
      description:
        'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
    }),
  ),
  smc: t.Optional(
    t.Record(t.String(), StrategyMatchChangeSchema, {
      description:
        'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
    }),
  ),
  uo: t.Optional(
    t.Array(OrderSchema, {
      description:
        'Unmatched Orders - orders on this runner (selection) that are not fully matched',
    }),
  ),
})

export const OrderMarketChangeSchema = t.Object({
  accountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  closed: t.Optional(t.Boolean()),
  fullImage: t.Optional(t.Boolean()),
  id: t.Optional(t.String({ description: 'Market Id - the id of the market the order is on' })),
  orc: t.Optional(
    t.Array(OrderRunnerChangeSchema, {
      description: 'Order Changes - a list of changes to orders on a selection',
    }),
  ),
})

export const OrderChangeMessageSchema = t.Intersect([
  ResponseMessageSchema,
  t.Object({
    clk: t.Optional(
      t.String({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    conflateMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
      }),
    ),
    ct: t.Optional(
      t.UnionEnum(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT'], {
        description: 'Change Type - set to indicate the type of change - if null this is a delta)',
        default: undefined,
      }),
    ),
    heartbeatMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
      }),
    ),
    initialClk: t.Optional(
      t.String({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    oc: t.Optional(
      t.Array(OrderMarketChangeSchema, {
        description:
          "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
      }),
    ),
    pt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Publish Time (in millis since epoch) that the changes were generated',
      }),
    ),
    segmentType: t.Optional(
      t.UnionEnum(['SEG_START', 'SEG', 'SEG_END'], {
        description:
          'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      }),
    ),
  }),
])

export const StatusMessageSchema = t.Intersect([
  ResponseMessageSchema,
  t.Object({
    connectionClosed: t.Optional(t.Boolean({ description: 'Is the connection now closed' })),
    connectionId: t.Optional(t.String({ description: 'The connection id' })),
    connectionsAvailable: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
      }),
    ),
    errorCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of error in case of a failure', default: undefined },
      ),
    ),
    errorMessage: t.Optional(t.String({ description: 'Additional message in case of a failure' })),
    statusCode: t.Optional(
      t.UnionEnum(['SUCCESS', 'FAILURE'], {
        description: 'The status of the last request',
        default: undefined,
      }),
    ),
  }),
])

export const AllResponseTypesExampleSchema = t.Object({
  connection: t.Optional(ConnectionMessageSchema),
  marketChangeMessage: t.Optional(MarketChangeMessageSchema),
  opTypes: t.Optional(t.UnionEnum(['connection', 'status', 'mcm', 'ocm'], { default: undefined })),
  orderChangeMessage: t.Optional(OrderChangeMessageSchema),
  status: t.Optional(StatusMessageSchema),
})
