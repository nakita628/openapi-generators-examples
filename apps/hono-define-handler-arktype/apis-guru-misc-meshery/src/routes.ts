import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const OpCategorySchema = type('number.integer >= -2147483648 & number.integer <= 2147483647')

export type OpCategory = typeof OpCategorySchema.infer

export const SupportedOperationSchema = type({
  'category?': OpCategorySchema,
  'key?': 'string',
  'value?': 'string',
})

export type SupportedOperation = typeof SupportedOperationSchema.infer

export const AdapterSchema = type({
  'adapter_location?': 'string',
  'git_commit_sha?': 'string',
  'name?': 'string',
  'ops?': type(SupportedOperationSchema).array(),
  'version?': 'string',
}).describe('Adapter represents an adapter in Meshery')

export type Adapter = typeof AdapterSchema.infer

export const AlertEvaluatorSchema = type({ 'params?': 'number[]', 'type?': 'string' })

export type AlertEvaluator = typeof AlertEvaluatorSchema.infer

export const AlertOperatorSchema = type({ 'type?': 'string' })

export type AlertOperator = typeof AlertOperatorSchema.infer

export const AlertQuerySchema = type({ 'params?': 'string[]' })

export type AlertQuery = typeof AlertQuerySchema.infer

export const AlertReducerSchema = type({ 'params?': 'string[]', 'type?': 'string' })

export type AlertReducer = typeof AlertReducerSchema.infer

export const AlertConditionSchema = type({
  'evaluator?': AlertEvaluatorSchema,
  'operator?': AlertOperatorSchema,
  'query?': AlertQuerySchema,
  'reducer?': AlertReducerSchema,
  'type?': 'string',
})

export type AlertCondition = typeof AlertConditionSchema.infer

export const AlertNotificationSchema = type({
  'disableResolveMessage?': 'boolean',
  'frequency?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDefault?': 'boolean',
  'name?': 'string',
  'sendReminder?': 'boolean',
  'settings?': type({}),
  'type?': 'string',
  'uid?': 'string',
}).describe(
  'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
)

export type AlertNotification = typeof AlertNotificationSchema.infer

export const AlertSchema = type({
  'alertRuleTags?': type({ '[string]': 'string' }),
  'conditions?': type(AlertConditionSchema).array(),
  'executionErrorState?': 'string',
  'for?': 'string',
  'frequency?': 'string',
  'handler?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'message?': 'string',
  'name?': 'string',
  'noDataState?': 'string',
  'notifications?': type(AlertNotificationSchema).array(),
})

export type Alert = typeof AlertSchema.infer

export const UUIDSchema = type('number.integer[]')

export type UUID = typeof UUIDSchema.infer

export const MapSchema = type({ '[string]': type({}) }).describe(
  'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
)

export type Map = typeof MapSchema.infer

export const MesheryApplicationSchema = type({
  'application_file?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': UUIDSchema,
  'location?': MapSchema,
  'name?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('string').describe(
    "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
  ),
}).describe('MesheryApplication represents the applications that needs to be saved')

export type MesheryApplication = typeof MesheryApplicationSchema.infer

export const ApplicationsAPIResponseSchema = type({
  'applications?': type(MesheryApplicationSchema).array(),
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe('ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server')

export type ApplicationsAPIResponse = typeof ApplicationsAPIResponseSchema.infer

export const AuthenticateOKBodySchema = type({
  IdentityToken: type('string').describe(
    'An opaque token used to authenticate a user after a successful login',
  ),
  Status: type('string').describe('The status of the authentication'),
}).describe('AuthenticateOKBody authenticate o k body')

export type AuthenticateOKBody = typeof AuthenticateOKBodySchema.infer

export const FloatStringSchema = type({ 'Valid?': 'boolean', 'Value?': 'number' })

export type FloatString = typeof FloatStringSchema.infer

export const AxisSchema = type({
  'decimals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'format?': 'string',
  'label?': 'string',
  'logBase?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'max?': FloatStringSchema,
  'min?': FloatStringSchema,
  'show?': 'boolean',
}).describe('for a graph panel')

export type Axis = typeof AxisSchema.infer

export const BoolStringSchema = type({ 'Flag?': 'boolean', 'Value?': 'string' })

export type BoolString = typeof BoolStringSchema.infer

export const FeatureSchema = type('string').describe(
  'Feature is a type to store the features of the provider',
)

export type Feature = typeof FeatureSchema.infer

export const CapabilitySchema = type({ 'endpoint?': 'string', 'feature?': FeatureSchema }).describe(
  'Capability is a capability of Provider indicating whether a feature is present',
)

export type Capability = typeof CapabilitySchema.infer

export const CapabilitiesSchema = type(CapabilitySchema)
  .array()
  .describe('Capabilities is the collection of capability')

export type Capabilities = typeof CapabilitiesSchema.infer

export const ClientIPConfigSchema = type({
  'timeoutSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
  ),
})

export type ClientIPConfig = typeof ClientIPConfigSchema.infer

export const ColumnSchema = type({ 'text?': 'string', 'value?': 'string' }).describe('for a table')

export type Column = typeof ColumnSchema.infer

export const ValueMapSchema = type({
  'op?': 'string',
  'text?': 'string',
  'value?': 'string',
}).describe('for a stat')

export type ValueMap = typeof ValueMapSchema.infer

export const ColumnStyleSchema = type({
  'alias?': 'string',
  'colorMode?': 'string',
  'colors?': 'string[]',
  'dateFormat?': 'string',
  'decimals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'link?': 'boolean',
  'linkTargetBlank?': 'boolean',
  'linkTooltip?': 'string',
  'linkUrl?': 'string',
  'mappingType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pattern?': 'string',
  'thresholds?': 'string[]',
  'type?': 'string',
  'unit?': 'string',
  'valueMaps?': type(ValueMapSchema).array(),
}).describe('for a table')

export type ColumnStyle = typeof ColumnStyleSchema.infer

export const ContainerChangeResponseItemSchema = type({
  Kind: type('number.integer').describe('Kind of change'),
  Path: type('string').describe('Path to file that has changed'),
}).describe('ContainerChangeResponseItem change item in response to ContainerChanges operation')

export type ContainerChangeResponseItem = typeof ContainerChangeResponseItemSchema.infer

export const ContainerCreateCreatedBodySchema = type({
  Id: type('string').describe('The ID of the created container'),
  Warnings: type('string[]').describe('Warnings encountered when creating the container'),
}).describe('ContainerCreateCreatedBody OK response to ContainerCreate operation')

export type ContainerCreateCreatedBody = typeof ContainerCreateCreatedBodySchema.infer

export const ContainerTopOKBodySchema = type({
  Processes: type('string[][]').describe(
    'Each process running in the container, where each is process is an array of values corresponding to the titles',
  ),
  Titles: type('string[]').describe('The ps column titles'),
}).describe('ContainerTopOKBody OK response to ContainerTop operation')

export type ContainerTopOKBody = typeof ContainerTopOKBodySchema.infer

export const ContainerUpdateOKBodySchema = type({
  Warnings: type('string[]').describe('warnings'),
}).describe('ContainerUpdateOKBody OK response to ContainerUpdate operation')

export type ContainerUpdateOKBody = typeof ContainerUpdateOKBodySchema.infer

export const ContainerWaitOKBodyErrorSchema = type({
  'Message?': type('string').describe('Details of an error'),
}).describe('ContainerWaitOKBodyError container waiting error, if any')

export type ContainerWaitOKBodyError = typeof ContainerWaitOKBodyErrorSchema.infer

export const ContainerWaitOKBodySchema = type({
  Error: ContainerWaitOKBodyErrorSchema,
  StatusCode: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Exit code of the container'),
}).describe('ContainerWaitOKBody OK response to ContainerWait operation')

export type ContainerWaitOKBody = typeof ContainerWaitOKBodySchema.infer

export const ErrorResponseSchema = type({ message: type('string').describe('The error message.') })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GraphQLExtensionSchema = type({ 'component?': 'string', 'path?': 'string' }).describe(
  'GraphQLExtension describes the graphql server extension point in the backend',
)

export type GraphQLExtension = typeof GraphQLExtensionSchema.infer

export const GraphQLExtensionsSchema = type(GraphQLExtensionSchema)
  .array()
  .describe('GraphQLExtensions is a collection of GraphQLExtension endpoints')

export type GraphQLExtensions = typeof GraphQLExtensionsSchema.infer

export const HrefSchema = type({ 'external?': 'boolean', 'uri?': 'string' }).describe(
  'Href describes a link along with its type',
)

export type Href = typeof HrefSchema.infer

export const NavigatorExtensionsSchema = scope({
  HrefSchema: HrefSchema,
  NavigatorExtensionsSchema: [
    'NavigatorExtensionSchema[]',
    '@',
    'NavigatorExtensions is a collection of NavigatorExtension',
  ],
  NavigatorExtensionSchema: [
    {
      'children?': 'NavigatorExtensionsSchema',
      'component?': 'string',
      'href?': 'HrefSchema',
      'icon?': 'string',
      'link?': 'boolean',
      'show?': 'boolean',
      'title?': 'string',
    },
    '@',
    'NavigatorExtension describes the Navigator extension point in the UI',
  ],
}).export().NavigatorExtensionsSchema

export type NavigatorExtensions = typeof NavigatorExtensionsSchema.infer

export const NavigatorExtensionSchema = scope({
  HrefSchema: HrefSchema,
  NavigatorExtensionsSchema: [
    'NavigatorExtensionSchema[]',
    '@',
    'NavigatorExtensions is a collection of NavigatorExtension',
  ],
  NavigatorExtensionSchema: [
    {
      'children?': 'NavigatorExtensionsSchema',
      'component?': 'string',
      'href?': 'HrefSchema',
      'icon?': 'string',
      'link?': 'boolean',
      'show?': 'boolean',
      'title?': 'string',
    },
    '@',
    'NavigatorExtension describes the Navigator extension point in the UI',
  ],
}).export().NavigatorExtensionSchema

export type NavigatorExtension = typeof NavigatorExtensionSchema.infer

export const UserPrefsExtensionSchema = type({ 'component?': 'string' }).describe(
  'UserPrefsExtension describes the user preference extension point in the UI',
)

export type UserPrefsExtension = typeof UserPrefsExtensionSchema.infer

export const UserPrefsExtensionsSchema = type(UserPrefsExtensionSchema)
  .array()
  .describe('UserPrefsExtensions is a collection of UserPrefsExtension')

export type UserPrefsExtensions = typeof UserPrefsExtensionsSchema.infer

export const ExtensionsSchema = type({
  'graphql?': GraphQLExtensionsSchema,
  'navigator?': NavigatorExtensionsSchema,
  'user_prefs?': UserPrefsExtensionsSchema,
}).describe('Extensions defines the UI extension points')

export type Extensions = typeof ExtensionsSchema.infer

export const FieldConfigSchema = type({
  'defaults?': type({
    'threshold?': type({
      'mode?': 'string',
      'steps?': type(type({ 'color?': 'string', 'value?': 'string' })).array(),
    }),
    'unit?': 'string',
  }),
})

export type FieldConfig = typeof FieldConfigSchema.infer

export const FieldsV1Schema = type({}).describe(
  "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
)

export type FieldsV1 = typeof FieldsV1Schema.infer

export const MesheryFilterSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'filter_file?': 'string',
  'id?': UUIDSchema,
  'location?': MapSchema,
  'name?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('string').describe(
    "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
  ),
}).describe('MesheryFilter represents the filters that needs to be saved')

export type MesheryFilter = typeof MesheryFilterSchema.infer

export const FiltersAPIResponseSchema = type({
  'filters?': type(MesheryFilterSchema).array(),
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe('FiltersAPIResponse response retruned by filterfile endpoint on meshery server')

export type FiltersAPIResponse = typeof FiltersAPIResponseSchema.infer

export const GaugeSchema = type({
  'maxValue?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'minValue?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'show?': 'boolean',
  'thresholdLabels?': 'boolean',
  'thresholdMarkers?': 'boolean',
}).describe('for a stat')

export type Gauge = typeof GaugeSchema.infer

export const LegendSchema = type({
  'alignAsTable?': 'boolean',
  'avg?': 'boolean',
  'current?': 'boolean',
  'hideEmpty?': 'boolean',
  'hideZero?': 'boolean',
  'max?': 'boolean',
  'min?': 'boolean',
  'rightSide?': 'boolean',
  'show?': 'boolean',
  'sideWidth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'total?': 'boolean',
  'values?': 'boolean',
}).describe('for a graph panel')

export type Legend = typeof LegendSchema.infer

export const LinkSchema = type({
  'asDropdown?': 'boolean',
  'dashUri?': 'string',
  'dashboard?': 'string',
  'icon?': 'string',
  'includeVars?': 'boolean',
  'keepTime?': 'boolean',
  'params?': 'string',
  'tags?': 'string[]',
  'targetBlank?': 'boolean',
  'title?': 'string',
  'tooltip?': 'string',
  'type?': 'string',
  'url?': 'string',
})

export type Link = typeof LinkSchema.infer

export const MapTypeSchema = type({
  'name?': 'string',
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MapType = typeof MapTypeSchema.infer

export const IntStringSchema = type({
  'Valid?': 'boolean',
  'Value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type IntString = typeof IntStringSchema.infer

export const OptionsSchema = type({
  'colorMode?': 'string',
  'content?': 'string',
  'displayMode?': 'string',
  'graphMode?': 'string',
  'justifyMode?': 'string',
  'mode?': 'string',
  'orientation?': 'string',
  'reduceOptions?': type({ 'calcs?': 'string[]', 'fields?': 'string', 'values?': 'boolean' }),
  'textMode?': 'string',
})

export type Options = typeof OptionsSchema.infer

export const RangeMapSchema = type({ 'from?': 'string', 'text?': 'string', 'to?': 'string' })

export type RangeMap = typeof RangeMapSchema.infer

export const SeriesOverrideSchema = type({
  'alias?': 'string',
  'bars?': 'boolean',
  'color?': 'string',
  'dashes?': 'boolean',
  'fill?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fillBelowTo?': 'string',
  'legend?': 'boolean',
  'lines?': 'boolean',
  'linewidth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nullPointMode?': 'string',
  'stack?': BoolStringSchema,
  'transform?': 'string',
  'yaxis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'zindex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('for a graph panel')

export type SeriesOverride = typeof SeriesOverrideSchema.infer

export const SortSchema = type({
  'col?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'desc?': 'boolean',
}).describe('for a graph panel')

export type Sort = typeof SortSchema.infer

export const SparkLineSchema = type({
  'fillColor?': 'string',
  'full?': 'boolean',
  'lineColor?': 'string',
  'show?': 'boolean',
  'ymax?': 'number',
  'ymin?': 'number',
}).describe('for a stat')

export type SparkLine = typeof SparkLineSchema.infer

export const StackdriverAlignOptionSchema = type({
  'label?': 'string',
  'metricKinds?': 'string[]',
  'text?': 'string',
  'value?': 'string',
  'valueTypes?': 'string[]',
}).describe(
  'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
)

export type StackdriverAlignOption = typeof StackdriverAlignOptionSchema.infer

export const StackdriverAlignOptionsSchema = type({
  'expanded?': 'boolean',
  'label?': 'string',
  'options?': type(StackdriverAlignOptionSchema).array(),
}).describe(
  'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
)

export type StackdriverAlignOptions = typeof StackdriverAlignOptionsSchema.infer

export const TargetSchema = type({
  'alias?': 'string',
  'aliasBy?': 'string',
  'alignOptions?': type(StackdriverAlignOptionsSchema).array(),
  'alignmentPeriod?': 'string',
  'bucketAggs?': type(
    type({
      'field?': 'string',
      'id?': 'string',
      'settings?': type({
        'interval?': 'string',
        'min_doc_count?': type({}),
        'order?': 'string',
        'orderBy?': 'string',
        'size?': 'string',
      }),
      'type?': 'string',
    }),
  ).array(),
  'crossSeriesReducer?': 'string',
  'datasource?': 'string',
  'dimensions?': type({ '[string]': 'string' }),
  'dsType?': type('string').describe('For Elasticsearch'),
  'expr?': type('string').describe('For Prometheus'),
  'filters?': 'string[]',
  'format?': 'string',
  'group?': type(type({ 'params?': 'string[]', 'type?': 'string' })).array(),
  'groupBys?': 'string[]',
  'hide?': 'boolean',
  'instant?': 'boolean',
  'interval?': 'string',
  'intervalFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'legendFormat?': 'string',
  'measurement?': type('string').describe('For InfluxDB'),
  'metricColumn?': 'string',
  'metricKind?': 'string',
  'metricName?': 'string',
  'metricType?': 'string',
  'metrics?': type(type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' })).array(),
  'namespace?': type('string').describe('For CloudWatch'),
  'perSeriesAligner?': 'string',
  'period?': 'string',
  'projectName?': type('string').describe(
    'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
  ),
  'query?': 'string',
  'rawQuery?': 'boolean',
  'rawSql?': 'string',
  'refId?': 'string',
  'region?': 'string',
  'select?': type(type(type({ 'params?': 'string[]', 'type?': 'string' })).array()).array(),
  'statistics?': 'string[]',
  'step?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'table?': type('string').describe('For PostgreSQL'),
  'target?': type('string').describe('For Graphite'),
  'timeColumn?': 'string',
  'timeField?': 'string',
  'valueType?': 'string',
  'where?': type(
    type({ 'datatype?': 'string', 'name?': 'string', 'params?': 'string[]', 'type?': 'string' }),
  ).array(),
}).describe('for an any panel')

export type Target = typeof TargetSchema.infer

export const ThresholdSchema = type({
  'colorMode?': type('string').describe('critical, warning, ok, custom'),
  'fill?': 'boolean',
  'fillColor?': type('string').describe(
    'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
  ),
  'line?': 'boolean',
  'lineColor?': type('string').describe(
    'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
  ),
  'op?': type('string').describe('gt or lt'),
  'value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold'),
  'yaxis?': type('string').describe('left or right'),
})

export type Threshold = typeof ThresholdSchema.infer

export const TooltipSchema = type({
  'msResolution?': 'boolean',
  'shared?': 'boolean',
  'sort?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value_type?': 'string',
})

export type Tooltip = typeof TooltipSchema.infer

export const PanelSchema = scope({
  AlertSchema: AlertSchema,
  ColumnSchema: ColumnSchema,
  FieldConfigSchema: FieldConfigSchema,
  GaugeSchema: GaugeSchema,
  LegendSchema: LegendSchema,
  LinkSchema: LinkSchema,
  MapTypeSchema: MapTypeSchema,
  IntStringSchema: IntStringSchema,
  OptionsSchema: OptionsSchema,
  RangeMapSchema: RangeMapSchema,
  SeriesOverrideSchema: SeriesOverrideSchema,
  SortSchema: SortSchema,
  SparkLineSchema: SparkLineSchema,
  ColumnStyleSchema: ColumnStyleSchema,
  TargetSchema: TargetSchema,
  ThresholdSchema: ThresholdSchema,
  TooltipSchema: TooltipSchema,
  ValueMapSchema: ValueMapSchema,
  AxisSchema: AxisSchema,
  PanelSchema: {
    'alert?': 'AlertSchema',
    'aliasColors?': {},
    'bars?': 'boolean',
    'cards?': { 'cardPadding?': 'number', 'cardRound?': 'number' },
    'collapsed?': 'boolean',
    'color?': {
      'cardColor?': 'string',
      'colorScale?': 'string',
      'colorScheme?': 'string',
      'exponent?': 'number',
      'max?': 'number',
      'min?': 'number',
      'mode?': 'string',
    },
    'colorBackground?': 'boolean',
    'colorValue?': 'boolean',
    'colors?': 'string[]',
    'columns?': 'ColumnSchema[]',
    'content?': 'string',
    'dashLength?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'dashboardTags?': 'string[]',
    'dashes?': 'boolean',
    'dataFormat?': 'string',
    'datasource?': 'string',
    'decimals?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'description?': 'string',
    'editable?': 'boolean',
    'error?': 'boolean',
    'fieldConfig?': 'FieldConfigSchema',
    'fill?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'folderId?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'format?': 'string',
    'gauge?': 'GaugeSchema',
    'gridPos?': {
      'h?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'w?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'x?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'y?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    },
    'headings?': 'boolean',
    'height?': {},
    'hideTimeOverride?': 'boolean',
    'hideZeroBuckets?': 'boolean',
    'highlightCards?': 'boolean',
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'isNew?': 'boolean',
    'leftYAxisLabel?': 'string',
    'legend?': 'LegendSchema',
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'lines?': 'boolean',
    'linewidth?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'links?': 'LinkSchema[]',
    'mappingType?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'mappingTypes?': 'MapTypeSchema[]',
    'maxDataPoints?': 'IntStringSchema',
    'minSpan?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'mode?': 'string',
    'nameFilter?': 'string',
    'nullPointMode?': 'string',
    'onlyAlertsOnDashboard?': 'boolean',
    'options?': 'OptionsSchema',
    'pageSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'panels?': 'PanelSchema[]',
    'percentage?': 'boolean',
    'pointradius?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'points?': 'boolean',
    'postfix?': 'string',
    'postfixFontSize?': 'string',
    'prefix?': 'string',
    'prefixFontSize?': 'string',
    'query?': 'string',
    'rangeMaps?': 'RangeMapSchema[]',
    'recent?': 'boolean',
    'renderer?': 'string',
    'repeat?': 'string',
    'repeatPanelId?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
    'reverseYBuckets?': 'boolean',
    'rightYAxisLabel?': 'string',
    'scopedVars?': {
      '[string]': { 'selected?': 'boolean', 'text?': 'string', 'value?': 'string' },
    },
    'scroll?': 'boolean',
    'search?': 'boolean',
    'seriesOverrides?': 'SeriesOverrideSchema[]',
    'show?': 'string',
    'showHeader?': 'boolean',
    'sort?': 'SortSchema',
    'sortOrder?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'spaceLength?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      ),
    'span?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'sparkline?': 'SparkLineSchema',
    'stack?': 'boolean',
    'starred?': 'boolean',
    'stateFilter?': 'string[]',
    'steppedLine?': 'boolean',
    'styles?': 'ColumnStyleSchema[]',
    'tags?': 'string[]',
    'targets?': 'TargetSchema[]',
    'thresholds?': 'string',
    'timeFrom?': 'string',
    'timeShift?': 'string',
    'title?': 'string',
    'tooltip?': 'TooltipSchema',
    'tooltipDecimals?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'transform?': 'string',
    'transparent?': 'boolean',
    'type?': 'string',
    'valueFontSize?': 'string',
    'valueMaps?': 'ValueMapSchema[]',
    'valueName?': 'string',
    'x-axis?': 'boolean',
    'xAxis?': { 'show?': 'boolean' },
    'xBucketNumber?': 'number',
    'xBucketSize?': 'string',
    'xaxis?': 'AxisSchema',
    'y-axis?': 'boolean',
    'yAxis?': {
      'decimals?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': 'string',
      'logBase?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'max?': 'string',
      'min?': 'string',
      'show?': 'boolean',
      'splitFactor?': 'number',
    },
    'yBucketBound?': 'string',
    'yBucketNumber?': 'number',
    'yBucketSize?': 'number',
    'y_formats?': 'string[]',
    'yaxes?': 'AxisSchema[]',
  },
}).export().PanelSchema

export type Panel = typeof PanelSchema.infer

export const GrafanaDataSourceSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'name?': 'string',
}).describe('GrafanaDataSource represents a Grafana datasource like Prometheus')

export type GrafanaDataSource = typeof GrafanaDataSourceSchema.infer

export const GrafanaTemplateVarsSchema = type({
  'datasource?': GrafanaDataSourceSchema,
  'hide?': 'number.integer',
  'name?': 'string',
  'query?': 'string',
  'value?': type({}),
}).describe('GrafanaTemplateVars represents template variables in a bboard')

export type GrafanaTemplateVars = typeof GrafanaTemplateVarsSchema.infer

export const GrafanaBoardSchema = type({
  'org_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'panels?': type(PanelSchema).array(),
  'slug?': 'string',
  'template_vars?': type(GrafanaTemplateVarsSchema).array(),
  'title?': 'string',
  'uid?': 'string',
  'uri?': 'string',
}).describe('GrafanaBoard represents a Grafana board')

export type GrafanaBoard = typeof GrafanaBoardSchema.infer

export const SelectedGrafanaConfigSchema = type({
  'board?': GrafanaBoardSchema,
  'panels?': type(PanelSchema).array(),
  'templateVars?': 'string[]',
}).describe('SelectedGrafanaConfig represents the selected boards, panels, and template variables')

export type SelectedGrafanaConfig = typeof SelectedGrafanaConfigSchema.infer

export const GrafanaSchema = type({
  'grafanaAPIKey?': 'string',
  'grafanaURL?': 'string',
  'selectedBoardsConfigs?': type(SelectedGrafanaConfigSchema)
    .array()
    .describe('GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`'),
}).describe('Grafana represents the Grafana session config')

export type Grafana = typeof GrafanaSchema.infer

export const GrafanaConfigParamsSchema = type({
  'grafanaAPIKey?': 'string',
  'grafanaURL?': 'string',
}).describe('Parameters to save Grafana configuration')

export type GrafanaConfigParams = typeof GrafanaConfigParamsSchema.infer

export const GraphDriverDataSchema = type({
  Data: type({ '[string]': 'string' }).describe('data'),
  Name: type('string').describe('name'),
})

export type GraphDriverData = typeof GraphDriverDataSchema.infer

export const HistoryResponseItemSchema = type({
  Comment: type('string').describe('comment'),
  Created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('created'),
  CreatedBy: type('string').describe('created by'),
  Id: type('string').describe('Id'),
  Size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('size'),
  Tags: type('string[]').describe('tags'),
}).describe(
  'HistoryResponseItem individual image layer information in response to ImageHistory operation',
)

export type HistoryResponseItem = typeof HistoryResponseItemSchema.infer

export const IPFamilySchema = type('string').describe(
  'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
)

export type IPFamily = typeof IPFamilySchema.infer

export const IdResponseSchema = type({
  Id: type('string').describe('The id of the newly created object.'),
}).describe('IDResponse Response to an API call that returns just an Id')

export type IdResponse = typeof IdResponseSchema.infer

export const ImageDeleteResponseItemSchema = type({
  'Deleted?': type('string').describe('The image ID of an image that was deleted'),
  'Untagged?': type('string').describe('The image ID of an image that was untagged'),
}).describe('ImageDeleteResponseItem image delete response item')

export type ImageDeleteResponseItem = typeof ImageDeleteResponseItemSchema.infer

export const ImageSummarySchema = type({
  Containers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('containers'),
  Created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('created'),
  Id: type('string').describe('Id'),
  Labels: type({ '[string]': 'string' }).describe('labels'),
  ParentId: type('string').describe('parent Id'),
  RepoDigests: type('string[]').describe('repo digests'),
  RepoTags: type('string[]').describe('repo tags'),
  SharedSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('shared size'),
  Size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('size'),
  VirtualSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('virtual size'),
}).describe('ImageSummary image summary')

export type ImageSummary = typeof ImageSummarySchema.infer

export const TypeSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type Type = typeof TypeSchema.infer

export const IntOrStringSchema = type({
  'IntVal?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StrVal?': 'string',
  'Type?': TypeSchema,
}).describe(
  '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
)

export type IntOrString = typeof IntOrStringSchema.infer

export const K8SNodeSchema = type({
  'allocatable_cpu?': 'string',
  'allocatable_memory?': 'string',
  'architecture?': 'string',
  'capacity_cpu?': 'string',
  'capacity_memory?': 'string',
  'container_runtime_version?': 'string',
  'hostname?': 'string',
  'internal_ip?': 'string',
  'kubelet_version?': 'string',
  'kubeproxy_version?': 'string',
  'operating_system?': 'string',
  'os_image?': 'string',
}).describe('K8SNode - represents a kubernetes node')

export type K8SNode = typeof K8SNodeSchema.infer

export const K8SConfigSchema = type({
  'clusterConfigured?': 'boolean',
  'config?': 'number.integer[]',
  'configuredServer?': 'string',
  'contextName?': 'string',
  'inClusterConfig?': 'boolean',
  'k8sfile?': 'string',
  'nodes?': type(K8SNodeSchema).array(),
  'server_version?': 'string',
}).describe('K8SConfig represents all the k8s session config')

export type K8SConfig = typeof K8SConfigSchema.infer

export const K8SContextSchema = type({
  'clusterName?': 'string',
  'contextName?': 'string',
  'currentContext?': type('boolean').describe(
    'ContextDisplayName string `json:"context-display-name"`',
  ),
}).describe('K8SContext is just used to send contexts to the UI')

export type K8SContext = typeof K8SContextSchema.infer

export const LatenciesMsSchema = type({
  'Average?': 'number',
  'Max?': 'number',
  'Min?': 'number',
  'P50?': 'number',
  'P90?': 'number',
  'P99?': 'number',
}).describe('LatenciesMs - represents a collection of important latencies')

export type LatenciesMs = typeof LatenciesMsSchema.infer

export const LoadBalancerIngressSchema = type({
  'hostname?': type('string').describe(
    'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
  ),
  'ip?': type('string').describe(
    'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
  ),
}).describe('traffic intended for the service should be sent to an ingress point.')

export type LoadBalancerIngress = typeof LoadBalancerIngressSchema.infer

export const LoadBalancerStatusSchema = type({
  'ingress?': type(LoadBalancerIngressSchema)
    .array()
    .describe(
      'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
    ),
})

export type LoadBalancerStatus = typeof LoadBalancerStatusSchema.infer

export const LoadTestPreferencesSchema = type({
  'c?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gen?': 'string',
  'qps?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  't?': 'string',
}).describe('LoadTestPreferences represents the load test preferences')

export type LoadTestPreferences = typeof LoadTestPreferencesSchema.infer

export const ManagedFieldsOperationTypeSchema = type('string')

export type ManagedFieldsOperationType = typeof ManagedFieldsOperationTypeSchema.infer

export const TimeSchema = type({}).describe(
  '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
)

export type Time = typeof TimeSchema.infer

export const ManagedFieldsEntrySchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
  ),
  'fieldsType?': type('string').describe(
    'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
  ),
  'fieldsV1?': FieldsV1Schema,
  'manager?': type('string').describe(
    'Manager is an identifier of the workflow managing these fields.',
  ),
  'operation?': ManagedFieldsOperationTypeSchema,
  'time?': TimeSchema,
}).describe(
  'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
)

export type ManagedFieldsEntry = typeof ManagedFieldsEntrySchema.infer

export const MesheryPatternSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': UUIDSchema,
  'location?': MapSchema,
  'name?': 'string',
  'pattern_file?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('string').describe(
    "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
  ),
}).describe('MesheryPattern represents the patterns that needs to be saved')

export type MesheryPattern = typeof MesheryPatternSchema.infer

export const UIDSchema = type('string').describe(
  "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
)

export type UID = typeof UIDSchema.infer

export const OwnerReferenceSchema = type({
  'apiVersion?': type('string').describe('API version of the referent.'),
  'blockOwnerDeletion?': type('boolean').describe(
    'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
  ),
  'controller?': type('boolean').describe(
    'If true, this reference points to the managing controller.\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
  ),
  'uid?': UIDSchema,
}).describe(
  'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
)

export type OwnerReference = typeof OwnerReferenceSchema.infer

export const PatternsAPIResponseSchema = type({
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'patterns?': type(MesheryPatternSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe('PatternsAPIResponse response retruned by patternfile endpoint on meshery server')

export type PatternsAPIResponse = typeof PatternsAPIResponseSchema.infer

export const StringArraySchema = type('string[]')

export type StringArray = typeof StringArraySchema.infer

export const PerformanceProfileSchema = type({
  'concurrent_request?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content_type?': 'string',
  'created_at?': TimeSchema,
  'duration?': 'string',
  'endpoints?': StringArraySchema,
  'id?': UUIDSchema,
  'last_run?': TimeSchema,
  'load_generators?': StringArraySchema,
  'name?': 'string',
  'qps?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'request_body?': 'string',
  'request_cookies?': 'string',
  'request_headers?': 'string',
  'schedule?': UUIDSchema,
  'service_mesh?': 'string',
  'total_results?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': TimeSchema,
}).describe('PerformanceProfile represents the performance profile that needs\nto be saved')

export type PerformanceProfile = typeof PerformanceProfileSchema.infer

export const PerformanceProfileParametersSchema = type({
  'concurrent_request?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('number of concurrent requests'),
  'duration?': type('string').describe('duration of tests e.g. 30s'),
  'endpoints?': type('string[]').describe('array of urls of performance results'),
  'load_generators?': type('string[]').describe('array of load generators'),
  'name?': type('string').describe('name of performance profile'),
  'qps?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('qps in integer'),
  'service_mesh?': type('string').describe('service mesh for performance tests'),
}).describe(
  'PerformanceProfileParameters structs contains parameters to save a performance profile',
)

export type PerformanceProfileParameters = typeof PerformanceProfileParametersSchema.infer

export const PerformanceProfilesAPIResponseSchema = type({
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'profiles?': type(PerformanceProfileSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe(
  'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
)

export type PerformanceProfilesAPIResponse = typeof PerformanceProfilesAPIResponseSchema.infer

export const RunnerResultsSchema = type({
  'ActualDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'ActualQPS?': 'number',
  'DurationHistogram?': type({
    'Avg?': 'number',
    'Max?': 'number',
    'Min?': 'number',
    'Percentiles?': type(type({ 'Percentile?': 'number', 'Value?': 'number' })).array(),
  }),
  'StartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'URL?': 'string',
  'load-generator?': 'string',
})

export type RunnerResults = typeof RunnerResultsSchema.infer

export const PerformanceResultSchema = type({
  'mesh?': 'string',
  'meshery_id?': UUIDSchema,
  'name?': 'string',
  'performance_profile?': UUIDSchema,
  'runner_results?': RunnerResultsSchema,
  'server_board_config?': type({}),
  'server_metrics?': type({}),
  'test_start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': UUIDSchema,
}).describe('PerformanceResult represents the result of a performance test')

export type PerformanceResult = typeof PerformanceResultSchema.infer

export const PerformanceResultsAPIResponseSchema = type({
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'results?': type(PerformanceResultSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe(
  'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
)

export type PerformanceResultsAPIResponse = typeof PerformanceResultsAPIResponseSchema.infer

export const PerformanceSpecSchema = type({
  'ActualQPS?': 'number',
  'DetailsURI?': 'string',
  'EndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'EnvID?': 'string',
  'Latencies?': LatenciesMsSchema,
  'MeshConfigID?': 'string',
  'SMPVersion?': 'string',
  'StartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'TestID?': 'string',
}).describe(
  'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
)

export type PerformanceSpec = typeof PerformanceSpecSchema.infer

export const PerformanceTestConfigClientProtocolSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type PerformanceTestConfigClientProtocol =
  typeof PerformanceTestConfigClientProtocolSchema.infer

export const PerformanceTestConfigClientSchema = type({
  'body?': 'string',
  'connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'content_type?': 'string',
  'cookies?': type({ '[string]': 'string' }),
  'endpoint_urls?': 'string[]',
  'headers?': type({ '[string]': 'string' }),
  'internal?': 'boolean',
  'load_generator?': 'string',
  'protocol?': PerformanceTestConfigClientProtocolSchema,
  'rps?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PerformanceTestConfigClient = typeof PerformanceTestConfigClientSchema.infer

export const PerformanceTestConfigSchema = type({
  'clients?': type(PerformanceTestConfigClientSchema)
    .array()
    .describe('Single or distributed load generators'),
  'duration?': type('string').describe('Length of time the endpoint will be under load'),
  'id?': 'string',
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'smp_version?': type('string').describe('Spec version'),
})

export type PerformanceTestConfig = typeof PerformanceTestConfigSchema.infer

export const PerformanceTestParametersSchema = type({
  'c?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('concurrent request in number'),
  'dur?': type('string').describe('duration e.g. s for second'),
  'loadGenerator?': type('string').describe('load generator for performance test'),
  'mesh?': type('string').describe('service mesh for performance test'),
  'name?': type('string').describe('name of performance test'),
  'qps?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('qps in number'),
  't?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('time in integer e.g. 30'),
  'url?': type('string').describe('url for test'),
  'uuid?': type('string.uuid').describe('test-id of pre-existing test'),
}).describe('PerformanceTestParameters contains parameters to run a performance test')

export type PerformanceTestParameters = typeof PerformanceTestParametersSchema.infer

export const PluginConfigArgsSchema = type({
  Description: type('string').describe('description'),
  Name: type('string').describe('name'),
  Settable: type('string[]').describe('settable'),
  Value: type('string[]').describe('value'),
}).describe('PluginConfigArgs plugin config args')

export type PluginConfigArgs = typeof PluginConfigArgsSchema.infer

export const PluginEnvSchema = type({
  Description: type('string').describe('description'),
  Name: type('string').describe('name'),
  Settable: type('string[]').describe('settable'),
  Value: type('string').describe('value'),
}).describe('PluginEnv plugin env')

export type PluginEnv = typeof PluginEnvSchema.infer

export const PluginInterfaceTypeSchema = type({
  Capability: type('string').describe('capability'),
  Prefix: type('string').describe('prefix'),
  Version: type('string').describe('version'),
}).describe('PluginInterfaceType plugin interface type')

export type PluginInterfaceType = typeof PluginInterfaceTypeSchema.infer

export const PluginConfigInterfaceSchema = type({
  'ProtocolScheme?': type('string').describe(
    'Protocol to use for clients connecting to the plugin.',
  ),
  Socket: type('string').describe('socket'),
  Types: type(PluginInterfaceTypeSchema).array().describe('types'),
}).describe('PluginConfigInterface The interface between Docker and the plugin')

export type PluginConfigInterface = typeof PluginConfigInterfaceSchema.infer

export const PluginDeviceSchema = type({
  Description: type('string').describe('description'),
  Name: type('string').describe('name'),
  Path: type('string').describe('path'),
  Settable: type('string[]').describe('settable'),
}).describe('PluginDevice plugin device')

export type PluginDevice = typeof PluginDeviceSchema.infer

export const PluginConfigLinuxSchema = type({
  AllowAllDevices: type('boolean').describe('allow all devices'),
  Capabilities: type('string[]').describe('capabilities'),
  Devices: type(PluginDeviceSchema).array().describe('devices'),
}).describe('PluginConfigLinux plugin config linux')

export type PluginConfigLinux = typeof PluginConfigLinuxSchema.infer

export const PluginMountSchema = type({
  Description: type('string').describe('description'),
  Destination: type('string').describe('destination'),
  Name: type('string').describe('name'),
  Options: type('string[]').describe('options'),
  Settable: type('string[]').describe('settable'),
  Source: type('string').describe('source'),
  Type: type('string').describe('type'),
}).describe('PluginMount plugin mount')

export type PluginMount = typeof PluginMountSchema.infer

export const PluginConfigNetworkSchema = type({ Type: type('string').describe('type') }).describe(
  'PluginConfigNetwork plugin config network',
)

export type PluginConfigNetwork = typeof PluginConfigNetworkSchema.infer

export const PluginConfigUserSchema = type({
  'GID?': type('number.integer >= 0 & number.integer <= 4294967295').describe('g ID'),
  'UID?': type('number.integer >= 0 & number.integer <= 4294967295').describe('UID'),
}).describe('PluginConfigUser plugin config user')

export type PluginConfigUser = typeof PluginConfigUserSchema.infer

export const PluginConfigRootfsSchema = type({
  'diff_ids?': type('string[]').describe('diff ids'),
  'type?': type('string').describe('type'),
}).describe('PluginConfigRootfs plugin config rootfs')

export type PluginConfigRootfs = typeof PluginConfigRootfsSchema.infer

export const PluginConfigSchema = type({
  Args: PluginConfigArgsSchema,
  Description: type('string').describe('description'),
  'DockerVersion?': type('string').describe('Docker Version used to create the plugin'),
  Documentation: type('string').describe('documentation'),
  Entrypoint: type('string[]').describe('entrypoint'),
  Env: type(PluginEnvSchema).array().describe('env'),
  Interface: PluginConfigInterfaceSchema,
  IpcHost: type('boolean').describe('ipc host'),
  Linux: PluginConfigLinuxSchema,
  Mounts: type(PluginMountSchema).array().describe('mounts'),
  Network: PluginConfigNetworkSchema,
  PidHost: type('boolean').describe('pid host'),
  PropagatedMount: type('string').describe('propagated mount'),
  'User?': PluginConfigUserSchema,
  WorkDir: type('string').describe('work dir'),
  'rootfs?': PluginConfigRootfsSchema,
})

export type PluginConfig = typeof PluginConfigSchema.infer

export const PluginSettingsSchema = type({
  Args: type('string[]').describe('args'),
  Devices: type(PluginDeviceSchema).array().describe('devices'),
  Env: type('string[]').describe('env'),
  Mounts: type(PluginMountSchema).array().describe('mounts'),
})

export type PluginSettings = typeof PluginSettingsSchema.infer

export const PluginSchema = type({
  Config: PluginConfigSchema,
  Enabled: type('boolean').describe(
    'True if the plugin is running. False if the plugin is not running, only installed.',
  ),
  'Id?': type('string').describe('Id'),
  Name: type('string').describe('name'),
  'PluginReference?': type('string').describe(
    'plugin remote reference used to push/pull the plugin',
  ),
  Settings: PluginSettingsSchema,
}).describe('Plugin A plugin for the Engine API')

export type Plugin = typeof PluginSchema.infer

export const PortSchema = type({
  'IP?': type('string').describe("Host IP address that the container's port is mapped to"),
  PrivatePort: type('number.integer').describe('Port on the container'),
  'PublicPort?': type('number.integer').describe('Port exposed on the host'),
  Type: type('string').describe('type'),
}).describe('Port An open port on a container')

export type Port = typeof PortSchema.infer

export const PrometheusSchema = type({
  'prometheusURL?': 'string',
  'selectedPrometheusBoardsConfigs?': type(SelectedGrafanaConfigSchema).array(),
}).describe('Prometheus represents the prometheus session config')

export type Prometheus = typeof PrometheusSchema.infer

export const PreferenceSchema = type({
  'anonymousPerfResults?': 'boolean',
  'anonymousUsageStats?': 'boolean',
  'grafana?': GrafanaSchema,
  'k8sConfig?': K8SConfigSchema,
  'loadTestPrefs?': LoadTestPreferencesSchema,
  'meshAdapters?': type(AdapterSchema).array(),
  'prometheus?': PrometheusSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Preference represents the data stored in session / local DB')

export type Preference = typeof PreferenceSchema.infer

export const PreferenceParamsSchema = type({
  'anonymousPerfResults?': 'boolean',
  'anonymousUsageStats?': 'boolean',
}).describe('Parameters to updates Anonymous stats')

export type PreferenceParams = typeof PreferenceParamsSchema.infer

export const ProtocolSchema = type('string')

export type Protocol = typeof ProtocolSchema.infer

export const ProviderTypeSchema = type('string').describe(
  'ProviderType - for representing provider types',
)

export type ProviderType = typeof ProviderTypeSchema.infer

export const ProviderPropertiesSchema = type({
  'capabilities?': CapabilitiesSchema,
  'extensions?': ExtensionsSchema,
  'package_url?': 'string',
  'package_version?': 'string',
  'provider_description?': 'string[]',
  'provider_name?': 'string',
  'provider_type?': ProviderTypeSchema,
  'provider_url?': 'string',
}).describe('ProviderProperties represents the structure of properties that a provider has')

export type ProviderProperties = typeof ProviderPropertiesSchema.infer

export const ScheduleSchema = type({
  'cron_expression?': type('string').describe(
    'CronExpression is the UNIX cron expression (quartz expression)',
  ),
  'id?': UUIDSchema,
}).describe('Schedule is the struct for representing schedules')

export type Schedule = typeof ScheduleSchema.infer

export const SchedulesAPIResponseSchema = type({
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'schedules?': type(ScheduleSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
}).describe('API response model for SchedulesAPI')

export type SchedulesAPIResponse = typeof SchedulesAPIResponseSchema.infer

export const ServiceExternalTrafficPolicyTypeSchema = type('string').describe(
  'Service External Traffic Policy Type string',
)

export type ServiceExternalTrafficPolicyType = typeof ServiceExternalTrafficPolicyTypeSchema.infer

export const ServicePortSchema = type({
  'appProtocol?': type('string').describe(
    'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
  ),
  'name?': type('string').describe(
    "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
  ),
  'nodePort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port that will be exposed by this service.',
  ),
  'protocol?': ProtocolSchema,
  'targetPort?': IntOrStringSchema,
})

export type ServicePort = typeof ServicePortSchema.infer

export const ServiceAffinitySchema = type('string').describe('Session Affinity Type string')

export type ServiceAffinity = typeof ServiceAffinitySchema.infer

export const SessionAffinityConfigSchema = type({ 'clientIP?': ClientIPConfigSchema })

export type SessionAffinityConfig = typeof SessionAffinityConfigSchema.infer

export const ServiceTypeSchema = type('string').describe(
  'Service Type string describes ingress methods for a service',
)

export type ServiceType = typeof ServiceTypeSchema.infer

export const ServiceSpecSchema = type({
  'clusterIP?': type('string').describe(
    'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
  ),
  'externalIPs?': type('string[]').describe(
    'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
  ),
  'externalName?': type('string').describe(
    'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
  ),
  'externalTrafficPolicy?': ServiceExternalTrafficPolicyTypeSchema,
  'healthCheckNodePort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
  ),
  'ipFamily?': IPFamilySchema,
  'loadBalancerIP?': type('string').describe(
    'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
  ),
  'loadBalancerSourceRanges?': type('string[]').describe(
    'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
  ),
  'ports?': type(ServicePortSchema)
    .array()
    .describe(
      'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
    ),
  'publishNotReadyAddresses?': type('boolean').describe(
    "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
  ),
  'selector?': type({ '[string]': 'string' }).describe(
    'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
  ),
  'sessionAffinity?': ServiceAffinitySchema,
  'sessionAffinityConfig?': SessionAffinityConfigSchema,
  'topologyKeys?': type('string[]').describe(
    'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
  ),
  'type?': ServiceTypeSchema,
})

export type ServiceSpec = typeof ServiceSpecSchema.infer

export const ServiceStatusSchema = type({ 'loadBalancer?': LoadBalancerStatusSchema })

export type ServiceStatus = typeof ServiceStatusSchema.infer

export const ServiceSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
  ),
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'clusterName?': type('string').describe(
    'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
  ),
  'creationTimestamp?': TimeSchema,
  'deletionGracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
    ),
  'deletionTimestamp?': TimeSchema,
  'finalizers?': type('string[]').describe(
    'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
  ),
  'generateName?': type('string').describe(
    'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
  ),
  'generation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
  ),
  'managedFields?': type(ManagedFieldsEntrySchema)
    .array()
    .describe(
      "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
    ),
  'name?': type('string').describe(
    'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
  ),
  'namespace?': type('string').describe(
    'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
  ),
  'ownerReferences?': type(OwnerReferenceSchema)
    .array()
    .describe(
      'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
    ),
  'resourceVersion?': type('string').describe(
    'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
  ),
  'selfLink?': type('string').describe(
    'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
  ),
  'spec?': ServiceSpecSchema,
  'status?': ServiceStatusSchema,
  'uid?': UIDSchema,
}).describe(
  'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
)

export type Service = typeof ServiceSchema.infer

export const ServiceUpdateResponseSchema = type({
  'Warnings?': type('string[]').describe('Optional warning messages'),
}).describe('ServiceUpdateResponse service update response')

export type ServiceUpdateResponse = typeof ServiceUpdateResponseSchema.infer

export const VersionSchema = type({
  'build?': 'string',
  'commitsha?': 'string',
  'latest?': 'string',
  'outdated?': 'boolean',
  'release_channel?': 'string',
})

export type Version = typeof VersionSchema.infer

export const VolumeUsageDataSchema = type({
  RefCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
    ),
  Size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
    ),
}).describe(
  'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
)

export type VolumeUsageData = typeof VolumeUsageDataSchema.infer

export const VolumeSchema = type({
  'CreatedAt?': type('string').describe('Date/Time the volume was created.'),
  Driver: type('string').describe('Name of the volume driver used by the volume.'),
  Labels: type({ '[string]': 'string' }).describe('User-defined key/value metadata.'),
  Mountpoint: type('string').describe('Mount path of the volume on the host.'),
  Name: type('string').describe('Name of the volume.'),
  Options: type({ '[string]': 'string' }).describe(
    'The driver specific options used when creating the volume.',
  ),
  Scope: type('string').describe(
    'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
  ),
  'Status?': type({ '[string]': type({}) }).describe(
    'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
  ),
  'UsageData?': VolumeUsageDataSchema,
}).describe('Volume volume')

export type Volume = typeof VolumeSchema.infer

export const VolumeCreateBodySchema = type({
  Driver: type('string').describe('Name of the volume driver to use.'),
  DriverOpts: type({ '[string]': 'string' }).describe(
    'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
  ),
  Labels: type({ '[string]': 'string' }).describe('User-defined key/value metadata.'),
  Name: type('string').describe(
    "The new volume's name. If not specified, Docker generates a name.",
  ),
}).describe('VolumeCreateBody Volume configuration')

export type VolumeCreateBody = typeof VolumeCreateBodySchema.infer

export const VolumeListOKBodySchema = type({
  Volumes: type(VolumeSchema).array().describe('List of volumes'),
  Warnings: type('string[]').describe('Warnings that occurred when fetching the list of volumes'),
}).describe('VolumeListOKBody Volume list response')

export type VolumeListOKBody = typeof VolumeListOKBodySchema.infer

export const TokenSecurityScheme = { in: 'cookie', name: 'token', type: 'apiKey' }

export const PerformanceTestConfigRequestBody = {
  content: {
    'application/json': { schema: PerformanceTestConfigSchema },
    'multipart/form-data': { schema: PerformanceTestConfigSchema },
  },
}
export const IdPostDeployApplicationFileRequestBody = {
  content: { 'multipart/form-data': { schema: type({ 'Upload Yaml/Yml File?': 'File' }) } },
}

export const ApplicationFilesResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryApplicationSchema } },
  description: 'Returns the response of the application files',
}
export const GrafanaBoardsResponseWrapperResponse = {
  content: { 'application/json': { schema: type(GrafanaBoardSchema).array() } },
  description: 'Returns Grafana boards and panels',
}
export const GrafanaConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: GrafanaSchema } },
  description: 'Returns Grafana configs',
}
export const K8sConfigRespWrapperResponse = {
  content: { 'application/json': { schema: K8SConfigSchema } },
  description: 'Returns saved kubernetes config',
}
export const K8sContextsRespWrapperResponse = {
  content: { 'application/json': { schema: type(K8SContextSchema).array() } },
  description: 'Returns kubernetes context list',
}
export const ListProvidersRespWrapperResponse = {
  content: { 'application/json': { schema: type({ '[string]': ProviderPropertiesSchema }) } },
  description: 'Returns a list of available providers',
}
export const LoadTestPreferencesWrapperResponse = {
  content: { 'application/json': { schema: PerformanceTestConfigSchema } },
  description: 'Returns load test preferences',
}
export const MesheryAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: type(AdapterSchema).array() } },
  description: 'Returns all the meshery adapters',
}
export const MesheryApplicationResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryApplicationSchema } },
  description: 'Fetches a single Meshery Application',
}
export const MesheryApplicationsResponseWrapperResponse = {
  content: { 'application/json': { schema: ApplicationsAPIResponseSchema } },
  description: 'Returns all meshery applications',
}
export const MesheryFilterResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryFilterSchema } },
  description: 'Returns a single meshery filter',
}
export const MesheryFiltersResponseWrapperResponse = {
  content: { 'application/json': { schema: FiltersAPIResponseSchema } },
  description: 'Returns all meshery filters',
}
export const MesheryPatternResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryPatternSchema } },
  description: 'Returns a single meshery pattern',
}
export const MesheryPatternsResponseWrapperResponse = {
  content: { 'application/json': { schema: PatternsAPIResponseSchema } },
  description: 'Returns all meshery patterns',
}
export const MesheryVersionRespWrapperResponse = {
  content: { 'application/json': { schema: VersionSchema } },
  description: 'Returns Meshery version',
}
export const NoContentWrapperResponse = { description: '' }
export const PerfSingleResultRespWrapperResponse = {
  content: { 'application/json': { schema: PerformanceSpecSchema } },
  description: 'Returns Single test result',
}
export const PerfTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: PreferenceSchema } },
  description: 'Returns Perf test preference',
}
export const PerformanceProfileResponseWrapperResponse = {
  content: { 'application/json': { schema: PerformanceProfileSchema } },
  description: 'Returns a single performance profile',
}
export const PerformanceProfilesResponseWrapperResponse = {
  content: { 'application/json': { schema: PerformanceProfilesAPIResponseSchema } },
  description: 'Returns all the performance profiles',
}
export const PerformanceResultsResponseWrapperResponse = {
  content: { 'application/json': { schema: PerformanceResultsAPIResponseSchema } },
  description: 'Returns all performance results',
}
export const PrometheusBoardImportRespWrapperResponse = {
  content: { 'application/json': { schema: GrafanaBoardSchema } },
  description: 'Response for prometheus board import',
}
export const PrometheusConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: PrometheusSchema } },
  description: 'Returns prometheus configuration',
}
export const PrometheusStaticBoardRespWrapperResponse = {
  content: { 'application/json': { schema: type({ '[string]': GrafanaBoardSchema }) } },
  description: 'Returns Prometheus static board',
}
export const SchedulesResponseWrapperResponse = {
  content: { 'application/json': { schema: SchedulesAPIResponseSchema } },
  description: 'Returns List of saved schedules',
}
export const SingleScheduleResponseWrapperResponse = {
  content: { 'application/json': { schema: ScheduleSchema } },
  description: 'Returns a single schedules',
}
export const SystemAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: type(AdapterSchema).array() } },
  description: 'Return all the adapters',
}
export const UserLoadTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: PreferenceSchema } },
  description: 'Returns User Load Test Preferencee',
}
export const V1ServicesMapResponseWrapperResponse = {
  content: { 'application/json': { schema: type({ '[string]': type(ServiceSchema).array() }) } },
  description: 'Returns a map for v1 services',
}

export const getApiApplicationIndexHandler = defineHandler({
  response: { '~standard': ApplicationsAPIResponseSchema['~standard'] },
})

export const postApiApplicationIndexHandler = defineHandler({
  response: { '~standard': MesheryApplicationSchema['~standard'] },
})

export const postApiApplicationDeployHandler = defineHandler({
  form: { '~standard': type({ 'Upload Yaml/Yml File?': 'File' })['~standard'] },
  response: { '~standard': MesheryApplicationSchema['~standard'] },
})

export const deleteApiApplicationDeployHandler = defineHandler({})

export const getApiApplicationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MesheryApplicationSchema['~standard'] },
})

export const deleteApiApplicationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiFilterHandler = defineHandler({
  response: { '~standard': FiltersAPIResponseSchema['~standard'] },
})

export const postApiFilterHandler = defineHandler({
  response: { '~standard': MesheryFilterSchema['~standard'] },
})

export const getApiFilterFileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MesheryFilterSchema['~standard'] },
})

export const getApiFilterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MesheryFilterSchema['~standard'] },
})

export const deleteApiFilterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiOamTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
})

export const postApiOamTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
})

export const getApiPatternHandler = defineHandler({
  response: { '~standard': PatternsAPIResponseSchema['~standard'] },
})

export const postApiPatternHandler = defineHandler({
  response: { '~standard': MesheryPatternSchema['~standard'] },
})

export const postApiPatternDeployHandler = defineHandler({
  form: { '~standard': type({ 'Upload Yaml/Yml File?': 'File' })['~standard'] },
})

export const deleteApiPatternDeployHandler = defineHandler({})

export const getApiPatternIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MesheryPatternSchema['~standard'] },
})

export const deleteApiPatternIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiPerfProfileHandler = defineHandler({
  form: {
    '~standard': type({
      'clients?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'body?': 'string',
              'connections?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'content_type?': 'string',
              'cookies?': type({ '[string]': 'string' }),
              'endpoint_urls?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'headers?': type({ '[string]': 'string' }),
              'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'load_generator?': 'string',
              'protocol?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'rps?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        )
        .describe('Single or distributed load generators'),
      'duration?': type('string').describe('Length of time the endpoint will be under load'),
      'id?': 'string',
      'labels?': type({ '[string]': 'string' }),
      'name?': 'string',
      'smp_version?': type('string').describe('Spec version'),
    })['~standard'],
  },
  json: { '~standard': PerformanceTestConfigSchema['~standard'] },
})

export const getApiPerfProfileResultHandler = defineHandler({
  response: { '~standard': PerformanceResultsAPIResponseSchema['~standard'] },
})

export const getApiPerfProfileResultIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PerformanceSpecSchema['~standard'] },
})

export const getApiProviderHandler = defineHandler({
  query: { '~standard': type({ 'provider?': 'string' })['~standard'] },
})

export const getApiProviderCapabilitiesHandler = defineHandler({})

export const getApiProviderExtensionHandler = defineHandler({})

export const getApiProvidersHandler = defineHandler({
  response: { '~standard': type({ '[string]': ProviderPropertiesSchema })['~standard'] },
})

export const postApiSystemAdapterManageHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type(AdapterSchema).array()['~standard'] },
})

export const deleteApiSystemAdapterManageHandler = defineHandler({
  query: { '~standard': type({ 'adapter?': 'string' })['~standard'] },
})

export const postApiSystemAdapterOperationHandler = defineHandler({
  query: {
    '~standard': type({
      'adapter?': 'string',
      'query?': 'string',
      'customBody?': 'string',
      'namespace?': 'string',
      'deleteOp?': 'string',
    })['~standard'],
  },
})

export const getApiSystemAdaptersHandler = defineHandler({
  query: { '~standard': type({ 'adapter?': 'string' })['~standard'] },
  response: { '~standard': type(AdapterSchema).array()['~standard'] },
})

export const postApiSystemKubernetesHandler = defineHandler({
  response: { '~standard': K8SConfigSchema['~standard'] },
})

export const deleteApiSystemKubernetesHandler = defineHandler({})

export const postApiSystemKubernetesContextsHandler = defineHandler({
  response: { '~standard': type(K8SContextSchema).array()['~standard'] },
})

export const getApiSystemKubernetesPingHandler = defineHandler({})

export const getApiSystemMeshsyncGrafanaHandler = defineHandler({
  response: { '~standard': type({ '[string]': type(ServiceSchema).array() })['~standard'] },
})

export const getApiSystemMeshsyncPrometheusHandler = defineHandler({
  response: { '~standard': type({ '[string]': type(ServiceSchema).array() })['~standard'] },
})

export const getApiSystemSyncHandler = defineHandler({
  response: { '~standard': PreferenceSchema['~standard'] },
})

export const getApiSystemVersionHandler = defineHandler({
  response: { '~standard': VersionSchema['~standard'] },
})

export const postApiTelemetryMetricsBoardImportHandler = defineHandler({
  response: { '~standard': GrafanaBoardSchema['~standard'] },
})

export const postApiTelemetryMetricsBoardsHandler = defineHandler({
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type({
          'board?': type({
            'org_id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
              ),
            'panels?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'alert?': type({
                    'alertRuleTags?': type({ '[string]': 'string' }),
                    'conditions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'evaluator?': type({
                            'params?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                              ).array(),
                            ),
                            'type?': 'string',
                          }),
                          'operator?': AlertOperatorSchema,
                          'query?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                          }),
                          'reducer?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                            'type?': 'string',
                          }),
                          'type?': 'string',
                        }),
                      ).array(),
                    ),
                    'executionErrorState?': 'string',
                    'for?': 'string',
                    'frequency?': 'string',
                    'handler?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'message?': 'string',
                    'name?': 'string',
                    'noDataState?': 'string',
                    'notifications?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'disableResolveMessage?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'frequency?': 'string',
                          'id?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'isDefault?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'name?': 'string',
                          'sendReminder?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'settings?': type({}),
                          'type?': 'string',
                          'uid?': 'string',
                        }).describe(
                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                        ),
                      ).array(),
                    ),
                  }),
                  'aliasColors?': type({}),
                  'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'cards?': type({
                    'cardPadding?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'cardRound?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'collapsed?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'color?': type({
                    'cardColor?': 'string',
                    'colorScale?': 'string',
                    'colorScheme?': 'string',
                    'exponent?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'max?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'min?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'mode?': 'string',
                  }),
                  'colorBackground?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colorValue?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colors?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'columns?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ColumnSchema).array(),
                  ),
                  'content?': 'string',
                  'dashLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'dashboardTags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'dashes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'dataFormat?': 'string',
                  'datasource?': 'string',
                  'decimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'description?': 'string',
                  'editable?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'fieldConfig?': type({
                    'defaults?': type({
                      'threshold?': type({
                        'mode?': 'string',
                        'steps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                        ),
                      }),
                      'unit?': 'string',
                    }),
                  }),
                  'fill?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'folderId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'format?': 'string',
                  'gauge?': type({
                    'maxValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'minValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'thresholdLabels?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'thresholdMarkers?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a stat'),
                  'gridPos?': type({
                    'h?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'w?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'x?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'y?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'headings?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'height?': type({}),
                  'hideTimeOverride?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'hideZeroBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'highlightCards?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'leftYAxisLabel?': 'string',
                  'legend?': type({
                    'alignAsTable?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'current?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideEmpty?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideZero?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'rightSide?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'sideWidth?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'values?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a graph panel'),
                  'limit?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'linewidth?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'links?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'asDropdown?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'dashUri?': 'string',
                        'dashboard?': 'string',
                        'icon?': 'string',
                        'includeVars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'keepTime?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'params?': 'string',
                        'tags?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'targetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'title?': 'string',
                        'tooltip?': 'string',
                        'type?': 'string',
                        'url?': 'string',
                      }),
                    ).array(),
                  ),
                  'mappingType?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'mappingTypes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'name?': 'string',
                        'value?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }),
                    ).array(),
                  ),
                  'maxDataPoints?': type({
                    'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'Value?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'minSpan?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'mode?': 'string',
                  'nameFilter?': 'string',
                  'nullPointMode?': 'string',
                  'onlyAlertsOnDashboard?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'options?': type({
                    'colorMode?': 'string',
                    'content?': 'string',
                    'displayMode?': 'string',
                    'graphMode?': 'string',
                    'justifyMode?': 'string',
                    'mode?': 'string',
                    'orientation?': 'string',
                    'reduceOptions?': type({
                      'calcs?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'fields?': 'string',
                      'values?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }),
                    'textMode?': 'string',
                  }),
                  'pageSize?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'panels?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(PanelSchema).array(),
                  ),
                  'percentage?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'pointradius?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'points?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'postfix?': 'string',
                  'postfixFontSize?': 'string',
                  'prefix?': 'string',
                  'prefixFontSize?': 'string',
                  'query?': 'string',
                  'rangeMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(RangeMapSchema).array(),
                  ),
                  'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'renderer?': 'string',
                  'repeat?': 'string',
                  'repeatPanelId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    )
                    .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                  'reverseYBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'rightYAxisLabel?': 'string',
                  'scopedVars?': type({
                    '[string]': type({
                      'selected?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'text?': 'string',
                      'value?': 'string',
                    }),
                  }),
                  'scroll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'seriesOverrides?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'bars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'color?': 'string',
                        'dashes?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'fill?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'fillBelowTo?': 'string',
                        'legend?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'lines?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linewidth?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'nullPointMode?': 'string',
                        'stack?': type({
                          'Flag?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': 'string',
                        }),
                        'transform?': 'string',
                        'yaxis?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'zindex?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                  'show?': 'string',
                  'showHeader?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'sort?': type({
                    'col?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'sortOrder?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'spaceLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'span?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'sparkline?': type({
                    'fillColor?': 'string',
                    'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'lineColor?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'ymax?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'ymin?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }).describe('for a stat'),
                  'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'stateFilter?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'steppedLine?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'styles?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'colorMode?': 'string',
                        'colors?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'dateFormat?': 'string',
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= 0n && data <= 18446744073709551615n) ||
                              ctx.mustBe('a uint64'),
                          ),
                        'link?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTargetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTooltip?': 'string',
                        'linkUrl?': 'string',
                        'mappingType?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'pattern?': 'string',
                        'thresholds?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'type?': 'string',
                        'unit?': 'string',
                        'valueMaps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(ValueMapSchema).array(),
                        ),
                      }).describe('for a table'),
                    ).array(),
                  ),
                  'tags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'targets?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'aliasBy?': 'string',
                        'alignOptions?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'expanded?': type(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              'label?': 'string',
                              'options?': type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type({
                                    'label?': 'string',
                                    'metricKinds?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    'text?': 'string',
                                    'value?': 'string',
                                    'valueTypes?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                  }).describe(
                                    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                  ),
                                ).array(),
                              ),
                            }).describe(
                              'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                            ),
                          ).array(),
                        ),
                        'alignmentPeriod?': 'string',
                        'bucketAggs?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'field?': 'string',
                              'id?': 'string',
                              'settings?': type({
                                'interval?': 'string',
                                'min_doc_count?': type({}),
                                'order?': 'string',
                                'orderBy?': 'string',
                                'size?': 'string',
                              }),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'crossSeriesReducer?': 'string',
                        'datasource?': 'string',
                        'dimensions?': type({ '[string]': 'string' }),
                        'dsType?': type('string').describe('For Elasticsearch'),
                        'expr?': type('string').describe('For Prometheus'),
                        'filters?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'format?': 'string',
                        'group?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'groupBys?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'hide?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'instant?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'interval?': 'string',
                        'intervalFactor?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'legendFormat?': 'string',
                        'measurement?': type('string').describe('For InfluxDB'),
                        'metricColumn?': 'string',
                        'metricKind?': 'string',
                        'metricName?': 'string',
                        'metricType?': 'string',
                        'metrics?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                          ).array(),
                        ),
                        'namespace?': type('string').describe('For CloudWatch'),
                        'perSeriesAligner?': 'string',
                        'period?': 'string',
                        'projectName?': type('string').describe(
                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                        ),
                        'query?': 'string',
                        'rawQuery?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'rawSql?': 'string',
                        'refId?': 'string',
                        'region?': 'string',
                        'select?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type({
                                  'params?': type('unknown')
                                    .pipe((data) =>
                                      data === undefined || Array.isArray(data) ? data : [data],
                                    )
                                    .to('string[]'),
                                  'type?': 'string',
                                }),
                              ).array(),
                            ),
                          ).array(),
                        ),
                        'statistics?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'step?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'table?': type('string').describe('For PostgreSQL'),
                        'target?': type('string').describe('For Graphite'),
                        'timeColumn?': 'string',
                        'timeField?': 'string',
                        'valueType?': 'string',
                        'where?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'datatype?': 'string',
                              'name?': 'string',
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                      }).describe('for an any panel'),
                    ).array(),
                  ),
                  'thresholds?': 'string',
                  'timeFrom?': 'string',
                  'timeShift?': 'string',
                  'title?': 'string',
                  'tooltip?': type({
                    'msResolution?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'shared?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'sort?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'value_type?': 'string',
                  }),
                  'tooltipDecimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'transform?': 'string',
                  'transparent?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'type?': 'string',
                  'valueFontSize?': 'string',
                  'valueMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ValueMapSchema).array(),
                  ),
                  'valueName?': 'string',
                  'x-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'xAxis?': type({
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }),
                  'xBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'xBucketSize?': 'string',
                  'xaxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'label?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'min?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'y-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'yAxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': 'string',
                    'min?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'splitFactor?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'yBucketBound?': 'string',
                  'yBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'yBucketSize?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'y_formats?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'yaxes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'format?': 'string',
                        'label?': 'string',
                        'logBase?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'max?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'min?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'show?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
            'slug?': 'string',
            'template_vars?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'datasource?': type({
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'name?': 'string',
                  }).describe('GrafanaDataSource represents a Grafana datasource like Prometheus'),
                  'hide?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                  'name?': 'string',
                  'query?': 'string',
                  'value?': type({}),
                }).describe('GrafanaTemplateVars represents template variables in a bboard'),
              ).array(),
            ),
            'title?': 'string',
            'uid?': 'string',
            'uri?': 'string',
          }).describe('GrafanaBoard represents a Grafana board'),
          'panels?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'alert?': type({
                  'alertRuleTags?': type({ '[string]': 'string' }),
                  'conditions?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'evaluator?': type({
                          'params?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'type?': 'string',
                        }),
                        'operator?': AlertOperatorSchema,
                        'query?': type({
                          'params?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                        }),
                        'reducer?': type({
                          'params?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'type?': 'string',
                        }),
                        'type?': 'string',
                      }),
                    ).array(),
                  ),
                  'executionErrorState?': 'string',
                  'for?': 'string',
                  'frequency?': 'string',
                  'handler?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'message?': 'string',
                  'name?': 'string',
                  'noDataState?': 'string',
                  'notifications?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'disableResolveMessage?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'frequency?': 'string',
                        'id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'isDefault?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'name?': 'string',
                        'sendReminder?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'settings?': type({}),
                        'type?': 'string',
                        'uid?': 'string',
                      }).describe(
                        'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                      ),
                    ).array(),
                  ),
                }),
                'aliasColors?': type({}),
                'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'cards?': type({
                  'cardPadding?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'cardRound?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                }),
                'collapsed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'color?': type({
                  'cardColor?': 'string',
                  'colorScale?': 'string',
                  'colorScheme?': 'string',
                  'exponent?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'max?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'min?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'mode?': 'string',
                }),
                'colorBackground?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'colorValue?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'colors?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'columns?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ColumnSchema).array(),
                ),
                'content?': 'string',
                'dashLength?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'dashboardTags?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'dashes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'dataFormat?': 'string',
                'datasource?': 'string',
                'decimals?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'description?': 'string',
                'editable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'fieldConfig?': type({
                  'defaults?': type({
                    'threshold?': type({
                      'mode?': 'string',
                      'steps?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                      ),
                    }),
                    'unit?': 'string',
                  }),
                }),
                'fill?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'folderId?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'format?': 'string',
                'gauge?': type({
                  'maxValue?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'minValue?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'thresholdLabels?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'thresholdMarkers?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                }).describe('for a stat'),
                'gridPos?': type({
                  'h?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'w?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'x?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'y?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
                'headings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'height?': type({}),
                'hideTimeOverride?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'hideZeroBuckets?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'highlightCards?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'leftYAxisLabel?': 'string',
                'legend?': type({
                  'alignAsTable?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'current?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'hideEmpty?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'hideZero?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'rightSide?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'sideWidth?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'values?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                }).describe('for a graph panel'),
                'limit?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'linewidth?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'links?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'asDropdown?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'dashUri?': 'string',
                      'dashboard?': 'string',
                      'icon?': 'string',
                      'includeVars?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'keepTime?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'params?': 'string',
                      'tags?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'targetBlank?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'title?': 'string',
                      'tooltip?': 'string',
                      'type?': 'string',
                      'url?': 'string',
                    }),
                  ).array(),
                ),
                'mappingType?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'mappingTypes?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'name?': 'string',
                      'value?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                ),
                'maxDataPoints?': type({
                  'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'Value?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
                'minSpan?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
                'mode?': 'string',
                'nameFilter?': 'string',
                'nullPointMode?': 'string',
                'onlyAlertsOnDashboard?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'options?': type({
                  'colorMode?': 'string',
                  'content?': 'string',
                  'displayMode?': 'string',
                  'graphMode?': 'string',
                  'justifyMode?': 'string',
                  'mode?': 'string',
                  'orientation?': 'string',
                  'reduceOptions?': type({
                    'calcs?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'fields?': 'string',
                    'values?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }),
                  'textMode?': 'string',
                }),
                'pageSize?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'panels?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(PanelSchema).array(),
                ),
                'percentage?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'pointradius?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
                'points?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'postfix?': 'string',
                'postfixFontSize?': 'string',
                'prefix?': 'string',
                'prefixFontSize?': 'string',
                'query?': 'string',
                'rangeMaps?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(RangeMapSchema).array(),
                ),
                'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'renderer?': 'string',
                'repeat?': 'string',
                'repeatPanelId?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  )
                  .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                'reverseYBuckets?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'rightYAxisLabel?': 'string',
                'scopedVars?': type({
                  '[string]': type({
                    'selected?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'text?': 'string',
                    'value?': 'string',
                  }),
                }),
                'scroll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'seriesOverrides?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'alias?': 'string',
                      'bars?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'color?': 'string',
                      'dashes?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'fill?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'fillBelowTo?': 'string',
                      'legend?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'lines?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'linewidth?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'nullPointMode?': 'string',
                      'stack?': type({
                        'Flag?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': 'string',
                      }),
                      'transform?': 'string',
                      'yaxis?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'zindex?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }).describe('for a graph panel'),
                  ).array(),
                ),
                'show?': 'string',
                'showHeader?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'sort?': type({
                  'col?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                }).describe('for a graph panel'),
                'sortOrder?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'spaceLength?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                  ),
                'span?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
                'sparkline?': type({
                  'fillColor?': 'string',
                  'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'lineColor?': 'string',
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'ymax?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'ymin?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                }).describe('for a stat'),
                'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'stateFilter?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'steppedLine?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'styles?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'alias?': 'string',
                      'colorMode?': 'string',
                      'colors?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'dateFormat?': 'string',
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                        ),
                      'link?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'linkTargetBlank?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'linkTooltip?': 'string',
                      'linkUrl?': 'string',
                      'mappingType?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'pattern?': 'string',
                      'thresholds?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'type?': 'string',
                      'unit?': 'string',
                      'valueMaps?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(ValueMapSchema).array(),
                      ),
                    }).describe('for a table'),
                  ).array(),
                ),
                'tags?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'targets?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'alias?': 'string',
                      'aliasBy?': 'string',
                      'alignOptions?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'expanded?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'label?': 'string',
                            'options?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type({
                                  'label?': 'string',
                                  'metricKinds?': type('unknown')
                                    .pipe((data) =>
                                      data === undefined || Array.isArray(data) ? data : [data],
                                    )
                                    .to('string[]'),
                                  'text?': 'string',
                                  'value?': 'string',
                                  'valueTypes?': type('unknown')
                                    .pipe((data) =>
                                      data === undefined || Array.isArray(data) ? data : [data],
                                    )
                                    .to('string[]'),
                                }).describe(
                                  'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                ),
                              ).array(),
                            ),
                          }).describe(
                            'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                          ),
                        ).array(),
                      ),
                      'alignmentPeriod?': 'string',
                      'bucketAggs?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'field?': 'string',
                            'id?': 'string',
                            'settings?': type({
                              'interval?': 'string',
                              'min_doc_count?': type({}),
                              'order?': 'string',
                              'orderBy?': 'string',
                              'size?': 'string',
                            }),
                            'type?': 'string',
                          }),
                        ).array(),
                      ),
                      'crossSeriesReducer?': 'string',
                      'datasource?': 'string',
                      'dimensions?': type({ '[string]': 'string' }),
                      'dsType?': type('string').describe('For Elasticsearch'),
                      'expr?': type('string').describe('For Prometheus'),
                      'filters?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'format?': 'string',
                      'group?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                            'type?': 'string',
                          }),
                        ).array(),
                      ),
                      'groupBys?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'hide?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'instant?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'interval?': 'string',
                      'intervalFactor?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'legendFormat?': 'string',
                      'measurement?': type('string').describe('For InfluxDB'),
                      'metricColumn?': 'string',
                      'metricKind?': 'string',
                      'metricName?': 'string',
                      'metricType?': 'string',
                      'metrics?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                        ).array(),
                      ),
                      'namespace?': type('string').describe('For CloudWatch'),
                      'perSeriesAligner?': 'string',
                      'period?': 'string',
                      'projectName?': type('string').describe(
                        'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                      ),
                      'query?': 'string',
                      'rawQuery?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'rawSql?': 'string',
                      'refId?': 'string',
                      'region?': 'string',
                      'select?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'params?': type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                        ).array(),
                      ),
                      'statistics?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'step?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'table?': type('string').describe('For PostgreSQL'),
                      'target?': type('string').describe('For Graphite'),
                      'timeColumn?': 'string',
                      'timeField?': 'string',
                      'valueType?': 'string',
                      'where?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'datatype?': 'string',
                            'name?': 'string',
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                            'type?': 'string',
                          }),
                        ).array(),
                      ),
                    }).describe('for an any panel'),
                  ).array(),
                ),
                'thresholds?': 'string',
                'timeFrom?': 'string',
                'timeShift?': 'string',
                'title?': 'string',
                'tooltip?': type({
                  'msResolution?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'sort?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'value_type?': 'string',
                }),
                'tooltipDecimals?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'transform?': 'string',
                'transparent?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'type?': 'string',
                'valueFontSize?': 'string',
                'valueMaps?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ValueMapSchema).array(),
                ),
                'valueName?': 'string',
                'x-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'xAxis?': type({
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                }),
                'xBucketNumber?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'xBucketSize?': 'string',
                'xaxis?': type({
                  'decimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'format?': 'string',
                  'label?': 'string',
                  'logBase?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'max?': type({
                    'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'Value?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'min?': type({
                    'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'Value?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                }).describe('for a graph panel'),
                'y-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'yAxis?': type({
                  'decimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'format?': 'string',
                  'logBase?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'max?': 'string',
                  'min?': 'string',
                  'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'splitFactor?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                }),
                'yBucketBound?': 'string',
                'yBucketNumber?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'yBucketSize?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'y_formats?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'yaxes?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'format?': 'string',
                      'label?': 'string',
                      'logBase?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'max?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'min?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                  ).array(),
                ),
              }),
            ).array(),
          ),
          'templateVars?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        }).describe(
          'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
        ),
      ).array(),
    )['~standard'],
  },
  json: { '~standard': type(SelectedGrafanaConfigSchema).array()['~standard'] },
})

export const getApiTelemetryMetricsConfigHandler = defineHandler({
  response: { '~standard': PrometheusSchema['~standard'] },
})

export const postApiTelemetryMetricsConfigHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const deleteApiTelemetryMetricsConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({
  query: { '~standard': type({ 'dashboardSearch?': 'string' })['~standard'] },
  response: { '~standard': type(GrafanaBoardSchema).array()['~standard'] },
})

export const postApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaConfigHandler = defineHandler({
  response: { '~standard': GrafanaSchema['~standard'] },
})

export const postApiTelemetryMetricsGrafanaConfigHandler = defineHandler({
  form: { '~standard': GrafanaConfigParamsSchema['~standard'] },
  json: { '~standard': GrafanaConfigParamsSchema['~standard'] },
})

export const deleteApiTelemetryMetricsGrafanaConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaPingHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaQueryHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaScanHandler = defineHandler({
  response: { '~standard': type({ '[string]': type(ServiceSchema).array() })['~standard'] },
})

export const getApiTelemetryMetricsPingHandler = defineHandler({})

export const getApiTelemetryMetricsQueryHandler = defineHandler({})

export const getApiTelemetryMetricsStaticBoardHandler = defineHandler({
  response: { '~standard': type({ '[string]': GrafanaBoardSchema })['~standard'] },
})

export const getApiUserLoginHandler = defineHandler({})

export const getApiUserLogoutHandler = defineHandler({})

export const getApiUserPerformanceProfilesHandler = defineHandler({
  response: { '~standard': PerformanceProfilesAPIResponseSchema['~standard'] },
})

export const postApiUserPerformanceProfilesHandler = defineHandler({
  form: {
    '~standard': type({
      'concurrent_request?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('number of concurrent requests'),
      'duration?': type('string').describe('duration of tests e.g. 30s'),
      'endpoints?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('array of urls of performance results'),
      'load_generators?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('array of load generators'),
      'name?': type('string').describe('name of performance profile'),
      'qps?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('qps in integer'),
      'service_mesh?': type('string').describe('service mesh for performance tests'),
    }).describe(
      'PerformanceProfileParameters structs contains parameters to save a performance profile',
    )['~standard'],
  },
  json: { '~standard': PerformanceProfileParametersSchema['~standard'] },
  response: { '~standard': PerformanceProfileSchema['~standard'] },
})

export const getApiUserPerformanceProfilesResultsHandler = defineHandler({
  response: { '~standard': PerformanceResultsAPIResponseSchema['~standard'] },
})

export const getApiUserPerformanceProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PerformanceProfileSchema['~standard'] },
})

export const deleteApiUserPerformanceProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getApiUserPerformanceProfilesIdResultsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PerformanceResultsAPIResponseSchema['~standard'] },
})

export const getApiUserPerformanceProfilesIdRunHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiUserPrefsHandler = defineHandler({
  response: { '~standard': PreferenceSchema['~standard'] },
})

export const postApiUserPrefsHandler = defineHandler({
  response: { '~standard': PreferenceSchema['~standard'] },
})

export const getApiUserPrefsPerfHandler = defineHandler({
  query: { '~standard': type({ 'uuid?': 'string.uuid' })['~standard'] },
  response: { '~standard': PerformanceTestConfigSchema['~standard'] },
})

export const postApiUserPrefsPerfHandler = defineHandler({
  form: {
    '~standard': type({
      'clients?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'body?': 'string',
              'connections?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'content_type?': 'string',
              'cookies?': type({ '[string]': 'string' }),
              'endpoint_urls?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'headers?': type({ '[string]': 'string' }),
              'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'load_generator?': 'string',
              'protocol?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'rps?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        )
        .describe('Single or distributed load generators'),
      'duration?': type('string').describe('Length of time the endpoint will be under load'),
      'id?': 'string',
      'labels?': type({ '[string]': 'string' }),
      'name?': 'string',
      'smp_version?': type('string').describe('Spec version'),
    })['~standard'],
  },
  json: { '~standard': PerformanceTestConfigSchema['~standard'] },
})

export const deleteApiUserPrefsPerfHandler = defineHandler({
  query: { '~standard': type({ 'uuid?': 'string.uuid' })['~standard'] },
})

export const getApiUserSchedulesHandler = defineHandler({
  response: { '~standard': SchedulesAPIResponseSchema['~standard'] },
})

export const postApiUserSchedulesHandler = defineHandler({
  response: { '~standard': ScheduleSchema['~standard'] },
})

export const getApiUserSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ScheduleSchema['~standard'] },
})

export const deleteApiUserSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SchedulesAPIResponseSchema['~standard'] },
})

export const getApiUserTokenHandler = defineHandler({})

export const postApiUserTokenHandler = defineHandler({})

export const getProviderHandler = defineHandler({})
