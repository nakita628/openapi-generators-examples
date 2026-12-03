import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const OpCategorySchema = Schema.Number.check(Schema.isInt32())

export type OpCategory = Schema.Schema.Type<typeof OpCategorySchema>

export const SupportedOperationSchema = Schema.Struct({
  category: Schema.optionalKey(OpCategorySchema),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type SupportedOperation = Schema.Schema.Type<typeof SupportedOperationSchema>

export const AdapterSchema = Schema.Struct({
  adapter_location: Schema.optionalKey(Schema.String),
  git_commit_sha: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  ops: Schema.optionalKey(Schema.Array(SupportedOperationSchema)),
  version: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Adapter represents an adapter in Meshery' })

export type Adapter = Schema.Schema.Type<typeof AdapterSchema>

export const AlertEvaluatorSchema = Schema.Struct({
  params: Schema.optionalKey(Schema.Array(Schema.Number)),
  type: Schema.optionalKey(Schema.String),
})

export type AlertEvaluator = Schema.Schema.Type<typeof AlertEvaluatorSchema>

export const AlertOperatorSchema = Schema.Struct({ type: Schema.optionalKey(Schema.String) })

export type AlertOperator = Schema.Schema.Type<typeof AlertOperatorSchema>

export const AlertQuerySchema = Schema.Struct({
  params: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AlertQuery = Schema.Schema.Type<typeof AlertQuerySchema>

export const AlertReducerSchema = Schema.Struct({
  params: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.String),
})

export type AlertReducer = Schema.Schema.Type<typeof AlertReducerSchema>

export const AlertConditionSchema = Schema.Struct({
  evaluator: Schema.optionalKey(AlertEvaluatorSchema),
  operator: Schema.optionalKey(AlertOperatorSchema),
  query: Schema.optionalKey(AlertQuerySchema),
  reducer: Schema.optionalKey(AlertReducerSchema),
  type: Schema.optionalKey(Schema.String),
})

export type AlertCondition = Schema.Schema.Type<typeof AlertConditionSchema>

export const AlertNotificationSchema = Schema.Struct({
  disableResolveMessage: Schema.optionalKey(Schema.Boolean),
  frequency: Schema.optionalKey(Schema.String),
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
  isDefault: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  sendReminder: Schema.optionalKey(Schema.Boolean),
  settings: Schema.optionalKey(Schema.Struct({})),
  type: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
})

export type AlertNotification = Schema.Schema.Type<typeof AlertNotificationSchema>

export const AlertSchema = Schema.Struct({
  alertRuleTags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  conditions: Schema.optionalKey(Schema.Array(AlertConditionSchema)),
  executionErrorState: Schema.optionalKey(Schema.String),
  for: Schema.optionalKey(Schema.String),
  frequency: Schema.optionalKey(Schema.String),
  handler: Schema.optionalKey(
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
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  noDataState: Schema.optionalKey(Schema.String),
  notifications: Schema.optionalKey(Schema.Array(AlertNotificationSchema)),
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const UUIDSchema = Schema.Array(Schema.Number.check(Schema.isInt()))

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const MapSchema = Schema.Record(Schema.String, Schema.Struct({})).annotate({
  description:
    'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
})

export type Map = Schema.Schema.Type<typeof MapSchema>

export const MesheryApplicationSchema = Schema.Struct({
  application_file: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(UUIDSchema),
  location: Schema.optionalKey(MapSchema),
  name: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
    }),
  ),
}).annotate({
  description: 'MesheryApplication represents the applications that needs to be saved',
})

export type MesheryApplication = Schema.Schema.Type<typeof MesheryApplicationSchema>

export const ApplicationsAPIResponseSchema = Schema.Struct({
  applications: Schema.optionalKey(Schema.Array(MesheryApplicationSchema)),
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({
  description:
    'ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server',
})

export type ApplicationsAPIResponse = Schema.Schema.Type<typeof ApplicationsAPIResponseSchema>

export const AuthenticateOKBodySchema = Schema.Struct({
  IdentityToken: Schema.String.annotate({
    description: 'An opaque token used to authenticate a user after a successful login',
  }),
  Status: Schema.String.annotate({ description: 'The status of the authentication' }),
}).annotate({ description: 'AuthenticateOKBody authenticate o k body' })

export type AuthenticateOKBody = Schema.Schema.Type<typeof AuthenticateOKBodySchema>

export const FloatStringSchema = Schema.Struct({
  Valid: Schema.optionalKey(Schema.Boolean),
  Value: Schema.optionalKey(Schema.Number),
})

export type FloatString = Schema.Schema.Type<typeof FloatStringSchema>

export const AxisSchema = Schema.Struct({
  decimals: Schema.optionalKey(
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
  format: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  logBase: Schema.optionalKey(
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
  max: Schema.optionalKey(FloatStringSchema),
  min: Schema.optionalKey(FloatStringSchema),
  show: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'for a graph panel' })

export type Axis = Schema.Schema.Type<typeof AxisSchema>

export const BoolStringSchema = Schema.Struct({
  Flag: Schema.optionalKey(Schema.Boolean),
  Value: Schema.optionalKey(Schema.String),
})

export type BoolString = Schema.Schema.Type<typeof BoolStringSchema>

export const FeatureSchema = Schema.String.annotate({
  description: 'Feature is a type to store the features of the provider',
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const CapabilitySchema = Schema.Struct({
  endpoint: Schema.optionalKey(Schema.String),
  feature: Schema.optionalKey(FeatureSchema),
}).annotate({
  description: 'Capability is a capability of Provider indicating whether a feature is present',
})

export type Capability = Schema.Schema.Type<typeof CapabilitySchema>

export const CapabilitiesSchema = Schema.Array(CapabilitySchema).annotate({
  description: 'Capabilities is the collection of capability',
})

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ClientIPConfigSchema = Schema.Struct({
  timeoutSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
    }),
  ),
})

export type ClientIPConfig = Schema.Schema.Type<typeof ClientIPConfigSchema>

export const ColumnSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'for a table' })

export type Column = Schema.Schema.Type<typeof ColumnSchema>

export const ValueMapSchema = Schema.Struct({
  op: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'for a stat' })

export type ValueMap = Schema.Schema.Type<typeof ValueMapSchema>

export const ColumnStyleSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  colorMode: Schema.optionalKey(Schema.String),
  colors: Schema.optionalKey(Schema.Array(Schema.String)),
  dateFormat: Schema.optionalKey(Schema.String),
  decimals: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  link: Schema.optionalKey(Schema.Boolean),
  linkTargetBlank: Schema.optionalKey(Schema.Boolean),
  linkTooltip: Schema.optionalKey(Schema.String),
  linkUrl: Schema.optionalKey(Schema.String),
  mappingType: Schema.optionalKey(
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
  pattern: Schema.optionalKey(Schema.String),
  thresholds: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
  valueMaps: Schema.optionalKey(Schema.Array(ValueMapSchema)),
}).annotate({ description: 'for a table' })

export type ColumnStyle = Schema.Schema.Type<typeof ColumnStyleSchema>

export const ContainerChangeResponseItemSchema = Schema.Struct({
  Kind: Schema.Number.check(Schema.isInt()).annotate({ description: 'Kind of change' }),
  Path: Schema.String.annotate({ description: 'Path to file that has changed' }),
}).annotate({
  description: 'ContainerChangeResponseItem change item in response to ContainerChanges operation',
})

export type ContainerChangeResponseItem = Schema.Schema.Type<
  typeof ContainerChangeResponseItemSchema
>

export const ContainerCreateCreatedBodySchema = Schema.Struct({
  Id: Schema.String.annotate({ description: 'The ID of the created container' }),
  Warnings: Schema.Array(Schema.String).annotate({
    description: 'Warnings encountered when creating the container',
  }),
}).annotate({ description: 'ContainerCreateCreatedBody OK response to ContainerCreate operation' })

export type ContainerCreateCreatedBody = Schema.Schema.Type<typeof ContainerCreateCreatedBodySchema>

export const ContainerTopOKBodySchema = Schema.Struct({
  Processes: Schema.Array(Schema.Array(Schema.String)).annotate({
    description:
      'Each process running in the container, where each is process is an array of values corresponding to the titles',
  }),
  Titles: Schema.Array(Schema.String).annotate({ description: 'The ps column titles' }),
}).annotate({ description: 'ContainerTopOKBody OK response to ContainerTop operation' })

export type ContainerTopOKBody = Schema.Schema.Type<typeof ContainerTopOKBodySchema>

export const ContainerUpdateOKBodySchema = Schema.Struct({
  Warnings: Schema.Array(Schema.String).annotate({ description: 'warnings' }),
}).annotate({ description: 'ContainerUpdateOKBody OK response to ContainerUpdate operation' })

export type ContainerUpdateOKBody = Schema.Schema.Type<typeof ContainerUpdateOKBodySchema>

export const ContainerWaitOKBodyErrorSchema = Schema.Struct({
  Message: Schema.optionalKey(Schema.String.annotate({ description: 'Details of an error' })),
}).annotate({ description: 'ContainerWaitOKBodyError container waiting error, if any' })

export type ContainerWaitOKBodyError = Schema.Schema.Type<typeof ContainerWaitOKBodyErrorSchema>

export const ContainerWaitOKBodySchema = Schema.Struct({
  Error: ContainerWaitOKBodyErrorSchema,
  StatusCode: Schema.Union([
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
    .annotate({ description: 'Exit code of the container' }),
}).annotate({ description: 'ContainerWaitOKBody OK response to ContainerWait operation' })

export type ContainerWaitOKBody = Schema.Schema.Type<typeof ContainerWaitOKBodySchema>

export const ErrorResponseSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'The error message.' }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GraphQLExtensionSchema = Schema.Struct({
  component: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'GraphQLExtension describes the graphql server extension point in the backend',
})

export type GraphQLExtension = Schema.Schema.Type<typeof GraphQLExtensionSchema>

export const GraphQLExtensionsSchema = Schema.Array(GraphQLExtensionSchema).annotate({
  description: 'GraphQLExtensions is a collection of GraphQLExtension endpoints',
})

export type GraphQLExtensions = Schema.Schema.Type<typeof GraphQLExtensionsSchema>

export const HrefSchema = Schema.Struct({
  external: Schema.optionalKey(Schema.Boolean),
  uri: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Href describes a link along with its type' })

export type Href = Schema.Schema.Type<typeof HrefSchema>

type NavigatorExtensionsType = readonly Schema.Schema.Type<typeof NavigatorExtensionSchema>[]

export const NavigatorExtensionsSchema: Schema.Codec<NavigatorExtensionsType, unknown> =
  Schema.Array(Schema.suspend(() => NavigatorExtensionSchema)).annotate({
    description: 'NavigatorExtensions is a collection of NavigatorExtension',
  })

export type NavigatorExtensions = Schema.Schema.Type<typeof NavigatorExtensionsSchema>

type NavigatorExtensionType = {
  children?: Schema.Schema.Type<typeof NavigatorExtensionsSchema>
  component?: string
  href?: Schema.Schema.Type<typeof HrefSchema>
  icon?: string
  link?: boolean
  show?: boolean
  title?: string
}

export const NavigatorExtensionSchema: Schema.Codec<NavigatorExtensionType, unknown> =
  Schema.Struct({
    children: Schema.optionalKey(Schema.suspend(() => NavigatorExtensionsSchema)),
    component: Schema.optionalKey(Schema.String),
    href: Schema.optionalKey(HrefSchema),
    icon: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.Boolean),
    show: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.String),
  }).annotate({
    description: 'NavigatorExtension describes the Navigator extension point in the UI',
  })

export type NavigatorExtension = Schema.Schema.Type<typeof NavigatorExtensionSchema>

export const UserPrefsExtensionSchema = Schema.Struct({
  component: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'UserPrefsExtension describes the user preference extension point in the UI',
})

export type UserPrefsExtension = Schema.Schema.Type<typeof UserPrefsExtensionSchema>

export const UserPrefsExtensionsSchema = Schema.Array(UserPrefsExtensionSchema).annotate({
  description: 'UserPrefsExtensions is a collection of UserPrefsExtension',
})

export type UserPrefsExtensions = Schema.Schema.Type<typeof UserPrefsExtensionsSchema>

export const ExtensionsSchema = Schema.Struct({
  graphql: Schema.optionalKey(GraphQLExtensionsSchema),
  navigator: Schema.optionalKey(NavigatorExtensionsSchema),
  user_prefs: Schema.optionalKey(UserPrefsExtensionsSchema),
}).annotate({ description: 'Extensions defines the UI extension points' })

export type Extensions = Schema.Schema.Type<typeof ExtensionsSchema>

export const FieldConfigSchema = Schema.Struct({
  defaults: Schema.optionalKey(
    Schema.Struct({
      threshold: Schema.optionalKey(
        Schema.Struct({
          mode: Schema.optionalKey(Schema.String),
          steps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                color: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      unit: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type FieldConfig = Schema.Schema.Type<typeof FieldConfigSchema>

export const FieldsV1Schema = Schema.Struct({}).annotate({
  description:
    "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
})

export type FieldsV1 = Schema.Schema.Type<typeof FieldsV1Schema>

export const MesheryFilterSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  filter_file: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(UUIDSchema),
  location: Schema.optionalKey(MapSchema),
  name: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
    }),
  ),
}).annotate({ description: 'MesheryFilter represents the filters that needs to be saved' })

export type MesheryFilter = Schema.Schema.Type<typeof MesheryFilterSchema>

export const FiltersAPIResponseSchema = Schema.Struct({
  filters: Schema.optionalKey(Schema.Array(MesheryFilterSchema)),
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({
  description: 'FiltersAPIResponse response retruned by filterfile endpoint on meshery server',
})

export type FiltersAPIResponse = Schema.Schema.Type<typeof FiltersAPIResponseSchema>

export const GaugeSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  minValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  show: Schema.optionalKey(Schema.Boolean),
  thresholdLabels: Schema.optionalKey(Schema.Boolean),
  thresholdMarkers: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'for a stat' })

export type Gauge = Schema.Schema.Type<typeof GaugeSchema>

export const LegendSchema = Schema.Struct({
  alignAsTable: Schema.optionalKey(Schema.Boolean),
  avg: Schema.optionalKey(Schema.Boolean),
  current: Schema.optionalKey(Schema.Boolean),
  hideEmpty: Schema.optionalKey(Schema.Boolean),
  hideZero: Schema.optionalKey(Schema.Boolean),
  max: Schema.optionalKey(Schema.Boolean),
  min: Schema.optionalKey(Schema.Boolean),
  rightSide: Schema.optionalKey(Schema.Boolean),
  show: Schema.optionalKey(Schema.Boolean),
  sideWidth: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  total: Schema.optionalKey(Schema.Boolean),
  values: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'for a graph panel' })

export type Legend = Schema.Schema.Type<typeof LegendSchema>

export const LinkSchema = Schema.Struct({
  asDropdown: Schema.optionalKey(Schema.Boolean),
  dashUri: Schema.optionalKey(Schema.String),
  dashboard: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(Schema.String),
  includeVars: Schema.optionalKey(Schema.Boolean),
  keepTime: Schema.optionalKey(Schema.Boolean),
  params: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  targetBlank: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  tooltip: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const MapTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(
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
})

export type MapType = Schema.Schema.Type<typeof MapTypeSchema>

export const IntStringSchema = Schema.Struct({
  Valid: Schema.optionalKey(Schema.Boolean),
  Value: Schema.optionalKey(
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
})

export type IntString = Schema.Schema.Type<typeof IntStringSchema>

export const OptionsSchema = Schema.Struct({
  colorMode: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String),
  displayMode: Schema.optionalKey(Schema.String),
  graphMode: Schema.optionalKey(Schema.String),
  justifyMode: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(Schema.String),
  orientation: Schema.optionalKey(Schema.String),
  reduceOptions: Schema.optionalKey(
    Schema.Struct({
      calcs: Schema.optionalKey(Schema.Array(Schema.String)),
      fields: Schema.optionalKey(Schema.String),
      values: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  textMode: Schema.optionalKey(Schema.String),
})

export type Options = Schema.Schema.Type<typeof OptionsSchema>

export const RangeMapSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
})

export type RangeMap = Schema.Schema.Type<typeof RangeMapSchema>

export const SeriesOverrideSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  bars: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(Schema.String),
  dashes: Schema.optionalKey(Schema.Boolean),
  fill: Schema.optionalKey(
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
  fillBelowTo: Schema.optionalKey(Schema.String),
  legend: Schema.optionalKey(Schema.Boolean),
  lines: Schema.optionalKey(Schema.Boolean),
  linewidth: Schema.optionalKey(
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
  nullPointMode: Schema.optionalKey(Schema.String),
  stack: Schema.optionalKey(BoolStringSchema),
  transform: Schema.optionalKey(Schema.String),
  yaxis: Schema.optionalKey(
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
  zindex: Schema.optionalKey(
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
}).annotate({ description: 'for a graph panel' })

export type SeriesOverride = Schema.Schema.Type<typeof SeriesOverrideSchema>

export const SortSchema = Schema.Struct({
  col: Schema.optionalKey(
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
  desc: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'for a graph panel' })

export type Sort = Schema.Schema.Type<typeof SortSchema>

export const SparkLineSchema = Schema.Struct({
  fillColor: Schema.optionalKey(Schema.String),
  full: Schema.optionalKey(Schema.Boolean),
  lineColor: Schema.optionalKey(Schema.String),
  show: Schema.optionalKey(Schema.Boolean),
  ymax: Schema.optionalKey(Schema.Number),
  ymin: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'for a stat' })

export type SparkLine = Schema.Schema.Type<typeof SparkLineSchema>

export const StackdriverAlignOptionSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  metricKinds: Schema.optionalKey(Schema.Array(Schema.String)),
  text: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  valueTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
})

export type StackdriverAlignOption = Schema.Schema.Type<typeof StackdriverAlignOptionSchema>

export const StackdriverAlignOptionsSchema = Schema.Struct({
  expanded: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(StackdriverAlignOptionSchema)),
}).annotate({
  description:
    'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
})

export type StackdriverAlignOptions = Schema.Schema.Type<typeof StackdriverAlignOptionsSchema>

export const TargetSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  aliasBy: Schema.optionalKey(Schema.String),
  alignOptions: Schema.optionalKey(Schema.Array(StackdriverAlignOptionsSchema)),
  alignmentPeriod: Schema.optionalKey(Schema.String),
  bucketAggs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        settings: Schema.optionalKey(
          Schema.Struct({
            interval: Schema.optionalKey(Schema.String),
            min_doc_count: Schema.optionalKey(Schema.Struct({})),
            order: Schema.optionalKey(Schema.String),
            orderBy: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(Schema.String),
          }),
        ),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  crossSeriesReducer: Schema.optionalKey(Schema.String),
  datasource: Schema.optionalKey(Schema.String),
  dimensions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  dsType: Schema.optionalKey(Schema.String.annotate({ description: 'For Elasticsearch' })),
  expr: Schema.optionalKey(Schema.String.annotate({ description: 'For Prometheus' })),
  filters: Schema.optionalKey(Schema.Array(Schema.String)),
  format: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        params: Schema.optionalKey(Schema.Array(Schema.String)),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  groupBys: Schema.optionalKey(Schema.Array(Schema.String)),
  hide: Schema.optionalKey(Schema.Boolean),
  instant: Schema.optionalKey(Schema.Boolean),
  interval: Schema.optionalKey(Schema.String),
  intervalFactor: Schema.optionalKey(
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
  legendFormat: Schema.optionalKey(Schema.String),
  measurement: Schema.optionalKey(Schema.String.annotate({ description: 'For InfluxDB' })),
  metricColumn: Schema.optionalKey(Schema.String),
  metricKind: Schema.optionalKey(Schema.String),
  metricName: Schema.optionalKey(Schema.String),
  metricType: Schema.optionalKey(Schema.String),
  metrics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  namespace: Schema.optionalKey(Schema.String.annotate({ description: 'For CloudWatch' })),
  perSeriesAligner: Schema.optionalKey(Schema.String),
  period: Schema.optionalKey(Schema.String),
  projectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
    }),
  ),
  query: Schema.optionalKey(Schema.String),
  rawQuery: Schema.optionalKey(Schema.Boolean),
  rawSql: Schema.optionalKey(Schema.String),
  refId: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  select: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          params: Schema.optionalKey(Schema.Array(Schema.String)),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
  ),
  statistics: Schema.optionalKey(Schema.Array(Schema.String)),
  step: Schema.optionalKey(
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
  table: Schema.optionalKey(Schema.String.annotate({ description: 'For PostgreSQL' })),
  target: Schema.optionalKey(Schema.String.annotate({ description: 'For Graphite' })),
  timeColumn: Schema.optionalKey(Schema.String),
  timeField: Schema.optionalKey(Schema.String),
  valueType: Schema.optionalKey(Schema.String),
  where: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        datatype: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        params: Schema.optionalKey(Schema.Array(Schema.String)),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ description: 'for an any panel' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const ThresholdSchema = Schema.Struct({
  colorMode: Schema.optionalKey(
    Schema.String.annotate({ description: 'critical, warning, ok, custom' }),
  ),
  fill: Schema.optionalKey(Schema.Boolean),
  fillColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
    }),
  ),
  line: Schema.optionalKey(Schema.Boolean),
  lineColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
    }),
  ),
  op: Schema.optionalKey(Schema.String.annotate({ description: 'gt or lt' })),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold',
    }),
  ),
  yaxis: Schema.optionalKey(Schema.String.annotate({ description: 'left or right' })),
})

export type Threshold = Schema.Schema.Type<typeof ThresholdSchema>

export const TooltipSchema = Schema.Struct({
  msResolution: Schema.optionalKey(Schema.Boolean),
  shared: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(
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
  value_type: Schema.optionalKey(Schema.String),
})

export type Tooltip = Schema.Schema.Type<typeof TooltipSchema>

type PanelType = {
  alert?: Schema.Schema.Type<typeof AlertSchema>
  aliasColors?: { [key: string]: unknown }
  bars?: boolean
  cards?: { cardPadding?: number; cardRound?: number }
  collapsed?: boolean
  color?: {
    cardColor?: string
    colorScale?: string
    colorScheme?: string
    exponent?: number
    max?: number
    min?: number
    mode?: string
  }
  colorBackground?: boolean
  colorValue?: boolean
  colors?: readonly string[]
  columns?: readonly Schema.Schema.Type<typeof ColumnSchema>[]
  content?: string
  dashLength?: number
  dashboardTags?: readonly string[]
  dashes?: boolean
  dataFormat?: string
  datasource?: string
  decimals?: number
  description?: string
  editable?: boolean
  error?: boolean
  fieldConfig?: Schema.Schema.Type<typeof FieldConfigSchema>
  fill?: number
  folderId?: number
  format?: string
  gauge?: Schema.Schema.Type<typeof GaugeSchema>
  gridPos?: { h?: number; w?: number; x?: number; y?: number }
  headings?: boolean
  height?: { [key: string]: unknown }
  hideTimeOverride?: boolean
  hideZeroBuckets?: boolean
  highlightCards?: boolean
  id?: number
  isNew?: boolean
  leftYAxisLabel?: string
  legend?: Schema.Schema.Type<typeof LegendSchema>
  limit?: number
  lines?: boolean
  linewidth?: number
  links?: readonly Schema.Schema.Type<typeof LinkSchema>[]
  mappingType?: number
  mappingTypes?: readonly Schema.Schema.Type<typeof MapTypeSchema>[]
  maxDataPoints?: Schema.Schema.Type<typeof IntStringSchema>
  minSpan?: number
  mode?: string
  nameFilter?: string
  nullPointMode?: string
  onlyAlertsOnDashboard?: boolean
  options?: Schema.Schema.Type<typeof OptionsSchema>
  pageSize?: number
  panels?: readonly PanelType[]
  percentage?: boolean
  pointradius?: number
  points?: boolean
  postfix?: string
  postfixFontSize?: string
  prefix?: string
  prefixFontSize?: string
  query?: string
  rangeMaps?: readonly Schema.Schema.Type<typeof RangeMapSchema>[]
  recent?: boolean
  renderer?: string
  repeat?: string
  repeatPanelId?: number
  reverseYBuckets?: boolean
  rightYAxisLabel?: string
  scopedVars?: { [key: string]: { selected?: boolean; text?: string; value?: string } }
  scroll?: boolean
  search?: boolean
  seriesOverrides?: readonly Schema.Schema.Type<typeof SeriesOverrideSchema>[]
  show?: string
  showHeader?: boolean
  sort?: Schema.Schema.Type<typeof SortSchema>
  sortOrder?: number
  spaceLength?: number
  span?: number
  sparkline?: Schema.Schema.Type<typeof SparkLineSchema>
  stack?: boolean
  starred?: boolean
  stateFilter?: readonly string[]
  steppedLine?: boolean
  styles?: readonly Schema.Schema.Type<typeof ColumnStyleSchema>[]
  tags?: readonly string[]
  targets?: readonly Schema.Schema.Type<typeof TargetSchema>[]
  thresholds?: string
  timeFrom?: string
  timeShift?: string
  title?: string
  tooltip?: Schema.Schema.Type<typeof TooltipSchema>
  tooltipDecimals?: number
  transform?: string
  transparent?: boolean
  type?: string
  valueFontSize?: string
  valueMaps?: readonly Schema.Schema.Type<typeof ValueMapSchema>[]
  valueName?: string
  'x-axis'?: boolean
  xAxis?: { show?: boolean }
  xBucketNumber?: number
  xBucketSize?: string
  xaxis?: Schema.Schema.Type<typeof AxisSchema>
  'y-axis'?: boolean
  yAxis?: {
    decimals?: number
    format?: string
    logBase?: number
    max?: string
    min?: string
    show?: boolean
    splitFactor?: number
  }
  yBucketBound?: string
  yBucketNumber?: number
  yBucketSize?: number
  y_formats?: readonly string[]
  yaxes?: readonly Schema.Schema.Type<typeof AxisSchema>[]
}

export const PanelSchema: Schema.Codec<PanelType, unknown> = Schema.Struct({
  alert: Schema.optionalKey(AlertSchema),
  aliasColors: Schema.optionalKey(Schema.Struct({})),
  bars: Schema.optionalKey(Schema.Boolean),
  cards: Schema.optionalKey(
    Schema.Struct({
      cardPadding: Schema.optionalKey(Schema.Number),
      cardRound: Schema.optionalKey(Schema.Number),
    }),
  ),
  collapsed: Schema.optionalKey(Schema.Boolean),
  color: Schema.optionalKey(
    Schema.Struct({
      cardColor: Schema.optionalKey(Schema.String),
      colorScale: Schema.optionalKey(Schema.String),
      colorScheme: Schema.optionalKey(Schema.String),
      exponent: Schema.optionalKey(Schema.Number),
      max: Schema.optionalKey(Schema.Number),
      min: Schema.optionalKey(Schema.Number),
      mode: Schema.optionalKey(Schema.String),
    }),
  ),
  colorBackground: Schema.optionalKey(Schema.Boolean),
  colorValue: Schema.optionalKey(Schema.Boolean),
  colors: Schema.optionalKey(Schema.Array(Schema.String)),
  columns: Schema.optionalKey(Schema.Array(ColumnSchema)),
  content: Schema.optionalKey(Schema.String),
  dashLength: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  dashboardTags: Schema.optionalKey(Schema.Array(Schema.String)),
  dashes: Schema.optionalKey(Schema.Boolean),
  dataFormat: Schema.optionalKey(Schema.String),
  datasource: Schema.optionalKey(Schema.String),
  decimals: Schema.optionalKey(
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
  description: Schema.optionalKey(Schema.String),
  editable: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(Schema.Boolean),
  fieldConfig: Schema.optionalKey(FieldConfigSchema),
  fill: Schema.optionalKey(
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
  folderId: Schema.optionalKey(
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
  format: Schema.optionalKey(Schema.String),
  gauge: Schema.optionalKey(GaugeSchema),
  gridPos: Schema.optionalKey(
    Schema.Struct({
      h: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      w: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      x: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      y: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  headings: Schema.optionalKey(Schema.Boolean),
  height: Schema.optionalKey(Schema.Struct({})),
  hideTimeOverride: Schema.optionalKey(Schema.Boolean),
  hideZeroBuckets: Schema.optionalKey(Schema.Boolean),
  highlightCards: Schema.optionalKey(Schema.Boolean),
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  isNew: Schema.optionalKey(Schema.Boolean),
  leftYAxisLabel: Schema.optionalKey(Schema.String),
  legend: Schema.optionalKey(LegendSchema),
  limit: Schema.optionalKey(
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
  lines: Schema.optionalKey(Schema.Boolean),
  linewidth: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  mappingType: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  mappingTypes: Schema.optionalKey(Schema.Array(MapTypeSchema)),
  maxDataPoints: Schema.optionalKey(IntStringSchema),
  minSpan: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  mode: Schema.optionalKey(Schema.String),
  nameFilter: Schema.optionalKey(Schema.String),
  nullPointMode: Schema.optionalKey(Schema.String),
  onlyAlertsOnDashboard: Schema.optionalKey(Schema.Boolean),
  options: Schema.optionalKey(OptionsSchema),
  pageSize: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  panels: Schema.optionalKey(Schema.Array(Schema.suspend(() => PanelSchema))),
  percentage: Schema.optionalKey(Schema.Boolean),
  pointradius: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  points: Schema.optionalKey(Schema.Boolean),
  postfix: Schema.optionalKey(Schema.String),
  postfixFontSize: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
  prefixFontSize: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  rangeMaps: Schema.optionalKey(Schema.Array(RangeMapSchema)),
  recent: Schema.optionalKey(Schema.Boolean),
  renderer: Schema.optionalKey(Schema.String),
  repeat: Schema.optionalKey(Schema.String),
  repeatPanelId: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({ description: 'RepeatIteration *int64   `json:"repeatIteration,omitempty"`' }),
  ),
  reverseYBuckets: Schema.optionalKey(Schema.Boolean),
  rightYAxisLabel: Schema.optionalKey(Schema.String),
  scopedVars: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        selected: Schema.optionalKey(Schema.Boolean),
        text: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  scroll: Schema.optionalKey(Schema.Boolean),
  search: Schema.optionalKey(Schema.Boolean),
  seriesOverrides: Schema.optionalKey(Schema.Array(SeriesOverrideSchema)),
  show: Schema.optionalKey(Schema.String),
  showHeader: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(SortSchema),
  sortOrder: Schema.optionalKey(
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
  spaceLength: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  span: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  sparkline: Schema.optionalKey(SparkLineSchema),
  stack: Schema.optionalKey(Schema.Boolean),
  starred: Schema.optionalKey(Schema.Boolean),
  stateFilter: Schema.optionalKey(Schema.Array(Schema.String)),
  steppedLine: Schema.optionalKey(Schema.Boolean),
  styles: Schema.optionalKey(Schema.Array(ColumnStyleSchema)),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  targets: Schema.optionalKey(Schema.Array(TargetSchema)),
  thresholds: Schema.optionalKey(Schema.String),
  timeFrom: Schema.optionalKey(Schema.String),
  timeShift: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  tooltip: Schema.optionalKey(TooltipSchema),
  tooltipDecimals: Schema.optionalKey(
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
  transform: Schema.optionalKey(Schema.String),
  transparent: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  valueFontSize: Schema.optionalKey(Schema.String),
  valueMaps: Schema.optionalKey(Schema.Array(ValueMapSchema)),
  valueName: Schema.optionalKey(Schema.String),
  'x-axis': Schema.optionalKey(Schema.Boolean),
  xAxis: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(Schema.Boolean) })),
  xBucketNumber: Schema.optionalKey(Schema.Number),
  xBucketSize: Schema.optionalKey(Schema.String),
  xaxis: Schema.optionalKey(AxisSchema),
  'y-axis': Schema.optionalKey(Schema.Boolean),
  yAxis: Schema.optionalKey(
    Schema.Struct({
      decimals: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      format: Schema.optionalKey(Schema.String),
      logBase: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      max: Schema.optionalKey(Schema.String),
      min: Schema.optionalKey(Schema.String),
      show: Schema.optionalKey(Schema.Boolean),
      splitFactor: Schema.optionalKey(Schema.Number),
    }),
  ),
  yBucketBound: Schema.optionalKey(Schema.String),
  yBucketNumber: Schema.optionalKey(Schema.Number),
  yBucketSize: Schema.optionalKey(Schema.Number),
  y_formats: Schema.optionalKey(Schema.Array(Schema.String)),
  yaxes: Schema.optionalKey(Schema.Array(AxisSchema)),
})

export type Panel = Schema.Schema.Type<typeof PanelSchema>

export const GrafanaDataSourceSchema = Schema.Struct({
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'GrafanaDataSource represents a Grafana datasource like Prometheus' })

export type GrafanaDataSource = Schema.Schema.Type<typeof GrafanaDataSourceSchema>

export const GrafanaTemplateVarsSchema = Schema.Struct({
  datasource: Schema.optionalKey(GrafanaDataSourceSchema),
  hide: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Struct({})),
}).annotate({ description: 'GrafanaTemplateVars represents template variables in a bboard' })

export type GrafanaTemplateVars = Schema.Schema.Type<typeof GrafanaTemplateVarsSchema>

export const GrafanaBoardSchema = Schema.Struct({
  org_id: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  panels: Schema.optionalKey(Schema.Array(PanelSchema)),
  slug: Schema.optionalKey(Schema.String),
  template_vars: Schema.optionalKey(Schema.Array(GrafanaTemplateVarsSchema)),
  title: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
}).annotate({ description: 'GrafanaBoard represents a Grafana board' })

export type GrafanaBoard = Schema.Schema.Type<typeof GrafanaBoardSchema>

export const SelectedGrafanaConfigSchema = Schema.Struct({
  board: Schema.optionalKey(GrafanaBoardSchema),
  panels: Schema.optionalKey(Schema.Array(PanelSchema)),
  templateVars: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
})

export type SelectedGrafanaConfig = Schema.Schema.Type<typeof SelectedGrafanaConfigSchema>

export const GrafanaSchema = Schema.Struct({
  grafanaAPIKey: Schema.optionalKey(Schema.String),
  grafanaURL: Schema.optionalKey(Schema.String),
  selectedBoardsConfigs: Schema.optionalKey(
    Schema.Array(SelectedGrafanaConfigSchema).annotate({
      description: 'GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`',
    }),
  ),
}).annotate({ description: 'Grafana represents the Grafana session config' })

export type Grafana = Schema.Schema.Type<typeof GrafanaSchema>

export const GrafanaConfigParamsSchema = Schema.Struct({
  grafanaAPIKey: Schema.optionalKey(Schema.String),
  grafanaURL: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Parameters to save Grafana configuration' })

export type GrafanaConfigParams = Schema.Schema.Type<typeof GrafanaConfigParamsSchema>

export const GraphDriverDataSchema = Schema.Struct({
  Data: Schema.Record(Schema.String, Schema.String).annotate({ description: 'data' }),
  Name: Schema.String.annotate({ description: 'name' }),
})

export type GraphDriverData = Schema.Schema.Type<typeof GraphDriverDataSchema>

export const HistoryResponseItemSchema = Schema.Struct({
  Comment: Schema.String.annotate({ description: 'comment' }),
  Created: Schema.Union([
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
    .annotate({ description: 'created' }),
  CreatedBy: Schema.String.annotate({ description: 'created by' }),
  Id: Schema.String.annotate({ description: 'Id' }),
  Size: Schema.Union([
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
    .annotate({ description: 'size' }),
  Tags: Schema.Array(Schema.String).annotate({ description: 'tags' }),
}).annotate({
  description:
    'HistoryResponseItem individual image layer information in response to ImageHistory operation',
})

export type HistoryResponseItem = Schema.Schema.Type<typeof HistoryResponseItemSchema>

export const IPFamilySchema = Schema.String.annotate({
  description:
    'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
})

export type IPFamily = Schema.Schema.Type<typeof IPFamilySchema>

export const IdResponseSchema = Schema.Struct({
  Id: Schema.String.annotate({ description: 'The id of the newly created object.' }),
}).annotate({ description: 'IDResponse Response to an API call that returns just an Id' })

export type IdResponse = Schema.Schema.Type<typeof IdResponseSchema>

export const ImageDeleteResponseItemSchema = Schema.Struct({
  Deleted: Schema.optionalKey(
    Schema.String.annotate({ description: 'The image ID of an image that was deleted' }),
  ),
  Untagged: Schema.optionalKey(
    Schema.String.annotate({ description: 'The image ID of an image that was untagged' }),
  ),
}).annotate({ description: 'ImageDeleteResponseItem image delete response item' })

export type ImageDeleteResponseItem = Schema.Schema.Type<typeof ImageDeleteResponseItemSchema>

export const ImageSummarySchema = Schema.Struct({
  Containers: Schema.Union([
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
    .annotate({ description: 'containers' }),
  Created: Schema.Union([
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
    .annotate({ description: 'created' }),
  Id: Schema.String.annotate({ description: 'Id' }),
  Labels: Schema.Record(Schema.String, Schema.String).annotate({ description: 'labels' }),
  ParentId: Schema.String.annotate({ description: 'parent Id' }),
  RepoDigests: Schema.Array(Schema.String).annotate({ description: 'repo digests' }),
  RepoTags: Schema.Array(Schema.String).annotate({ description: 'repo tags' }),
  SharedSize: Schema.Union([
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
    .annotate({ description: 'shared size' }),
  Size: Schema.Union([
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
    .annotate({ description: 'size' }),
  VirtualSize: Schema.Union([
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
    .annotate({ description: 'virtual size' }),
}).annotate({ description: 'ImageSummary image summary' })

export type ImageSummary = Schema.Schema.Type<typeof ImageSummarySchema>

export const TypeSchema = Schema.Union([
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
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const IntOrStringSchema = Schema.Struct({
  IntVal: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StrVal: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(TypeSchema),
}).annotate({
  description:
    '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
})

export type IntOrString = Schema.Schema.Type<typeof IntOrStringSchema>

export const K8SNodeSchema = Schema.Struct({
  allocatable_cpu: Schema.optionalKey(Schema.String),
  allocatable_memory: Schema.optionalKey(Schema.String),
  architecture: Schema.optionalKey(Schema.String),
  capacity_cpu: Schema.optionalKey(Schema.String),
  capacity_memory: Schema.optionalKey(Schema.String),
  container_runtime_version: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  internal_ip: Schema.optionalKey(Schema.String),
  kubelet_version: Schema.optionalKey(Schema.String),
  kubeproxy_version: Schema.optionalKey(Schema.String),
  operating_system: Schema.optionalKey(Schema.String),
  os_image: Schema.optionalKey(Schema.String),
}).annotate({ description: 'K8SNode - represents a kubernetes node' })

export type K8SNode = Schema.Schema.Type<typeof K8SNodeSchema>

export const K8SConfigSchema = Schema.Struct({
  clusterConfigured: Schema.optionalKey(Schema.Boolean),
  config: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  configuredServer: Schema.optionalKey(Schema.String),
  contextName: Schema.optionalKey(Schema.String),
  inClusterConfig: Schema.optionalKey(Schema.Boolean),
  k8sfile: Schema.optionalKey(Schema.String),
  nodes: Schema.optionalKey(Schema.Array(K8SNodeSchema)),
  server_version: Schema.optionalKey(Schema.String),
}).annotate({ description: 'K8SConfig represents all the k8s session config' })

export type K8SConfig = Schema.Schema.Type<typeof K8SConfigSchema>

export const K8SContextSchema = Schema.Struct({
  clusterName: Schema.optionalKey(Schema.String),
  contextName: Schema.optionalKey(Schema.String),
  currentContext: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'ContextDisplayName string `json:"context-display-name"`',
    }),
  ),
}).annotate({ description: 'K8SContext is just used to send contexts to the UI' })

export type K8SContext = Schema.Schema.Type<typeof K8SContextSchema>

export const LatenciesMsSchema = Schema.Struct({
  Average: Schema.optionalKey(Schema.Number),
  Max: Schema.optionalKey(Schema.Number),
  Min: Schema.optionalKey(Schema.Number),
  P50: Schema.optionalKey(Schema.Number),
  P90: Schema.optionalKey(Schema.Number),
  P99: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'LatenciesMs - represents a collection of important latencies' })

export type LatenciesMs = Schema.Schema.Type<typeof LatenciesMsSchema>

export const LoadBalancerIngressSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
    }),
  ),
}).annotate({ description: 'traffic intended for the service should be sent to an ingress point.' })

export type LoadBalancerIngress = Schema.Schema.Type<typeof LoadBalancerIngressSchema>

export const LoadBalancerStatusSchema = Schema.Struct({
  ingress: Schema.optionalKey(
    Schema.Array(LoadBalancerIngressSchema).annotate({
      description:
        'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
    }),
  ),
})

export type LoadBalancerStatus = Schema.Schema.Type<typeof LoadBalancerStatusSchema>

export const LoadTestPreferencesSchema = Schema.Struct({
  c: Schema.optionalKey(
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
  gen: Schema.optionalKey(Schema.String),
  qps: Schema.optionalKey(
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
  t: Schema.optionalKey(Schema.String),
}).annotate({ description: 'LoadTestPreferences represents the load test preferences' })

export type LoadTestPreferences = Schema.Schema.Type<typeof LoadTestPreferencesSchema>

export const ManagedFieldsOperationTypeSchema = Schema.String

export type ManagedFieldsOperationType = Schema.Schema.Type<typeof ManagedFieldsOperationTypeSchema>

export const TimeSchema = Schema.Struct({}).annotate({
  description:
    '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
})

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const ManagedFieldsEntrySchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
    }),
  ),
  fieldsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
    }),
  ),
  fieldsV1: Schema.optionalKey(FieldsV1Schema),
  manager: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manager is an identifier of the workflow managing these fields.',
    }),
  ),
  operation: Schema.optionalKey(ManagedFieldsOperationTypeSchema),
  time: Schema.optionalKey(TimeSchema),
}).annotate({
  description:
    'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
})

export type ManagedFieldsEntry = Schema.Schema.Type<typeof ManagedFieldsEntrySchema>

export const MesheryPatternSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(UUIDSchema),
  location: Schema.optionalKey(MapSchema),
  name: Schema.optionalKey(Schema.String),
  pattern_file: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
    }),
  ),
}).annotate({ description: 'MesheryPattern represents the patterns that needs to be saved' })

export type MesheryPattern = Schema.Schema.Type<typeof MesheryPatternSchema>

export const UIDSchema = Schema.String.annotate({
  description:
    "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
})

export type UID = Schema.Schema.Type<typeof UIDSchema>

export const OwnerReferenceSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'API version of the referent.' }),
  ),
  blockOwnerDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
    }),
  ),
  controller: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this reference points to the managing controller.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
    }),
  ),
  uid: Schema.optionalKey(UIDSchema),
}).annotate({
  description:
    'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
})

export type OwnerReference = Schema.Schema.Type<typeof OwnerReferenceSchema>

export const PatternsAPIResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  patterns: Schema.optionalKey(Schema.Array(MesheryPatternSchema)),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({
  description: 'PatternsAPIResponse response retruned by patternfile endpoint on meshery server',
})

export type PatternsAPIResponse = Schema.Schema.Type<typeof PatternsAPIResponseSchema>

export const StringArraySchema = Schema.Array(Schema.String)

export type StringArray = Schema.Schema.Type<typeof StringArraySchema>

export const PerformanceProfileSchema = Schema.Struct({
  concurrent_request: Schema.optionalKey(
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
  content_type: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(TimeSchema),
  duration: Schema.optionalKey(Schema.String),
  endpoints: Schema.optionalKey(StringArraySchema),
  id: Schema.optionalKey(UUIDSchema),
  last_run: Schema.optionalKey(TimeSchema),
  load_generators: Schema.optionalKey(StringArraySchema),
  name: Schema.optionalKey(Schema.String),
  qps: Schema.optionalKey(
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
  request_body: Schema.optionalKey(Schema.String),
  request_cookies: Schema.optionalKey(Schema.String),
  request_headers: Schema.optionalKey(Schema.String),
  schedule: Schema.optionalKey(UUIDSchema),
  service_mesh: Schema.optionalKey(Schema.String),
  total_results: Schema.optionalKey(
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
  updated_at: Schema.optionalKey(TimeSchema),
}).annotate({
  description: 'PerformanceProfile represents the performance profile that needs\nto be saved',
})

export type PerformanceProfile = Schema.Schema.Type<typeof PerformanceProfileSchema>

export const PerformanceProfileParametersSchema = Schema.Struct({
  concurrent_request: Schema.optionalKey(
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
      .annotate({ description: 'number of concurrent requests' }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'duration of tests e.g. 30s' }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'array of urls of performance results' }),
  ),
  load_generators: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'array of load generators' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of performance profile' })),
  qps: Schema.optionalKey(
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
      .annotate({ description: 'qps in integer' }),
  ),
  service_mesh: Schema.optionalKey(
    Schema.String.annotate({ description: 'service mesh for performance tests' }),
  ),
}).annotate({
  description:
    'PerformanceProfileParameters structs contains parameters to save a performance profile',
})

export type PerformanceProfileParameters = Schema.Schema.Type<
  typeof PerformanceProfileParametersSchema
>

export const PerformanceProfilesAPIResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  profiles: Schema.optionalKey(Schema.Array(PerformanceProfileSchema)),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({
  description:
    'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
})

export type PerformanceProfilesAPIResponse = Schema.Schema.Type<
  typeof PerformanceProfilesAPIResponseSchema
>

export const RunnerResultsSchema = Schema.Struct({
  ActualDuration: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  ActualQPS: Schema.optionalKey(Schema.Number),
  DurationHistogram: Schema.optionalKey(
    Schema.Struct({
      Avg: Schema.optionalKey(Schema.Number),
      Max: Schema.optionalKey(Schema.Number),
      Min: Schema.optionalKey(Schema.Number),
      Percentiles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Percentile: Schema.optionalKey(Schema.Number),
            Value: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  StartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  URL: Schema.optionalKey(Schema.String),
  'load-generator': Schema.optionalKey(Schema.String),
})

export type RunnerResults = Schema.Schema.Type<typeof RunnerResultsSchema>

export const PerformanceResultSchema = Schema.Struct({
  mesh: Schema.optionalKey(Schema.String),
  meshery_id: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(Schema.String),
  performance_profile: Schema.optionalKey(UUIDSchema),
  runner_results: Schema.optionalKey(RunnerResultsSchema),
  server_board_config: Schema.optionalKey(Schema.Struct({})),
  server_metrics: Schema.optionalKey(Schema.Struct({})),
  test_start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: Schema.optionalKey(UUIDSchema),
}).annotate({ description: 'PerformanceResult represents the result of a performance test' })

export type PerformanceResult = Schema.Schema.Type<typeof PerformanceResultSchema>

export const PerformanceResultsAPIResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  results: Schema.optionalKey(Schema.Array(PerformanceResultSchema)),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({
  description:
    'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
})

export type PerformanceResultsAPIResponse = Schema.Schema.Type<
  typeof PerformanceResultsAPIResponseSchema
>

export const PerformanceSpecSchema = Schema.Struct({
  ActualQPS: Schema.optionalKey(Schema.Number),
  DetailsURI: Schema.optionalKey(Schema.String),
  EndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  EnvID: Schema.optionalKey(Schema.String),
  Latencies: Schema.optionalKey(LatenciesMsSchema),
  MeshConfigID: Schema.optionalKey(Schema.String),
  SMPVersion: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  TestID: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
})

export type PerformanceSpec = Schema.Schema.Type<typeof PerformanceSpecSchema>

export const PerformanceTestConfigClientProtocolSchema = Schema.Number.check(Schema.isInt32())

export type PerformanceTestConfigClientProtocol = Schema.Schema.Type<
  typeof PerformanceTestConfigClientProtocolSchema
>

export const PerformanceTestConfigClientSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  connections: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  content_type: Schema.optionalKey(Schema.String),
  cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  endpoint_urls: Schema.optionalKey(Schema.Array(Schema.String)),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  internal: Schema.optionalKey(Schema.Boolean),
  load_generator: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(PerformanceTestConfigClientProtocolSchema),
  rps: Schema.optionalKey(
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
})

export type PerformanceTestConfigClient = Schema.Schema.Type<
  typeof PerformanceTestConfigClientSchema
>

export const PerformanceTestConfigSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(PerformanceTestConfigClientSchema).annotate({
      description: 'Single or distributed load generators',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Length of time the endpoint will be under load' }),
  ),
  id: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
})

export type PerformanceTestConfig = Schema.Schema.Type<typeof PerformanceTestConfigSchema>

export const PerformanceTestParametersSchema = Schema.Struct({
  c: Schema.optionalKey(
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
      .annotate({ description: 'concurrent request in number' }),
  ),
  dur: Schema.optionalKey(Schema.String.annotate({ description: 'duration e.g. s for second' })),
  loadGenerator: Schema.optionalKey(
    Schema.String.annotate({ description: 'load generator for performance test' }),
  ),
  mesh: Schema.optionalKey(
    Schema.String.annotate({ description: 'service mesh for performance test' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of performance test' })),
  qps: Schema.optionalKey(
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
      .annotate({ description: 'qps in number' }),
  ),
  t: Schema.optionalKey(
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
      .annotate({ description: 'time in integer e.g. 30' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'url for test' })),
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'test-id of pre-existing test' }),
  ),
}).annotate({
  description: 'PerformanceTestParameters contains parameters to run a performance test',
})

export type PerformanceTestParameters = Schema.Schema.Type<typeof PerformanceTestParametersSchema>

export const PluginConfigArgsSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'description' }),
  Name: Schema.String.annotate({ description: 'name' }),
  Settable: Schema.Array(Schema.String).annotate({ description: 'settable' }),
  Value: Schema.Array(Schema.String).annotate({ description: 'value' }),
}).annotate({ description: 'PluginConfigArgs plugin config args' })

export type PluginConfigArgs = Schema.Schema.Type<typeof PluginConfigArgsSchema>

export const PluginEnvSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'description' }),
  Name: Schema.String.annotate({ description: 'name' }),
  Settable: Schema.Array(Schema.String).annotate({ description: 'settable' }),
  Value: Schema.String.annotate({ description: 'value' }),
}).annotate({ description: 'PluginEnv plugin env' })

export type PluginEnv = Schema.Schema.Type<typeof PluginEnvSchema>

export const PluginInterfaceTypeSchema = Schema.Struct({
  Capability: Schema.String.annotate({ description: 'capability' }),
  Prefix: Schema.String.annotate({ description: 'prefix' }),
  Version: Schema.String.annotate({ description: 'version' }),
}).annotate({ description: 'PluginInterfaceType plugin interface type' })

export type PluginInterfaceType = Schema.Schema.Type<typeof PluginInterfaceTypeSchema>

export const PluginConfigInterfaceSchema = Schema.Struct({
  ProtocolScheme: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Protocol to use for clients connecting to the plugin.',
    }),
  ),
  Socket: Schema.String.annotate({ description: 'socket' }),
  Types: Schema.Array(PluginInterfaceTypeSchema).annotate({ description: 'types' }),
}).annotate({ description: 'PluginConfigInterface The interface between Docker and the plugin' })

export type PluginConfigInterface = Schema.Schema.Type<typeof PluginConfigInterfaceSchema>

export const PluginDeviceSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'description' }),
  Name: Schema.String.annotate({ description: 'name' }),
  Path: Schema.String.annotate({ description: 'path' }),
  Settable: Schema.Array(Schema.String).annotate({ description: 'settable' }),
}).annotate({ description: 'PluginDevice plugin device' })

export type PluginDevice = Schema.Schema.Type<typeof PluginDeviceSchema>

export const PluginConfigLinuxSchema = Schema.Struct({
  AllowAllDevices: Schema.Boolean.annotate({ description: 'allow all devices' }),
  Capabilities: Schema.Array(Schema.String).annotate({ description: 'capabilities' }),
  Devices: Schema.Array(PluginDeviceSchema).annotate({ description: 'devices' }),
}).annotate({ description: 'PluginConfigLinux plugin config linux' })

export type PluginConfigLinux = Schema.Schema.Type<typeof PluginConfigLinuxSchema>

export const PluginMountSchema = Schema.Struct({
  Description: Schema.String.annotate({ description: 'description' }),
  Destination: Schema.String.annotate({ description: 'destination' }),
  Name: Schema.String.annotate({ description: 'name' }),
  Options: Schema.Array(Schema.String).annotate({ description: 'options' }),
  Settable: Schema.Array(Schema.String).annotate({ description: 'settable' }),
  Source: Schema.String.annotate({ description: 'source' }),
  Type: Schema.String.annotate({ description: 'type' }),
}).annotate({ description: 'PluginMount plugin mount' })

export type PluginMount = Schema.Schema.Type<typeof PluginMountSchema>

export const PluginConfigNetworkSchema = Schema.Struct({
  Type: Schema.String.annotate({ description: 'type' }),
}).annotate({ description: 'PluginConfigNetwork plugin config network' })

export type PluginConfigNetwork = Schema.Schema.Type<typeof PluginConfigNetworkSchema>

export const PluginConfigUserSchema = Schema.Struct({
  GID: Schema.optionalKey(Schema.Number.check(Schema.isUint32()).annotate({ description: 'g ID' })),
  UID: Schema.optionalKey(Schema.Number.check(Schema.isUint32()).annotate({ description: 'UID' })),
}).annotate({ description: 'PluginConfigUser plugin config user' })

export type PluginConfigUser = Schema.Schema.Type<typeof PluginConfigUserSchema>

export const PluginConfigRootfsSchema = Schema.Struct({
  diff_ids: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'diff ids' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'type' })),
}).annotate({ description: 'PluginConfigRootfs plugin config rootfs' })

export type PluginConfigRootfs = Schema.Schema.Type<typeof PluginConfigRootfsSchema>

export const PluginConfigSchema = Schema.Struct({
  Args: PluginConfigArgsSchema,
  Description: Schema.String.annotate({ description: 'description' }),
  DockerVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Docker Version used to create the plugin' }),
  ),
  Documentation: Schema.String.annotate({ description: 'documentation' }),
  Entrypoint: Schema.Array(Schema.String).annotate({ description: 'entrypoint' }),
  Env: Schema.Array(PluginEnvSchema).annotate({ description: 'env' }),
  Interface: PluginConfigInterfaceSchema,
  IpcHost: Schema.Boolean.annotate({ description: 'ipc host' }),
  Linux: PluginConfigLinuxSchema,
  Mounts: Schema.Array(PluginMountSchema).annotate({ description: 'mounts' }),
  Network: PluginConfigNetworkSchema,
  PidHost: Schema.Boolean.annotate({ description: 'pid host' }),
  PropagatedMount: Schema.String.annotate({ description: 'propagated mount' }),
  User: Schema.optionalKey(PluginConfigUserSchema),
  WorkDir: Schema.String.annotate({ description: 'work dir' }),
  rootfs: Schema.optionalKey(PluginConfigRootfsSchema),
})

export type PluginConfig = Schema.Schema.Type<typeof PluginConfigSchema>

export const PluginSettingsSchema = Schema.Struct({
  Args: Schema.Array(Schema.String).annotate({ description: 'args' }),
  Devices: Schema.Array(PluginDeviceSchema).annotate({ description: 'devices' }),
  Env: Schema.Array(Schema.String).annotate({ description: 'env' }),
  Mounts: Schema.Array(PluginMountSchema).annotate({ description: 'mounts' }),
})

export type PluginSettings = Schema.Schema.Type<typeof PluginSettingsSchema>

export const PluginSchema = Schema.Struct({
  Config: PluginConfigSchema,
  Enabled: Schema.Boolean.annotate({
    description:
      'True if the plugin is running. False if the plugin is not running, only installed.',
  }),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Name: Schema.String.annotate({ description: 'name' }),
  PluginReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'plugin remote reference used to push/pull the plugin' }),
  ),
  Settings: PluginSettingsSchema,
}).annotate({ description: 'Plugin A plugin for the Engine API' })

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const PortSchema = Schema.Struct({
  IP: Schema.optionalKey(
    Schema.String.annotate({
      description: "Host IP address that the container's port is mapped to",
    }),
  ),
  PrivatePort: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Port on the container',
  }),
  PublicPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Port exposed on the host' }),
  ),
  Type: Schema.String.annotate({ description: 'type' }),
}).annotate({ description: 'Port An open port on a container' })

export type Port = Schema.Schema.Type<typeof PortSchema>

export const PrometheusSchema = Schema.Struct({
  prometheusURL: Schema.optionalKey(Schema.String),
  selectedPrometheusBoardsConfigs: Schema.optionalKey(Schema.Array(SelectedGrafanaConfigSchema)),
}).annotate({ description: 'Prometheus represents the prometheus session config' })

export type Prometheus = Schema.Schema.Type<typeof PrometheusSchema>

export const PreferenceSchema = Schema.Struct({
  anonymousPerfResults: Schema.optionalKey(Schema.Boolean),
  anonymousUsageStats: Schema.optionalKey(Schema.Boolean),
  grafana: Schema.optionalKey(GrafanaSchema),
  k8sConfig: Schema.optionalKey(K8SConfigSchema),
  loadTestPrefs: Schema.optionalKey(LoadTestPreferencesSchema),
  meshAdapters: Schema.optionalKey(Schema.Array(AdapterSchema)),
  prometheus: Schema.optionalKey(PrometheusSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Preference represents the data stored in session / local DB' })

export type Preference = Schema.Schema.Type<typeof PreferenceSchema>

export const PreferenceParamsSchema = Schema.Struct({
  anonymousPerfResults: Schema.optionalKey(Schema.Boolean),
  anonymousUsageStats: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Parameters to updates Anonymous stats' })

export type PreferenceParams = Schema.Schema.Type<typeof PreferenceParamsSchema>

export const ProtocolSchema = Schema.String

export type Protocol = Schema.Schema.Type<typeof ProtocolSchema>

export const ProviderTypeSchema = Schema.String.annotate({
  description: 'ProviderType - for representing provider types',
})

export type ProviderType = Schema.Schema.Type<typeof ProviderTypeSchema>

export const ProviderPropertiesSchema = Schema.Struct({
  capabilities: Schema.optionalKey(CapabilitiesSchema),
  extensions: Schema.optionalKey(ExtensionsSchema),
  package_url: Schema.optionalKey(Schema.String),
  package_version: Schema.optionalKey(Schema.String),
  provider_description: Schema.optionalKey(Schema.Array(Schema.String)),
  provider_name: Schema.optionalKey(Schema.String),
  provider_type: Schema.optionalKey(ProviderTypeSchema),
  provider_url: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'ProviderProperties represents the structure of properties that a provider has',
})

export type ProviderProperties = Schema.Schema.Type<typeof ProviderPropertiesSchema>

export const ScheduleSchema = Schema.Struct({
  cron_expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CronExpression is the UNIX cron expression (quartz expression)',
    }),
  ),
  id: Schema.optionalKey(UUIDSchema),
}).annotate({ description: 'Schedule is the struct for representing schedules' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const SchedulesAPIResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  page_size: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  schedules: Schema.optionalKey(Schema.Array(ScheduleSchema)),
  total_count: Schema.optionalKey(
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
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
}).annotate({ description: 'API response model for SchedulesAPI' })

export type SchedulesAPIResponse = Schema.Schema.Type<typeof SchedulesAPIResponseSchema>

export const ServiceExternalTrafficPolicyTypeSchema = Schema.String.annotate({
  description: 'Service External Traffic Policy Type string',
})

export type ServiceExternalTrafficPolicyType = Schema.Schema.Type<
  typeof ServiceExternalTrafficPolicyTypeSchema
>

export const ServicePortSchema = Schema.Struct({
  appProtocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
    }),
  ),
  nodePort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The port that will be exposed by this service.',
    }),
  ),
  protocol: Schema.optionalKey(ProtocolSchema),
  targetPort: Schema.optionalKey(IntOrStringSchema),
})

export type ServicePort = Schema.Schema.Type<typeof ServicePortSchema>

export const ServiceAffinitySchema = Schema.String.annotate({
  description: 'Session Affinity Type string',
})

export type ServiceAffinity = Schema.Schema.Type<typeof ServiceAffinitySchema>

export const SessionAffinityConfigSchema = Schema.Struct({
  clientIP: Schema.optionalKey(ClientIPConfigSchema),
})

export type SessionAffinityConfig = Schema.Schema.Type<typeof SessionAffinityConfigSchema>

export const ServiceTypeSchema = Schema.String.annotate({
  description: 'Service Type string describes ingress methods for a service',
})

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const ServiceSpecSchema = Schema.Struct({
  clusterIP: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
    }),
  ),
  externalIPs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
    }),
  ),
  externalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
    }),
  ),
  externalTrafficPolicy: Schema.optionalKey(ServiceExternalTrafficPolicyTypeSchema),
  healthCheckNodePort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
    }),
  ),
  ipFamily: Schema.optionalKey(IPFamilySchema),
  loadBalancerIP: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
    }),
  ),
  loadBalancerSourceRanges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(ServicePortSchema).annotate({
      description:
        'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
    }),
  ),
  publishNotReadyAddresses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
    }),
  ),
  selector: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
    }),
  ),
  sessionAffinity: Schema.optionalKey(ServiceAffinitySchema),
  sessionAffinityConfig: Schema.optionalKey(SessionAffinityConfigSchema),
  topologyKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
    }),
  ),
  type: Schema.optionalKey(ServiceTypeSchema),
})

export type ServiceSpec = Schema.Schema.Type<typeof ServiceSpecSchema>

export const ServiceStatusSchema = Schema.Struct({
  loadBalancer: Schema.optionalKey(LoadBalancerStatusSchema),
})

export type ServiceStatus = Schema.Schema.Type<typeof ServiceStatusSchema>

export const ServiceSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
    }),
  ),
  creationTimestamp: Schema.optionalKey(TimeSchema),
  deletionGracePeriodSeconds: Schema.optionalKey(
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
          'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      }),
  ),
  deletionTimestamp: Schema.optionalKey(TimeSchema),
  finalizers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
    }),
  ),
  generateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
    }),
  ),
  generation: Schema.optionalKey(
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
          'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
    }),
  ),
  managedFields: Schema.optionalKey(
    Schema.Array(ManagedFieldsEntrySchema).annotate({
      description:
        "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
    }),
  ),
  ownerReferences: Schema.optionalKey(
    Schema.Array(OwnerReferenceSchema).annotate({
      description:
        'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
    }),
  ),
  spec: Schema.optionalKey(ServiceSpecSchema),
  status: Schema.optionalKey(ServiceStatusSchema),
  uid: Schema.optionalKey(UIDSchema),
}).annotate({
  description:
    'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceUpdateResponseSchema = Schema.Struct({
  Warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Optional warning messages' }),
  ),
}).annotate({ description: 'ServiceUpdateResponse service update response' })

export type ServiceUpdateResponse = Schema.Schema.Type<typeof ServiceUpdateResponseSchema>

export const VersionSchema = Schema.Struct({
  build: Schema.optionalKey(Schema.String),
  commitsha: Schema.optionalKey(Schema.String),
  latest: Schema.optionalKey(Schema.String),
  outdated: Schema.optionalKey(Schema.Boolean),
  release_channel: Schema.optionalKey(Schema.String),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const VolumeUsageDataSchema = Schema.Struct({
  RefCount: Schema.Union([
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
        'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
    }),
  Size: Schema.Union([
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
        'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
    }),
}).annotate({
  description:
    'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
})

export type VolumeUsageData = Schema.Schema.Type<typeof VolumeUsageDataSchema>

export const VolumeSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date/Time the volume was created.' }),
  ),
  Driver: Schema.String.annotate({ description: 'Name of the volume driver used by the volume.' }),
  Labels: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'User-defined key/value metadata.',
  }),
  Mountpoint: Schema.String.annotate({ description: 'Mount path of the volume on the host.' }),
  Name: Schema.String.annotate({ description: 'Name of the volume.' }),
  Options: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The driver specific options used when creating the volume.',
  }),
  Scope: Schema.String.annotate({
    description:
      'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
  }),
  Status: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description:
        'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
    }),
  ),
  UsageData: Schema.optionalKey(VolumeUsageDataSchema),
}).annotate({ description: 'Volume volume' })

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const VolumeCreateBodySchema = Schema.Struct({
  Driver: Schema.String.annotate({ description: 'Name of the volume driver to use.' }),
  DriverOpts: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
  }),
  Labels: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'User-defined key/value metadata.',
  }),
  Name: Schema.String.annotate({
    description: "The new volume's name. If not specified, Docker generates a name.",
  }),
}).annotate({ description: 'VolumeCreateBody Volume configuration' })

export type VolumeCreateBody = Schema.Schema.Type<typeof VolumeCreateBodySchema>

export const VolumeListOKBodySchema = Schema.Struct({
  Volumes: Schema.Array(VolumeSchema).annotate({ description: 'List of volumes' }),
  Warnings: Schema.Array(Schema.String).annotate({
    description: 'Warnings that occurred when fetching the list of volumes',
  }),
}).annotate({ description: 'VolumeListOKBody Volume list response' })

export type VolumeListOKBody = Schema.Schema.Type<typeof VolumeListOKBodySchema>

export const TokenSecurityScheme = { in: 'cookie', name: 'token', type: 'apiKey' }

export const PerformanceTestConfigRequestBody = {
  content: {
    'application/json': { schema: PerformanceTestConfigSchema },
    'multipart/form-data': { schema: PerformanceTestConfigSchema },
  },
}
export const IdPostDeployApplicationFileRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)),
      }),
    },
  },
}

export const ApplicationFilesResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryApplicationSchema } },
  description: 'Returns the response of the application files',
}
export const GrafanaBoardsResponseWrapperResponse = {
  content: { 'application/json': { schema: Schema.Array(GrafanaBoardSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(K8SContextSchema) } },
  description: 'Returns kubernetes context list',
}
export const ListProvidersRespWrapperResponse = {
  content: {
    'application/json': { schema: Schema.Record(Schema.String, ProviderPropertiesSchema) },
  },
  description: 'Returns a list of available providers',
}
export const LoadTestPreferencesWrapperResponse = {
  content: { 'application/json': { schema: PerformanceTestConfigSchema } },
  description: 'Returns load test preferences',
}
export const MesheryAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: Schema.Array(AdapterSchema) } },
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
  content: { 'application/json': { schema: Schema.Record(Schema.String, GrafanaBoardSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(AdapterSchema) } },
  description: 'Return all the adapters',
}
export const UserLoadTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: PreferenceSchema } },
  description: 'Returns User Load Test Preferencee',
}
export const V1ServicesMapResponseWrapperResponse = {
  content: {
    'application/json': { schema: Schema.Record(Schema.String, Schema.Array(ServiceSchema)) },
  },
  description: 'Returns a map for v1 services',
}

export const getApiApplicationIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApplicationsAPIResponseSchema),
})

export const postApiApplicationIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MesheryApplicationSchema),
})

export const postApiApplicationDeployHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(MesheryApplicationSchema),
})

export const deleteApiApplicationDeployHandler = defineHandler({})

export const getApiApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MesheryApplicationSchema),
})

export const deleteApiApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiFilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FiltersAPIResponseSchema),
})

export const postApiFilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MesheryFilterSchema),
})

export const getApiFilterFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MesheryFilterSchema),
})

export const getApiFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MesheryFilterSchema),
})

export const deleteApiFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiOamTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
})

export const postApiOamTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
})

export const getApiPatternHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PatternsAPIResponseSchema),
})

export const postApiPatternHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MesheryPatternSchema),
})

export const postApiPatternDeployHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const deleteApiPatternDeployHandler = defineHandler({})

export const getApiPatternIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MesheryPatternSchema),
})

export const deleteApiPatternIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiPerfProfileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      clients: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                body: Schema.optionalKey(Schema.String),
                connections: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
                content_type: Schema.optionalKey(Schema.String),
                cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                endpoint_urls: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
                headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                internal: Schema.optionalKey(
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
                load_generator: Schema.optionalKey(Schema.String),
                protocol: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
                rps: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              }),
            ),
          ),
        ).annotate({ description: 'Single or distributed load generators' }),
      ),
      duration: Schema.optionalKey(
        Schema.String.annotate({ description: 'Length of time the endpoint will be under load' }),
      ),
      id: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      name: Schema.optionalKey(Schema.String),
      smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
    }),
  ),
  json: Schema.toStandardSchemaV1(PerformanceTestConfigSchema),
})

export const getApiPerfProfileResultHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema),
})

export const getApiPerfProfileResultIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PerformanceSpecSchema),
})

export const getApiProviderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.optionalKey(Schema.String) })),
})

export const getApiProviderCapabilitiesHandler = defineHandler({})

export const getApiProviderExtensionHandler = defineHandler({})

export const getApiProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, ProviderPropertiesSchema)),
})

export const postApiSystemAdapterManageHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.String),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)),
})

export const deleteApiSystemAdapterManageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
})

export const postApiSystemAdapterOperationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      adapter: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      customBody: Schema.optionalKey(Schema.String),
      namespace: Schema.optionalKey(Schema.String),
      deleteOp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiSystemAdaptersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)),
})

export const postApiSystemKubernetesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(K8SConfigSchema),
})

export const deleteApiSystemKubernetesHandler = defineHandler({})

export const postApiSystemKubernetesContextsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(K8SContextSchema)),
})

export const getApiSystemKubernetesPingHandler = defineHandler({})

export const getApiSystemMeshsyncGrafanaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))),
})

export const getApiSystemMeshsyncPrometheusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))),
})

export const getApiSystemSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSchema),
})

export const getApiSystemVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const postApiTelemetryMetricsBoardImportHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GrafanaBoardSchema),
})

export const postApiTelemetryMetricsBoardsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Struct({
            board: Schema.optionalKey(
              Schema.Struct({
                org_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                  ),
                ),
                panels: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          alert: Schema.optionalKey(
                            Schema.Struct({
                              alertRuleTags: Schema.optionalKey(
                                Schema.Record(Schema.String, Schema.String),
                              ),
                              conditions: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        evaluator: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(
                                                  Schema.Array(
                                                    Schema.String.check(
                                                      Schema.isPattern(
                                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                      ),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Finite,
                                                        SchemaTransformation.transform({
                                                          decode: (input) => Number(input),
                                                          encode: (output) => String(output),
                                                        }),
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        operator: Schema.optionalKey(AlertOperatorSchema),
                                        query: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                          }),
                                        ),
                                        reducer: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              executionErrorState: Schema.optionalKey(Schema.String),
                              for: Schema.optionalKey(Schema.String),
                              frequency: Schema.optionalKey(Schema.String),
                              handler: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              message: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              noDataState: Schema.optionalKey(Schema.String),
                              notifications: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        disableResolveMessage: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        frequency: Schema.optionalKey(Schema.String),
                                        id: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        isDefault: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        name: Schema.optionalKey(Schema.String),
                                        sendReminder: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        settings: Schema.optionalKey(Schema.Struct({})),
                                        type: Schema.optionalKey(Schema.String),
                                        uid: Schema.optionalKey(Schema.String),
                                      }).annotate({
                                        description:
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          aliasColors: Schema.optionalKey(Schema.Struct({})),
                          bars: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          cards: Schema.optionalKey(
                            Schema.Struct({
                              cardPadding: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                              cardRound: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                            }),
                          ),
                          collapsed: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          color: Schema.optionalKey(
                            Schema.Struct({
                              cardColor: Schema.optionalKey(Schema.String),
                              colorScale: Schema.optionalKey(Schema.String),
                              colorScheme: Schema.optionalKey(Schema.String),
                              exponent: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                              max: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                              min: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                              mode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          colorBackground: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          colorValue: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          colors: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          columns: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ColumnSchema)),
                            ),
                          ),
                          content: Schema.optionalKey(Schema.String),
                          dashLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          dashboardTags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          dashes: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          dataFormat: Schema.optionalKey(Schema.String),
                          datasource: Schema.optionalKey(Schema.String),
                          decimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          description: Schema.optionalKey(Schema.String),
                          editable: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          error: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          fieldConfig: Schema.optionalKey(
                            Schema.Struct({
                              defaults: Schema.optionalKey(
                                Schema.Struct({
                                  threshold: Schema.optionalKey(
                                    Schema.Struct({
                                      mode: Schema.optionalKey(Schema.String),
                                      steps: Schema.optionalKey(
                                        Schema.Unknown.pipe(
                                          Schema.decodeTo(
                                            Schema.Unknown,
                                            SchemaTransformation.transform<unknown, unknown>({
                                              decode: (input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              encode: (output) => output,
                                            }),
                                          ),
                                          Schema.decodeTo(
                                            Schema.Array(
                                              Schema.Struct({
                                                color: Schema.optionalKey(Schema.String),
                                                value: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ),
                                  unit: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                          fill: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          folderId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          format: Schema.optionalKey(Schema.String),
                          gauge: Schema.optionalKey(
                            Schema.Struct({
                              maxValue: Schema.optionalKey(
                                Schema.String.check(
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
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              minValue: Schema.optionalKey(
                                Schema.String.check(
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
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdLabels: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdMarkers: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a stat' }),
                          ),
                          gridPos: Schema.optionalKey(
                            Schema.Struct({
                              h: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              w: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              x: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              y: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          headings: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          height: Schema.optionalKey(Schema.Struct({})),
                          hideTimeOverride: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          hideZeroBuckets: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          highlightCards: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          id: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          isNew: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          leftYAxisLabel: Schema.optionalKey(Schema.String),
                          legend: Schema.optionalKey(
                            Schema.Struct({
                              alignAsTable: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              avg: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              current: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideEmpty: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideZero: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              min: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              rightSide: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sideWidth: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              total: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              values: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          limit: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          lines: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          linewidth: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          links: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    asDropdown: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    dashUri: Schema.optionalKey(Schema.String),
                                    dashboard: Schema.optionalKey(Schema.String),
                                    icon: Schema.optionalKey(Schema.String),
                                    includeVars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    keepTime: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    params: Schema.optionalKey(Schema.String),
                                    tags: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    targetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    title: Schema.optionalKey(Schema.String),
                                    tooltip: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                    url: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          mappingType: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          mappingTypes: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    name: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          maxDataPoints: Schema.optionalKey(
                            Schema.Struct({
                              Valid: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              Value: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          minSpan: Schema.optionalKey(
                            Schema.String.check(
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
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          mode: Schema.optionalKey(Schema.String),
                          nameFilter: Schema.optionalKey(Schema.String),
                          nullPointMode: Schema.optionalKey(Schema.String),
                          onlyAlertsOnDashboard: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          options: Schema.optionalKey(
                            Schema.Struct({
                              colorMode: Schema.optionalKey(Schema.String),
                              content: Schema.optionalKey(Schema.String),
                              displayMode: Schema.optionalKey(Schema.String),
                              graphMode: Schema.optionalKey(Schema.String),
                              justifyMode: Schema.optionalKey(Schema.String),
                              mode: Schema.optionalKey(Schema.String),
                              orientation: Schema.optionalKey(Schema.String),
                              reduceOptions: Schema.optionalKey(
                                Schema.Struct({
                                  calcs: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                    ),
                                  ),
                                  fields: Schema.optionalKey(Schema.String),
                                  values: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              textMode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          pageSize: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          panels: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(PanelSchema)),
                            ),
                          ),
                          percentage: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          pointradius: Schema.optionalKey(
                            Schema.String.check(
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
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          points: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          postfix: Schema.optionalKey(Schema.String),
                          postfixFontSize: Schema.optionalKey(Schema.String),
                          prefix: Schema.optionalKey(Schema.String),
                          prefixFontSize: Schema.optionalKey(Schema.String),
                          query: Schema.optionalKey(Schema.String),
                          rangeMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(RangeMapSchema)),
                            ),
                          ),
                          recent: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          renderer: Schema.optionalKey(Schema.String),
                          repeat: Schema.optionalKey(Schema.String),
                          repeatPanelId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ).annotate({
                              description:
                                'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                            }),
                          ),
                          reverseYBuckets: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          rightYAxisLabel: Schema.optionalKey(Schema.String),
                          scopedVars: Schema.optionalKey(
                            Schema.Record(
                              Schema.String,
                              Schema.Struct({
                                selected: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                text: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          scroll: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          search: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          seriesOverrides: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    bars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    color: Schema.optionalKey(Schema.String),
                                    dashes: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    fill: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    fillBelowTo: Schema.optionalKey(Schema.String),
                                    legend: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    lines: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linewidth: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    nullPointMode: Schema.optionalKey(Schema.String),
                                    stack: Schema.optionalKey(
                                      Schema.Struct({
                                        Flag: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    transform: Schema.optionalKey(Schema.String),
                                    yaxis: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    zindex: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                          show: Schema.optionalKey(Schema.String),
                          showHeader: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          sort: Schema.optionalKey(
                            Schema.Struct({
                              col: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              desc: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          sortOrder: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          spaceLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          span: Schema.optionalKey(
                            Schema.String.check(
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
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          sparkline: Schema.optionalKey(
                            Schema.Struct({
                              fillColor: Schema.optionalKey(Schema.String),
                              full: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              lineColor: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              ymax: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                              ymin: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                            }).annotate({ description: 'for a stat' }),
                          ),
                          stack: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          starred: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          stateFilter: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          steppedLine: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          styles: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    colorMode: Schema.optionalKey(Schema.String),
                                    colors: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    dateFormat: Schema.optionalKey(Schema.String),
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: 0n,
                                          maximum: 18446744073709551615n,
                                        }),
                                      ),
                                    ),
                                    link: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTargetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTooltip: Schema.optionalKey(Schema.String),
                                    linkUrl: Schema.optionalKey(Schema.String),
                                    mappingType: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    pattern: Schema.optionalKey(Schema.String),
                                    thresholds: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    type: Schema.optionalKey(Schema.String),
                                    unit: Schema.optionalKey(Schema.String),
                                    valueMaps: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a table' }),
                                ),
                              ),
                            ),
                          ),
                          tags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          targets: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    aliasBy: Schema.optionalKey(Schema.String),
                                    alignOptions: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              expanded: Schema.optionalKey(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                  ),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Boolean,
                                                    SchemaTransformation.transform({
                                                      decode: (input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      encode: (output) =>
                                                        output ? 'true' : 'false',
                                                    }),
                                                  ),
                                                ),
                                              ),
                                              label: Schema.optionalKey(Schema.String),
                                              options: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(
                                                    Schema.Array(
                                                      Schema.Struct({
                                                        label: Schema.optionalKey(Schema.String),
                                                        metricKinds: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                        text: Schema.optionalKey(Schema.String),
                                                        value: Schema.optionalKey(Schema.String),
                                                        valueTypes: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                      }).annotate({
                                                        description:
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                      }),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            }).annotate({
                                              description:
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    alignmentPeriod: Schema.optionalKey(Schema.String),
                                    bucketAggs: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              settings: Schema.optionalKey(
                                                Schema.Struct({
                                                  interval: Schema.optionalKey(Schema.String),
                                                  min_doc_count: Schema.optionalKey(
                                                    Schema.Struct({}),
                                                  ),
                                                  order: Schema.optionalKey(Schema.String),
                                                  orderBy: Schema.optionalKey(Schema.String),
                                                  size: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    crossSeriesReducer: Schema.optionalKey(Schema.String),
                                    datasource: Schema.optionalKey(Schema.String),
                                    dimensions: Schema.optionalKey(
                                      Schema.Record(Schema.String, Schema.String),
                                    ),
                                    dsType: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Elasticsearch' }),
                                    ),
                                    expr: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Prometheus' }),
                                    ),
                                    filters: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    group: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    groupBys: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    hide: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    instant: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    interval: Schema.optionalKey(Schema.String),
                                    intervalFactor: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    legendFormat: Schema.optionalKey(Schema.String),
                                    measurement: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For InfluxDB' }),
                                    ),
                                    metricColumn: Schema.optionalKey(Schema.String),
                                    metricKind: Schema.optionalKey(Schema.String),
                                    metricName: Schema.optionalKey(Schema.String),
                                    metricType: Schema.optionalKey(Schema.String),
                                    metrics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    namespace: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For CloudWatch' }),
                                    ),
                                    perSeriesAligner: Schema.optionalKey(Schema.String),
                                    period: Schema.optionalKey(Schema.String),
                                    projectName: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                      }),
                                    ),
                                    query: Schema.optionalKey(Schema.String),
                                    rawQuery: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    rawSql: Schema.optionalKey(Schema.String),
                                    refId: Schema.optionalKey(Schema.String),
                                    region: Schema.optionalKey(Schema.String),
                                    select: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.Array(
                                                  Schema.Struct({
                                                    params: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(Schema.String),
                                                        ),
                                                      ),
                                                    ),
                                                    type: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    statistics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    step: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    table: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For PostgreSQL' }),
                                    ),
                                    target: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Graphite' }),
                                    ),
                                    timeColumn: Schema.optionalKey(Schema.String),
                                    timeField: Schema.optionalKey(Schema.String),
                                    valueType: Schema.optionalKey(Schema.String),
                                    where: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              datatype: Schema.optionalKey(Schema.String),
                                              name: Schema.optionalKey(Schema.String),
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for an any panel' }),
                                ),
                              ),
                            ),
                          ),
                          thresholds: Schema.optionalKey(Schema.String),
                          timeFrom: Schema.optionalKey(Schema.String),
                          timeShift: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                          tooltip: Schema.optionalKey(
                            Schema.Struct({
                              msResolution: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              shared: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sort: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              value_type: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          tooltipDecimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          transform: Schema.optionalKey(Schema.String),
                          transparent: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          type: Schema.optionalKey(Schema.String),
                          valueFontSize: Schema.optionalKey(Schema.String),
                          valueMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ValueMapSchema)),
                            ),
                          ),
                          valueName: Schema.optionalKey(Schema.String),
                          'x-axis': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          xAxis: Schema.optionalKey(
                            Schema.Struct({
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          xBucketNumber: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          xBucketSize: Schema.optionalKey(Schema.String),
                          xaxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              label: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              min: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Finite,
                                        SchemaTransformation.transform({
                                          decode: (input) => Number(input),
                                          encode: (output) => String(output),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          'y-axis': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          yAxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(Schema.String),
                              min: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              splitFactor: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                            }),
                          ),
                          yBucketBound: Schema.optionalKey(Schema.String),
                          yBucketNumber: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          yBucketSize: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          y_formats: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          yaxes: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    label: Schema.optionalKey(Schema.String),
                                    logBase: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    max: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    min: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Finite,
                                              SchemaTransformation.transform({
                                                decode: (input) => Number(input),
                                                encode: (output) => String(output),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    show: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                ),
                slug: Schema.optionalKey(Schema.String),
                template_vars: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          datasource: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              name: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'GrafanaDataSource represents a Grafana datasource like Prometheus',
                            }),
                          ),
                          hide: Schema.optionalKey(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                          name: Schema.optionalKey(Schema.String),
                          query: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Struct({})),
                        }).annotate({
                          description:
                            'GrafanaTemplateVars represents template variables in a bboard',
                        }),
                      ),
                    ),
                  ),
                ),
                title: Schema.optionalKey(Schema.String),
                uid: Schema.optionalKey(Schema.String),
                uri: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'GrafanaBoard represents a Grafana board' }),
            ),
            panels: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      alert: Schema.optionalKey(
                        Schema.Struct({
                          alertRuleTags: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.String),
                          ),
                          conditions: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    evaluator: Schema.optionalKey(
                                      Schema.Struct({
                                        params: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                  ),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Finite,
                                                    SchemaTransformation.transform({
                                                      decode: (input) => Number(input),
                                                      encode: (output) => String(output),
                                                    }),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    operator: Schema.optionalKey(AlertOperatorSchema),
                                    query: Schema.optionalKey(
                                      Schema.Struct({
                                        params: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                      }),
                                    ),
                                    reducer: Schema.optionalKey(
                                      Schema.Struct({
                                        params: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    type: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          executionErrorState: Schema.optionalKey(Schema.String),
                          for: Schema.optionalKey(Schema.String),
                          frequency: Schema.optionalKey(Schema.String),
                          handler: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          message: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          noDataState: Schema.optionalKey(Schema.String),
                          notifications: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    disableResolveMessage: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    frequency: Schema.optionalKey(Schema.String),
                                    id: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    isDefault: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    name: Schema.optionalKey(Schema.String),
                                    sendReminder: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    settings: Schema.optionalKey(Schema.Struct({})),
                                    type: Schema.optionalKey(Schema.String),
                                    uid: Schema.optionalKey(Schema.String),
                                  }).annotate({
                                    description:
                                      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        }),
                      ),
                      aliasColors: Schema.optionalKey(Schema.Struct({})),
                      bars: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      cards: Schema.optionalKey(
                        Schema.Struct({
                          cardPadding: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          cardRound: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                        }),
                      ),
                      collapsed: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      color: Schema.optionalKey(
                        Schema.Struct({
                          cardColor: Schema.optionalKey(Schema.String),
                          colorScale: Schema.optionalKey(Schema.String),
                          colorScheme: Schema.optionalKey(Schema.String),
                          exponent: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          max: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          min: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          mode: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      colorBackground: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      colorValue: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      colors: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      columns: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(ColumnSchema)),
                        ),
                      ),
                      content: Schema.optionalKey(Schema.String),
                      dashLength: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      dashboardTags: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      dashes: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      dataFormat: Schema.optionalKey(Schema.String),
                      datasource: Schema.optionalKey(Schema.String),
                      decimals: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      description: Schema.optionalKey(Schema.String),
                      editable: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      error: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      fieldConfig: Schema.optionalKey(
                        Schema.Struct({
                          defaults: Schema.optionalKey(
                            Schema.Struct({
                              threshold: Schema.optionalKey(
                                Schema.Struct({
                                  mode: Schema.optionalKey(Schema.String),
                                  steps: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.Struct({
                                            color: Schema.optionalKey(Schema.String),
                                            value: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              unit: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      fill: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      folderId: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      format: Schema.optionalKey(Schema.String),
                      gauge: Schema.optionalKey(
                        Schema.Struct({
                          maxValue: Schema.optionalKey(
                            Schema.String.check(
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
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          minValue: Schema.optionalKey(
                            Schema.String.check(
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
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          thresholdLabels: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          thresholdMarkers: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                        }).annotate({ description: 'for a stat' }),
                      ),
                      gridPos: Schema.optionalKey(
                        Schema.Struct({
                          h: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          w: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          x: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          y: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        }),
                      ),
                      headings: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      height: Schema.optionalKey(Schema.Struct({})),
                      hideTimeOverride: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      hideZeroBuckets: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      highlightCards: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      id: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      isNew: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      leftYAxisLabel: Schema.optionalKey(Schema.String),
                      legend: Schema.optionalKey(
                        Schema.Struct({
                          alignAsTable: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          avg: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          current: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          hideEmpty: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          hideZero: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          max: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          min: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          rightSide: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          sideWidth: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          total: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          values: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                        }).annotate({ description: 'for a graph panel' }),
                      ),
                      limit: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      lines: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      linewidth: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      links: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                asDropdown: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                dashUri: Schema.optionalKey(Schema.String),
                                dashboard: Schema.optionalKey(Schema.String),
                                icon: Schema.optionalKey(Schema.String),
                                includeVars: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                keepTime: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                params: Schema.optionalKey(Schema.String),
                                tags: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                targetBlank: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                title: Schema.optionalKey(Schema.String),
                                tooltip: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(Schema.String),
                                url: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                        ),
                      ),
                      mappingType: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      mappingTypes: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        ),
                      ),
                      maxDataPoints: Schema.optionalKey(
                        Schema.Struct({
                          Valid: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          Value: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                        }),
                      ),
                      minSpan: Schema.optionalKey(
                        Schema.String.check(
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
                          .check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                      ),
                      mode: Schema.optionalKey(Schema.String),
                      nameFilter: Schema.optionalKey(Schema.String),
                      nullPointMode: Schema.optionalKey(Schema.String),
                      onlyAlertsOnDashboard: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      options: Schema.optionalKey(
                        Schema.Struct({
                          colorMode: Schema.optionalKey(Schema.String),
                          content: Schema.optionalKey(Schema.String),
                          displayMode: Schema.optionalKey(Schema.String),
                          graphMode: Schema.optionalKey(Schema.String),
                          justifyMode: Schema.optionalKey(Schema.String),
                          mode: Schema.optionalKey(Schema.String),
                          orientation: Schema.optionalKey(Schema.String),
                          reduceOptions: Schema.optionalKey(
                            Schema.Struct({
                              calcs: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              fields: Schema.optionalKey(Schema.String),
                              values: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          textMode: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      pageSize: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      panels: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(PanelSchema)),
                        ),
                      ),
                      percentage: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      pointradius: Schema.optionalKey(
                        Schema.String.check(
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
                          .check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                      ),
                      points: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      postfix: Schema.optionalKey(Schema.String),
                      postfixFontSize: Schema.optionalKey(Schema.String),
                      prefix: Schema.optionalKey(Schema.String),
                      prefixFontSize: Schema.optionalKey(Schema.String),
                      query: Schema.optionalKey(Schema.String),
                      rangeMaps: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(RangeMapSchema)),
                        ),
                      ),
                      recent: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      renderer: Schema.optionalKey(Schema.String),
                      repeat: Schema.optionalKey(Schema.String),
                      repeatPanelId: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ).annotate({
                          description:
                            'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                        }),
                      ),
                      reverseYBuckets: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      rightYAxisLabel: Schema.optionalKey(Schema.String),
                      scopedVars: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.Struct({
                            selected: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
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
                            text: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      scroll: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      search: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      seriesOverrides: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                alias: Schema.optionalKey(Schema.String),
                                bars: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                color: Schema.optionalKey(Schema.String),
                                dashes: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                fill: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                fillBelowTo: Schema.optionalKey(Schema.String),
                                legend: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                lines: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                linewidth: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                nullPointMode: Schema.optionalKey(Schema.String),
                                stack: Schema.optionalKey(
                                  Schema.Struct({
                                    Flag: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    Value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                                transform: Schema.optionalKey(Schema.String),
                                yaxis: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                zindex: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                              }).annotate({ description: 'for a graph panel' }),
                            ),
                          ),
                        ),
                      ),
                      show: Schema.optionalKey(Schema.String),
                      showHeader: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      sort: Schema.optionalKey(
                        Schema.Struct({
                          col: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          desc: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                        }).annotate({ description: 'for a graph panel' }),
                      ),
                      sortOrder: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      spaceLength: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                        ),
                      ),
                      span: Schema.optionalKey(
                        Schema.String.check(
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
                          .check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ),
                      ),
                      sparkline: Schema.optionalKey(
                        Schema.Struct({
                          fillColor: Schema.optionalKey(Schema.String),
                          full: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          lineColor: Schema.optionalKey(Schema.String),
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          ymax: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                          ymin: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                        }).annotate({ description: 'for a stat' }),
                      ),
                      stack: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      starred: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      stateFilter: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      steppedLine: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      styles: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                alias: Schema.optionalKey(Schema.String),
                                colorMode: Schema.optionalKey(Schema.String),
                                colors: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                dateFormat: Schema.optionalKey(Schema.String),
                                decimals: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: 0n,
                                      maximum: 18446744073709551615n,
                                    }),
                                  ),
                                ),
                                link: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                linkTargetBlank: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                linkTooltip: Schema.optionalKey(Schema.String),
                                linkUrl: Schema.optionalKey(Schema.String),
                                mappingType: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                pattern: Schema.optionalKey(Schema.String),
                                thresholds: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                type: Schema.optionalKey(Schema.String),
                                unit: Schema.optionalKey(Schema.String),
                                valueMaps: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                  ),
                                ),
                              }).annotate({ description: 'for a table' }),
                            ),
                          ),
                        ),
                      ),
                      tags: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      targets: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                alias: Schema.optionalKey(Schema.String),
                                aliasBy: Schema.optionalKey(Schema.String),
                                alignOptions: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          expanded: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Boolean,
                                                SchemaTransformation.transform({
                                                  decode: (input) =>
                                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                  encode: (output) => (output ? 'true' : 'false'),
                                                }),
                                              ),
                                            ),
                                          ),
                                          label: Schema.optionalKey(Schema.String),
                                          options: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.Array(
                                                  Schema.Struct({
                                                    label: Schema.optionalKey(Schema.String),
                                                    metricKinds: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(Schema.String),
                                                        ),
                                                      ),
                                                    ),
                                                    text: Schema.optionalKey(Schema.String),
                                                    value: Schema.optionalKey(Schema.String),
                                                    valueTypes: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(Schema.String),
                                                        ),
                                                      ),
                                                    ),
                                                  }).annotate({
                                                    description:
                                                      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }).annotate({
                                          description:
                                            'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                        }),
                                      ),
                                    ),
                                  ),
                                ),
                                alignmentPeriod: Schema.optionalKey(Schema.String),
                                bucketAggs: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          field: Schema.optionalKey(Schema.String),
                                          id: Schema.optionalKey(Schema.String),
                                          settings: Schema.optionalKey(
                                            Schema.Struct({
                                              interval: Schema.optionalKey(Schema.String),
                                              min_doc_count: Schema.optionalKey(Schema.Struct({})),
                                              order: Schema.optionalKey(Schema.String),
                                              orderBy: Schema.optionalKey(Schema.String),
                                              size: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                          type: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  ),
                                ),
                                crossSeriesReducer: Schema.optionalKey(Schema.String),
                                datasource: Schema.optionalKey(Schema.String),
                                dimensions: Schema.optionalKey(
                                  Schema.Record(Schema.String, Schema.String),
                                ),
                                dsType: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For Elasticsearch' }),
                                ),
                                expr: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For Prometheus' }),
                                ),
                                filters: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                format: Schema.optionalKey(Schema.String),
                                group: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          params: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(Schema.Array(Schema.String)),
                                            ),
                                          ),
                                          type: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  ),
                                ),
                                groupBys: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                hide: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                instant: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                interval: Schema.optionalKey(Schema.String),
                                intervalFactor: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                legendFormat: Schema.optionalKey(Schema.String),
                                measurement: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For InfluxDB' }),
                                ),
                                metricColumn: Schema.optionalKey(Schema.String),
                                metricKind: Schema.optionalKey(Schema.String),
                                metricName: Schema.optionalKey(Schema.String),
                                metricType: Schema.optionalKey(Schema.String),
                                metrics: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          field: Schema.optionalKey(Schema.String),
                                          id: Schema.optionalKey(Schema.String),
                                          type: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  ),
                                ),
                                namespace: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For CloudWatch' }),
                                ),
                                perSeriesAligner: Schema.optionalKey(Schema.String),
                                period: Schema.optionalKey(Schema.String),
                                projectName: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                  }),
                                ),
                                query: Schema.optionalKey(Schema.String),
                                rawQuery: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                rawSql: Schema.optionalKey(Schema.String),
                                refId: Schema.optionalKey(Schema.String),
                                region: Schema.optionalKey(Schema.String),
                                select: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Unknown.pipe(
                                          Schema.decodeTo(
                                            Schema.Unknown,
                                            SchemaTransformation.transform<unknown, unknown>({
                                              decode: (input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              encode: (output) => output,
                                            }),
                                          ),
                                          Schema.decodeTo(
                                            Schema.Array(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                                  ),
                                                ),
                                                type: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                                statistics: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                  ),
                                ),
                                step: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                table: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For PostgreSQL' }),
                                ),
                                target: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'For Graphite' }),
                                ),
                                timeColumn: Schema.optionalKey(Schema.String),
                                timeField: Schema.optionalKey(Schema.String),
                                valueType: Schema.optionalKey(Schema.String),
                                where: Schema.optionalKey(
                                  Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.Struct({
                                          datatype: Schema.optionalKey(Schema.String),
                                          name: Schema.optionalKey(Schema.String),
                                          params: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(Schema.Array(Schema.String)),
                                            ),
                                          ),
                                          type: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  ),
                                ),
                              }).annotate({ description: 'for an any panel' }),
                            ),
                          ),
                        ),
                      ),
                      thresholds: Schema.optionalKey(Schema.String),
                      timeFrom: Schema.optionalKey(Schema.String),
                      timeShift: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                      tooltip: Schema.optionalKey(
                        Schema.Struct({
                          msResolution: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          shared: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          sort: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          value_type: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      tooltipDecimals: Schema.optionalKey(
                        Schema.BigIntFromString.check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      ),
                      transform: Schema.optionalKey(Schema.String),
                      transparent: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      type: Schema.optionalKey(Schema.String),
                      valueFontSize: Schema.optionalKey(Schema.String),
                      valueMaps: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(ValueMapSchema)),
                        ),
                      ),
                      valueName: Schema.optionalKey(Schema.String),
                      'x-axis': Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      xAxis: Schema.optionalKey(
                        Schema.Struct({
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                      xBucketNumber: Schema.optionalKey(
                        Schema.String.check(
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
                      ),
                      xBucketSize: Schema.optionalKey(Schema.String),
                      xaxis: Schema.optionalKey(
                        Schema.Struct({
                          decimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          format: Schema.optionalKey(Schema.String),
                          label: Schema.optionalKey(Schema.String),
                          logBase: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          max: Schema.optionalKey(
                            Schema.Struct({
                              Valid: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              Value: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                            }),
                          ),
                          min: Schema.optionalKey(
                            Schema.Struct({
                              Valid: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              Value: Schema.optionalKey(
                                Schema.String.check(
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
                              ),
                            }),
                          ),
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                        }).annotate({ description: 'for a graph panel' }),
                      ),
                      'y-axis': Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      yAxis: Schema.optionalKey(
                        Schema.Struct({
                          decimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          format: Schema.optionalKey(Schema.String),
                          logBase: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          max: Schema.optionalKey(Schema.String),
                          min: Schema.optionalKey(Schema.String),
                          show: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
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
                          splitFactor: Schema.optionalKey(
                            Schema.String.check(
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
                          ),
                        }),
                      ),
                      yBucketBound: Schema.optionalKey(Schema.String),
                      yBucketNumber: Schema.optionalKey(
                        Schema.String.check(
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
                      ),
                      yBucketSize: Schema.optionalKey(
                        Schema.String.check(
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
                      ),
                      y_formats: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      yaxes: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.Struct({
                                decimals: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                format: Schema.optionalKey(Schema.String),
                                label: Schema.optionalKey(Schema.String),
                                logBase: Schema.optionalKey(
                                  Schema.BigIntFromString.check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  ),
                                ),
                                max: Schema.optionalKey(
                                  Schema.Struct({
                                    Valid: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    Value: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  }),
                                ),
                                min: Schema.optionalKey(
                                  Schema.Struct({
                                    Valid: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    Value: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      ),
                                    ),
                                  }),
                                ),
                                show: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                              }).annotate({ description: 'for a graph panel' }),
                            ),
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            ),
            templateVars: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          }).annotate({
            description:
              'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
          }),
        ),
      ),
    ),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(SelectedGrafanaConfigSchema)),
})

export const getApiTelemetryMetricsConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrometheusSchema),
})

export const postApiTelemetryMetricsConfigHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.String),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteApiTelemetryMetricsConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ dashboardSearch: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GrafanaBoardSchema)),
})

export const postApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GrafanaSchema),
})

export const postApiTelemetryMetricsGrafanaConfigHandler = defineHandler({
  form: Schema.toStandardSchemaV1(GrafanaConfigParamsSchema),
  json: Schema.toStandardSchemaV1(GrafanaConfigParamsSchema),
})

export const deleteApiTelemetryMetricsGrafanaConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaPingHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaQueryHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaScanHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))),
})

export const getApiTelemetryMetricsPingHandler = defineHandler({})

export const getApiTelemetryMetricsQueryHandler = defineHandler({})

export const getApiTelemetryMetricsStaticBoardHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, GrafanaBoardSchema)),
})

export const getApiUserLoginHandler = defineHandler({})

export const getApiUserLogoutHandler = defineHandler({})

export const getApiUserPerformanceProfilesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PerformanceProfilesAPIResponseSchema),
})

export const postApiUserPerformanceProfilesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      concurrent_request: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'number of concurrent requests' }),
      ),
      duration: Schema.optionalKey(
        Schema.String.annotate({ description: 'duration of tests e.g. 30s' }),
      ),
      endpoints: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ description: 'array of urls of performance results' }),
      ),
      load_generators: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ description: 'array of load generators' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'name of performance profile' }),
      ),
      qps: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'qps in integer' }),
      ),
      service_mesh: Schema.optionalKey(
        Schema.String.annotate({ description: 'service mesh for performance tests' }),
      ),
    }).annotate({
      description:
        'PerformanceProfileParameters structs contains parameters to save a performance profile',
    }),
  ),
  json: Schema.toStandardSchemaV1(PerformanceProfileParametersSchema),
  response: Schema.toStandardSchemaV1(PerformanceProfileSchema),
})

export const getApiUserPerformanceProfilesResultsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema),
})

export const getApiUserPerformanceProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PerformanceProfileSchema),
})

export const deleteApiUserPerformanceProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiUserPerformanceProfilesIdResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema),
})

export const getApiUserPerformanceProfilesIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiUserPrefsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSchema),
})

export const postApiUserPrefsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSchema),
})

export const getApiUserPrefsPerfHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(PerformanceTestConfigSchema),
})

export const postApiUserPrefsPerfHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      clients: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                body: Schema.optionalKey(Schema.String),
                connections: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
                content_type: Schema.optionalKey(Schema.String),
                cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                endpoint_urls: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
                headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                internal: Schema.optionalKey(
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
                load_generator: Schema.optionalKey(Schema.String),
                protocol: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
                rps: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              }),
            ),
          ),
        ).annotate({ description: 'Single or distributed load generators' }),
      ),
      duration: Schema.optionalKey(
        Schema.String.annotate({ description: 'Length of time the endpoint will be under load' }),
      ),
      id: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      name: Schema.optionalKey(Schema.String),
      smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
    }),
  ),
  json: Schema.toStandardSchemaV1(PerformanceTestConfigSchema),
})

export const deleteApiUserPrefsPerfHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
})

export const getApiUserSchedulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SchedulesAPIResponseSchema),
})

export const postApiUserSchedulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ScheduleSchema),
})

export const getApiUserSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ScheduleSchema),
})

export const deleteApiUserSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SchedulesAPIResponseSchema),
})

export const getApiUserTokenHandler = defineHandler({})

export const postApiUserTokenHandler = defineHandler({})

export const getProviderHandler = defineHandler({})
