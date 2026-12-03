import { Type, type Static } from 'typebox'

export const RequestMessageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Client generated unique id to link request with response (like json rpc)',
      }),
    ),
    op: Type.Optional(Type.String({ description: 'The operation type' })),
  },
  { ref: 'RequestMessage' },
)

export type RequestMessage = Static<typeof RequestMessageSchema>

export const AuthenticationMessageSchema = Type.Intersect(
  [
    RequestMessageSchema,
    Type.Object({ appKey: Type.Optional(Type.String()), session: Type.Optional(Type.String()) }),
  ],
  { ref: 'AuthenticationMessage' },
)

export type AuthenticationMessage = Static<typeof AuthenticationMessageSchema>

export const HeartbeatMessageSchema = Type.Intersect([RequestMessageSchema, Type.Object({})], {
  ref: 'HeartbeatMessage',
})

export type HeartbeatMessage = Static<typeof HeartbeatMessageSchema>

export const MarketDataFilterSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EX_BEST_OFFERS_DISP'),
          Type.Literal('EX_BEST_OFFERS'),
          Type.Literal('EX_ALL_OFFERS'),
          Type.Literal('EX_TRADED'),
          Type.Literal('EX_TRADED_VOL'),
          Type.Literal('EX_LTP'),
          Type.Literal('EX_MARKET_DEF'),
          Type.Literal('SP_TRADED'),
          Type.Literal('SP_PROJECTED'),
        ]),
      ),
    ),
    ladderLevels: Type.Optional(Type.Integer()),
  },
  { ref: 'MarketDataFilter' },
)

export type MarketDataFilter = Static<typeof MarketDataFilterSchema>

export const MarketFilterSchema = Type.Object(
  {
    bettingTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ODDS'),
          Type.Literal('LINE'),
          Type.Literal('RANGE'),
          Type.Literal('ASIAN_HANDICAP_DOUBLE_LINE'),
          Type.Literal('ASIAN_HANDICAP_SINGLE_LINE'),
        ]),
      ),
    ),
    bspMarket: Type.Optional(Type.Boolean()),
    countryCodes: Type.Optional(Type.Array(Type.String())),
    eventIds: Type.Optional(Type.Array(Type.String())),
    eventTypeIds: Type.Optional(Type.Array(Type.String())),
    marketIds: Type.Optional(Type.Array(Type.String())),
    marketTypes: Type.Optional(Type.Array(Type.String())),
    raceTypes: Type.Optional(Type.Array(Type.String())),
    turnInPlayEnabled: Type.Optional(Type.Boolean()),
    venues: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'MarketFilter' },
)

export type MarketFilter = Static<typeof MarketFilterSchema>

export const MarketSubscriptionMessageSchema = Type.Intersect(
  [
    RequestMessageSchema,
    Type.Object({
      clk: Type.Optional(
        Type.String({
          description:
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
        }),
      ),
      conflateMs: Type.Optional(
        Type.Integer({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        }),
      ),
      heartbeatMs: Type.Optional(
        Type.Integer({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        }),
      ),
      initialClk: Type.Optional(
        Type.String({
          description:
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
        }),
      ),
      marketDataFilter: Type.Optional(MarketDataFilterSchema),
      marketFilter: Type.Optional(MarketFilterSchema),
      segmentationEnabled: Type.Optional(
        Type.Boolean({
          description:
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
        }),
      ),
    }),
  ],
  { ref: 'MarketSubscriptionMessage' },
)

export type MarketSubscriptionMessage = Static<typeof MarketSubscriptionMessageSchema>

export const OrderFilterSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
      }),
    ),
    customerStrategyRefs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
      }),
    ),
    includeOverallPosition: Type.Optional(
      Type.Boolean({
        description:
          'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
      }),
    ),
    partitionMatchedByStrategyRef: Type.Optional(
      Type.Boolean({
        description:
          'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
      }),
    ),
  },
  { ref: 'OrderFilter' },
)

export type OrderFilter = Static<typeof OrderFilterSchema>

export const OrderSubscriptionMessageSchema = Type.Intersect(
  [
    RequestMessageSchema,
    Type.Object({
      clk: Type.Optional(
        Type.String({
          description:
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
        }),
      ),
      conflateMs: Type.Optional(
        Type.Integer({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        }),
      ),
      heartbeatMs: Type.Optional(
        Type.Integer({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        }),
      ),
      initialClk: Type.Optional(
        Type.String({
          description:
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
        }),
      ),
      orderFilter: Type.Optional(OrderFilterSchema),
      segmentationEnabled: Type.Optional(
        Type.Boolean({
          description:
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
        }),
      ),
    }),
  ],
  { ref: 'OrderSubscriptionMessage' },
)

export type OrderSubscriptionMessage = Static<typeof OrderSubscriptionMessageSchema>

export const AllRequestTypesExampleSchema = Type.Object(
  {
    authentication: Type.Optional(AuthenticationMessageSchema),
    heartbeat: Type.Optional(HeartbeatMessageSchema),
    marketSubscription: Type.Optional(MarketSubscriptionMessageSchema),
    opTypes: Type.Optional(
      Type.Union([
        Type.Literal('heartbeat'),
        Type.Literal('authentication'),
        Type.Literal('marketSubscription'),
        Type.Literal('orderSubscription'),
      ]),
    ),
    orderSubscriptionMessage: Type.Optional(OrderSubscriptionMessageSchema),
  },
  { ref: 'AllRequestTypesExample' },
)

export type AllRequestTypesExample = Static<typeof AllRequestTypesExampleSchema>

export const ResponseMessageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Client generated unique id to link request with response (like json rpc)',
      }),
    ),
    op: Type.Optional(Type.String({ description: 'The operation type' })),
  },
  { ref: 'ResponseMessage' },
)

export type ResponseMessage = Static<typeof ResponseMessageSchema>

export const ConnectionMessageSchema = Type.Intersect(
  [
    ResponseMessageSchema,
    Type.Object({ connectionId: Type.Optional(Type.String({ description: 'The connection id' })) }),
  ],
  { ref: 'ConnectionMessage' },
)

export type ConnectionMessage = Static<typeof ConnectionMessageSchema>

export const KeyLineSelectionSchema = Type.Object(
  { hc: Type.Optional(Type.Number()), id: Type.Optional(Type.Integer()) },
  { ref: 'KeyLineSelection' },
)

export type KeyLineSelection = Static<typeof KeyLineSelectionSchema>

export const KeyLineDefinitionSchema = Type.Object(
  { kl: Type.Optional(Type.Array(KeyLineSelectionSchema)) },
  { ref: 'KeyLineDefinition' },
)

export type KeyLineDefinition = Static<typeof KeyLineDefinitionSchema>

export const PriceLadderDefinitionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('CLASSIC'), Type.Literal('FINEST'), Type.Literal('LINE_RANGE')]),
    ),
  },
  { ref: 'PriceLadderDefinition' },
)

export type PriceLadderDefinition = Static<typeof PriceLadderDefinitionSchema>

export const RunnerDefinitionSchema = Type.Object(
  {
    adjustmentFactor: Type.Optional(Type.Number()),
    bsp: Type.Optional(Type.Number()),
    hc: Type.Optional(
      Type.Number({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'Selection Id - the id of the runner (selection)' }),
    ),
    removalDate: Type.Optional(Type.String({ format: 'date-time' })),
    sortPriority: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('ACTIVE'),
        Type.Literal('WINNER'),
        Type.Literal('LOSER'),
        Type.Literal('REMOVED'),
        Type.Literal('REMOVED_VACANT'),
        Type.Literal('HIDDEN'),
        Type.Literal('PLACED'),
      ]),
    ),
  },
  { ref: 'RunnerDefinition' },
)

export type RunnerDefinition = Static<typeof RunnerDefinitionSchema>

export const MarketDefinitionSchema = Type.Object(
  {
    betDelay: Type.Optional(Type.Integer()),
    bettingType: Type.Optional(
      Type.Union([
        Type.Literal('ODDS'),
        Type.Literal('LINE'),
        Type.Literal('RANGE'),
        Type.Literal('ASIAN_HANDICAP_DOUBLE_LINE'),
        Type.Literal('ASIAN_HANDICAP_SINGLE_LINE'),
      ]),
    ),
    bspMarket: Type.Optional(Type.Boolean()),
    bspReconciled: Type.Optional(Type.Boolean()),
    complete: Type.Optional(Type.Boolean()),
    countryCode: Type.Optional(Type.String()),
    crossMatching: Type.Optional(Type.Boolean()),
    discountAllowed: Type.Optional(Type.Boolean()),
    eachWayDivisor: Type.Optional(Type.Number()),
    eventId: Type.Optional(Type.String()),
    eventTypeId: Type.Optional(
      Type.String({ description: 'The Event Type the market is contained within.' }),
    ),
    inPlay: Type.Optional(Type.Boolean()),
    keyLineDefinition: Type.Optional(KeyLineDefinitionSchema),
    lineInterval: Type.Optional(
      Type.Number({
        description:
          'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
      }),
    ),
    lineMaxUnit: Type.Optional(
      Type.Number({
        description:
          'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
      }),
    ),
    lineMinUnit: Type.Optional(
      Type.Number({
        description:
          'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
      }),
    ),
    marketBaseRate: Type.Optional(Type.Number()),
    marketTime: Type.Optional(Type.String({ format: 'date-time' })),
    marketType: Type.Optional(Type.String()),
    numberOfActiveRunners: Type.Optional(Type.Integer()),
    numberOfWinners: Type.Optional(Type.Integer()),
    openDate: Type.Optional(Type.String({ format: 'date-time' })),
    persistenceEnabled: Type.Optional(Type.Boolean()),
    priceLadderDefinition: Type.Optional(PriceLadderDefinitionSchema),
    raceType: Type.Optional(Type.String()),
    regulators: Type.Optional(Type.Array(Type.String(), { description: 'The market regulators.' })),
    runners: Type.Optional(Type.Array(RunnerDefinitionSchema)),
    runnersVoidable: Type.Optional(Type.Boolean()),
    settledTime: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('INACTIVE'),
        Type.Literal('OPEN'),
        Type.Literal('SUSPENDED'),
        Type.Literal('CLOSED'),
      ]),
    ),
    suspendTime: Type.Optional(Type.String({ format: 'date-time' })),
    timezone: Type.Optional(Type.String()),
    turnInPlayEnabled: Type.Optional(Type.Boolean()),
    venue: Type.Optional(Type.String()),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'MarketDefinition' },
)

export type MarketDefinition = Static<typeof MarketDefinitionSchema>

export const RunnerChangeSchema = Type.Object(
  {
    atb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description: 'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
      }),
    ),
    atl: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description: 'Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)',
      }),
    ),
    batb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      }),
    ),
    batl: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      }),
    ),
    bdatb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      }),
    ),
    bdatl: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
      }),
    ),
    hc: Type.Optional(
      Type.Number({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'Selection Id - the id of the runner (selection)' }),
    ),
    ltp: Type.Optional(
      Type.Number({
        description: 'Last Traded Price - The last traded price (or null if un-changed)',
      }),
    ),
    spb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
      }),
    ),
    spf: Type.Optional(
      Type.Number({
        description: 'Starting Price Far - The far starting price (or null if un-changed)',
      }),
    ),
    spl: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description: 'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
      }),
    ),
    spn: Type.Optional(
      Type.Number({
        description: 'Starting Price Near - The far starting price (or null if un-changed)',
      }),
    ),
    trd: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description: 'Traded - PriceVol tuple delta of price changes (0 vol is remove)',
      }),
    ),
    tv: Type.Optional(
      Type.Number({ description: 'The total amount matched. This value is truncated at 2dp.' }),
    ),
  },
  { ref: 'RunnerChange' },
)

export type RunnerChange = Static<typeof RunnerChangeSchema>

export const MarketChangeSchema = Type.Object(
  {
    con: Type.Optional(
      Type.Boolean({
        description:
          'Conflated - have more than a single change been combined (or null if not conflated)',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Market Id - the id of the market' })),
    img: Type.Optional(
      Type.Boolean({
        description:
          'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
      }),
    ),
    marketDefinition: Type.Optional(MarketDefinitionSchema),
    rc: Type.Optional(
      Type.Array(RunnerChangeSchema, {
        description: 'Runner Changes - a list of changes to runners (or null if un-changed)',
      }),
    ),
    tv: Type.Optional(
      Type.Number({
        description:
          'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
      }),
    ),
  },
  { ref: 'MarketChange' },
)

export type MarketChange = Static<typeof MarketChangeSchema>

export const MarketChangeMessageSchema = Type.Intersect(
  [
    ResponseMessageSchema,
    Type.Object({
      clk: Type.Optional(
        Type.String({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        }),
      ),
      conflateMs: Type.Optional(
        Type.Integer({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        }),
      ),
      ct: Type.Optional(
        Type.Union(
          [Type.Literal('SUB_IMAGE'), Type.Literal('RESUB_DELTA'), Type.Literal('HEARTBEAT')],
          {
            description:
              'Change Type - set to indicate the type of change - if null this is a delta)',
          },
        ),
      ),
      heartbeatMs: Type.Optional(
        Type.Integer({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        }),
      ),
      initialClk: Type.Optional(
        Type.String({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        }),
      ),
      mc: Type.Optional(
        Type.Array(MarketChangeSchema, {
          description: 'MarketChanges - the modifications to markets (will be null on a heartbeat',
        }),
      ),
      pt: Type.Optional(
        Type.Integer({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        }),
      ),
      segmentType: Type.Optional(
        Type.Union([Type.Literal('SEG_START'), Type.Literal('SEG'), Type.Literal('SEG_END')], {
          description:
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        }),
      ),
      status: Type.Optional(
        Type.Integer({
          description:
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
        }),
      ),
    }),
  ],
  { ref: 'MarketChangeMessage' },
)

export type MarketChangeMessage = Static<typeof MarketChangeMessageSchema>

export const StrategyMatchChangeSchema = Type.Object(
  {
    mb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
      }),
    ),
    ml: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
      }),
    ),
  },
  { ref: 'StrategyMatchChange' },
)

export type StrategyMatchChange = Static<typeof StrategyMatchChangeSchema>

export const OrderSchema = Type.Object(
  {
    avp: Type.Optional(
      Type.Number({
        description:
          'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
      }),
    ),
    bsp: Type.Optional(
      Type.Number({
        description:
          'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
      }),
    ),
    cd: Type.Optional(
      Type.Integer({
        description:
          'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Bet Id - the id of the order' })),
    ld: Type.Optional(
      Type.Integer({
        description:
          'Lapsed Date - the date the order was lapsed (null if the order is not lapsed)',
      }),
    ),
    lsrc: Type.Optional(
      Type.String({
        description:
          'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
      }),
    ),
    md: Type.Optional(
      Type.Integer({
        description:
          'Matched Date - the date the order was matched (null if the order is not matched)',
      }),
    ),
    ot: Type.Optional(
      Type.Union([Type.Literal('L'), Type.Literal('LOC'), Type.Literal('MOC')], {
        description:
          'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
      }),
    ),
    p: Type.Optional(
      Type.Number({
        description:
          'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
      }),
    ),
    pd: Type.Optional(Type.Integer({ description: 'Placed Date - the date the order was placed' })),
    pt: Type.Optional(
      Type.Union([Type.Literal('L'), Type.Literal('P'), Type.Literal('MOC')], {
        description:
          'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
      }),
    ),
    rac: Type.Optional(
      Type.String({ description: 'Regulator Auth Code - the auth code returned by the regulator' }),
    ),
    rc: Type.Optional(Type.String({ description: 'Regulator Code - the regulator of the order' })),
    rfo: Type.Optional(
      Type.String({
        description:
          "Order Reference - the customer's order reference for this order (empty string if one was not set)",
      }),
    ),
    rfs: Type.Optional(
      Type.String({
        description:
          "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
      }),
    ),
    s: Type.Optional(Type.Number({ description: 'Size - the original placed size of the order' })),
    sc: Type.Optional(
      Type.Number({
        description: 'Size Cancelled - the amount of the order that has been cancelled',
      }),
    ),
    side: Type.Optional(
      Type.Union([Type.Literal('B'), Type.Literal('L')], {
        description:
          "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
      }),
    ),
    sl: Type.Optional(
      Type.Number({ description: 'Size Lapsed - the amount of the order that has been lapsed' }),
    ),
    sm: Type.Optional(
      Type.Number({ description: 'Size Matched - the amount of the order that has been matched' }),
    ),
    sr: Type.Optional(
      Type.Number({
        description: 'Size Remaining - the amount of the order that is remaining unmatched',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('E'), Type.Literal('EC')], {
        description: 'Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)',
      }),
    ),
    sv: Type.Optional(
      Type.Number({ description: 'Size Voided - the amount of the order that has been voided' }),
    ),
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const OrderRunnerChangeSchema = Type.Object(
  {
    fullImage: Type.Optional(Type.Boolean()),
    hc: Type.Optional(
      Type.Number({
        description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'Selection Id - the id of the runner (selection)' }),
    ),
    mb: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
      }),
    ),
    ml: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
      }),
    ),
    smc: Type.Optional(
      Type.Record(Type.String(), StrategyMatchChangeSchema, {
        description:
          'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
      }),
    ),
    uo: Type.Optional(
      Type.Array(OrderSchema, {
        description:
          'Unmatched Orders - orders on this runner (selection) that are not fully matched',
      }),
    ),
  },
  { ref: 'OrderRunnerChange' },
)

export type OrderRunnerChange = Static<typeof OrderRunnerChangeSchema>

export const OrderMarketChangeSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Integer()),
    closed: Type.Optional(Type.Boolean()),
    fullImage: Type.Optional(Type.Boolean()),
    id: Type.Optional(
      Type.String({ description: 'Market Id - the id of the market the order is on' }),
    ),
    orc: Type.Optional(
      Type.Array(OrderRunnerChangeSchema, {
        description: 'Order Changes - a list of changes to orders on a selection',
      }),
    ),
  },
  { ref: 'OrderMarketChange' },
)

export type OrderMarketChange = Static<typeof OrderMarketChangeSchema>

export const OrderChangeMessageSchema = Type.Intersect(
  [
    ResponseMessageSchema,
    Type.Object({
      clk: Type.Optional(
        Type.String({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        }),
      ),
      conflateMs: Type.Optional(
        Type.Integer({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        }),
      ),
      ct: Type.Optional(
        Type.Union(
          [Type.Literal('SUB_IMAGE'), Type.Literal('RESUB_DELTA'), Type.Literal('HEARTBEAT')],
          {
            description:
              'Change Type - set to indicate the type of change - if null this is a delta)',
          },
        ),
      ),
      heartbeatMs: Type.Optional(
        Type.Integer({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        }),
      ),
      initialClk: Type.Optional(
        Type.String({
          description:
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
        }),
      ),
      oc: Type.Optional(
        Type.Array(OrderMarketChangeSchema, {
          description:
            "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
        }),
      ),
      pt: Type.Optional(
        Type.Integer({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        }),
      ),
      segmentType: Type.Optional(
        Type.Union([Type.Literal('SEG_START'), Type.Literal('SEG'), Type.Literal('SEG_END')], {
          description:
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
        }),
      ),
      status: Type.Optional(
        Type.Integer({
          description:
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
        }),
      ),
    }),
  ],
  { ref: 'OrderChangeMessage' },
)

export type OrderChangeMessage = Static<typeof OrderChangeMessageSchema>

export const StatusMessageSchema = Type.Intersect(
  [
    ResponseMessageSchema,
    Type.Object({
      connectionClosed: Type.Optional(
        Type.Boolean({ description: 'Is the connection now closed' }),
      ),
      connectionId: Type.Optional(Type.String({ description: 'The connection id' })),
      connectionsAvailable: Type.Optional(
        Type.Integer({
          description:
            'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
        }),
      ),
      errorCode: Type.Optional(
        Type.Union(
          [
            Type.Literal('NO_APP_KEY'),
            Type.Literal('INVALID_APP_KEY'),
            Type.Literal('NO_SESSION'),
            Type.Literal('INVALID_SESSION_INFORMATION'),
            Type.Literal('NOT_AUTHORIZED'),
            Type.Literal('INVALID_INPUT'),
            Type.Literal('INVALID_CLOCK'),
            Type.Literal('UNEXPECTED_ERROR'),
            Type.Literal('TIMEOUT'),
            Type.Literal('SUBSCRIPTION_LIMIT_EXCEEDED'),
            Type.Literal('INVALID_REQUEST'),
            Type.Literal('CONNECTION_FAILED'),
            Type.Literal('MAX_CONNECTION_LIMIT_EXCEEDED'),
            Type.Literal('TOO_MANY_REQUESTS'),
          ],
          { description: 'The type of error in case of a failure' },
        ),
      ),
      errorMessage: Type.Optional(
        Type.String({ description: 'Additional message in case of a failure' }),
      ),
      statusCode: Type.Optional(
        Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')], {
          description: 'The status of the last request',
        }),
      ),
    }),
  ],
  { ref: 'StatusMessage' },
)

export type StatusMessage = Static<typeof StatusMessageSchema>

export const AllResponseTypesExampleSchema = Type.Object(
  {
    connection: Type.Optional(ConnectionMessageSchema),
    marketChangeMessage: Type.Optional(MarketChangeMessageSchema),
    opTypes: Type.Optional(
      Type.Union([
        Type.Literal('connection'),
        Type.Literal('status'),
        Type.Literal('mcm'),
        Type.Literal('ocm'),
      ]),
    ),
    orderChangeMessage: Type.Optional(OrderChangeMessageSchema),
    status: Type.Optional(StatusMessageSchema),
  },
  { ref: 'AllResponseTypesExample' },
)

export type AllResponseTypesExample = Static<typeof AllResponseTypesExampleSchema>
