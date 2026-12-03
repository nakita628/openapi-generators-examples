import { Effect, Schema, SchemaTransformation } from 'effect'

export const RequestMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Client generated unique id to link request with response (like json rpc)',
    }),
  ),
  op: Schema.optionalKey(Schema.String.annotate({ description: 'The operation type' })),
}).annotate({ identifier: 'RequestMessage' })

export type RequestMessage = Schema.Schema.Type<typeof RequestMessageSchema>

export const AuthenticationMessageSchema = (() => {
  const M0 = RequestMessageSchema
  const M1 = Schema.Struct({
    appKey: Schema.optionalKey(Schema.String),
    session: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AuthenticationMessage' })

export type AuthenticationMessage = Schema.Schema.Type<typeof AuthenticationMessageSchema>

export const HeartbeatMessageSchema = (() => {
  const M0 = RequestMessageSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'HeartbeatMessage' })

export type HeartbeatMessage = Schema.Schema.Type<typeof HeartbeatMessageSchema>

export const MarketDataFilterSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
  ),
  ladderLevels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'MarketDataFilter' })

export type MarketDataFilter = Schema.Schema.Type<typeof MarketDataFilterSchema>

export const MarketFilterSchema = Schema.Struct({
  bettingTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ODDS',
        'LINE',
        'RANGE',
        'ASIAN_HANDICAP_DOUBLE_LINE',
        'ASIAN_HANDICAP_SINGLE_LINE',
      ]),
    ),
  ),
  bspMarket: Schema.optionalKey(Schema.Boolean),
  countryCodes: Schema.optionalKey(Schema.Array(Schema.String)),
  eventIds: Schema.optionalKey(Schema.Array(Schema.String)),
  eventTypeIds: Schema.optionalKey(Schema.Array(Schema.String)),
  marketIds: Schema.optionalKey(Schema.Array(Schema.String)),
  marketTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  raceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  turnInPlayEnabled: Schema.optionalKey(Schema.Boolean),
  venues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'MarketFilter' })

export type MarketFilter = Schema.Schema.Type<typeof MarketFilterSchema>

export const MarketSubscriptionMessageSchema = (() => {
  const M0 = RequestMessageSchema
  const M1 = Schema.Struct({
    clk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    conflateMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        }),
    ),
    heartbeatMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        }),
    ),
    initialClk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    marketDataFilter: Schema.optionalKey(MarketDataFilterSchema),
    marketFilter: Schema.optionalKey(MarketFilterSchema),
    segmentationEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MarketSubscriptionMessage' })

export type MarketSubscriptionMessage = Schema.Schema.Type<typeof MarketSubscriptionMessageSchema>

export const OrderFilterSchema = Schema.Struct({
  accountIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Internal use only & should not be set on your filter (your subscription is already locked to your account). If set subscription will fail.',
    }),
  ),
  customerStrategyRefs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Restricts to specified customerStrategyRefs; this will filter orders and StrategyMatchChanges accordingly (Note: overall postition is not filtered)',
    }),
  ),
  includeOverallPosition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns overall / net position (See: OrderRunnerChange.mb / OrderRunnerChange.ml). Default=true',
    }),
  ),
  partitionMatchedByStrategyRef: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns strategy positions (See: OrderRunnerChange.smc=Map<customerStrategyRef, StrategyMatchChange>) - these are sent in delta format as per overall position. Default=false',
    }),
  ),
}).annotate({ identifier: 'OrderFilter' })

export type OrderFilter = Schema.Schema.Type<typeof OrderFilterSchema>

export const OrderSubscriptionMessageSchema = (() => {
  const M0 = RequestMessageSchema
  const M1 = Schema.Struct({
    clk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value delta (received in MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    conflateMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Conflate Milliseconds - the conflation rate (looped back on initial image after validation: bounds are 0 to 120000)',
        }),
    ),
    heartbeatMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (looped back on initial image after validation: bounds are 500 to 5000)',
        }),
    ),
    initialClk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (received in initial MarketChangeMessage) that should be passed to resume a subscription',
      }),
    ),
    orderFilter: Schema.optionalKey(OrderFilterSchema),
    segmentationEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Segmentation Enabled - allow the server to send large sets of data in segments, instead of a single block',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OrderSubscriptionMessage' })

export type OrderSubscriptionMessage = Schema.Schema.Type<typeof OrderSubscriptionMessageSchema>

export const AllRequestTypesExampleSchema = Schema.Struct({
  authentication: Schema.optionalKey(AuthenticationMessageSchema),
  heartbeat: Schema.optionalKey(HeartbeatMessageSchema),
  marketSubscription: Schema.optionalKey(MarketSubscriptionMessageSchema),
  opTypes: Schema.optionalKey(
    Schema.Literals(['heartbeat', 'authentication', 'marketSubscription', 'orderSubscription']),
  ),
  orderSubscriptionMessage: Schema.optionalKey(OrderSubscriptionMessageSchema),
}).annotate({ identifier: 'AllRequestTypesExample' })

export type AllRequestTypesExample = Schema.Schema.Type<typeof AllRequestTypesExampleSchema>

export const ResponseMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Client generated unique id to link request with response (like json rpc)',
    }),
  ),
  op: Schema.optionalKey(Schema.String.annotate({ description: 'The operation type' })),
}).annotate({ identifier: 'ResponseMessage' })

export type ResponseMessage = Schema.Schema.Type<typeof ResponseMessageSchema>

export const ConnectionMessageSchema = (() => {
  const M0 = ResponseMessageSchema
  const M1 = Schema.Struct({
    connectionId: Schema.optionalKey(Schema.String.annotate({ description: 'The connection id' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ConnectionMessage' })

export type ConnectionMessage = Schema.Schema.Type<typeof ConnectionMessageSchema>

export const KeyLineSelectionSchema = Schema.Struct({
  hc: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'KeyLineSelection' })

export type KeyLineSelection = Schema.Schema.Type<typeof KeyLineSelectionSchema>

export const KeyLineDefinitionSchema = Schema.Struct({
  kl: Schema.optionalKey(Schema.Array(KeyLineSelectionSchema)),
}).annotate({ identifier: 'KeyLineDefinition' })

export type KeyLineDefinition = Schema.Schema.Type<typeof KeyLineDefinitionSchema>

export const PriceLadderDefinitionSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literals(['CLASSIC', 'FINEST', 'LINE_RANGE'])),
}).annotate({ identifier: 'PriceLadderDefinition' })

export type PriceLadderDefinition = Schema.Schema.Type<typeof PriceLadderDefinitionSchema>

export const RunnerDefinitionSchema = Schema.Struct({
  adjustmentFactor: Schema.optionalKey(Schema.Number),
  bsp: Schema.optionalKey(Schema.Number),
  hc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Selection Id - the id of the runner (selection)' }),
  ),
  removalDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  sortPriority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'WINNER', 'LOSER', 'REMOVED', 'REMOVED_VACANT', 'HIDDEN', 'PLACED']),
  ),
}).annotate({ identifier: 'RunnerDefinition' })

export type RunnerDefinition = Schema.Schema.Type<typeof RunnerDefinitionSchema>

export const MarketDefinitionSchema = Schema.Struct({
  betDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bettingType: Schema.optionalKey(
    Schema.Literals([
      'ODDS',
      'LINE',
      'RANGE',
      'ASIAN_HANDICAP_DOUBLE_LINE',
      'ASIAN_HANDICAP_SINGLE_LINE',
    ]),
  ),
  bspMarket: Schema.optionalKey(Schema.Boolean),
  bspReconciled: Schema.optionalKey(Schema.Boolean),
  complete: Schema.optionalKey(Schema.Boolean),
  countryCode: Schema.optionalKey(Schema.String),
  crossMatching: Schema.optionalKey(Schema.Boolean),
  discountAllowed: Schema.optionalKey(Schema.Boolean),
  eachWayDivisor: Schema.optionalKey(Schema.Number),
  eventId: Schema.optionalKey(Schema.String),
  eventTypeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Event Type the market is contained within.' }),
  ),
  inPlay: Schema.optionalKey(Schema.Boolean),
  keyLineDefinition: Schema.optionalKey(KeyLineDefinitionSchema),
  lineInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'For Handicap and Line markets, the lines available on this market will be between the range of lineMinUnit and lineMaxUnit, in increments of the lineInterval value. e.g. If unit is runs, lineMinUnit=10, lineMaxUnit=20 and lineInterval=0.5, then valid lines include 10, 10.5, 11, 11.5 up to 20 runs.',
    }),
  ),
  lineMaxUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'For Handicap and Line markets, the maximum value for the outcome, in market units for this market (eg 100 runs).',
    }),
  ),
  lineMinUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'For Handicap and Line markets, the minimum value for the outcome, in market units for this market (eg 0 runs).',
    }),
  ),
  marketBaseRate: Schema.optionalKey(Schema.Number),
  marketTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  marketType: Schema.optionalKey(Schema.String),
  numberOfActiveRunners: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfWinners: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  openDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  persistenceEnabled: Schema.optionalKey(Schema.Boolean),
  priceLadderDefinition: Schema.optionalKey(PriceLadderDefinitionSchema),
  raceType: Schema.optionalKey(Schema.String),
  regulators: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The market regulators.' }),
  ),
  runners: Schema.optionalKey(Schema.Array(RunnerDefinitionSchema)),
  runnersVoidable: Schema.optionalKey(Schema.Boolean),
  settledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.Literals(['INACTIVE', 'OPEN', 'SUSPENDED', 'CLOSED'])),
  suspendTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  timezone: Schema.optionalKey(Schema.String),
  turnInPlayEnabled: Schema.optionalKey(Schema.Boolean),
  venue: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'MarketDefinition' })

export type MarketDefinition = Schema.Schema.Type<typeof MarketDefinitionSchema>

export const RunnerChangeSchema = Schema.Struct({
  atb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Available To Back - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  atl: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Available To Lay - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  batb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Best Available To Back - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  batl: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Best Available To Lay - LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  bdatb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Best Display Available To Back (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  bdatl: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Best Display Available To Lay (includes virtual prices)- LevelPriceVol triple delta of price changes, keyed by level (0 vol is remove)',
    }),
  ),
  hc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Selection Id - the id of the runner (selection)' }),
  ),
  ltp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Last Traded Price - The last traded price (or null if un-changed)',
    }),
  ),
  spb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Starting Price Back - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  spf: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Starting Price Far - The far starting price (or null if un-changed)',
    }),
  ),
  spl: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Starting Price Lay - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  spn: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Starting Price Near - The far starting price (or null if un-changed)',
    }),
  ),
  trd: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Traded - PriceVol tuple delta of price changes (0 vol is remove)',
    }),
  ),
  tv: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount matched. This value is truncated at 2dp.',
    }),
  ),
}).annotate({ identifier: 'RunnerChange' })

export type RunnerChange = Schema.Schema.Type<typeof RunnerChangeSchema>

export const MarketChangeSchema = Schema.Struct({
  con: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Conflated - have more than a single change been combined (or null if not conflated)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Market Id - the id of the market' }),
  ),
  img: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Image - replace existing prices / data with the data supplied: it is not a delta (or null if delta)',
    }),
  ),
  marketDefinition: Schema.optionalKey(MarketDefinitionSchema),
  rc: Schema.optionalKey(
    Schema.Array(RunnerChangeSchema).annotate({
      description: 'Runner Changes - a list of changes to runners (or null if un-changed)',
    }),
  ),
  tv: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount matched across the market. This value is truncated at 2dp (or null if un-changed)',
    }),
  ),
}).annotate({ identifier: 'MarketChange' })

export type MarketChange = Schema.Schema.Type<typeof MarketChangeSchema>

export const MarketChangeMessageSchema = (() => {
  const M0 = ResponseMessageSchema
  const M1 = Schema.Struct({
    clk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    conflateMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        }),
    ),
    ct: Schema.optionalKey(
      Schema.Literals(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT']).annotate({
        description: 'Change Type - set to indicate the type of change - if null this is a delta)',
      }),
    ),
    heartbeatMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        }),
    ),
    initialClk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    mc: Schema.optionalKey(
      Schema.Array(MarketChangeSchema).annotate({
        description: 'MarketChanges - the modifications to markets (will be null on a heartbeat',
      }),
    ),
    pt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        }),
    ),
    segmentType: Schema.optionalKey(
      Schema.Literals(['SEG_START', 'SEG', 'SEG_END']).annotate({
        description:
          'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MarketChangeMessage' })

export type MarketChangeMessage = Schema.Schema.Type<typeof MarketChangeMessageSchema>

export const StrategyMatchChangeSchema = Schema.Struct({
  mb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Matched Backs - matched amounts by distinct matched price on the Back side for this strategy',
    }),
  ),
  ml: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Matched Lays - matched amounts by distinct matched price on the Lay side for this strategy',
    }),
  ),
}).annotate({ identifier: 'StrategyMatchChange' })

export type StrategyMatchChange = Schema.Schema.Type<typeof StrategyMatchChangeSchema>

export const OrderSchema = Schema.Struct({
  avp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average Price Matched - the average price the order was matched at (null if the order is not matched). This value is not meaningful for activity on Line markets and is not guaranteed to be returned or maintained for these markets.',
    }),
  ),
  bsp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'BSP Liability - the BSP liability of the order (null if the order is not a BSP order)',
    }),
  ),
  cd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Cancelled Date - the date the order was cancelled (null if the order is not cancelled)',
      }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Bet Id - the id of the order' })),
  ld: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Lapsed Date - the date the order was lapsed (null if the order is not lapsed)',
      }),
  ),
  lsrc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lapse Status Reason Code - the reason that some or all of this order has been lapsed (null if no portion of the order is lapsed',
    }),
  ),
  md: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Matched Date - the date the order was matched (null if the order is not matched)',
      }),
  ),
  ot: Schema.optionalKey(
    Schema.Literals(['L', 'LOC', 'MOC']).annotate({
      description:
        'Order Type - the type of the order (L = LIMIT, MOC = MARKET_ON_CLOSE, LOC = LIMIT_ON_CLOSE)',
    }),
  ),
  p: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Price - the original placed price of the order. Line markets operate at even-money odds of 2.0. However, price for these markets refers to the line positions available as defined by the markets min-max range and interval steps',
    }),
  ),
  pd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Placed Date - the date the order was placed' }),
  ),
  pt: Schema.optionalKey(
    Schema.Literals(['L', 'P', 'MOC']).annotate({
      description:
        'Persistence Type - whether the order will persist at in play or not (L = LAPSE, P = PERSIST, MOC = Market On Close)',
    }),
  ),
  rac: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Regulator Auth Code - the auth code returned by the regulator',
    }),
  ),
  rc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Regulator Code - the regulator of the order' }),
  ),
  rfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Order Reference - the customer's order reference for this order (empty string if one was not set)",
    }),
  ),
  rfs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Strategy Reference - the customer's strategy reference for this order (empty string if one was not set)",
    }),
  ),
  s: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Size - the original placed size of the order' }),
  ),
  sc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Size Cancelled - the amount of the order that has been cancelled',
    }),
  ),
  side: Schema.optionalKey(
    Schema.Literals(['B', 'L']).annotate({
      description:
        "Side - the side of the order. For Line markets a 'B' bet refers to a SELL line and an 'L' bet refers to a BUY line.",
    }),
  ),
  sl: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Size Lapsed - the amount of the order that has been lapsed',
    }),
  ),
  sm: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Size Matched - the amount of the order that has been matched',
    }),
  ),
  sr: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Size Remaining - the amount of the order that is remaining unmatched',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['E', 'EC']).annotate({
      description: 'Status - the status of the order (E = EXECUTABLE, EC = EXECUTION_COMPLETE)',
    }),
  ),
  sv: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Size Voided - the amount of the order that has been voided',
    }),
  ),
}).annotate({ identifier: 'Order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderRunnerChangeSchema = Schema.Struct({
  fullImage: Schema.optionalKey(Schema.Boolean),
  hc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Handicap - the handicap of the runner (selection) (null if not applicable)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Selection Id - the id of the runner (selection)' }),
  ),
  mb: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Matched Backs - matched amounts by distinct matched price on the Back side for this runner (selection)',
    }),
  ),
  ml: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Matched Lays - matched amounts by distinct matched price on the Lay side for this runner (selection)',
    }),
  ),
  smc: Schema.optionalKey(
    Schema.Record(Schema.String, StrategyMatchChangeSchema).annotate({
      description:
        'Strategy Matches - Matched Backs and Matched Lays grouped by strategy reference',
    }),
  ),
  uo: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({
      description:
        'Unmatched Orders - orders on this runner (selection) that are not fully matched',
    }),
  ),
}).annotate({ identifier: 'OrderRunnerChange' })

export type OrderRunnerChange = Schema.Schema.Type<typeof OrderRunnerChangeSchema>

export const OrderMarketChangeSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  closed: Schema.optionalKey(Schema.Boolean),
  fullImage: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Market Id - the id of the market the order is on' }),
  ),
  orc: Schema.optionalKey(
    Schema.Array(OrderRunnerChangeSchema).annotate({
      description: 'Order Changes - a list of changes to orders on a selection',
    }),
  ),
}).annotate({ identifier: 'OrderMarketChange' })

export type OrderMarketChange = Schema.Schema.Type<typeof OrderMarketChangeSchema>

export const OrderChangeMessageSchema = (() => {
  const M0 = ResponseMessageSchema
  const M1 = Schema.Struct({
    clk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    conflateMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Conflate Milliseconds - the conflation rate (may differ from that requested if subscription is delayed)',
        }),
    ),
    ct: Schema.optionalKey(
      Schema.Literals(['SUB_IMAGE', 'RESUB_DELTA', 'HEARTBEAT']).annotate({
        description: 'Change Type - set to indicate the type of change - if null this is a delta)',
      }),
    ),
    heartbeatMs: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Heartbeat Milliseconds - the heartbeat rate (may differ from requested: bounds are 500 to 30000)',
        }),
    ),
    initialClk: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Token value (non-null) should be stored and passed in a MarketSubscriptionMessage to resume subscription (in case of disconnect)',
      }),
    ),
    oc: Schema.optionalKey(
      Schema.Array(OrderMarketChangeSchema).annotate({
        description:
          "OrderMarketChanges - the modifications to account's orders (will be null on a heartbeat",
      }),
    ),
    pt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Publish Time (in millis since epoch) that the changes were generated',
        }),
    ),
    segmentType: Schema.optionalKey(
      Schema.Literals(['SEG_START', 'SEG', 'SEG_END']).annotate({
        description:
          'Segment Type - if the change is split into multiple segments, this denotes the beginning and end of a change, and segments in between. Will be null if data is not segmented',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Stream status: set to null if the exchange stream data is up to date and 503 if the downstream services are experiencing latencies',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OrderChangeMessage' })

export type OrderChangeMessage = Schema.Schema.Type<typeof OrderChangeMessageSchema>

export const StatusMessageSchema = (() => {
  const M0 = ResponseMessageSchema
  const M1 = Schema.Struct({
    connectionClosed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is the connection now closed' }),
    ),
    connectionId: Schema.optionalKey(Schema.String.annotate({ description: 'The connection id' })),
    connectionsAvailable: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The number of connections available for this account at this moment in time. Present on responses to Authentication messages only.',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of error in case of a failure' }),
    ),
    errorMessage: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional message in case of a failure' }),
    ),
    statusCode: Schema.optionalKey(
      Schema.Literals(['SUCCESS', 'FAILURE']).annotate({
        description: 'The status of the last request',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StatusMessage' })

export type StatusMessage = Schema.Schema.Type<typeof StatusMessageSchema>

export const AllResponseTypesExampleSchema = Schema.Struct({
  connection: Schema.optionalKey(ConnectionMessageSchema),
  marketChangeMessage: Schema.optionalKey(MarketChangeMessageSchema),
  opTypes: Schema.optionalKey(Schema.Literals(['connection', 'status', 'mcm', 'ocm'])),
  orderChangeMessage: Schema.optionalKey(OrderChangeMessageSchema),
  status: Schema.optionalKey(StatusMessageSchema),
}).annotate({ identifier: 'AllResponseTypesExample' })

export type AllResponseTypesExample = Schema.Schema.Type<typeof AllResponseTypesExampleSchema>
