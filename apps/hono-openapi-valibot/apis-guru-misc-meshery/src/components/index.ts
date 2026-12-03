import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const OpCategorySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.metadata({ ref: 'OpCategory' }),
)

export type OpCategory = v.InferOutput<typeof OpCategorySchema>

export const SupportedOperationSchema = v.pipe(
  v.partial(v.object({ category: OpCategorySchema, key: v.string(), value: v.string() })),
  v.metadata({ ref: 'SupportedOperation' }),
)

export type SupportedOperation = v.InferOutput<typeof SupportedOperationSchema>

export const AdapterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adapter_location: v.string(),
        git_commit_sha: v.string(),
        name: v.string(),
        ops: v.array(SupportedOperationSchema),
        version: v.string(),
      }),
    ),
    v.description('Adapter represents an adapter in Meshery'),
  ),
  v.metadata({ ref: 'Adapter' }),
)

export type Adapter = v.InferOutput<typeof AdapterSchema>

export const AlertEvaluatorSchema = v.pipe(
  v.partial(v.object({ params: v.array(v.number()), type: v.string() })),
  v.metadata({ ref: 'AlertEvaluator' }),
)

export type AlertEvaluator = v.InferOutput<typeof AlertEvaluatorSchema>

export const AlertOperatorSchema = v.pipe(
  v.partial(v.object({ type: v.string() })),
  v.metadata({ ref: 'AlertOperator' }),
)

export type AlertOperator = v.InferOutput<typeof AlertOperatorSchema>

export const AlertQuerySchema = v.pipe(
  v.partial(v.object({ params: v.array(v.string()) })),
  v.metadata({ ref: 'AlertQuery' }),
)

export type AlertQuery = v.InferOutput<typeof AlertQuerySchema>

export const AlertReducerSchema = v.pipe(
  v.partial(v.object({ params: v.array(v.string()), type: v.string() })),
  v.metadata({ ref: 'AlertReducer' }),
)

export type AlertReducer = v.InferOutput<typeof AlertReducerSchema>

export const AlertConditionSchema = v.pipe(
  v.partial(
    v.object({
      evaluator: AlertEvaluatorSchema,
      operator: AlertOperatorSchema,
      query: AlertQuerySchema,
      reducer: AlertReducerSchema,
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'AlertCondition' }),
)

export type AlertCondition = v.InferOutput<typeof AlertConditionSchema>

export const AlertNotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disableResolveMessage: v.boolean(),
        frequency: v.string(),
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
        isDefault: v.boolean(),
        name: v.string(),
        sendReminder: v.boolean(),
        settings: v.object({}),
        type: v.string(),
        uid: v.string(),
      }),
    ),
    v.description(
      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
    ),
  ),
  v.metadata({ ref: 'AlertNotification' }),
)

export type AlertNotification = v.InferOutput<typeof AlertNotificationSchema>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      alertRuleTags: v.record(v.string(), v.string()),
      conditions: v.array(AlertConditionSchema),
      executionErrorState: v.string(),
      for: v.string(),
      frequency: v.string(),
      handler: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      message: v.string(),
      name: v.string(),
      noDataState: v.string(),
      notifications: v.array(AlertNotificationSchema),
    }),
  ),
  v.metadata({ ref: 'Alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const UUIDSchema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const MapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.object({})),
    v.description(
      'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
    ),
  ),
  v.metadata({ ref: 'Map' }),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MesheryApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        application_file: v.string(),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        id: UUIDSchema,
        location: MapSchema,
        name: v.string(),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
          ),
        ),
      }),
    ),
    v.description('MesheryApplication represents the applications that needs to be saved'),
  ),
  v.metadata({ ref: 'MesheryApplication' }),
)

export type MesheryApplication = v.InferOutput<typeof MesheryApplicationSchema>

export const ApplicationsAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applications: v.array(MesheryApplicationSchema),
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description(
      'ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server',
    ),
  ),
  v.metadata({ ref: 'ApplicationsAPIResponse' }),
)

export type ApplicationsAPIResponse = v.InferOutput<typeof ApplicationsAPIResponseSchema>

export const AuthenticateOKBodySchema = v.pipe(
  v.pipe(
    v.object({
      IdentityToken: v.pipe(
        v.string(),
        v.description('An opaque token used to authenticate a user after a successful login'),
      ),
      Status: v.pipe(v.string(), v.description('The status of the authentication')),
    }),
    v.description('AuthenticateOKBody authenticate o k body'),
  ),
  v.metadata({ ref: 'AuthenticateOKBody' }),
)

export type AuthenticateOKBody = v.InferOutput<typeof AuthenticateOKBodySchema>

export const FloatStringSchema = v.pipe(
  v.partial(v.object({ Valid: v.boolean(), Value: v.number() })),
  v.metadata({ ref: 'FloatString' }),
)

export type FloatString = v.InferOutput<typeof FloatStringSchema>

export const AxisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        decimals: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
        label: v.string(),
        logBase: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        max: FloatStringSchema,
        min: FloatStringSchema,
        show: v.boolean(),
      }),
    ),
    v.description('for a graph panel'),
  ),
  v.metadata({ ref: 'Axis' }),
)

export type Axis = v.InferOutput<typeof AxisSchema>

export const BoolStringSchema = v.pipe(
  v.partial(v.object({ Flag: v.boolean(), Value: v.string() })),
  v.metadata({ ref: 'BoolString' }),
)

export type BoolString = v.InferOutput<typeof BoolStringSchema>

export const FeatureSchema = v.pipe(
  v.pipe(v.string(), v.description('Feature is a type to store the features of the provider')),
  v.metadata({ ref: 'Feature' }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const CapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ endpoint: v.string(), feature: FeatureSchema })),
    v.description('Capability is a capability of Provider indicating whether a feature is present'),
  ),
  v.metadata({ ref: 'Capability' }),
)

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const CapabilitiesSchema = v.pipe(
  v.pipe(v.array(CapabilitySchema), v.description('Capabilities is the collection of capability')),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ClientIPConfigSchema = v.pipe(
  v.partial(
    v.object({
      timeoutSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientIPConfig' }),
)

export type ClientIPConfig = v.InferOutput<typeof ClientIPConfigSchema>

export const ColumnSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ text: v.string(), value: v.string() })),
    v.description('for a table'),
  ),
  v.metadata({ ref: 'Column' }),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const ValueMapSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ op: v.string(), text: v.string(), value: v.string() })),
    v.description('for a stat'),
  ),
  v.metadata({ ref: 'ValueMap' }),
)

export type ValueMap = v.InferOutput<typeof ValueMapSchema>

export const ColumnStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.string(),
        colorMode: v.string(),
        colors: v.array(v.string()),
        dateFormat: v.string(),
        decimals: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        link: v.boolean(),
        linkTargetBlank: v.boolean(),
        linkTooltip: v.string(),
        linkUrl: v.string(),
        mappingType: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pattern: v.string(),
        thresholds: v.array(v.string()),
        type: v.string(),
        unit: v.string(),
        valueMaps: v.array(ValueMapSchema),
      }),
    ),
    v.description('for a table'),
  ),
  v.metadata({ ref: 'ColumnStyle' }),
)

export type ColumnStyle = v.InferOutput<typeof ColumnStyleSchema>

export const ContainerChangeResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      Kind: v.pipe(v.pipe(v.number(), v.integer()), v.description('Kind of change')),
      Path: v.pipe(v.string(), v.description('Path to file that has changed')),
    }),
    v.description(
      'ContainerChangeResponseItem change item in response to ContainerChanges operation',
    ),
  ),
  v.metadata({ ref: 'ContainerChangeResponseItem' }),
)

export type ContainerChangeResponseItem = v.InferOutput<typeof ContainerChangeResponseItemSchema>

export const ContainerCreateCreatedBodySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.pipe(v.string(), v.description('The ID of the created container')),
      Warnings: v.pipe(
        v.array(v.string()),
        v.description('Warnings encountered when creating the container'),
      ),
    }),
    v.description('ContainerCreateCreatedBody OK response to ContainerCreate operation'),
  ),
  v.metadata({ ref: 'ContainerCreateCreatedBody' }),
)

export type ContainerCreateCreatedBody = v.InferOutput<typeof ContainerCreateCreatedBodySchema>

export const ContainerTopOKBodySchema = v.pipe(
  v.pipe(
    v.object({
      Processes: v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Each process running in the container, where each is process is an array of values corresponding to the titles',
        ),
      ),
      Titles: v.pipe(v.array(v.string()), v.description('The ps column titles')),
    }),
    v.description('ContainerTopOKBody OK response to ContainerTop operation'),
  ),
  v.metadata({ ref: 'ContainerTopOKBody' }),
)

export type ContainerTopOKBody = v.InferOutput<typeof ContainerTopOKBodySchema>

export const ContainerUpdateOKBodySchema = v.pipe(
  v.pipe(
    v.object({ Warnings: v.pipe(v.array(v.string()), v.description('warnings')) }),
    v.description('ContainerUpdateOKBody OK response to ContainerUpdate operation'),
  ),
  v.metadata({ ref: 'ContainerUpdateOKBody' }),
)

export type ContainerUpdateOKBody = v.InferOutput<typeof ContainerUpdateOKBodySchema>

export const ContainerWaitOKBodyErrorSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Message: v.pipe(v.string(), v.description('Details of an error')) })),
    v.description('ContainerWaitOKBodyError container waiting error, if any'),
  ),
  v.metadata({ ref: 'ContainerWaitOKBodyError' }),
)

export type ContainerWaitOKBodyError = v.InferOutput<typeof ContainerWaitOKBodyErrorSchema>

export const ContainerWaitOKBodySchema = v.pipe(
  v.pipe(
    v.object({
      Error: ContainerWaitOKBodyErrorSchema,
      StatusCode: v.pipe(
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
        v.description('Exit code of the container'),
      ),
    }),
    v.description('ContainerWaitOKBody OK response to ContainerWait operation'),
  ),
  v.metadata({ ref: 'ContainerWaitOKBody' }),
)

export type ContainerWaitOKBody = v.InferOutput<typeof ContainerWaitOKBodySchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ message: v.pipe(v.string(), v.description('The error message.')) }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GraphQLExtensionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ component: v.string(), path: v.string() })),
    v.description('GraphQLExtension describes the graphql server extension point in the backend'),
  ),
  v.metadata({ ref: 'GraphQLExtension' }),
)

export type GraphQLExtension = v.InferOutput<typeof GraphQLExtensionSchema>

export const GraphQLExtensionsSchema = v.pipe(
  v.pipe(
    v.array(GraphQLExtensionSchema),
    v.description('GraphQLExtensions is a collection of GraphQLExtension endpoints'),
  ),
  v.metadata({ ref: 'GraphQLExtensions' }),
)

export type GraphQLExtensions = v.InferOutput<typeof GraphQLExtensionsSchema>

export const HrefSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ external: v.boolean(), uri: v.string() })),
    v.description('Href describes a link along with its type'),
  ),
  v.metadata({ ref: 'Href' }),
)

export type Href = v.InferOutput<typeof HrefSchema>

type NavigatorExtensionsType = v.InferOutput<typeof NavigatorExtensionSchema>[]

export const NavigatorExtensionsSchema: v.GenericSchema<NavigatorExtensionsType> = v.pipe(
  v.pipe(
    v.array(v.lazy(() => NavigatorExtensionSchema)),
    v.description('NavigatorExtensions is a collection of NavigatorExtension'),
  ),
  v.metadata({ ref: 'NavigatorExtensions' }),
)

export type NavigatorExtensions = v.InferOutput<typeof NavigatorExtensionsSchema>

type NavigatorExtensionType = {
  children?: v.InferOutput<typeof NavigatorExtensionsSchema> | undefined
  component?: string | undefined
  href?: v.InferOutput<typeof HrefSchema> | undefined
  icon?: string | undefined
  link?: boolean | undefined
  show?: boolean | undefined
  title?: string | undefined
}

export const NavigatorExtensionSchema: v.GenericSchema<NavigatorExtensionType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        children: v.lazy(() => NavigatorExtensionsSchema),
        component: v.string(),
        href: HrefSchema,
        icon: v.string(),
        link: v.boolean(),
        show: v.boolean(),
        title: v.string(),
      }),
    ),
    v.description('NavigatorExtension describes the Navigator extension point in the UI'),
  ),
  v.metadata({ ref: 'NavigatorExtension' }),
)

export type NavigatorExtension = v.InferOutput<typeof NavigatorExtensionSchema>

export const UserPrefsExtensionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ component: v.string() })),
    v.description('UserPrefsExtension describes the user preference extension point in the UI'),
  ),
  v.metadata({ ref: 'UserPrefsExtension' }),
)

export type UserPrefsExtension = v.InferOutput<typeof UserPrefsExtensionSchema>

export const UserPrefsExtensionsSchema = v.pipe(
  v.pipe(
    v.array(UserPrefsExtensionSchema),
    v.description('UserPrefsExtensions is a collection of UserPrefsExtension'),
  ),
  v.metadata({ ref: 'UserPrefsExtensions' }),
)

export type UserPrefsExtensions = v.InferOutput<typeof UserPrefsExtensionsSchema>

export const ExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        graphql: GraphQLExtensionsSchema,
        navigator: NavigatorExtensionsSchema,
        user_prefs: UserPrefsExtensionsSchema,
      }),
    ),
    v.description('Extensions defines the UI extension points'),
  ),
  v.metadata({ ref: 'Extensions' }),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const FieldConfigSchema = v.pipe(
  v.partial(
    v.object({
      defaults: v.partial(
        v.object({
          threshold: v.partial(
            v.object({
              mode: v.string(),
              steps: v.array(v.partial(v.object({ color: v.string(), value: v.string() }))),
            }),
          ),
          unit: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'FieldConfig' }),
)

export type FieldConfig = v.InferOutput<typeof FieldConfigSchema>

export const FieldsV1Schema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
    ),
  ),
  v.metadata({ ref: 'FieldsV1' }),
)

export type FieldsV1 = v.InferOutput<typeof FieldsV1Schema>

export const MesheryFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        filter_file: v.string(),
        id: UUIDSchema,
        location: MapSchema,
        name: v.string(),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
          ),
        ),
      }),
    ),
    v.description('MesheryFilter represents the filters that needs to be saved'),
  ),
  v.metadata({ ref: 'MesheryFilter' }),
)

export type MesheryFilter = v.InferOutput<typeof MesheryFilterSchema>

export const FiltersAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: v.array(MesheryFilterSchema),
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description('FiltersAPIResponse response retruned by filterfile endpoint on meshery server'),
  ),
  v.metadata({ ref: 'FiltersAPIResponse' }),
)

export type FiltersAPIResponse = v.InferOutput<typeof FiltersAPIResponseSchema>

export const GaugeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxValue: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        minValue: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        show: v.boolean(),
        thresholdLabels: v.boolean(),
        thresholdMarkers: v.boolean(),
      }),
    ),
    v.description('for a stat'),
  ),
  v.metadata({ ref: 'Gauge' }),
)

export type Gauge = v.InferOutput<typeof GaugeSchema>

export const LegendSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alignAsTable: v.boolean(),
        avg: v.boolean(),
        current: v.boolean(),
        hideEmpty: v.boolean(),
        hideZero: v.boolean(),
        max: v.boolean(),
        min: v.boolean(),
        rightSide: v.boolean(),
        show: v.boolean(),
        sideWidth: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        total: v.boolean(),
        values: v.boolean(),
      }),
    ),
    v.description('for a graph panel'),
  ),
  v.metadata({ ref: 'Legend' }),
)

export type Legend = v.InferOutput<typeof LegendSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      asDropdown: v.boolean(),
      dashUri: v.string(),
      dashboard: v.string(),
      icon: v.string(),
      includeVars: v.boolean(),
      keepTime: v.boolean(),
      params: v.string(),
      tags: v.array(v.string()),
      targetBlank: v.boolean(),
      title: v.string(),
      tooltip: v.string(),
      type: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const MapTypeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      value: v.pipe(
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
  v.metadata({ ref: 'MapType' }),
)

export type MapType = v.InferOutput<typeof MapTypeSchema>

export const IntStringSchema = v.pipe(
  v.partial(
    v.object({
      Valid: v.boolean(),
      Value: v.pipe(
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
  v.metadata({ ref: 'IntString' }),
)

export type IntString = v.InferOutput<typeof IntStringSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      colorMode: v.string(),
      content: v.string(),
      displayMode: v.string(),
      graphMode: v.string(),
      justifyMode: v.string(),
      mode: v.string(),
      orientation: v.string(),
      reduceOptions: v.partial(
        v.object({ calcs: v.array(v.string()), fields: v.string(), values: v.boolean() }),
      ),
      textMode: v.string(),
    }),
  ),
  v.metadata({ ref: 'Options' }),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const RangeMapSchema = v.pipe(
  v.partial(v.object({ from: v.string(), text: v.string(), to: v.string() })),
  v.metadata({ ref: 'RangeMap' }),
)

export type RangeMap = v.InferOutput<typeof RangeMapSchema>

export const SeriesOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.string(),
        bars: v.boolean(),
        color: v.string(),
        dashes: v.boolean(),
        fill: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fillBelowTo: v.string(),
        legend: v.boolean(),
        lines: v.boolean(),
        linewidth: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        nullPointMode: v.string(),
        stack: BoolStringSchema,
        transform: v.string(),
        yaxis: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        zindex: v.pipe(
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
    v.description('for a graph panel'),
  ),
  v.metadata({ ref: 'SeriesOverride' }),
)

export type SeriesOverride = v.InferOutput<typeof SeriesOverrideSchema>

export const SortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        col: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        desc: v.boolean(),
      }),
    ),
    v.description('for a graph panel'),
  ),
  v.metadata({ ref: 'Sort' }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const SparkLineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fillColor: v.string(),
        full: v.boolean(),
        lineColor: v.string(),
        show: v.boolean(),
        ymax: v.number(),
        ymin: v.number(),
      }),
    ),
    v.description('for a stat'),
  ),
  v.metadata({ ref: 'SparkLine' }),
)

export type SparkLine = v.InferOutput<typeof SparkLineSchema>

export const StackdriverAlignOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.string(),
        metricKinds: v.array(v.string()),
        text: v.string(),
        value: v.string(),
        valueTypes: v.array(v.string()),
      }),
    ),
    v.description(
      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
    ),
  ),
  v.metadata({ ref: 'StackdriverAlignOption' }),
)

export type StackdriverAlignOption = v.InferOutput<typeof StackdriverAlignOptionSchema>

export const StackdriverAlignOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expanded: v.boolean(),
        label: v.string(),
        options: v.array(StackdriverAlignOptionSchema),
      }),
    ),
    v.description(
      'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
    ),
  ),
  v.metadata({ ref: 'StackdriverAlignOptions' }),
)

export type StackdriverAlignOptions = v.InferOutput<typeof StackdriverAlignOptionsSchema>

export const TargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.string(),
        aliasBy: v.string(),
        alignOptions: v.array(StackdriverAlignOptionsSchema),
        alignmentPeriod: v.string(),
        bucketAggs: v.array(
          v.partial(
            v.object({
              field: v.string(),
              id: v.string(),
              settings: v.partial(
                v.object({
                  interval: v.string(),
                  min_doc_count: v.object({}),
                  order: v.string(),
                  orderBy: v.string(),
                  size: v.string(),
                }),
              ),
              type: v.string(),
            }),
          ),
        ),
        crossSeriesReducer: v.string(),
        datasource: v.string(),
        dimensions: v.record(v.string(), v.string()),
        dsType: v.pipe(v.string(), v.description('For Elasticsearch')),
        expr: v.pipe(v.string(), v.description('For Prometheus')),
        filters: v.array(v.string()),
        format: v.string(),
        group: v.array(v.partial(v.object({ params: v.array(v.string()), type: v.string() }))),
        groupBys: v.array(v.string()),
        hide: v.boolean(),
        instant: v.boolean(),
        interval: v.string(),
        intervalFactor: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        legendFormat: v.string(),
        measurement: v.pipe(v.string(), v.description('For InfluxDB')),
        metricColumn: v.string(),
        metricKind: v.string(),
        metricName: v.string(),
        metricType: v.string(),
        metrics: v.array(
          v.partial(v.object({ field: v.string(), id: v.string(), type: v.string() })),
        ),
        namespace: v.pipe(v.string(), v.description('For CloudWatch')),
        perSeriesAligner: v.string(),
        period: v.string(),
        projectName: v.pipe(
          v.string(),
          v.description(
            'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
          ),
        ),
        query: v.string(),
        rawQuery: v.boolean(),
        rawSql: v.string(),
        refId: v.string(),
        region: v.string(),
        select: v.array(
          v.array(v.partial(v.object({ params: v.array(v.string()), type: v.string() }))),
        ),
        statistics: v.array(v.string()),
        step: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        table: v.pipe(v.string(), v.description('For PostgreSQL')),
        target: v.pipe(v.string(), v.description('For Graphite')),
        timeColumn: v.string(),
        timeField: v.string(),
        valueType: v.string(),
        where: v.array(
          v.partial(
            v.object({
              datatype: v.string(),
              name: v.string(),
              params: v.array(v.string()),
              type: v.string(),
            }),
          ),
        ),
      }),
    ),
    v.description('for an any panel'),
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const ThresholdSchema = v.pipe(
  v.partial(
    v.object({
      colorMode: v.pipe(v.string(), v.description('critical, warning, ok, custom')),
      fill: v.boolean(),
      fillColor: v.pipe(
        v.string(),
        v.description('hexadecimal color (e.g. #629e51, only when ColorMode is "custom")'),
      ),
      line: v.boolean(),
      lineColor: v.pipe(
        v.string(),
        v.description('hexadecimal color (e.g. #629e51, only when ColorMode is "custom")'),
      ),
      op: v.pipe(v.string(), v.description('gt or lt')),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold',
        ),
      ),
      yaxis: v.pipe(v.string(), v.description('left or right')),
    }),
  ),
  v.metadata({ ref: 'Threshold' }),
)

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const TooltipSchema = v.pipe(
  v.partial(
    v.object({
      msResolution: v.boolean(),
      shared: v.boolean(),
      sort: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      value_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'Tooltip' }),
)

export type Tooltip = v.InferOutput<typeof TooltipSchema>

type PanelType = {
  alert?: v.InferOutput<typeof AlertSchema> | undefined
  aliasColors?: { [key: string]: unknown } | undefined
  bars?: boolean | undefined
  cards?: { cardPadding?: number | undefined; cardRound?: number | undefined } | undefined
  collapsed?: boolean | undefined
  color?:
    | {
        cardColor?: string | undefined
        colorScale?: string | undefined
        colorScheme?: string | undefined
        exponent?: number | undefined
        max?: number | undefined
        min?: number | undefined
        mode?: string | undefined
      }
    | undefined
  colorBackground?: boolean | undefined
  colorValue?: boolean | undefined
  colors?: string[] | undefined
  columns?: v.InferOutput<typeof ColumnSchema>[] | undefined
  content?: string | undefined
  dashLength?: number | undefined
  dashboardTags?: string[] | undefined
  dashes?: boolean | undefined
  dataFormat?: string | undefined
  datasource?: string | undefined
  decimals?: number | undefined
  description?: string | undefined
  editable?: boolean | undefined
  error?: boolean | undefined
  fieldConfig?: v.InferOutput<typeof FieldConfigSchema> | undefined
  fill?: number | undefined
  folderId?: number | undefined
  format?: string | undefined
  gauge?: v.InferOutput<typeof GaugeSchema> | undefined
  gridPos?:
    | {
        h?: number | undefined
        w?: number | undefined
        x?: number | undefined
        y?: number | undefined
      }
    | undefined
  headings?: boolean | undefined
  height?: { [key: string]: unknown } | undefined
  hideTimeOverride?: boolean | undefined
  hideZeroBuckets?: boolean | undefined
  highlightCards?: boolean | undefined
  id?: number | undefined
  isNew?: boolean | undefined
  leftYAxisLabel?: string | undefined
  legend?: v.InferOutput<typeof LegendSchema> | undefined
  limit?: number | undefined
  lines?: boolean | undefined
  linewidth?: number | undefined
  links?: v.InferOutput<typeof LinkSchema>[] | undefined
  mappingType?: number | undefined
  mappingTypes?: v.InferOutput<typeof MapTypeSchema>[] | undefined
  maxDataPoints?: v.InferOutput<typeof IntStringSchema> | undefined
  minSpan?: number | undefined
  mode?: string | undefined
  nameFilter?: string | undefined
  nullPointMode?: string | undefined
  onlyAlertsOnDashboard?: boolean | undefined
  options?: v.InferOutput<typeof OptionsSchema> | undefined
  pageSize?: number | undefined
  panels?: PanelType[] | undefined
  percentage?: boolean | undefined
  pointradius?: number | undefined
  points?: boolean | undefined
  postfix?: string | undefined
  postfixFontSize?: string | undefined
  prefix?: string | undefined
  prefixFontSize?: string | undefined
  query?: string | undefined
  rangeMaps?: v.InferOutput<typeof RangeMapSchema>[] | undefined
  recent?: boolean | undefined
  renderer?: string | undefined
  repeat?: string | undefined
  repeatPanelId?: number | undefined
  reverseYBuckets?: boolean | undefined
  rightYAxisLabel?: string | undefined
  scopedVars?:
    | {
        [key: string]: {
          selected?: boolean | undefined
          text?: string | undefined
          value?: string | undefined
        }
      }
    | undefined
  scroll?: boolean | undefined
  search?: boolean | undefined
  seriesOverrides?: v.InferOutput<typeof SeriesOverrideSchema>[] | undefined
  show?: string | undefined
  showHeader?: boolean | undefined
  sort?: v.InferOutput<typeof SortSchema> | undefined
  sortOrder?: number | undefined
  spaceLength?: number | undefined
  span?: number | undefined
  sparkline?: v.InferOutput<typeof SparkLineSchema> | undefined
  stack?: boolean | undefined
  starred?: boolean | undefined
  stateFilter?: string[] | undefined
  steppedLine?: boolean | undefined
  styles?: v.InferOutput<typeof ColumnStyleSchema>[] | undefined
  tags?: string[] | undefined
  targets?: v.InferOutput<typeof TargetSchema>[] | undefined
  thresholds?: string | undefined
  timeFrom?: string | undefined
  timeShift?: string | undefined
  title?: string | undefined
  tooltip?: v.InferOutput<typeof TooltipSchema> | undefined
  tooltipDecimals?: number | undefined
  transform?: string | undefined
  transparent?: boolean | undefined
  type?: string | undefined
  valueFontSize?: string | undefined
  valueMaps?: v.InferOutput<typeof ValueMapSchema>[] | undefined
  valueName?: string | undefined
  'x-axis'?: boolean | undefined
  xAxis?: { show?: boolean | undefined } | undefined
  xBucketNumber?: number | undefined
  xBucketSize?: string | undefined
  xaxis?: v.InferOutput<typeof AxisSchema> | undefined
  'y-axis'?: boolean | undefined
  yAxis?:
    | {
        decimals?: number | undefined
        format?: string | undefined
        logBase?: number | undefined
        max?: string | undefined
        min?: string | undefined
        show?: boolean | undefined
        splitFactor?: number | undefined
      }
    | undefined
  yBucketBound?: string | undefined
  yBucketNumber?: number | undefined
  yBucketSize?: number | undefined
  y_formats?: string[] | undefined
  yaxes?: v.InferOutput<typeof AxisSchema>[] | undefined
}

export const PanelSchema: v.GenericSchema<PanelType> = v.pipe(
  v.partial(
    v.object({
      alert: AlertSchema,
      aliasColors: v.object({}),
      bars: v.boolean(),
      cards: v.partial(v.object({ cardPadding: v.number(), cardRound: v.number() })),
      collapsed: v.boolean(),
      color: v.partial(
        v.object({
          cardColor: v.string(),
          colorScale: v.string(),
          colorScheme: v.string(),
          exponent: v.number(),
          max: v.number(),
          min: v.number(),
          mode: v.string(),
        }),
      ),
      colorBackground: v.boolean(),
      colorValue: v.boolean(),
      colors: v.array(v.string()),
      columns: v.array(ColumnSchema),
      content: v.string(),
      dashLength: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      dashboardTags: v.array(v.string()),
      dashes: v.boolean(),
      dataFormat: v.string(),
      datasource: v.string(),
      decimals: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      description: v.string(),
      editable: v.boolean(),
      error: v.boolean(),
      fieldConfig: FieldConfigSchema,
      fill: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      folderId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      gauge: GaugeSchema,
      gridPos: v.partial(
        v.object({
          h: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          w: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          x: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          y: v.pipe(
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
      headings: v.boolean(),
      height: v.object({}),
      hideTimeOverride: v.boolean(),
      hideZeroBuckets: v.boolean(),
      highlightCards: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      isNew: v.boolean(),
      leftYAxisLabel: v.string(),
      legend: LegendSchema,
      limit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lines: v.boolean(),
      linewidth: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      links: v.array(LinkSchema),
      mappingType: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      mappingTypes: v.array(MapTypeSchema),
      maxDataPoints: IntStringSchema,
      minSpan: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      mode: v.string(),
      nameFilter: v.string(),
      nullPointMode: v.string(),
      onlyAlertsOnDashboard: v.boolean(),
      options: OptionsSchema,
      pageSize: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      panels: v.array(v.lazy(() => PanelSchema)),
      percentage: v.boolean(),
      pointradius: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      points: v.boolean(),
      postfix: v.string(),
      postfixFontSize: v.string(),
      prefix: v.string(),
      prefixFontSize: v.string(),
      query: v.string(),
      rangeMaps: v.array(RangeMapSchema),
      recent: v.boolean(),
      renderer: v.string(),
      repeat: v.string(),
      repeatPanelId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
      ),
      reverseYBuckets: v.boolean(),
      rightYAxisLabel: v.string(),
      scopedVars: v.record(
        v.string(),
        v.partial(v.object({ selected: v.boolean(), text: v.string(), value: v.string() })),
      ),
      scroll: v.boolean(),
      search: v.boolean(),
      seriesOverrides: v.array(SeriesOverrideSchema),
      show: v.string(),
      showHeader: v.boolean(),
      sort: SortSchema,
      sortOrder: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      spaceLength: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      span: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      sparkline: SparkLineSchema,
      stack: v.boolean(),
      starred: v.boolean(),
      stateFilter: v.array(v.string()),
      steppedLine: v.boolean(),
      styles: v.array(ColumnStyleSchema),
      tags: v.array(v.string()),
      targets: v.array(TargetSchema),
      thresholds: v.string(),
      timeFrom: v.string(),
      timeShift: v.string(),
      title: v.string(),
      tooltip: TooltipSchema,
      tooltipDecimals: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      transform: v.string(),
      transparent: v.boolean(),
      type: v.string(),
      valueFontSize: v.string(),
      valueMaps: v.array(ValueMapSchema),
      valueName: v.string(),
      'x-axis': v.boolean(),
      xAxis: v.partial(v.object({ show: v.boolean() })),
      xBucketNumber: v.number(),
      xBucketSize: v.string(),
      xaxis: AxisSchema,
      'y-axis': v.boolean(),
      yAxis: v.partial(
        v.object({
          decimals: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          format: v.string(),
          logBase: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          max: v.string(),
          min: v.string(),
          show: v.boolean(),
          splitFactor: v.number(),
        }),
      ),
      yBucketBound: v.string(),
      yBucketNumber: v.number(),
      yBucketSize: v.number(),
      y_formats: v.array(v.string()),
      yaxes: v.array(AxisSchema),
    }),
  ),
  v.metadata({ ref: 'Panel' }),
)

export type Panel = v.InferOutput<typeof PanelSchema>

export const GrafanaDataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        name: v.string(),
      }),
    ),
    v.description('GrafanaDataSource represents a Grafana datasource like Prometheus'),
  ),
  v.metadata({ ref: 'GrafanaDataSource' }),
)

export type GrafanaDataSource = v.InferOutput<typeof GrafanaDataSourceSchema>

export const GrafanaTemplateVarsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasource: GrafanaDataSourceSchema,
        hide: v.pipe(v.number(), v.integer()),
        name: v.string(),
        query: v.string(),
        value: v.object({}),
      }),
    ),
    v.description('GrafanaTemplateVars represents template variables in a bboard'),
  ),
  v.metadata({ ref: 'GrafanaTemplateVars' }),
)

export type GrafanaTemplateVars = v.InferOutput<typeof GrafanaTemplateVarsSchema>

export const GrafanaBoardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        org_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        panels: v.array(PanelSchema),
        slug: v.string(),
        template_vars: v.array(GrafanaTemplateVarsSchema),
        title: v.string(),
        uid: v.string(),
        uri: v.string(),
      }),
    ),
    v.description('GrafanaBoard represents a Grafana board'),
  ),
  v.metadata({ ref: 'GrafanaBoard' }),
)

export type GrafanaBoard = v.InferOutput<typeof GrafanaBoardSchema>

export const SelectedGrafanaConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        board: GrafanaBoardSchema,
        panels: v.array(PanelSchema),
        templateVars: v.array(v.string()),
      }),
    ),
    v.description(
      'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
    ),
  ),
  v.metadata({ ref: 'SelectedGrafanaConfig' }),
)

export type SelectedGrafanaConfig = v.InferOutput<typeof SelectedGrafanaConfigSchema>

export const GrafanaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        grafanaAPIKey: v.string(),
        grafanaURL: v.string(),
        selectedBoardsConfigs: v.pipe(
          v.array(SelectedGrafanaConfigSchema),
          v.description('GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`'),
        ),
      }),
    ),
    v.description('Grafana represents the Grafana session config'),
  ),
  v.metadata({ ref: 'Grafana' }),
)

export type Grafana = v.InferOutput<typeof GrafanaSchema>

export const GrafanaConfigParamsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ grafanaAPIKey: v.string(), grafanaURL: v.string() })),
    v.description('Parameters to save Grafana configuration'),
  ),
  v.metadata({ ref: 'GrafanaConfigParams' }),
)

export type GrafanaConfigParams = v.InferOutput<typeof GrafanaConfigParamsSchema>

export const GraphDriverDataSchema = v.pipe(
  v.object({
    Data: v.pipe(v.record(v.string(), v.string()), v.description('data')),
    Name: v.pipe(v.string(), v.description('name')),
  }),
  v.metadata({ ref: 'GraphDriverData' }),
)

export type GraphDriverData = v.InferOutput<typeof GraphDriverDataSchema>

export const HistoryResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      Comment: v.pipe(v.string(), v.description('comment')),
      Created: v.pipe(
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
        v.description('created'),
      ),
      CreatedBy: v.pipe(v.string(), v.description('created by')),
      Id: v.pipe(v.string(), v.description('Id')),
      Size: v.pipe(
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
        v.description('size'),
      ),
      Tags: v.pipe(v.array(v.string()), v.description('tags')),
    }),
    v.description(
      'HistoryResponseItem individual image layer information in response to ImageHistory operation',
    ),
  ),
  v.metadata({ ref: 'HistoryResponseItem' }),
)

export type HistoryResponseItem = v.InferOutput<typeof HistoryResponseItemSchema>

export const IPFamilySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
    ),
  ),
  v.metadata({ ref: 'IPFamily' }),
)

export type IPFamily = v.InferOutput<typeof IPFamilySchema>

export const IdResponseSchema = v.pipe(
  v.pipe(
    v.object({ Id: v.pipe(v.string(), v.description('The id of the newly created object.')) }),
    v.description('IDResponse Response to an API call that returns just an Id'),
  ),
  v.metadata({ ref: 'IdResponse' }),
)

export type IdResponse = v.InferOutput<typeof IdResponseSchema>

export const ImageDeleteResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Deleted: v.pipe(v.string(), v.description('The image ID of an image that was deleted')),
        Untagged: v.pipe(v.string(), v.description('The image ID of an image that was untagged')),
      }),
    ),
    v.description('ImageDeleteResponseItem image delete response item'),
  ),
  v.metadata({ ref: 'ImageDeleteResponseItem' }),
)

export type ImageDeleteResponseItem = v.InferOutput<typeof ImageDeleteResponseItemSchema>

export const ImageSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Containers: v.pipe(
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
        v.description('containers'),
      ),
      Created: v.pipe(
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
        v.description('created'),
      ),
      Id: v.pipe(v.string(), v.description('Id')),
      Labels: v.pipe(v.record(v.string(), v.string()), v.description('labels')),
      ParentId: v.pipe(v.string(), v.description('parent Id')),
      RepoDigests: v.pipe(v.array(v.string()), v.description('repo digests')),
      RepoTags: v.pipe(v.array(v.string()), v.description('repo tags')),
      SharedSize: v.pipe(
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
        v.description('shared size'),
      ),
      Size: v.pipe(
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
        v.description('size'),
      ),
      VirtualSize: v.pipe(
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
        v.description('virtual size'),
      ),
    }),
    v.description('ImageSummary image summary'),
  ),
  v.metadata({ ref: 'ImageSummary' }),
)

export type ImageSummary = v.InferOutput<typeof ImageSummarySchema>

export const TypeSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const IntOrStringSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntVal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        StrVal: v.string(),
        Type: TypeSchema,
      }),
    ),
    v.description(
      '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
    ),
  ),
  v.metadata({ ref: 'IntOrString' }),
)

export type IntOrString = v.InferOutput<typeof IntOrStringSchema>

export const K8SNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allocatable_cpu: v.string(),
        allocatable_memory: v.string(),
        architecture: v.string(),
        capacity_cpu: v.string(),
        capacity_memory: v.string(),
        container_runtime_version: v.string(),
        hostname: v.string(),
        internal_ip: v.string(),
        kubelet_version: v.string(),
        kubeproxy_version: v.string(),
        operating_system: v.string(),
        os_image: v.string(),
      }),
    ),
    v.description('K8SNode - represents a kubernetes node'),
  ),
  v.metadata({ ref: 'K8SNode' }),
)

export type K8SNode = v.InferOutput<typeof K8SNodeSchema>

export const K8SConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterConfigured: v.boolean(),
        config: v.array(v.pipe(v.number(), v.integer())),
        configuredServer: v.string(),
        contextName: v.string(),
        inClusterConfig: v.boolean(),
        k8sfile: v.string(),
        nodes: v.array(K8SNodeSchema),
        server_version: v.string(),
      }),
    ),
    v.description('K8SConfig represents all the k8s session config'),
  ),
  v.metadata({ ref: 'K8SConfig' }),
)

export type K8SConfig = v.InferOutput<typeof K8SConfigSchema>

export const K8SContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterName: v.string(),
        contextName: v.string(),
        currentContext: v.pipe(
          v.boolean(),
          v.description('ContextDisplayName string `json:"context-display-name"`'),
        ),
      }),
    ),
    v.description('K8SContext is just used to send contexts to the UI'),
  ),
  v.metadata({ ref: 'K8SContext' }),
)

export type K8SContext = v.InferOutput<typeof K8SContextSchema>

export const LatenciesMsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Average: v.number(),
        Max: v.number(),
        Min: v.number(),
        P50: v.number(),
        P90: v.number(),
        P99: v.number(),
      }),
    ),
    v.description('LatenciesMs - represents a collection of important latencies'),
  ),
  v.metadata({ ref: 'LatenciesMs' }),
)

export type LatenciesMs = v.InferOutput<typeof LatenciesMsSchema>

export const LoadBalancerIngressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hostname: v.pipe(
          v.string(),
          v.description(
            'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
          ),
        ),
        ip: v.pipe(
          v.string(),
          v.description(
            'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
          ),
        ),
      }),
    ),
    v.description('traffic intended for the service should be sent to an ingress point.'),
  ),
  v.metadata({ ref: 'LoadBalancerIngress' }),
)

export type LoadBalancerIngress = v.InferOutput<typeof LoadBalancerIngressSchema>

export const LoadBalancerStatusSchema = v.pipe(
  v.partial(
    v.object({
      ingress: v.pipe(
        v.array(LoadBalancerIngressSchema),
        v.description(
          'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LoadBalancerStatus' }),
)

export type LoadBalancerStatus = v.InferOutput<typeof LoadBalancerStatusSchema>

export const LoadTestPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        c: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gen: v.string(),
        qps: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        t: v.string(),
      }),
    ),
    v.description('LoadTestPreferences represents the load test preferences'),
  ),
  v.metadata({ ref: 'LoadTestPreferences' }),
)

export type LoadTestPreferences = v.InferOutput<typeof LoadTestPreferencesSchema>

export const ManagedFieldsOperationTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ManagedFieldsOperationType' }),
)

export type ManagedFieldsOperationType = v.InferOutput<typeof ManagedFieldsOperationTypeSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const ManagedFieldsEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
          ),
        ),
        fieldsType: v.pipe(
          v.string(),
          v.description(
            'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
          ),
        ),
        fieldsV1: FieldsV1Schema,
        manager: v.pipe(
          v.string(),
          v.description('Manager is an identifier of the workflow managing these fields.'),
        ),
        operation: ManagedFieldsOperationTypeSchema,
        time: TimeSchema,
      }),
    ),
    v.description(
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
    ),
  ),
  v.metadata({ ref: 'ManagedFieldsEntry' }),
)

export type ManagedFieldsEntry = v.InferOutput<typeof ManagedFieldsEntrySchema>

export const MesheryPatternSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        id: UUIDSchema,
        location: MapSchema,
        name: v.string(),
        pattern_file: v.string(),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
          ),
        ),
      }),
    ),
    v.description('MesheryPattern represents the patterns that needs to be saved'),
  ),
  v.metadata({ ref: 'MesheryPattern' }),
)

export type MesheryPattern = v.InferOutput<typeof MesheryPatternSchema>

export const UIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
    ),
  ),
  v.metadata({ ref: 'UID' }),
)

export type UID = v.InferOutput<typeof UIDSchema>

export const OwnerReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(v.string(), v.description('API version of the referent.')),
        blockOwnerDeletion: v.pipe(
          v.boolean(),
          v.description(
            'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
          ),
        ),
        controller: v.pipe(
          v.boolean(),
          v.description('If true, this reference points to the managing controller.\n+optional'),
        ),
        kind: v.pipe(
          v.string(),
          v.description(
            'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
          ),
        ),
        uid: UIDSchema,
      }),
    ),
    v.description(
      'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
    ),
  ),
  v.metadata({ ref: 'OwnerReference' }),
)

export type OwnerReference = v.InferOutput<typeof OwnerReferenceSchema>

export const PatternsAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        patterns: v.array(MesheryPatternSchema),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description(
      'PatternsAPIResponse response retruned by patternfile endpoint on meshery server',
    ),
  ),
  v.metadata({ ref: 'PatternsAPIResponse' }),
)

export type PatternsAPIResponse = v.InferOutput<typeof PatternsAPIResponseSchema>

export const StringArraySchema = v.pipe(v.array(v.string()), v.metadata({ ref: 'StringArray' }))

export type StringArray = v.InferOutput<typeof StringArraySchema>

export const PerformanceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        concurrent_request: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content_type: v.string(),
        created_at: TimeSchema,
        duration: v.string(),
        endpoints: StringArraySchema,
        id: UUIDSchema,
        last_run: TimeSchema,
        load_generators: StringArraySchema,
        name: v.string(),
        qps: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        request_body: v.string(),
        request_cookies: v.string(),
        request_headers: v.string(),
        schedule: UUIDSchema,
        service_mesh: v.string(),
        total_results: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updated_at: TimeSchema,
      }),
    ),
    v.description('PerformanceProfile represents the performance profile that needs\nto be saved'),
  ),
  v.metadata({ ref: 'PerformanceProfile' }),
)

export type PerformanceProfile = v.InferOutput<typeof PerformanceProfileSchema>

export const PerformanceProfileParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        concurrent_request: v.pipe(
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
          v.description('number of concurrent requests'),
        ),
        duration: v.pipe(v.string(), v.description('duration of tests e.g. 30s')),
        endpoints: v.pipe(
          v.array(v.string()),
          v.description('array of urls of performance results'),
        ),
        load_generators: v.pipe(v.array(v.string()), v.description('array of load generators')),
        name: v.pipe(v.string(), v.description('name of performance profile')),
        qps: v.pipe(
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
          v.description('qps in integer'),
        ),
        service_mesh: v.pipe(v.string(), v.description('service mesh for performance tests')),
      }),
    ),
    v.description(
      'PerformanceProfileParameters structs contains parameters to save a performance profile',
    ),
  ),
  v.metadata({ ref: 'PerformanceProfileParameters' }),
)

export type PerformanceProfileParameters = v.InferOutput<typeof PerformanceProfileParametersSchema>

export const PerformanceProfilesAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        profiles: v.array(PerformanceProfileSchema),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description(
      'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
    ),
  ),
  v.metadata({ ref: 'PerformanceProfilesAPIResponse' }),
)

export type PerformanceProfilesAPIResponse = v.InferOutput<
  typeof PerformanceProfilesAPIResponseSchema
>

export const RunnerResultsSchema = v.pipe(
  v.partial(
    v.object({
      ActualDuration: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      ActualQPS: v.number(),
      DurationHistogram: v.partial(
        v.object({
          Avg: v.number(),
          Max: v.number(),
          Min: v.number(),
          Percentiles: v.array(v.partial(v.object({ Percentile: v.number(), Value: v.number() }))),
        }),
      ),
      StartTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      URL: v.string(),
      'load-generator': v.string(),
    }),
  ),
  v.metadata({ ref: 'RunnerResults' }),
)

export type RunnerResults = v.InferOutput<typeof RunnerResultsSchema>

export const PerformanceResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mesh: v.string(),
        meshery_id: UUIDSchema,
        name: v.string(),
        performance_profile: UUIDSchema,
        runner_results: RunnerResultsSchema,
        server_board_config: v.object({}),
        server_metrics: v.object({}),
        test_start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user_id: UUIDSchema,
      }),
    ),
    v.description('PerformanceResult represents the result of a performance test'),
  ),
  v.metadata({ ref: 'PerformanceResult' }),
)

export type PerformanceResult = v.InferOutput<typeof PerformanceResultSchema>

export const PerformanceResultsAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        results: v.array(PerformanceResultSchema),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description(
      'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
    ),
  ),
  v.metadata({ ref: 'PerformanceResultsAPIResponse' }),
)

export type PerformanceResultsAPIResponse = v.InferOutput<
  typeof PerformanceResultsAPIResponseSchema
>

export const PerformanceSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActualQPS: v.number(),
        DetailsURI: v.string(),
        EndTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        EnvID: v.string(),
        Latencies: LatenciesMsSchema,
        MeshConfigID: v.string(),
        SMPVersion: v.string(),
        StartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        TestID: v.string(),
      }),
    ),
    v.description(
      'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
    ),
  ),
  v.metadata({ ref: 'PerformanceSpec' }),
)

export type PerformanceSpec = v.InferOutput<typeof PerformanceSpecSchema>

export const PerformanceTestConfigClientProtocolSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.metadata({ ref: 'PerformanceTestConfig_Client_Protocol' }),
)

export type PerformanceTestConfigClientProtocol = v.InferOutput<
  typeof PerformanceTestConfigClientProtocolSchema
>

export const PerformanceTestConfigClientSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      connections: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      content_type: v.string(),
      cookies: v.record(v.string(), v.string()),
      endpoint_urls: v.array(v.string()),
      headers: v.record(v.string(), v.string()),
      internal: v.boolean(),
      load_generator: v.string(),
      protocol: PerformanceTestConfigClientProtocolSchema,
      rps: v.pipe(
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
  v.metadata({ ref: 'PerformanceTestConfig_Client' }),
)

export type PerformanceTestConfigClient = v.InferOutput<typeof PerformanceTestConfigClientSchema>

export const PerformanceTestConfigSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.pipe(
        v.array(PerformanceTestConfigClientSchema),
        v.description('Single or distributed load generators'),
      ),
      duration: v.pipe(v.string(), v.description('Length of time the endpoint will be under load')),
      id: v.string(),
      labels: v.record(v.string(), v.string()),
      name: v.string(),
      smp_version: v.pipe(v.string(), v.description('Spec version')),
    }),
  ),
  v.metadata({ ref: 'PerformanceTestConfig' }),
)

export type PerformanceTestConfig = v.InferOutput<typeof PerformanceTestConfigSchema>

export const PerformanceTestParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        c: v.pipe(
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
          v.description('concurrent request in number'),
        ),
        dur: v.pipe(v.string(), v.description('duration e.g. s for second')),
        loadGenerator: v.pipe(v.string(), v.description('load generator for performance test')),
        mesh: v.pipe(v.string(), v.description('service mesh for performance test')),
        name: v.pipe(v.string(), v.description('name of performance test')),
        qps: v.pipe(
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
          v.description('qps in number'),
        ),
        t: v.pipe(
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
          v.description('time in integer e.g. 30'),
        ),
        url: v.pipe(v.string(), v.description('url for test')),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('test-id of pre-existing test'),
        ),
      }),
    ),
    v.description('PerformanceTestParameters contains parameters to run a performance test'),
  ),
  v.metadata({ ref: 'PerformanceTestParameters' }),
)

export type PerformanceTestParameters = v.InferOutput<typeof PerformanceTestParametersSchema>

export const PluginConfigArgsSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.pipe(v.string(), v.description('description')),
      Name: v.pipe(v.string(), v.description('name')),
      Settable: v.pipe(v.array(v.string()), v.description('settable')),
      Value: v.pipe(v.array(v.string()), v.description('value')),
    }),
    v.description('PluginConfigArgs plugin config args'),
  ),
  v.metadata({ ref: 'PluginConfigArgs' }),
)

export type PluginConfigArgs = v.InferOutput<typeof PluginConfigArgsSchema>

export const PluginEnvSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.pipe(v.string(), v.description('description')),
      Name: v.pipe(v.string(), v.description('name')),
      Settable: v.pipe(v.array(v.string()), v.description('settable')),
      Value: v.pipe(v.string(), v.description('value')),
    }),
    v.description('PluginEnv plugin env'),
  ),
  v.metadata({ ref: 'PluginEnv' }),
)

export type PluginEnv = v.InferOutput<typeof PluginEnvSchema>

export const PluginInterfaceTypeSchema = v.pipe(
  v.pipe(
    v.object({
      Capability: v.pipe(v.string(), v.description('capability')),
      Prefix: v.pipe(v.string(), v.description('prefix')),
      Version: v.pipe(v.string(), v.description('version')),
    }),
    v.description('PluginInterfaceType plugin interface type'),
  ),
  v.metadata({ ref: 'PluginInterfaceType' }),
)

export type PluginInterfaceType = v.InferOutput<typeof PluginInterfaceTypeSchema>

export const PluginConfigInterfaceSchema = v.pipe(
  v.pipe(
    v.object({
      ProtocolScheme: v.optional(
        v.pipe(v.string(), v.description('Protocol to use for clients connecting to the plugin.')),
      ),
      Socket: v.pipe(v.string(), v.description('socket')),
      Types: v.pipe(v.array(PluginInterfaceTypeSchema), v.description('types')),
    }),
    v.description('PluginConfigInterface The interface between Docker and the plugin'),
  ),
  v.metadata({ ref: 'PluginConfigInterface' }),
)

export type PluginConfigInterface = v.InferOutput<typeof PluginConfigInterfaceSchema>

export const PluginDeviceSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.pipe(v.string(), v.description('description')),
      Name: v.pipe(v.string(), v.description('name')),
      Path: v.pipe(v.string(), v.description('path')),
      Settable: v.pipe(v.array(v.string()), v.description('settable')),
    }),
    v.description('PluginDevice plugin device'),
  ),
  v.metadata({ ref: 'PluginDevice' }),
)

export type PluginDevice = v.InferOutput<typeof PluginDeviceSchema>

export const PluginConfigLinuxSchema = v.pipe(
  v.pipe(
    v.object({
      AllowAllDevices: v.pipe(v.boolean(), v.description('allow all devices')),
      Capabilities: v.pipe(v.array(v.string()), v.description('capabilities')),
      Devices: v.pipe(v.array(PluginDeviceSchema), v.description('devices')),
    }),
    v.description('PluginConfigLinux plugin config linux'),
  ),
  v.metadata({ ref: 'PluginConfigLinux' }),
)

export type PluginConfigLinux = v.InferOutput<typeof PluginConfigLinuxSchema>

export const PluginMountSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.pipe(v.string(), v.description('description')),
      Destination: v.pipe(v.string(), v.description('destination')),
      Name: v.pipe(v.string(), v.description('name')),
      Options: v.pipe(v.array(v.string()), v.description('options')),
      Settable: v.pipe(v.array(v.string()), v.description('settable')),
      Source: v.pipe(v.string(), v.description('source')),
      Type: v.pipe(v.string(), v.description('type')),
    }),
    v.description('PluginMount plugin mount'),
  ),
  v.metadata({ ref: 'PluginMount' }),
)

export type PluginMount = v.InferOutput<typeof PluginMountSchema>

export const PluginConfigNetworkSchema = v.pipe(
  v.pipe(
    v.object({ Type: v.pipe(v.string(), v.description('type')) }),
    v.description('PluginConfigNetwork plugin config network'),
  ),
  v.metadata({ ref: 'PluginConfigNetwork' }),
)

export type PluginConfigNetwork = v.InferOutput<typeof PluginConfigNetworkSchema>

export const PluginConfigUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GID: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description('g ID'),
        ),
        UID: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description('UID'),
        ),
      }),
    ),
    v.description('PluginConfigUser plugin config user'),
  ),
  v.metadata({ ref: 'PluginConfigUser' }),
)

export type PluginConfigUser = v.InferOutput<typeof PluginConfigUserSchema>

export const PluginConfigRootfsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diff_ids: v.pipe(v.array(v.string()), v.description('diff ids')),
        type: v.pipe(v.string(), v.description('type')),
      }),
    ),
    v.description('PluginConfigRootfs plugin config rootfs'),
  ),
  v.metadata({ ref: 'PluginConfigRootfs' }),
)

export type PluginConfigRootfs = v.InferOutput<typeof PluginConfigRootfsSchema>

export const PluginConfigSchema = v.pipe(
  v.object({
    Args: PluginConfigArgsSchema,
    Description: v.pipe(v.string(), v.description('description')),
    DockerVersion: v.optional(
      v.pipe(v.string(), v.description('Docker Version used to create the plugin')),
    ),
    Documentation: v.pipe(v.string(), v.description('documentation')),
    Entrypoint: v.pipe(v.array(v.string()), v.description('entrypoint')),
    Env: v.pipe(v.array(PluginEnvSchema), v.description('env')),
    Interface: PluginConfigInterfaceSchema,
    IpcHost: v.pipe(v.boolean(), v.description('ipc host')),
    Linux: PluginConfigLinuxSchema,
    Mounts: v.pipe(v.array(PluginMountSchema), v.description('mounts')),
    Network: PluginConfigNetworkSchema,
    PidHost: v.pipe(v.boolean(), v.description('pid host')),
    PropagatedMount: v.pipe(v.string(), v.description('propagated mount')),
    User: v.optional(PluginConfigUserSchema),
    WorkDir: v.pipe(v.string(), v.description('work dir')),
    rootfs: v.optional(PluginConfigRootfsSchema),
  }),
  v.metadata({ ref: 'PluginConfig' }),
)

export type PluginConfig = v.InferOutput<typeof PluginConfigSchema>

export const PluginSettingsSchema = v.pipe(
  v.object({
    Args: v.pipe(v.array(v.string()), v.description('args')),
    Devices: v.pipe(v.array(PluginDeviceSchema), v.description('devices')),
    Env: v.pipe(v.array(v.string()), v.description('env')),
    Mounts: v.pipe(v.array(PluginMountSchema), v.description('mounts')),
  }),
  v.metadata({ ref: 'PluginSettings' }),
)

export type PluginSettings = v.InferOutput<typeof PluginSettingsSchema>

export const PluginSchema = v.pipe(
  v.pipe(
    v.object({
      Config: PluginConfigSchema,
      Enabled: v.pipe(
        v.boolean(),
        v.description(
          'True if the plugin is running. False if the plugin is not running, only installed.',
        ),
      ),
      Id: v.optional(v.pipe(v.string(), v.description('Id'))),
      Name: v.pipe(v.string(), v.description('name')),
      PluginReference: v.optional(
        v.pipe(v.string(), v.description('plugin remote reference used to push/pull the plugin')),
      ),
      Settings: PluginSettingsSchema,
    }),
    v.description('Plugin A plugin for the Engine API'),
  ),
  v.metadata({ ref: 'Plugin' }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PortSchema = v.pipe(
  v.pipe(
    v.object({
      IP: v.optional(
        v.pipe(v.string(), v.description("Host IP address that the container's port is mapped to")),
      ),
      PrivatePort: v.pipe(v.pipe(v.number(), v.integer()), v.description('Port on the container')),
      PublicPort: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Port exposed on the host')),
      ),
      Type: v.pipe(v.string(), v.description('type')),
    }),
    v.description('Port An open port on a container'),
  ),
  v.metadata({ ref: 'Port' }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const PrometheusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prometheusURL: v.string(),
        selectedPrometheusBoardsConfigs: v.array(SelectedGrafanaConfigSchema),
      }),
    ),
    v.description('Prometheus represents the prometheus session config'),
  ),
  v.metadata({ ref: 'Prometheus' }),
)

export type Prometheus = v.InferOutput<typeof PrometheusSchema>

export const PreferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        anonymousPerfResults: v.boolean(),
        anonymousUsageStats: v.boolean(),
        grafana: GrafanaSchema,
        k8sConfig: K8SConfigSchema,
        loadTestPrefs: LoadTestPreferencesSchema,
        meshAdapters: v.array(AdapterSchema),
        prometheus: PrometheusSchema,
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    v.description('Preference represents the data stored in session / local DB'),
  ),
  v.metadata({ ref: 'Preference' }),
)

export type Preference = v.InferOutput<typeof PreferenceSchema>

export const PreferenceParamsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ anonymousPerfResults: v.boolean(), anonymousUsageStats: v.boolean() })),
    v.description('Parameters to updates Anonymous stats'),
  ),
  v.metadata({ ref: 'PreferenceParams' }),
)

export type PreferenceParams = v.InferOutput<typeof PreferenceParamsSchema>

export const ProtocolSchema = v.pipe(v.string(), v.metadata({ ref: 'Protocol' }))

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const ProviderTypeSchema = v.pipe(
  v.pipe(v.string(), v.description('ProviderType - for representing provider types')),
  v.metadata({ ref: 'ProviderType' }),
)

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const ProviderPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capabilities: CapabilitiesSchema,
        extensions: ExtensionsSchema,
        package_url: v.string(),
        package_version: v.string(),
        provider_description: v.array(v.string()),
        provider_name: v.string(),
        provider_type: ProviderTypeSchema,
        provider_url: v.string(),
      }),
    ),
    v.description('ProviderProperties represents the structure of properties that a provider has'),
  ),
  v.metadata({ ref: 'ProviderProperties' }),
)

export type ProviderProperties = v.InferOutput<typeof ProviderPropertiesSchema>

export const ScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cron_expression: v.pipe(
          v.string(),
          v.description('CronExpression is the UNIX cron expression (quartz expression)'),
        ),
        id: UUIDSchema,
      }),
    ),
    v.description('Schedule is the struct for representing schedules'),
  ),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const SchedulesAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        page_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        schedules: v.array(ScheduleSchema),
        total_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
      }),
    ),
    v.description('API response model for SchedulesAPI'),
  ),
  v.metadata({ ref: 'SchedulesAPIResponse' }),
)

export type SchedulesAPIResponse = v.InferOutput<typeof SchedulesAPIResponseSchema>

export const ServiceExternalTrafficPolicyTypeSchema = v.pipe(
  v.pipe(v.string(), v.description('Service External Traffic Policy Type string')),
  v.metadata({ ref: 'ServiceExternalTrafficPolicyType' }),
)

export type ServiceExternalTrafficPolicyType = v.InferOutput<
  typeof ServiceExternalTrafficPolicyTypeSchema
>

export const ServicePortSchema = v.pipe(
  v.partial(
    v.object({
      appProtocol: v.pipe(
        v.string(),
        v.description(
          'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
        ),
      ),
      nodePort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
        ),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port that will be exposed by this service.'),
      ),
      protocol: ProtocolSchema,
      targetPort: IntOrStringSchema,
    }),
  ),
  v.metadata({ ref: 'ServicePort' }),
)

export type ServicePort = v.InferOutput<typeof ServicePortSchema>

export const ServiceAffinitySchema = v.pipe(
  v.pipe(v.string(), v.description('Session Affinity Type string')),
  v.metadata({ ref: 'ServiceAffinity' }),
)

export type ServiceAffinity = v.InferOutput<typeof ServiceAffinitySchema>

export const SessionAffinityConfigSchema = v.pipe(
  v.partial(v.object({ clientIP: ClientIPConfigSchema })),
  v.metadata({ ref: 'SessionAffinityConfig' }),
)

export type SessionAffinityConfig = v.InferOutput<typeof SessionAffinityConfigSchema>

export const ServiceTypeSchema = v.pipe(
  v.pipe(v.string(), v.description('Service Type string describes ingress methods for a service')),
  v.metadata({ ref: 'ServiceType' }),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const ServiceSpecSchema = v.pipe(
  v.partial(
    v.object({
      clusterIP: v.pipe(
        v.string(),
        v.description(
          'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
        ),
      ),
      externalIPs: v.pipe(
        v.array(v.string()),
        v.description(
          'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
        ),
      ),
      externalName: v.pipe(
        v.string(),
        v.description(
          'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
        ),
      ),
      externalTrafficPolicy: ServiceExternalTrafficPolicyTypeSchema,
      healthCheckNodePort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
        ),
      ),
      ipFamily: IPFamilySchema,
      loadBalancerIP: v.pipe(
        v.string(),
        v.description(
          'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
        ),
      ),
      loadBalancerSourceRanges: v.pipe(
        v.array(v.string()),
        v.description(
          'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
        ),
      ),
      ports: v.pipe(
        v.array(ServicePortSchema),
        v.description(
          'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
        ),
      ),
      publishNotReadyAddresses: v.pipe(
        v.boolean(),
        v.description(
          "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
        ),
      ),
      selector: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
        ),
      ),
      sessionAffinity: ServiceAffinitySchema,
      sessionAffinityConfig: SessionAffinityConfigSchema,
      topologyKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
        ),
      ),
      type: ServiceTypeSchema,
    }),
  ),
  v.metadata({ ref: 'ServiceSpec' }),
)

export type ServiceSpec = v.InferOutput<typeof ServiceSpecSchema>

export const ServiceStatusSchema = v.pipe(
  v.partial(v.object({ loadBalancer: LoadBalancerStatusSchema })),
  v.metadata({ ref: 'ServiceStatus' }),
)

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
          ),
        ),
        apiVersion: v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
          ),
        ),
        clusterName: v.pipe(
          v.string(),
          v.description(
            'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
          ),
        ),
        creationTimestamp: TimeSchema,
        deletionGracePeriodSeconds: v.pipe(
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
            'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
          ),
        ),
        deletionTimestamp: TimeSchema,
        finalizers: v.pipe(
          v.array(v.string()),
          v.description(
            'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
          ),
        ),
        generateName: v.pipe(
          v.string(),
          v.description(
            'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
          ),
        ),
        generation: v.pipe(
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
            'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
          ),
        ),
        kind: v.pipe(
          v.string(),
          v.description(
            'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
          ),
        ),
        managedFields: v.pipe(
          v.array(ManagedFieldsEntrySchema),
          v.description(
            "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
          ),
        ),
        namespace: v.pipe(
          v.string(),
          v.description(
            'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
          ),
        ),
        ownerReferences: v.pipe(
          v.array(OwnerReferenceSchema),
          v.description(
            'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
          ),
        ),
        resourceVersion: v.pipe(
          v.string(),
          v.description(
            'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
          ),
        ),
        selfLink: v.pipe(
          v.string(),
          v.description(
            'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
          ),
        ),
        spec: ServiceSpecSchema,
        status: ServiceStatusSchema,
        uid: UIDSchema,
      }),
    ),
    v.description(
      'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
    ),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceUpdateResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Warnings: v.pipe(v.array(v.string()), v.description('Optional warning messages')),
      }),
    ),
    v.description('ServiceUpdateResponse service update response'),
  ),
  v.metadata({ ref: 'ServiceUpdateResponse' }),
)

export type ServiceUpdateResponse = v.InferOutput<typeof ServiceUpdateResponseSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      build: v.string(),
      commitsha: v.string(),
      latest: v.string(),
      outdated: v.boolean(),
      release_channel: v.string(),
    }),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const VolumeUsageDataSchema = v.pipe(
  v.pipe(
    v.object({
      RefCount: v.pipe(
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
          'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
        ),
      ),
      Size: v.pipe(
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
          'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
        ),
      ),
    }),
    v.description(
      'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
    ),
  ),
  v.metadata({ ref: 'VolumeUsageData' }),
)

export type VolumeUsageData = v.InferOutput<typeof VolumeUsageDataSchema>

export const VolumeSchema = v.pipe(
  v.pipe(
    v.object({
      CreatedAt: v.optional(v.pipe(v.string(), v.description('Date/Time the volume was created.'))),
      Driver: v.pipe(v.string(), v.description('Name of the volume driver used by the volume.')),
      Labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User-defined key/value metadata.'),
      ),
      Mountpoint: v.pipe(v.string(), v.description('Mount path of the volume on the host.')),
      Name: v.pipe(v.string(), v.description('Name of the volume.')),
      Options: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The driver specific options used when creating the volume.'),
      ),
      Scope: v.pipe(
        v.string(),
        v.description(
          'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
          ),
        ),
      ),
      UsageData: v.optional(VolumeUsageDataSchema),
    }),
    v.description('Volume volume'),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumeCreateBodySchema = v.pipe(
  v.pipe(
    v.object({
      Driver: v.pipe(v.string(), v.description('Name of the volume driver to use.')),
      DriverOpts: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
        ),
      ),
      Labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User-defined key/value metadata.'),
      ),
      Name: v.pipe(
        v.string(),
        v.description("The new volume's name. If not specified, Docker generates a name."),
      ),
    }),
    v.description('VolumeCreateBody Volume configuration'),
  ),
  v.metadata({ ref: 'VolumeCreateBody' }),
)

export type VolumeCreateBody = v.InferOutput<typeof VolumeCreateBodySchema>

export const VolumeListOKBodySchema = v.pipe(
  v.pipe(
    v.object({
      Volumes: v.pipe(v.array(VolumeSchema), v.description('List of volumes')),
      Warnings: v.pipe(
        v.array(v.string()),
        v.description('Warnings that occurred when fetching the list of volumes'),
      ),
    }),
    v.description('VolumeListOKBody Volume list response'),
  ),
  v.metadata({ ref: 'VolumeListOKBody' }),
)

export type VolumeListOKBody = v.InferOutput<typeof VolumeListOKBodySchema>

export const TokenSecurityScheme = { in: 'cookie', name: 'token', type: 'apiKey' }

export const PerformanceTestConfigRequestBody = {
  content: {
    'application/json': { schema: resolver(PerformanceTestConfigSchema) },
    'multipart/form-data': { schema: resolver(PerformanceTestConfigSchema) },
  },
}
export const IdPostDeployApplicationFileRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(v.partial(v.object({ 'Upload Yaml/Yml File': v.file() }))),
    },
  },
}

export const ApplicationFilesResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(MesheryApplicationSchema) } },
  description: 'Returns the response of the application files',
}
export const GrafanaBoardsResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(v.array(GrafanaBoardSchema)) } },
  description: 'Returns Grafana boards and panels',
}
export const GrafanaConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(GrafanaSchema) } },
  description: 'Returns Grafana configs',
}
export const K8sConfigRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(K8SConfigSchema) } },
  description: 'Returns saved kubernetes config',
}
export const K8sContextsRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(v.array(K8SContextSchema)) } },
  description: 'Returns kubernetes context list',
}
export const ListProvidersRespWrapperResponse = {
  content: {
    'application/json': { schema: resolver(v.record(v.string(), ProviderPropertiesSchema)) },
  },
  description: 'Returns a list of available providers',
}
export const LoadTestPreferencesWrapperResponse = {
  content: { 'application/json': { schema: resolver(PerformanceTestConfigSchema) } },
  description: 'Returns load test preferences',
}
export const MesheryAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(v.array(AdapterSchema)) } },
  description: 'Returns all the meshery adapters',
}
export const MesheryApplicationResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(MesheryApplicationSchema) } },
  description: 'Fetches a single Meshery Application',
}
export const MesheryApplicationsResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(ApplicationsAPIResponseSchema) } },
  description: 'Returns all meshery applications',
}
export const MesheryFilterResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(MesheryFilterSchema) } },
  description: 'Returns a single meshery filter',
}
export const MesheryFiltersResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(FiltersAPIResponseSchema) } },
  description: 'Returns all meshery filters',
}
export const MesheryPatternResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(MesheryPatternSchema) } },
  description: 'Returns a single meshery pattern',
}
export const MesheryPatternsResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(PatternsAPIResponseSchema) } },
  description: 'Returns all meshery patterns',
}
export const MesheryVersionRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(VersionSchema) } },
  description: 'Returns Meshery version',
}
export const NoContentWrapperResponse = { description: '' }
export const PerfSingleResultRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(PerformanceSpecSchema) } },
  description: 'Returns Single test result',
}
export const PerfTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(PreferenceSchema) } },
  description: 'Returns Perf test preference',
}
export const PerformanceProfileResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(PerformanceProfileSchema) } },
  description: 'Returns a single performance profile',
}
export const PerformanceProfilesResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(PerformanceProfilesAPIResponseSchema) } },
  description: 'Returns all the performance profiles',
}
export const PerformanceResultsResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(PerformanceResultsAPIResponseSchema) } },
  description: 'Returns all performance results',
}
export const PrometheusBoardImportRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(GrafanaBoardSchema) } },
  description: 'Response for prometheus board import',
}
export const PrometheusConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(PrometheusSchema) } },
  description: 'Returns prometheus configuration',
}
export const PrometheusStaticBoardRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(v.record(v.string(), GrafanaBoardSchema)) } },
  description: 'Returns Prometheus static board',
}
export const SchedulesResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(SchedulesAPIResponseSchema) } },
  description: 'Returns List of saved schedules',
}
export const SingleScheduleResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(ScheduleSchema) } },
  description: 'Returns a single schedules',
}
export const SystemAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(v.array(AdapterSchema)) } },
  description: 'Return all the adapters',
}
export const UserLoadTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(PreferenceSchema) } },
  description: 'Returns User Load Test Preferencee',
}
export const V1ServicesMapResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(v.record(v.string(), v.array(ServiceSchema))) },
  },
  description: 'Returns a map for v1 services',
}
