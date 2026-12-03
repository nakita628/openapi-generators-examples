import * as v from 'valibot'

export const RequestMessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Client generated unique id to link request with response (like json rpc)'),
      ),
      op: v.pipe(v.string(), v.description('The operation type')),
    }),
  ),
  v.metadata({ ref: 'RequestMessage' }),
)

export type RequestMessage = v.InferOutput<typeof RequestMessageSchema>

export const AuthenticationMessageSchema = v.pipe(
  v.intersect([
    RequestMessageSchema,
    v.partial(v.object({ appKey: v.string(), session: v.string() })),
  ]),
  v.metadata({ ref: 'AuthenticationMessage' }),
)

export type AuthenticationMessage = v.InferOutput<typeof AuthenticationMessageSchema>

export const HeartbeatMessageSchema = v.pipe(
  v.intersect([RequestMessageSchema, v.object({})]),
  v.metadata({ ref: 'HeartbeatMessage' }),
)

export type HeartbeatMessage = v.InferOutput<typeof HeartbeatMessageSchema>

export const MarketDataFilterSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.array(
        v.picklist([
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
      ),
      ladderLevels: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketDataFilter' }),
)

export type MarketDataFilter = v.InferOutput<typeof MarketDataFilterSchema>

export const MarketFilterSchema = v.pipe(
  v.partial(
    v.object({
      bettingTypes: v.array(
        v.picklist([
          'ODDS',
          'LINE',
          'RANGE',
          'ASIAN_HANDICAP_DOUBLE_LINE',
          'ASIAN_HANDICAP_SINGLE_LINE',
        ]),
      ),
      bspMarket: v.boolean(),
      countryCodes: v.array(v.string()),
      eventIds: v.array(v.string()),
      eventTypeIds: v.array(v.string()),
      marketIds: v.array(v.string()),
      marketTypes: v.array(v.string()),
      raceTypes: v.array(v.string()),
      turnInPlayEnabled: v.boolean(),
      venues: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'MarketFilter' }),
)

export type MarketFilter = v.InferOutput<typeof MarketFilterSchema>

export const MarketSubscriptionMessageSchema = v.pipe(
  v.intersect([
    RequestMessageSchema,
    v.partial(
      v.object({
        clk: v.pipe(
          v.string(),
          v.description(
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
          ),
        ),
        conflateMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
          ),
        ),
        heartbeatMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
          ),
        ),
        initialClk: v.pipe(
          v.string(),
          v.description(
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
          ),
        ),
        marketDataFilter: MarketDataFilterSchema,
        marketFilter: MarketFilterSchema,
        segmentationEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'MarketSubscriptionMessage' }),
)

export type MarketSubscriptionMessage = v.InferOutput<typeof MarketSubscriptionMessageSchema>

export const OrderFilterSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
        ),
      ),
      customerStrategyRefs: v.pipe(
        v.array(v.string()),
        v.description(
          'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
        ),
      ),
      includeOverallPosition: v.pipe(
        v.boolean(),
        v.description(
          'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
        ),
      ),
      partitionMatchedByStrategyRef: v.pipe(
        v.boolean(),
        v.description(
          'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderFilter' }),
)

export type OrderFilter = v.InferOutput<typeof OrderFilterSchema>

export const OrderSubscriptionMessageSchema = v.pipe(
  v.intersect([
    RequestMessageSchema,
    v.partial(
      v.object({
        clk: v.pipe(
          v.string(),
          v.description(
            'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
          ),
        ),
        conflateMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
          ),
        ),
        heartbeatMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
          ),
        ),
        initialClk: v.pipe(
          v.string(),
          v.description(
            'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
          ),
        ),
        orderFilter: OrderFilterSchema,
        segmentationEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OrderSubscriptionMessage' }),
)

export type OrderSubscriptionMessage = v.InferOutput<typeof OrderSubscriptionMessageSchema>

export const AllRequestTypesExampleSchema = v.pipe(
  v.partial(
    v.object({
      authentication: AuthenticationMessageSchema,
      heartbeat: HeartbeatMessageSchema,
      marketSubscription: MarketSubscriptionMessageSchema,
      opTypes: v.picklist([
        'heartbeat',
        'authentication',
        'marketSubscription',
        'orderSubscription',
      ]),
      orderSubscriptionMessage: OrderSubscriptionMessageSchema,
    }),
  ),
  v.metadata({ ref: 'AllRequestTypesExample' }),
)

export type AllRequestTypesExample = v.InferOutput<typeof AllRequestTypesExampleSchema>

export const ResponseMessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Client generated unique id to link request with response (like json rpc)'),
      ),
      op: v.pipe(v.string(), v.description('The operation type')),
    }),
  ),
  v.metadata({ ref: 'ResponseMessage' }),
)

export type ResponseMessage = v.InferOutput<typeof ResponseMessageSchema>

export const ConnectionMessageSchema = v.pipe(
  v.intersect([
    ResponseMessageSchema,
    v.partial(v.object({ connectionId: v.pipe(v.string(), v.description('The connection id')) })),
  ]),
  v.metadata({ ref: 'ConnectionMessage' }),
)

export type ConnectionMessage = v.InferOutput<typeof ConnectionMessageSchema>

export const KeyLineSelectionSchema = v.pipe(
  v.partial(
    v.object({
      hc: v.number(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'KeyLineSelection' }),
)

export type KeyLineSelection = v.InferOutput<typeof KeyLineSelectionSchema>

export const KeyLineDefinitionSchema = v.pipe(
  v.partial(v.object({ kl: v.array(KeyLineSelectionSchema) })),
  v.metadata({ ref: 'KeyLineDefinition' }),
)

export type KeyLineDefinition = v.InferOutput<typeof KeyLineDefinitionSchema>

export const PriceLadderDefinitionSchema = v.pipe(
  v.partial(v.object({ type: v.picklist(['CLASSIC', 'FINEST', 'LINE_RANGE']) })),
  v.metadata({ ref: 'PriceLadderDefinition' }),
)

export type PriceLadderDefinition = v.InferOutput<typeof PriceLadderDefinitionSchema>

export const RunnerDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      adjustmentFactor: v.number(),
      bsp: v.number(),
      hc: v.pipe(
        v.number(),
        v.description('Handicap - the handicap of the runner (selection) (null if not applicable)'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Selection Id - the id of the runner (selection)'),
      ),
      removalDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      sortPriority: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      status: v.picklist([
        'ACTIVE',
        'WINNER',
        'LOSER',
        'REMOVED',
        'REMOVED_VACANT',
        'HIDDEN',
        'PLACED',
      ]),
    }),
  ),
  v.metadata({ ref: 'RunnerDefinition' }),
)

export type RunnerDefinition = v.InferOutput<typeof RunnerDefinitionSchema>

export const MarketDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      betDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bettingType: v.picklist([
        'ODDS',
        'LINE',
        'RANGE',
        'ASIAN_HANDICAP_DOUBLE_LINE',
        'ASIAN_HANDICAP_SINGLE_LINE',
      ]),
      bspMarket: v.boolean(),
      bspReconciled: v.boolean(),
      complete: v.boolean(),
      countryCode: v.string(),
      crossMatching: v.boolean(),
      discountAllowed: v.boolean(),
      eachWayDivisor: v.number(),
      eventId: v.string(),
      eventTypeId: v.pipe(
        v.string(),
        v.description('The Event Type the market is contained within.'),
      ),
      inPlay: v.boolean(),
      keyLineDefinition: KeyLineDefinitionSchema,
      lineInterval: v.pipe(
        v.number(),
        v.description(
          'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
        ),
      ),
      lineMaxUnit: v.pipe(
        v.number(),
        v.description(
          'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
        ),
      ),
      lineMinUnit: v.pipe(
        v.number(),
        v.description(
          'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
        ),
      ),
      marketBaseRate: v.number(),
      marketTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      marketType: v.string(),
      numberOfActiveRunners: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      numberOfWinners: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      openDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      persistenceEnabled: v.boolean(),
      priceLadderDefinition: PriceLadderDefinitionSchema,
      raceType: v.string(),
      regulators: v.pipe(v.array(v.string()), v.description('The market regulators.')),
      runners: v.array(RunnerDefinitionSchema),
      runnersVoidable: v.boolean(),
      settledTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.picklist(['INACTIVE', 'OPEN', 'SUSPENDED', 'CLOSED']),
      suspendTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      timezone: v.string(),
      turnInPlayEnabled: v.boolean(),
      venue: v.string(),
      version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketDefinition' }),
)

export type MarketDefinition = v.InferOutput<typeof MarketDefinitionSchema>

export const RunnerChangeSchema = v.pipe(
  v.partial(
    v.object({
      atb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
        ),
      ),
      atl: v.pipe(
        v.array(v.array(v.number())),
        v.description('Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)'),
      ),
      batb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
        ),
      ),
      batl: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
        ),
      ),
      bdatb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
        ),
      ),
      bdatl: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
        ),
      ),
      hc: v.pipe(
        v.number(),
        v.description('Handicap - the handicap of the runner (selection) (null if not applicable)'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Selection Id - the id of the runner (selection)'),
      ),
      ltp: v.pipe(
        v.number(),
        v.description('Last Traded Price - The last traded price (or null if un-changed)'),
      ),
      spb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
        ),
      ),
      spf: v.pipe(
        v.number(),
        v.description('Starting Price Far - The far starting price (or null if un-changed)'),
      ),
      spl: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
        ),
      ),
      spn: v.pipe(
        v.number(),
        v.description('Starting Price Near - The far starting price (or null if un-changed)'),
      ),
      trd: v.pipe(
        v.array(v.array(v.number())),
        v.description('Traded - PriceVol tuple delta of price changes (0 vol is remove)'),
      ),
      tv: v.pipe(
        v.number(),
        v.description('The total amount matched. This value is truncated at 2dp.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RunnerChange' }),
)

export type RunnerChange = v.InferOutput<typeof RunnerChangeSchema>

export const MarketChangeSchema = v.pipe(
  v.partial(
    v.object({
      con: v.pipe(
        v.boolean(),
        v.description(
          'Conflated - have more than a single change been combined (or null if not conflated)',
        ),
      ),
      id: v.pipe(v.string(), v.description('Market Id - the id of the market')),
      img: v.pipe(
        v.boolean(),
        v.description(
          'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
        ),
      ),
      marketDefinition: MarketDefinitionSchema,
      rc: v.pipe(
        v.array(RunnerChangeSchema),
        v.description('Runner Changes - a list of changes to runners (or null if un-changed)'),
      ),
      tv: v.pipe(
        v.number(),
        v.description(
          'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketChange' }),
)

export type MarketChange = v.InferOutput<typeof MarketChangeSchema>

export const MarketChangeMessageSchema = v.pipe(
  v.intersect([
    ResponseMessageSchema,
    v.partial(
      v.object({
        clk: v.pipe(
          v.string(),
          v.description(
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
          ),
        ),
        conflateMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
          ),
        ),
        ct: v.pipe(
          v.picklist(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT']),
          v.description(
            'Change Type - set to indicate the type of change - if null this is a delta)',
          ),
        ),
        heartbeatMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
          ),
        ),
        initialClk: v.pipe(
          v.string(),
          v.description(
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
          ),
        ),
        mc: v.pipe(
          v.array(MarketChangeSchema),
          v.description(
            'MarketChanges - the modifications to markets (will be null on a heartbeat',
          ),
        ),
        pt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Publish Time (in millis since epoch) that the changes were generated'),
        ),
        segmentType: v.pipe(
          v.picklist(['SEG_START', 'SEG', 'SEG_END']),
          v.description(
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'MarketChangeMessage' }),
)

export type MarketChangeMessage = v.InferOutput<typeof MarketChangeMessageSchema>

export const StrategyMatchChangeSchema = v.pipe(
  v.partial(
    v.object({
      mb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
        ),
      ),
      ml: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'StrategyMatchChange' }),
)

export type StrategyMatchChange = v.InferOutput<typeof StrategyMatchChangeSchema>

export const OrderSchema = v.pipe(
  v.partial(
    v.object({
      avp: v.pipe(
        v.number(),
        v.description(
          'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
        ),
      ),
      bsp: v.pipe(
        v.number(),
        v.description(
          'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
        ),
      ),
      cd: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
        ),
      ),
      id: v.pipe(v.string(), v.description('Bet Id - the id of the order')),
      ld: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Lapsed Date - the date the order was lapsed (null if the order is not lapsed)',
        ),
      ),
      lsrc: v.pipe(
        v.string(),
        v.description(
          'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
        ),
      ),
      md: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Matched Date - the date the order was matched (null if the order is not matched)',
        ),
      ),
      ot: v.pipe(
        v.picklist(['L', 'LOC', 'MOC']),
        v.description(
          'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
        ),
      ),
      p: v.pipe(
        v.number(),
        v.description(
          'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
        ),
      ),
      pd: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Placed Date - the date the order was placed'),
      ),
      pt: v.pipe(
        v.picklist(['L', 'P', 'MOC']),
        v.description(
          'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
        ),
      ),
      rac: v.pipe(
        v.string(),
        v.description('Regulator Auth Code - the auth code returned by the regulator'),
      ),
      rc: v.pipe(v.string(), v.description('Regulator Code - the regulator of the order')),
      rfo: v.pipe(
        v.string(),
        v.description(
          "Order Reference - the customer's order reference for this order (empty string if one was not set)",
        ),
      ),
      rfs: v.pipe(
        v.string(),
        v.description(
          "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
        ),
      ),
      s: v.pipe(v.number(), v.description('Size - the original placed size of the order')),
      sc: v.pipe(
        v.number(),
        v.description('Size Cancelled - the amount of the order that has been cancelled'),
      ),
      side: v.pipe(
        v.picklist(['B', 'L']),
        v.description(
          "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
        ),
      ),
      sl: v.pipe(
        v.number(),
        v.description('Size Lapsed - the amount of the order that has been lapsed'),
      ),
      sm: v.pipe(
        v.number(),
        v.description('Size Matched - the amount of the order that has been matched'),
      ),
      sr: v.pipe(
        v.number(),
        v.description('Size Remaining - the amount of the order that is remaining unmatched'),
      ),
      status: v.pipe(
        v.picklist(['E', 'EC']),
        v.description('Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)'),
      ),
      sv: v.pipe(
        v.number(),
        v.description('Size Voided - the amount of the order that has been voided'),
      ),
    }),
  ),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderRunnerChangeSchema = v.pipe(
  v.partial(
    v.object({
      fullImage: v.boolean(),
      hc: v.pipe(
        v.number(),
        v.description('Handicap - the handicap of the runner (selection) (null if not applicable)'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Selection Id - the id of the runner (selection)'),
      ),
      mb: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
        ),
      ),
      ml: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
        ),
      ),
      smc: v.pipe(
        v.record(v.string(), StrategyMatchChangeSchema),
        v.description(
          'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
        ),
      ),
      uo: v.pipe(
        v.array(OrderSchema),
        v.description(
          'Unmatched Orders - orders on this runner (selection) that are not fully matched',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderRunnerChange' }),
)

export type OrderRunnerChange = v.InferOutput<typeof OrderRunnerChangeSchema>

export const OrderMarketChangeSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      closed: v.boolean(),
      fullImage: v.boolean(),
      id: v.pipe(v.string(), v.description('Market Id - the id of the market the order is on')),
      orc: v.pipe(
        v.array(OrderRunnerChangeSchema),
        v.description('Order Changes - a list of changes to orders on a selection'),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderMarketChange' }),
)

export type OrderMarketChange = v.InferOutput<typeof OrderMarketChangeSchema>

export const OrderChangeMessageSchema = v.pipe(
  v.intersect([
    ResponseMessageSchema,
    v.partial(
      v.object({
        clk: v.pipe(
          v.string(),
          v.description(
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
          ),
        ),
        conflateMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
          ),
        ),
        ct: v.pipe(
          v.picklist(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT']),
          v.description(
            'Change Type - set to indicate the type of change - if null this is a delta)',
          ),
        ),
        heartbeatMs: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
          ),
        ),
        initialClk: v.pipe(
          v.string(),
          v.description(
            'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
          ),
        ),
        oc: v.pipe(
          v.array(OrderMarketChangeSchema),
          v.description(
            "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
          ),
        ),
        pt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Publish Time (in millis since epoch) that the changes were generated'),
        ),
        segmentType: v.pipe(
          v.picklist(['SEG_START', 'SEG', 'SEG_END']),
          v.description(
            'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OrderChangeMessage' }),
)

export type OrderChangeMessage = v.InferOutput<typeof OrderChangeMessageSchema>

export const StatusMessageSchema = v.pipe(
  v.intersect([
    ResponseMessageSchema,
    v.partial(
      v.object({
        connectionClosed: v.pipe(v.boolean(), v.description('Is the connection now closed')),
        connectionId: v.pipe(v.string(), v.description('The connection id')),
        connectionsAvailable: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
          ),
        ),
        errorCode: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of error in case of a failure'),
        ),
        errorMessage: v.pipe(v.string(), v.description('Additional message in case of a failure')),
        statusCode: v.pipe(
          v.picklist(['SUCCESS', 'FAILURE']),
          v.description('The status of the last request'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'StatusMessage' }),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const AllResponseTypesExampleSchema = v.pipe(
  v.partial(
    v.object({
      connection: ConnectionMessageSchema,
      marketChangeMessage: MarketChangeMessageSchema,
      opTypes: v.picklist(['connection', 'status', 'mcm', 'ocm']),
      orderChangeMessage: OrderChangeMessageSchema,
      status: StatusMessageSchema,
    }),
  ),
  v.metadata({ ref: 'AllResponseTypesExample' }),
)

export type AllResponseTypesExample = v.InferOutput<typeof AllResponseTypesExampleSchema>
