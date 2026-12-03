import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RequestMessageSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Client generated unique id to link request with response (like json rpc)',
  ),
  'op?': type('string').describe('The operation type'),
}).configure({ ref: 'RequestMessage' })

export type RequestMessage = typeof RequestMessageSchema.infer

export const AuthenticationMessageSchema = type(RequestMessageSchema)
  .and(type({ 'appKey?': 'string', 'session?': 'string' }))
  .configure({ ref: 'AuthenticationMessage' })

export type AuthenticationMessage = typeof AuthenticationMessageSchema.infer

export const HeartbeatMessageSchema = type(RequestMessageSchema)
  .and(type({}))
  .configure({ ref: 'HeartbeatMessage' })

export type HeartbeatMessage = typeof HeartbeatMessageSchema.infer

export const MarketDataFilterSchema = type({
  'fields?': type(
    "'EX_BEST_OFFERS_DISP' | 'EX_BEST_OFFERS' | 'EX_ALL_OFFERS' | 'EX_TRADED' | 'EX_TRADED_VOL' | 'EX_LTP' | 'EX_MARKET_DEF' | 'SP_TRADED' | 'SP_PROJECTED'",
  ).array(),
  'ladderLevels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'MarketDataFilter' })

export type MarketDataFilter = typeof MarketDataFilterSchema.infer

export const MarketFilterSchema = type({
  'bettingTypes?': type(
    "'ODDS' | 'LINE' | 'RANGE' | 'ASIAN_HANDICAP_DOUBLE_LINE' | 'ASIAN_HANDICAP_SINGLE_LINE'",
  ).array(),
  'bspMarket?': 'boolean',
  'countryCodes?': 'string[]',
  'eventIds?': 'string[]',
  'eventTypeIds?': 'string[]',
  'marketIds?': 'string[]',
  'marketTypes?': 'string[]',
  'raceTypes?': 'string[]',
  'turnInPlayEnabled?': 'boolean',
  'venues?': 'string[]',
}).configure({ ref: 'MarketFilter' })

export type MarketFilter = typeof MarketFilterSchema.infer

export const MarketSubscriptionMessageSchema = type(RequestMessageSchema)
  .and(
    type({
      'clk?': type('string').describe(
        'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      ),
      'conflateMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        ),
      'heartbeatMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        ),
      'initialClk?': type('string').describe(
        'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      ),
      'marketDataFilter?': MarketDataFilterSchema,
      'marketFilter?': MarketFilterSchema,
      'segmentationEnabled?': type('boolean').describe(
        'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      ),
    }),
  )
  .configure({ ref: 'MarketSubscriptionMessage' })

export type MarketSubscriptionMessage = typeof MarketSubscriptionMessageSchema.infer

export const OrderFilterSchema = type({
  'accountIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
    ),
  'customerStrategyRefs?': type('string[]').describe(
    'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
  ),
  'includeOverallPosition?': type('boolean').describe(
    'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
  ),
  'partitionMatchedByStrategyRef?': type('boolean').describe(
    'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
  ),
}).configure({ ref: 'OrderFilter' })

export type OrderFilter = typeof OrderFilterSchema.infer

export const OrderSubscriptionMessageSchema = type(RequestMessageSchema)
  .and(
    type({
      'clk?': type('string').describe(
        'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      ),
      'conflateMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        ),
      'heartbeatMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        ),
      'initialClk?': type('string').describe(
        'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      ),
      'orderFilter?': OrderFilterSchema,
      'segmentationEnabled?': type('boolean').describe(
        'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      ),
    }),
  )
  .configure({ ref: 'OrderSubscriptionMessage' })

export type OrderSubscriptionMessage = typeof OrderSubscriptionMessageSchema.infer

export const AllRequestTypesExampleSchema = type({
  'authentication?': AuthenticationMessageSchema,
  'heartbeat?': HeartbeatMessageSchema,
  'marketSubscription?': MarketSubscriptionMessageSchema,
  'opTypes?': "'heartbeat' | 'authentication' | 'marketSubscription' | 'orderSubscription'",
  'orderSubscriptionMessage?': OrderSubscriptionMessageSchema,
}).configure({ ref: 'AllRequestTypesExample' })

export type AllRequestTypesExample = typeof AllRequestTypesExampleSchema.infer

export const ResponseMessageSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Client generated unique id to link request with response (like json rpc)',
  ),
  'op?': type('string').describe('The operation type'),
}).configure({ ref: 'ResponseMessage' })

export type ResponseMessage = typeof ResponseMessageSchema.infer

export const ConnectionMessageSchema = type(ResponseMessageSchema)
  .and(type({ 'connectionId?': type('string').describe('The connection id') }))
  .configure({ ref: 'ConnectionMessage' })

export type ConnectionMessage = typeof ConnectionMessageSchema.infer

export const KeyLineSelectionSchema = type({
  'hc?': 'number',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'KeyLineSelection' })

export type KeyLineSelection = typeof KeyLineSelectionSchema.infer

export const KeyLineDefinitionSchema = type({
  'kl?': type(KeyLineSelectionSchema).array(),
}).configure({ ref: 'KeyLineDefinition' })

export type KeyLineDefinition = typeof KeyLineDefinitionSchema.infer

export const PriceLadderDefinitionSchema = type({
  'type?': "'CLASSIC' | 'FINEST' | 'LINE_RANGE'",
}).configure({ ref: 'PriceLadderDefinition' })

export type PriceLadderDefinition = typeof PriceLadderDefinitionSchema.infer

export const RunnerDefinitionSchema = type({
  'adjustmentFactor?': 'number',
  'bsp?': 'number',
  'hc?': type('number').describe(
    'Handicap - the handicap of the runner (selection) (null if not applicable)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Selection Id - the id of the runner (selection)'),
  'removalDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sortPriority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': "'ACTIVE' | 'WINNER' | 'LOSER' | 'REMOVED' | 'REMOVED_VACANT' | 'HIDDEN' | 'PLACED'",
}).configure({ ref: 'RunnerDefinition' })

export type RunnerDefinition = typeof RunnerDefinitionSchema.infer

export const MarketDefinitionSchema = type({
  'betDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bettingType?':
    "'ODDS' | 'LINE' | 'RANGE' | 'ASIAN_HANDICAP_DOUBLE_LINE' | 'ASIAN_HANDICAP_SINGLE_LINE'",
  'bspMarket?': 'boolean',
  'bspReconciled?': 'boolean',
  'complete?': 'boolean',
  'countryCode?': 'string',
  'crossMatching?': 'boolean',
  'discountAllowed?': 'boolean',
  'eachWayDivisor?': 'number',
  'eventId?': 'string',
  'eventTypeId?': type('string').describe('The Event Type the market is contained within.'),
  'inPlay?': 'boolean',
  'keyLineDefinition?': KeyLineDefinitionSchema,
  'lineInterval?': type('number').describe(
    'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
  ),
  'lineMaxUnit?': type('number').describe(
    'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
  ),
  'lineMinUnit?': type('number').describe(
    'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
  ),
  'marketBaseRate?': 'number',
  'marketTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'marketType?': 'string',
  'numberOfActiveRunners?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfWinners?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'openDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'persistenceEnabled?': 'boolean',
  'priceLadderDefinition?': PriceLadderDefinitionSchema,
  'raceType?': 'string',
  'regulators?': type('string[]').describe('The market regulators.'),
  'runners?': type(RunnerDefinitionSchema).array(),
  'runnersVoidable?': 'boolean',
  'settledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'INACTIVE' | 'OPEN' | 'SUSPENDED' | 'CLOSED'",
  'suspendTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'timezone?': 'string',
  'turnInPlayEnabled?': 'boolean',
  'venue?': 'string',
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'MarketDefinition' })

export type MarketDefinition = typeof MarketDefinitionSchema.infer

export const RunnerChangeSchema = type({
  'atb?': type('number[][]').describe(
    'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
  ),
  'atl?': type('number[][]').describe(
    'Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)',
  ),
  'batb?': type('number[][]').describe(
    'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
  ),
  'batl?': type('number[][]').describe(
    'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
  ),
  'bdatb?': type('number[][]').describe(
    'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
  ),
  'bdatl?': type('number[][]').describe(
    'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
  ),
  'hc?': type('number').describe(
    'Handicap - the handicap of the runner (selection) (null if not applicable)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Selection Id - the id of the runner (selection)'),
  'ltp?': type('number').describe(
    'Last Traded Price - The last traded price (or null if un-changed)',
  ),
  'spb?': type('number[][]').describe(
    'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
  ),
  'spf?': type('number').describe(
    'Starting Price Far - The far starting price (or null if un-changed)',
  ),
  'spl?': type('number[][]').describe(
    'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
  ),
  'spn?': type('number').describe(
    'Starting Price Near - The far starting price (or null if un-changed)',
  ),
  'trd?': type('number[][]').describe(
    'Traded - PriceVol tuple delta of price changes (0 vol is remove)',
  ),
  'tv?': type('number').describe('The total amount matched. This value is truncated at 2dp.'),
}).configure({ ref: 'RunnerChange' })

export type RunnerChange = typeof RunnerChangeSchema.infer

export const MarketChangeSchema = type({
  'con?': type('boolean').describe(
    'Conflated - have more than a single change been combined (or null if not conflated)',
  ),
  'id?': type('string').describe('Market Id - the id of the market'),
  'img?': type('boolean').describe(
    'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
  ),
  'marketDefinition?': MarketDefinitionSchema,
  'rc?': type(RunnerChangeSchema)
    .array()
    .describe('Runner Changes - a list of changes to runners (or null if un-changed)'),
  'tv?': type('number').describe(
    'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
  ),
}).configure({ ref: 'MarketChange' })

export type MarketChange = typeof MarketChangeSchema.infer

export const MarketChangeMessageSchema = type(ResponseMessageSchema)
  .and(
    type({
      'clk?': type('string').describe(
        'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      ),
      'conflateMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        ),
      'ct?': type("'SUB_IMAGE' | 'RESUB_DELTA' | 'HEARTBEAT'").describe(
        'Change Type - set to indicate the type of change - if null this is a delta)',
      ),
      'heartbeatMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        ),
      'initialClk?': type('string').describe(
        'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      ),
      'mc?': type(MarketChangeSchema)
        .array()
        .describe('MarketChanges - the modifications to markets (will be null on a heartbeat'),
      'pt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Publish Time (in millis since epoch) that the changes were generated'),
      'segmentType?': type("'SEG_START' | 'SEG' | 'SEG_END'").describe(
        'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
      ),
      'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      ),
    }),
  )
  .configure({ ref: 'MarketChangeMessage' })

export type MarketChangeMessage = typeof MarketChangeMessageSchema.infer

export const StrategyMatchChangeSchema = type({
  'mb?': type('number[][]').describe(
    'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
  ),
  'ml?': type('number[][]').describe(
    'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
  ),
}).configure({ ref: 'StrategyMatchChange' })

export type StrategyMatchChange = typeof StrategyMatchChangeSchema.infer

export const OrderSchema = type({
  'avp?': type('number').describe(
    'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
  ),
  'bsp?': type('number').describe(
    'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
  ),
  'cd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
    ),
  'id?': type('string').describe('Bet Id - the id of the order'),
  'ld?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Lapsed Date - the date the order was lapsed (null if the order is not lapsed)'),
  'lsrc?': type('string').describe(
    'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
  ),
  'md?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Matched Date - the date the order was matched (null if the order is not matched)'),
  'ot?': type("'L' | 'LOC' | 'MOC'").describe(
    'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
  ),
  'p?': type('number').describe(
    'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
  ),
  'pd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Placed Date - the date the order was placed'),
  'pt?': type("'L' | 'P' | 'MOC'").describe(
    'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
  ),
  'rac?': type('string').describe('Regulator Auth Code - the auth code returned by the regulator'),
  'rc?': type('string').describe('Regulator Code - the regulator of the order'),
  'rfo?': type('string').describe(
    "Order Reference - the customer's order reference for this order (empty string if one was not set)",
  ),
  'rfs?': type('string').describe(
    "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
  ),
  's?': type('number').describe('Size - the original placed size of the order'),
  'sc?': type('number').describe(
    'Size Cancelled - the amount of the order that has been cancelled',
  ),
  'side?': type("'B' | 'L'").describe(
    "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
  ),
  'sl?': type('number').describe('Size Lapsed - the amount of the order that has been lapsed'),
  'sm?': type('number').describe('Size Matched - the amount of the order that has been matched'),
  'sr?': type('number').describe(
    'Size Remaining - the amount of the order that is remaining unmatched',
  ),
  'status?': type("'E' | 'EC'").describe(
    'Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)',
  ),
  'sv?': type('number').describe('Size Voided - the amount of the order that has been voided'),
}).configure({ ref: 'Order' })

export type Order = typeof OrderSchema.infer

export const OrderRunnerChangeSchema = type({
  'fullImage?': 'boolean',
  'hc?': type('number').describe(
    'Handicap - the handicap of the runner (selection) (null if not applicable)',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Selection Id - the id of the runner (selection)'),
  'mb?': type('number[][]').describe(
    'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
  ),
  'ml?': type('number[][]').describe(
    'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
  ),
  'smc?': type({ '[string]': StrategyMatchChangeSchema }).describe(
    'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
  ),
  'uo?': type(OrderSchema)
    .array()
    .describe('Unmatched Orders - orders on this runner (selection) that are not fully matched'),
}).configure({ ref: 'OrderRunnerChange' })

export type OrderRunnerChange = typeof OrderRunnerChangeSchema.infer

export const OrderMarketChangeSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'closed?': 'boolean',
  'fullImage?': 'boolean',
  'id?': type('string').describe('Market Id - the id of the market the order is on'),
  'orc?': type(OrderRunnerChangeSchema)
    .array()
    .describe('Order Changes - a list of changes to orders on a selection'),
}).configure({ ref: 'OrderMarketChange' })

export type OrderMarketChange = typeof OrderMarketChangeSchema.infer

export const OrderChangeMessageSchema = type(ResponseMessageSchema)
  .and(
    type({
      'clk?': type('string').describe(
        'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      ),
      'conflateMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        ),
      'ct?': type("'SUB_IMAGE' | 'RESUB_DELTA' | 'HEARTBEAT'").describe(
        'Change Type - set to indicate the type of change - if null this is a delta)',
      ),
      'heartbeatMs?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        ),
      'initialClk?': type('string').describe(
        'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      ),
      'oc?': type(OrderMarketChangeSchema)
        .array()
        .describe(
          "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
        ),
      'pt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Publish Time (in millis since epoch) that the changes were generated'),
      'segmentType?': type("'SEG_START' | 'SEG' | 'SEG_END'").describe(
        'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
      ),
      'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      ),
    }),
  )
  .configure({ ref: 'OrderChangeMessage' })

export type OrderChangeMessage = typeof OrderChangeMessageSchema.infer

export const StatusMessageSchema = type(ResponseMessageSchema)
  .and(
    type({
      'connectionClosed?': type('boolean').describe('Is the connection now closed'),
      'connectionId?': type('string').describe('The connection id'),
      'connectionsAvailable?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
      ),
      'errorCode?': type(
        "'NO_APP_KEY' | 'INVALID_APP_KEY' | 'NO_SESSION' | 'INVALID_SESSION_INFORMATION' | 'NOT_AUTHORIZED' | 'INVALID_INPUT' | 'INVALID_CLOCK' | 'UNEXPECTED_ERROR' | 'TIMEOUT' | 'SUBSCRIPTION_LIMIT_EXCEEDED' | 'INVALID_REQUEST' | 'CONNECTION_FAILED' | 'MAX_CONNECTION_LIMIT_EXCEEDED' | 'TOO_MANY_REQUESTS'",
      ).describe('The type of error in case of a failure'),
      'errorMessage?': type('string').describe('Additional message in case of a failure'),
      'statusCode?': type("'SUCCESS' | 'FAILURE'").describe('The status of the last request'),
    }),
  )
  .configure({ ref: 'StatusMessage' })

export type StatusMessage = typeof StatusMessageSchema.infer

export const AllResponseTypesExampleSchema = type({
  'connection?': ConnectionMessageSchema,
  'marketChangeMessage?': MarketChangeMessageSchema,
  'opTypes?': "'connection' | 'status' | 'mcm' | 'ocm'",
  'orderChangeMessage?': OrderChangeMessageSchema,
  'status?': StatusMessageSchema,
}).configure({ ref: 'AllResponseTypesExample' })

export type AllResponseTypesExample = typeof AllResponseTypesExampleSchema.infer
