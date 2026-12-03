import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const OpCategorySchema = Type.Integer({ ref: 'OpCategory' })

export type OpCategory = Static<typeof OpCategorySchema>

export const SupportedOperationSchema = Type.Object(
  {
    category: Type.Optional(OpCategorySchema),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'SupportedOperation' },
)

export type SupportedOperation = Static<typeof SupportedOperationSchema>

export const AdapterSchema = Type.Object(
  {
    adapter_location: Type.Optional(Type.String()),
    git_commit_sha: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    ops: Type.Optional(Type.Array(SupportedOperationSchema)),
    version: Type.Optional(Type.String()),
  },
  { ref: 'Adapter', description: 'Adapter represents an adapter in Meshery' },
)

export type Adapter = Static<typeof AdapterSchema>

export const AlertEvaluatorSchema = Type.Object(
  { params: Type.Optional(Type.Array(Type.Number())), type: Type.Optional(Type.String()) },
  { ref: 'AlertEvaluator' },
)

export type AlertEvaluator = Static<typeof AlertEvaluatorSchema>

export const AlertOperatorSchema = Type.Object(
  { type: Type.Optional(Type.String()) },
  { ref: 'AlertOperator' },
)

export type AlertOperator = Static<typeof AlertOperatorSchema>

export const AlertQuerySchema = Type.Object(
  { params: Type.Optional(Type.Array(Type.String())) },
  { ref: 'AlertQuery' },
)

export type AlertQuery = Static<typeof AlertQuerySchema>

export const AlertReducerSchema = Type.Object(
  { params: Type.Optional(Type.Array(Type.String())), type: Type.Optional(Type.String()) },
  { ref: 'AlertReducer' },
)

export type AlertReducer = Static<typeof AlertReducerSchema>

export const AlertConditionSchema = Type.Object(
  {
    evaluator: Type.Optional(AlertEvaluatorSchema),
    operator: Type.Optional(AlertOperatorSchema),
    query: Type.Optional(AlertQuerySchema),
    reducer: Type.Optional(AlertReducerSchema),
    type: Type.Optional(Type.String()),
  },
  { ref: 'AlertCondition' },
)

export type AlertCondition = Static<typeof AlertConditionSchema>

export const AlertNotificationSchema = Type.Object(
  {
    disableResolveMessage: Type.Optional(Type.Boolean()),
    frequency: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    isDefault: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    sendReminder: Type.Optional(Type.Boolean()),
    settings: Type.Optional(Type.Object({})),
    type: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  {
    ref: 'AlertNotification',
    description:
      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
  },
)

export type AlertNotification = Static<typeof AlertNotificationSchema>

export const AlertSchema = Type.Object(
  {
    alertRuleTags: Type.Optional(Type.Record(Type.String(), Type.String())),
    conditions: Type.Optional(Type.Array(AlertConditionSchema)),
    executionErrorState: Type.Optional(Type.String()),
    for: Type.Optional(Type.String()),
    frequency: Type.Optional(Type.String()),
    handler: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    noDataState: Type.Optional(Type.String()),
    notifications: Type.Optional(Type.Array(AlertNotificationSchema)),
  },
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const UUIDSchema = Type.Array(Type.Integer(), { ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const MapSchema = Type.Record(Type.String(), Type.Object({}), {
  ref: 'Map',
  description:
    'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
})

export type Map = Static<typeof MapSchema>

export const MesheryApplicationSchema = Type.Object(
  {
    application_file: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(UUIDSchema),
    location: Type.Optional(MapSchema),
    name: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user_id: Type.Optional(
      Type.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  {
    ref: 'MesheryApplication',
    description: 'MesheryApplication represents the applications that needs to be saved',
  },
)

export type MesheryApplication = Static<typeof MesheryApplicationSchema>

export const ApplicationsAPIResponseSchema = Type.Object(
  {
    applications: Type.Optional(Type.Array(MesheryApplicationSchema)),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ApplicationsAPIResponse',
    description:
      'ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server',
  },
)

export type ApplicationsAPIResponse = Static<typeof ApplicationsAPIResponseSchema>

export const AuthenticateOKBodySchema = Type.Object(
  {
    IdentityToken: Type.String({
      description: 'An opaque token used to authenticate a user after a successful login',
    }),
    Status: Type.String({ description: 'The status of the authentication' }),
  },
  { ref: 'AuthenticateOKBody', description: 'AuthenticateOKBody authenticate o k body' },
)

export type AuthenticateOKBody = Static<typeof AuthenticateOKBodySchema>

export const FloatStringSchema = Type.Object(
  { Valid: Type.Optional(Type.Boolean()), Value: Type.Optional(Type.Number()) },
  { ref: 'FloatString' },
)

export type FloatString = Static<typeof FloatStringSchema>

export const AxisSchema = Type.Object(
  {
    decimals: Type.Optional(Type.Integer()),
    format: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    logBase: Type.Optional(Type.Integer()),
    max: Type.Optional(FloatStringSchema),
    min: Type.Optional(FloatStringSchema),
    show: Type.Optional(Type.Boolean()),
  },
  { ref: 'Axis', description: 'for a graph panel' },
)

export type Axis = Static<typeof AxisSchema>

export const BoolStringSchema = Type.Object(
  { Flag: Type.Optional(Type.Boolean()), Value: Type.Optional(Type.String()) },
  { ref: 'BoolString' },
)

export type BoolString = Static<typeof BoolStringSchema>

export const FeatureSchema = Type.String({
  ref: 'Feature',
  description: 'Feature is a type to store the features of the provider',
})

export type Feature = Static<typeof FeatureSchema>

export const CapabilitySchema = Type.Object(
  { endpoint: Type.Optional(Type.String()), feature: Type.Optional(FeatureSchema) },
  {
    ref: 'Capability',
    description: 'Capability is a capability of Provider indicating whether a feature is present',
  },
)

export type Capability = Static<typeof CapabilitySchema>

export const CapabilitiesSchema = Type.Array(CapabilitySchema, {
  ref: 'Capabilities',
  description: 'Capabilities is the collection of capability',
})

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ClientIPConfigSchema = Type.Object(
  {
    timeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
      }),
    ),
  },
  { ref: 'ClientIPConfig' },
)

export type ClientIPConfig = Static<typeof ClientIPConfigSchema>

export const ColumnSchema = Type.Object(
  { text: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'Column', description: 'for a table' },
)

export type Column = Static<typeof ColumnSchema>

export const ValueMapSchema = Type.Object(
  {
    op: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'ValueMap', description: 'for a stat' },
)

export type ValueMap = Static<typeof ValueMapSchema>

export const ColumnStyleSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    colorMode: Type.Optional(Type.String()),
    colors: Type.Optional(Type.Array(Type.String())),
    dateFormat: Type.Optional(Type.String()),
    decimals: Type.Optional(Type.Integer()),
    link: Type.Optional(Type.Boolean()),
    linkTargetBlank: Type.Optional(Type.Boolean()),
    linkTooltip: Type.Optional(Type.String()),
    linkUrl: Type.Optional(Type.String()),
    mappingType: Type.Optional(Type.Integer()),
    pattern: Type.Optional(Type.String()),
    thresholds: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(Type.String()),
    unit: Type.Optional(Type.String()),
    valueMaps: Type.Optional(Type.Array(ValueMapSchema)),
  },
  { ref: 'ColumnStyle', description: 'for a table' },
)

export type ColumnStyle = Static<typeof ColumnStyleSchema>

export const ContainerChangeResponseItemSchema = Type.Object(
  {
    Kind: Type.Integer({ description: 'Kind of change' }),
    Path: Type.String({ description: 'Path to file that has changed' }),
  },
  {
    ref: 'ContainerChangeResponseItem',
    description:
      'ContainerChangeResponseItem change item in response to ContainerChanges operation',
  },
)

export type ContainerChangeResponseItem = Static<typeof ContainerChangeResponseItemSchema>

export const ContainerCreateCreatedBodySchema = Type.Object(
  {
    Id: Type.String({ description: 'The ID of the created container' }),
    Warnings: Type.Array(Type.String(), {
      description: 'Warnings encountered when creating the container',
    }),
  },
  {
    ref: 'ContainerCreateCreatedBody',
    description: 'ContainerCreateCreatedBody OK response to ContainerCreate operation',
  },
)

export type ContainerCreateCreatedBody = Static<typeof ContainerCreateCreatedBodySchema>

export const ContainerTopOKBodySchema = Type.Object(
  {
    Processes: Type.Array(Type.Array(Type.String()), {
      description:
        'Each process running in the container, where each is process is an array of values corresponding to the titles',
    }),
    Titles: Type.Array(Type.String(), { description: 'The ps column titles' }),
  },
  {
    ref: 'ContainerTopOKBody',
    description: 'ContainerTopOKBody OK response to ContainerTop operation',
  },
)

export type ContainerTopOKBody = Static<typeof ContainerTopOKBodySchema>

export const ContainerUpdateOKBodySchema = Type.Object(
  { Warnings: Type.Array(Type.String(), { description: 'warnings' }) },
  {
    ref: 'ContainerUpdateOKBody',
    description: 'ContainerUpdateOKBody OK response to ContainerUpdate operation',
  },
)

export type ContainerUpdateOKBody = Static<typeof ContainerUpdateOKBodySchema>

export const ContainerWaitOKBodyErrorSchema = Type.Object(
  { Message: Type.Optional(Type.String({ description: 'Details of an error' })) },
  {
    ref: 'ContainerWaitOKBodyError',
    description: 'ContainerWaitOKBodyError container waiting error, if any',
  },
)

export type ContainerWaitOKBodyError = Static<typeof ContainerWaitOKBodyErrorSchema>

export const ContainerWaitOKBodySchema = Type.Object(
  {
    Error: ContainerWaitOKBodyErrorSchema,
    StatusCode: Type.Integer({ description: 'Exit code of the container' }),
  },
  {
    ref: 'ContainerWaitOKBody',
    description: 'ContainerWaitOKBody OK response to ContainerWait operation',
  },
)

export type ContainerWaitOKBody = Static<typeof ContainerWaitOKBodySchema>

export const ErrorResponseSchema = Type.Object(
  { message: Type.String({ description: 'The error message.' }) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GraphQLExtensionSchema = Type.Object(
  { component: Type.Optional(Type.String()), path: Type.Optional(Type.String()) },
  {
    ref: 'GraphQLExtension',
    description: 'GraphQLExtension describes the graphql server extension point in the backend',
  },
)

export type GraphQLExtension = Static<typeof GraphQLExtensionSchema>

export const GraphQLExtensionsSchema = Type.Array(GraphQLExtensionSchema, {
  ref: 'GraphQLExtensions',
  description: 'GraphQLExtensions is a collection of GraphQLExtension endpoints',
})

export type GraphQLExtensions = Static<typeof GraphQLExtensionsSchema>

export const HrefSchema = Type.Object(
  { external: Type.Optional(Type.Boolean()), uri: Type.Optional(Type.String()) },
  { ref: 'Href', description: 'Href describes a link along with its type' },
)

export type Href = Static<typeof HrefSchema>

export const NavigatorExtensionsSchema = Type.Cyclic(
  {
    NavigatorExtensionSchema: Type.Object(
      {
        children: Type.Optional(Type.Ref('NavigatorExtensionsSchema')),
        component: Type.Optional(Type.String()),
        href: Type.Optional(HrefSchema),
        icon: Type.Optional(Type.String()),
        link: Type.Optional(Type.Boolean()),
        show: Type.Optional(Type.Boolean()),
        title: Type.Optional(Type.String()),
      },
      { description: 'NavigatorExtension describes the Navigator extension point in the UI' },
    ),
    NavigatorExtensionsSchema: Type.Array(Type.Ref('NavigatorExtensionSchema'), {
      description: 'NavigatorExtensions is a collection of NavigatorExtension',
    }),
  },
  'NavigatorExtensionsSchema',
  { ref: 'NavigatorExtensions' },
)

export type NavigatorExtensions = Static<typeof NavigatorExtensionsSchema>

export const NavigatorExtensionSchema = Type.Cyclic(
  {
    NavigatorExtensionsSchema: Type.Array(Type.Ref('NavigatorExtensionSchema'), {
      description: 'NavigatorExtensions is a collection of NavigatorExtension',
    }),
    NavigatorExtensionSchema: Type.Object(
      {
        children: Type.Optional(Type.Ref('NavigatorExtensionsSchema')),
        component: Type.Optional(Type.String()),
        href: Type.Optional(HrefSchema),
        icon: Type.Optional(Type.String()),
        link: Type.Optional(Type.Boolean()),
        show: Type.Optional(Type.Boolean()),
        title: Type.Optional(Type.String()),
      },
      { description: 'NavigatorExtension describes the Navigator extension point in the UI' },
    ),
  },
  'NavigatorExtensionSchema',
  { ref: 'NavigatorExtension' },
)

export type NavigatorExtension = Static<typeof NavigatorExtensionSchema>

export const UserPrefsExtensionSchema = Type.Object(
  { component: Type.Optional(Type.String()) },
  {
    ref: 'UserPrefsExtension',
    description: 'UserPrefsExtension describes the user preference extension point in the UI',
  },
)

export type UserPrefsExtension = Static<typeof UserPrefsExtensionSchema>

export const UserPrefsExtensionsSchema = Type.Array(UserPrefsExtensionSchema, {
  ref: 'UserPrefsExtensions',
  description: 'UserPrefsExtensions is a collection of UserPrefsExtension',
})

export type UserPrefsExtensions = Static<typeof UserPrefsExtensionsSchema>

export const ExtensionsSchema = Type.Object(
  {
    graphql: Type.Optional(GraphQLExtensionsSchema),
    navigator: Type.Optional(NavigatorExtensionsSchema),
    user_prefs: Type.Optional(UserPrefsExtensionsSchema),
  },
  { ref: 'Extensions', description: 'Extensions defines the UI extension points' },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const FieldConfigSchema = Type.Object(
  {
    defaults: Type.Optional(
      Type.Object({
        threshold: Type.Optional(
          Type.Object({
            mode: Type.Optional(Type.String()),
            steps: Type.Optional(
              Type.Array(
                Type.Object({
                  color: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
        ),
        unit: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'FieldConfig' },
)

export type FieldConfig = Static<typeof FieldConfigSchema>

export const FieldsV1Schema = Type.Object(
  {},
  {
    ref: 'FieldsV1',
    description:
      "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export type FieldsV1 = Static<typeof FieldsV1Schema>

export const MesheryFilterSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    filter_file: Type.Optional(Type.String()),
    id: Type.Optional(UUIDSchema),
    location: Type.Optional(MapSchema),
    name: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user_id: Type.Optional(
      Type.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  {
    ref: 'MesheryFilter',
    description: 'MesheryFilter represents the filters that needs to be saved',
  },
)

export type MesheryFilter = Static<typeof MesheryFilterSchema>

export const FiltersAPIResponseSchema = Type.Object(
  {
    filters: Type.Optional(Type.Array(MesheryFilterSchema)),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    total_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'FiltersAPIResponse',
    description: 'FiltersAPIResponse response retruned by filterfile endpoint on meshery server',
  },
)

export type FiltersAPIResponse = Static<typeof FiltersAPIResponseSchema>

export const GaugeSchema = Type.Object(
  {
    maxValue: Type.Optional(Type.Number()),
    minValue: Type.Optional(Type.Number()),
    show: Type.Optional(Type.Boolean()),
    thresholdLabels: Type.Optional(Type.Boolean()),
    thresholdMarkers: Type.Optional(Type.Boolean()),
  },
  { ref: 'Gauge', description: 'for a stat' },
)

export type Gauge = Static<typeof GaugeSchema>

export const LegendSchema = Type.Object(
  {
    alignAsTable: Type.Optional(Type.Boolean()),
    avg: Type.Optional(Type.Boolean()),
    current: Type.Optional(Type.Boolean()),
    hideEmpty: Type.Optional(Type.Boolean()),
    hideZero: Type.Optional(Type.Boolean()),
    max: Type.Optional(Type.Boolean()),
    min: Type.Optional(Type.Boolean()),
    rightSide: Type.Optional(Type.Boolean()),
    show: Type.Optional(Type.Boolean()),
    sideWidth: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Boolean()),
    values: Type.Optional(Type.Boolean()),
  },
  { ref: 'Legend', description: 'for a graph panel' },
)

export type Legend = Static<typeof LegendSchema>

export const LinkSchema = Type.Object(
  {
    asDropdown: Type.Optional(Type.Boolean()),
    dashUri: Type.Optional(Type.String()),
    dashboard: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    includeVars: Type.Optional(Type.Boolean()),
    keepTime: Type.Optional(Type.Boolean()),
    params: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    targetBlank: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
    tooltip: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const MapTypeSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.Integer()) },
  { ref: 'MapType' },
)

export type MapType = Static<typeof MapTypeSchema>

export const IntStringSchema = Type.Object(
  { Valid: Type.Optional(Type.Boolean()), Value: Type.Optional(Type.Integer()) },
  { ref: 'IntString' },
)

export type IntString = Static<typeof IntStringSchema>

export const OptionsSchema = Type.Object(
  {
    colorMode: Type.Optional(Type.String()),
    content: Type.Optional(Type.String()),
    displayMode: Type.Optional(Type.String()),
    graphMode: Type.Optional(Type.String()),
    justifyMode: Type.Optional(Type.String()),
    mode: Type.Optional(Type.String()),
    orientation: Type.Optional(Type.String()),
    reduceOptions: Type.Optional(
      Type.Object({
        calcs: Type.Optional(Type.Array(Type.String())),
        fields: Type.Optional(Type.String()),
        values: Type.Optional(Type.Boolean()),
      }),
    ),
    textMode: Type.Optional(Type.String()),
  },
  { ref: 'Options' },
)

export type Options = Static<typeof OptionsSchema>

export const RangeMapSchema = Type.Object(
  {
    from: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
  },
  { ref: 'RangeMap' },
)

export type RangeMap = Static<typeof RangeMapSchema>

export const SeriesOverrideSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    bars: Type.Optional(Type.Boolean()),
    color: Type.Optional(Type.String()),
    dashes: Type.Optional(Type.Boolean()),
    fill: Type.Optional(Type.Integer()),
    fillBelowTo: Type.Optional(Type.String()),
    legend: Type.Optional(Type.Boolean()),
    lines: Type.Optional(Type.Boolean()),
    linewidth: Type.Optional(Type.Integer()),
    nullPointMode: Type.Optional(Type.String()),
    stack: Type.Optional(BoolStringSchema),
    transform: Type.Optional(Type.String()),
    yaxis: Type.Optional(Type.Integer()),
    zindex: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesOverride', description: 'for a graph panel' },
)

export type SeriesOverride = Static<typeof SeriesOverrideSchema>

export const SortSchema = Type.Object(
  { col: Type.Optional(Type.Integer()), desc: Type.Optional(Type.Boolean()) },
  { ref: 'Sort', description: 'for a graph panel' },
)

export type Sort = Static<typeof SortSchema>

export const SparkLineSchema = Type.Object(
  {
    fillColor: Type.Optional(Type.String()),
    full: Type.Optional(Type.Boolean()),
    lineColor: Type.Optional(Type.String()),
    show: Type.Optional(Type.Boolean()),
    ymax: Type.Optional(Type.Number()),
    ymin: Type.Optional(Type.Number()),
  },
  { ref: 'SparkLine', description: 'for a stat' },
)

export type SparkLine = Static<typeof SparkLineSchema>

export const StackdriverAlignOptionSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    metricKinds: Type.Optional(Type.Array(Type.String())),
    text: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    valueTypes: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'StackdriverAlignOption',
    description:
      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
  },
)

export type StackdriverAlignOption = Static<typeof StackdriverAlignOptionSchema>

export const StackdriverAlignOptionsSchema = Type.Object(
  {
    expanded: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(StackdriverAlignOptionSchema)),
  },
  {
    ref: 'StackdriverAlignOptions',
    description:
      'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
  },
)

export type StackdriverAlignOptions = Static<typeof StackdriverAlignOptionsSchema>

export const TargetSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    aliasBy: Type.Optional(Type.String()),
    alignOptions: Type.Optional(Type.Array(StackdriverAlignOptionsSchema)),
    alignmentPeriod: Type.Optional(Type.String()),
    bucketAggs: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          settings: Type.Optional(
            Type.Object({
              interval: Type.Optional(Type.String()),
              min_doc_count: Type.Optional(Type.Object({})),
              order: Type.Optional(Type.String()),
              orderBy: Type.Optional(Type.String()),
              size: Type.Optional(Type.String()),
            }),
          ),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    crossSeriesReducer: Type.Optional(Type.String()),
    datasource: Type.Optional(Type.String()),
    dimensions: Type.Optional(Type.Record(Type.String(), Type.String())),
    dsType: Type.Optional(Type.String({ description: 'For Elasticsearch' })),
    expr: Type.Optional(Type.String({ description: 'For Prometheus' })),
    filters: Type.Optional(Type.Array(Type.String())),
    format: Type.Optional(Type.String()),
    group: Type.Optional(
      Type.Array(
        Type.Object({
          params: Type.Optional(Type.Array(Type.String())),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    groupBys: Type.Optional(Type.Array(Type.String())),
    hide: Type.Optional(Type.Boolean()),
    instant: Type.Optional(Type.Boolean()),
    interval: Type.Optional(Type.String()),
    intervalFactor: Type.Optional(Type.Integer()),
    legendFormat: Type.Optional(Type.String()),
    measurement: Type.Optional(Type.String({ description: 'For InfluxDB' })),
    metricColumn: Type.Optional(Type.String()),
    metricKind: Type.Optional(Type.String()),
    metricName: Type.Optional(Type.String()),
    metricType: Type.Optional(Type.String()),
    metrics: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    namespace: Type.Optional(Type.String({ description: 'For CloudWatch' })),
    perSeriesAligner: Type.Optional(Type.String()),
    period: Type.Optional(Type.String()),
    projectName: Type.Optional(
      Type.String({
        description:
          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
      }),
    ),
    query: Type.Optional(Type.String()),
    rawQuery: Type.Optional(Type.Boolean()),
    rawSql: Type.Optional(Type.String()),
    refId: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    select: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object({
            params: Type.Optional(Type.Array(Type.String())),
            type: Type.Optional(Type.String()),
          }),
        ),
      ),
    ),
    statistics: Type.Optional(Type.Array(Type.String())),
    step: Type.Optional(Type.Integer()),
    table: Type.Optional(Type.String({ description: 'For PostgreSQL' })),
    target: Type.Optional(Type.String({ description: 'For Graphite' })),
    timeColumn: Type.Optional(Type.String()),
    timeField: Type.Optional(Type.String()),
    valueType: Type.Optional(Type.String()),
    where: Type.Optional(
      Type.Array(
        Type.Object({
          datatype: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          params: Type.Optional(Type.Array(Type.String())),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Target', description: 'for an any panel' },
)

export type Target = Static<typeof TargetSchema>

export const ThresholdSchema = Type.Object(
  {
    colorMode: Type.Optional(Type.String({ description: 'critical, warning, ok, custom' })),
    fill: Type.Optional(Type.Boolean()),
    fillColor: Type.Optional(
      Type.String({
        description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
      }),
    ),
    line: Type.Optional(Type.Boolean()),
    lineColor: Type.Optional(
      Type.String({
        description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")',
      }),
    ),
    op: Type.Optional(Type.String({ description: 'gt or lt' })),
    value: Type.Optional(
      Type.Number({
        description:
          'the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold',
      }),
    ),
    yaxis: Type.Optional(Type.String({ description: 'left or right' })),
  },
  { ref: 'Threshold' },
)

export type Threshold = Static<typeof ThresholdSchema>

export const TooltipSchema = Type.Object(
  {
    msResolution: Type.Optional(Type.Boolean()),
    shared: Type.Optional(Type.Boolean()),
    sort: Type.Optional(Type.Integer()),
    value_type: Type.Optional(Type.String()),
  },
  { ref: 'Tooltip' },
)

export type Tooltip = Static<typeof TooltipSchema>

export const PanelSchema = Type.Cyclic(
  {
    PanelSchema: Type.Object({
      alert: Type.Optional(AlertSchema),
      aliasColors: Type.Optional(Type.Object({})),
      bars: Type.Optional(Type.Boolean()),
      cards: Type.Optional(
        Type.Object({
          cardPadding: Type.Optional(Type.Number()),
          cardRound: Type.Optional(Type.Number()),
        }),
      ),
      collapsed: Type.Optional(Type.Boolean()),
      color: Type.Optional(
        Type.Object({
          cardColor: Type.Optional(Type.String()),
          colorScale: Type.Optional(Type.String()),
          colorScheme: Type.Optional(Type.String()),
          exponent: Type.Optional(Type.Number()),
          max: Type.Optional(Type.Number()),
          min: Type.Optional(Type.Number()),
          mode: Type.Optional(Type.String()),
        }),
      ),
      colorBackground: Type.Optional(Type.Boolean()),
      colorValue: Type.Optional(Type.Boolean()),
      colors: Type.Optional(Type.Array(Type.String())),
      columns: Type.Optional(Type.Array(ColumnSchema)),
      content: Type.Optional(Type.String()),
      dashLength: Type.Optional(Type.Integer()),
      dashboardTags: Type.Optional(Type.Array(Type.String())),
      dashes: Type.Optional(Type.Boolean()),
      dataFormat: Type.Optional(Type.String()),
      datasource: Type.Optional(Type.String()),
      decimals: Type.Optional(Type.Integer()),
      description: Type.Optional(Type.String()),
      editable: Type.Optional(Type.Boolean()),
      error: Type.Optional(Type.Boolean()),
      fieldConfig: Type.Optional(FieldConfigSchema),
      fill: Type.Optional(Type.Integer()),
      folderId: Type.Optional(Type.Integer()),
      format: Type.Optional(Type.String()),
      gauge: Type.Optional(GaugeSchema),
      gridPos: Type.Optional(
        Type.Object({
          h: Type.Optional(Type.Integer()),
          w: Type.Optional(Type.Integer()),
          x: Type.Optional(Type.Integer()),
          y: Type.Optional(Type.Integer()),
        }),
      ),
      headings: Type.Optional(Type.Boolean()),
      height: Type.Optional(Type.Object({})),
      hideTimeOverride: Type.Optional(Type.Boolean()),
      hideZeroBuckets: Type.Optional(Type.Boolean()),
      highlightCards: Type.Optional(Type.Boolean()),
      id: Type.Optional(Type.Integer()),
      isNew: Type.Optional(Type.Boolean()),
      leftYAxisLabel: Type.Optional(Type.String()),
      legend: Type.Optional(LegendSchema),
      limit: Type.Optional(Type.Integer()),
      lines: Type.Optional(Type.Boolean()),
      linewidth: Type.Optional(Type.Integer()),
      links: Type.Optional(Type.Array(LinkSchema)),
      mappingType: Type.Optional(Type.Integer()),
      mappingTypes: Type.Optional(Type.Array(MapTypeSchema)),
      maxDataPoints: Type.Optional(IntStringSchema),
      minSpan: Type.Optional(Type.Number()),
      mode: Type.Optional(Type.String()),
      nameFilter: Type.Optional(Type.String()),
      nullPointMode: Type.Optional(Type.String()),
      onlyAlertsOnDashboard: Type.Optional(Type.Boolean()),
      options: Type.Optional(OptionsSchema),
      pageSize: Type.Optional(Type.Integer()),
      panels: Type.Optional(Type.Array(Type.Ref('PanelSchema'))),
      percentage: Type.Optional(Type.Boolean()),
      pointradius: Type.Optional(Type.Number()),
      points: Type.Optional(Type.Boolean()),
      postfix: Type.Optional(Type.String()),
      postfixFontSize: Type.Optional(Type.String()),
      prefix: Type.Optional(Type.String()),
      prefixFontSize: Type.Optional(Type.String()),
      query: Type.Optional(Type.String()),
      rangeMaps: Type.Optional(Type.Array(RangeMapSchema)),
      recent: Type.Optional(Type.Boolean()),
      renderer: Type.Optional(Type.String()),
      repeat: Type.Optional(Type.String()),
      repeatPanelId: Type.Optional(
        Type.Integer({
          description: 'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
        }),
      ),
      reverseYBuckets: Type.Optional(Type.Boolean()),
      rightYAxisLabel: Type.Optional(Type.String()),
      scopedVars: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Object({
            selected: Type.Optional(Type.Boolean()),
            text: Type.Optional(Type.String()),
            value: Type.Optional(Type.String()),
          }),
        ),
      ),
      scroll: Type.Optional(Type.Boolean()),
      search: Type.Optional(Type.Boolean()),
      seriesOverrides: Type.Optional(Type.Array(SeriesOverrideSchema)),
      show: Type.Optional(Type.String()),
      showHeader: Type.Optional(Type.Boolean()),
      sort: Type.Optional(SortSchema),
      sortOrder: Type.Optional(Type.Integer()),
      spaceLength: Type.Optional(Type.Integer()),
      span: Type.Optional(Type.Number()),
      sparkline: Type.Optional(SparkLineSchema),
      stack: Type.Optional(Type.Boolean()),
      starred: Type.Optional(Type.Boolean()),
      stateFilter: Type.Optional(Type.Array(Type.String())),
      steppedLine: Type.Optional(Type.Boolean()),
      styles: Type.Optional(Type.Array(ColumnStyleSchema)),
      tags: Type.Optional(Type.Array(Type.String())),
      targets: Type.Optional(Type.Array(TargetSchema)),
      thresholds: Type.Optional(Type.String()),
      timeFrom: Type.Optional(Type.String()),
      timeShift: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
      tooltip: Type.Optional(TooltipSchema),
      tooltipDecimals: Type.Optional(Type.Integer()),
      transform: Type.Optional(Type.String()),
      transparent: Type.Optional(Type.Boolean()),
      type: Type.Optional(Type.String()),
      valueFontSize: Type.Optional(Type.String()),
      valueMaps: Type.Optional(Type.Array(ValueMapSchema)),
      valueName: Type.Optional(Type.String()),
      'x-axis': Type.Optional(Type.Boolean()),
      xAxis: Type.Optional(Type.Object({ show: Type.Optional(Type.Boolean()) })),
      xBucketNumber: Type.Optional(Type.Number()),
      xBucketSize: Type.Optional(Type.String()),
      xaxis: Type.Optional(AxisSchema),
      'y-axis': Type.Optional(Type.Boolean()),
      yAxis: Type.Optional(
        Type.Object({
          decimals: Type.Optional(Type.Integer()),
          format: Type.Optional(Type.String()),
          logBase: Type.Optional(Type.Integer()),
          max: Type.Optional(Type.String()),
          min: Type.Optional(Type.String()),
          show: Type.Optional(Type.Boolean()),
          splitFactor: Type.Optional(Type.Number()),
        }),
      ),
      yBucketBound: Type.Optional(Type.String()),
      yBucketNumber: Type.Optional(Type.Number()),
      yBucketSize: Type.Optional(Type.Number()),
      y_formats: Type.Optional(Type.Array(Type.String())),
      yaxes: Type.Optional(Type.Array(AxisSchema)),
    }),
  },
  'PanelSchema',
  { ref: 'Panel' },
)

export type Panel = Static<typeof PanelSchema>

export const GrafanaDataSourceSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  {
    ref: 'GrafanaDataSource',
    description: 'GrafanaDataSource represents a Grafana datasource like Prometheus',
  },
)

export type GrafanaDataSource = Static<typeof GrafanaDataSourceSchema>

export const GrafanaTemplateVarsSchema = Type.Object(
  {
    datasource: Type.Optional(GrafanaDataSourceSchema),
    hide: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    value: Type.Optional(Type.Object({})),
  },
  {
    ref: 'GrafanaTemplateVars',
    description: 'GrafanaTemplateVars represents template variables in a bboard',
  },
)

export type GrafanaTemplateVars = Static<typeof GrafanaTemplateVarsSchema>

export const GrafanaBoardSchema = Type.Object(
  {
    org_id: Type.Optional(Type.Integer()),
    panels: Type.Optional(Type.Array(PanelSchema)),
    slug: Type.Optional(Type.String()),
    template_vars: Type.Optional(Type.Array(GrafanaTemplateVarsSchema)),
    title: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'GrafanaBoard', description: 'GrafanaBoard represents a Grafana board' },
)

export type GrafanaBoard = Static<typeof GrafanaBoardSchema>

export const SelectedGrafanaConfigSchema = Type.Object(
  {
    board: Type.Optional(GrafanaBoardSchema),
    panels: Type.Optional(Type.Array(PanelSchema)),
    templateVars: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'SelectedGrafanaConfig',
    description:
      'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
  },
)

export type SelectedGrafanaConfig = Static<typeof SelectedGrafanaConfigSchema>

export const GrafanaSchema = Type.Object(
  {
    grafanaAPIKey: Type.Optional(Type.String()),
    grafanaURL: Type.Optional(Type.String()),
    selectedBoardsConfigs: Type.Optional(
      Type.Array(SelectedGrafanaConfigSchema, {
        description: 'GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`',
      }),
    ),
  },
  { ref: 'Grafana', description: 'Grafana represents the Grafana session config' },
)

export type Grafana = Static<typeof GrafanaSchema>

export const GrafanaConfigParamsSchema = Type.Object(
  { grafanaAPIKey: Type.Optional(Type.String()), grafanaURL: Type.Optional(Type.String()) },
  { ref: 'GrafanaConfigParams', description: 'Parameters to save Grafana configuration' },
)

export type GrafanaConfigParams = Static<typeof GrafanaConfigParamsSchema>

export const GraphDriverDataSchema = Type.Object(
  {
    Data: Type.Record(Type.String(), Type.String(), { description: 'data' }),
    Name: Type.String({ description: 'name' }),
  },
  { ref: 'GraphDriverData' },
)

export type GraphDriverData = Static<typeof GraphDriverDataSchema>

export const HistoryResponseItemSchema = Type.Object(
  {
    Comment: Type.String({ description: 'comment' }),
    Created: Type.Integer({ description: 'created' }),
    CreatedBy: Type.String({ description: 'created by' }),
    Id: Type.String({ description: 'Id' }),
    Size: Type.Integer({ description: 'size' }),
    Tags: Type.Array(Type.String(), { description: 'tags' }),
  },
  {
    ref: 'HistoryResponseItem',
    description:
      'HistoryResponseItem individual image layer information in response to ImageHistory operation',
  },
)

export type HistoryResponseItem = Static<typeof HistoryResponseItemSchema>

export const IPFamilySchema = Type.String({
  ref: 'IPFamily',
  description:
    'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
})

export type IPFamily = Static<typeof IPFamilySchema>

export const IdResponseSchema = Type.Object(
  { Id: Type.String({ description: 'The id of the newly created object.' }) },
  { ref: 'IdResponse', description: 'IDResponse Response to an API call that returns just an Id' },
)

export type IdResponse = Static<typeof IdResponseSchema>

export const ImageDeleteResponseItemSchema = Type.Object(
  {
    Deleted: Type.Optional(
      Type.String({ description: 'The image ID of an image that was deleted' }),
    ),
    Untagged: Type.Optional(
      Type.String({ description: 'The image ID of an image that was untagged' }),
    ),
  },
  {
    ref: 'ImageDeleteResponseItem',
    description: 'ImageDeleteResponseItem image delete response item',
  },
)

export type ImageDeleteResponseItem = Static<typeof ImageDeleteResponseItemSchema>

export const ImageSummarySchema = Type.Object(
  {
    Containers: Type.Integer({ description: 'containers' }),
    Created: Type.Integer({ description: 'created' }),
    Id: Type.String({ description: 'Id' }),
    Labels: Type.Record(Type.String(), Type.String(), { description: 'labels' }),
    ParentId: Type.String({ description: 'parent Id' }),
    RepoDigests: Type.Array(Type.String(), { description: 'repo digests' }),
    RepoTags: Type.Array(Type.String(), { description: 'repo tags' }),
    SharedSize: Type.Integer({ description: 'shared size' }),
    Size: Type.Integer({ description: 'size' }),
    VirtualSize: Type.Integer({ description: 'virtual size' }),
  },
  { ref: 'ImageSummary', description: 'ImageSummary image summary' },
)

export type ImageSummary = Static<typeof ImageSummarySchema>

export const TypeSchema = Type.Integer({ ref: 'Type' })

export type TypeType = Static<typeof TypeSchema>

export const IntOrStringSchema = Type.Object(
  {
    IntVal: Type.Optional(Type.Integer()),
    StrVal: Type.Optional(Type.String()),
    Type: Type.Optional(TypeSchema),
  },
  {
    ref: 'IntOrString',
    description:
      '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
  },
)

export type IntOrString = Static<typeof IntOrStringSchema>

export const K8SNodeSchema = Type.Object(
  {
    allocatable_cpu: Type.Optional(Type.String()),
    allocatable_memory: Type.Optional(Type.String()),
    architecture: Type.Optional(Type.String()),
    capacity_cpu: Type.Optional(Type.String()),
    capacity_memory: Type.Optional(Type.String()),
    container_runtime_version: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    internal_ip: Type.Optional(Type.String()),
    kubelet_version: Type.Optional(Type.String()),
    kubeproxy_version: Type.Optional(Type.String()),
    operating_system: Type.Optional(Type.String()),
    os_image: Type.Optional(Type.String()),
  },
  { ref: 'K8SNode', description: 'K8SNode - represents a kubernetes node' },
)

export type K8SNode = Static<typeof K8SNodeSchema>

export const K8SConfigSchema = Type.Object(
  {
    clusterConfigured: Type.Optional(Type.Boolean()),
    config: Type.Optional(Type.Array(Type.Integer())),
    configuredServer: Type.Optional(Type.String()),
    contextName: Type.Optional(Type.String()),
    inClusterConfig: Type.Optional(Type.Boolean()),
    k8sfile: Type.Optional(Type.String()),
    nodes: Type.Optional(Type.Array(K8SNodeSchema)),
    server_version: Type.Optional(Type.String()),
  },
  { ref: 'K8SConfig', description: 'K8SConfig represents all the k8s session config' },
)

export type K8SConfig = Static<typeof K8SConfigSchema>

export const K8SContextSchema = Type.Object(
  {
    clusterName: Type.Optional(Type.String()),
    contextName: Type.Optional(Type.String()),
    currentContext: Type.Optional(
      Type.Boolean({ description: 'ContextDisplayName string `json:"context-display-name"`' }),
    ),
  },
  { ref: 'K8SContext', description: 'K8SContext is just used to send contexts to the UI' },
)

export type K8SContext = Static<typeof K8SContextSchema>

export const LatenciesMsSchema = Type.Object(
  {
    Average: Type.Optional(Type.Number()),
    Max: Type.Optional(Type.Number()),
    Min: Type.Optional(Type.Number()),
    P50: Type.Optional(Type.Number()),
    P90: Type.Optional(Type.Number()),
    P99: Type.Optional(Type.Number()),
  },
  {
    ref: 'LatenciesMs',
    description: 'LatenciesMs - represents a collection of important latencies',
  },
)

export type LatenciesMs = Static<typeof LatenciesMsSchema>

export const LoadBalancerIngressSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.String({
        description:
          'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description:
          'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
      }),
    ),
  },
  {
    ref: 'LoadBalancerIngress',
    description: 'traffic intended for the service should be sent to an ingress point.',
  },
)

export type LoadBalancerIngress = Static<typeof LoadBalancerIngressSchema>

export const LoadBalancerStatusSchema = Type.Object(
  {
    ingress: Type.Optional(
      Type.Array(LoadBalancerIngressSchema, {
        description:
          'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
      }),
    ),
  },
  { ref: 'LoadBalancerStatus' },
)

export type LoadBalancerStatus = Static<typeof LoadBalancerStatusSchema>

export const LoadTestPreferencesSchema = Type.Object(
  {
    c: Type.Optional(Type.Integer()),
    gen: Type.Optional(Type.String()),
    qps: Type.Optional(Type.Integer()),
    t: Type.Optional(Type.String()),
  },
  {
    ref: 'LoadTestPreferences',
    description: 'LoadTestPreferences represents the load test preferences',
  },
)

export type LoadTestPreferences = Static<typeof LoadTestPreferencesSchema>

export const ManagedFieldsOperationTypeSchema = Type.String({ ref: 'ManagedFieldsOperationType' })

export type ManagedFieldsOperationType = Static<typeof ManagedFieldsOperationTypeSchema>

export const TimeSchema = Type.Object(
  {},
  {
    ref: 'Time',
    description:
      '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
  },
)

export type Time = Static<typeof TimeSchema>

export const ManagedFieldsEntrySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
      }),
    ),
    fieldsType: Type.Optional(
      Type.String({
        description:
          'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: Type.Optional(FieldsV1Schema),
    manager: Type.Optional(
      Type.String({
        description: 'Manager is an identifier of the workflow managing these fields.',
      }),
    ),
    operation: Type.Optional(ManagedFieldsOperationTypeSchema),
    time: Type.Optional(TimeSchema),
  },
  {
    ref: 'ManagedFieldsEntry',
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
  },
)

export type ManagedFieldsEntry = Static<typeof ManagedFieldsEntrySchema>

export const MesheryPatternSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(UUIDSchema),
    location: Type.Optional(MapSchema),
    name: Type.Optional(Type.String()),
    pattern_file: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user_id: Type.Optional(
      Type.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  {
    ref: 'MesheryPattern',
    description: 'MesheryPattern represents the patterns that needs to be saved',
  },
)

export type MesheryPattern = Static<typeof MesheryPatternSchema>

export const UIDSchema = Type.String({
  ref: 'UID',
  description:
    "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
})

export type UID = Static<typeof UIDSchema>

export const OwnerReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'API version of the referent.' })),
    blockOwnerDeletion: Type.Optional(
      Type.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
      }),
    ),
    controller: Type.Optional(
      Type.Boolean({
        description: 'If true, this reference points to the managing controller.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
      }),
    ),
    uid: Type.Optional(UIDSchema),
  },
  {
    ref: 'OwnerReference',
    description:
      'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
  },
)

export type OwnerReference = Static<typeof OwnerReferenceSchema>

export const PatternsAPIResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    patterns: Type.Optional(Type.Array(MesheryPatternSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PatternsAPIResponse',
    description: 'PatternsAPIResponse response retruned by patternfile endpoint on meshery server',
  },
)

export type PatternsAPIResponse = Static<typeof PatternsAPIResponseSchema>

export const StringArraySchema = Type.Array(Type.String(), { ref: 'StringArray' })

export type StringArray = Static<typeof StringArraySchema>

export const PerformanceProfileSchema = Type.Object(
  {
    concurrent_request: Type.Optional(Type.Integer()),
    content_type: Type.Optional(Type.String()),
    created_at: Type.Optional(TimeSchema),
    duration: Type.Optional(Type.String()),
    endpoints: Type.Optional(StringArraySchema),
    id: Type.Optional(UUIDSchema),
    last_run: Type.Optional(TimeSchema),
    load_generators: Type.Optional(StringArraySchema),
    name: Type.Optional(Type.String()),
    qps: Type.Optional(Type.Integer()),
    request_body: Type.Optional(Type.String()),
    request_cookies: Type.Optional(Type.String()),
    request_headers: Type.Optional(Type.String()),
    schedule: Type.Optional(UUIDSchema),
    service_mesh: Type.Optional(Type.String()),
    total_results: Type.Optional(Type.Integer()),
    updated_at: Type.Optional(TimeSchema),
  },
  {
    ref: 'PerformanceProfile',
    description: 'PerformanceProfile represents the performance profile that needs\nto be saved',
  },
)

export type PerformanceProfile = Static<typeof PerformanceProfileSchema>

export const PerformanceProfileParametersSchema = Type.Object(
  {
    concurrent_request: Type.Optional(
      Type.Integer({ description: 'number of concurrent requests' }),
    ),
    duration: Type.Optional(Type.String({ description: 'duration of tests e.g. 30s' })),
    endpoints: Type.Optional(
      Type.Array(Type.String(), { description: 'array of urls of performance results' }),
    ),
    load_generators: Type.Optional(
      Type.Array(Type.String(), { description: 'array of load generators' }),
    ),
    name: Type.Optional(Type.String({ description: 'name of performance profile' })),
    qps: Type.Optional(Type.Integer({ description: 'qps in integer' })),
    service_mesh: Type.Optional(Type.String({ description: 'service mesh for performance tests' })),
  },
  {
    ref: 'PerformanceProfileParameters',
    description:
      'PerformanceProfileParameters structs contains parameters to save a performance profile',
  },
)

export type PerformanceProfileParameters = Static<typeof PerformanceProfileParametersSchema>

export const PerformanceProfilesAPIResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    profiles: Type.Optional(Type.Array(PerformanceProfileSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PerformanceProfilesAPIResponse',
    description:
      'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
  },
)

export type PerformanceProfilesAPIResponse = Static<typeof PerformanceProfilesAPIResponseSchema>

export const RunnerResultsSchema = Type.Object(
  {
    ActualDuration: Type.Optional(Type.Integer()),
    ActualQPS: Type.Optional(Type.Number()),
    DurationHistogram: Type.Optional(
      Type.Object({
        Avg: Type.Optional(Type.Number()),
        Max: Type.Optional(Type.Number()),
        Min: Type.Optional(Type.Number()),
        Percentiles: Type.Optional(
          Type.Array(
            Type.Object({
              Percentile: Type.Optional(Type.Number()),
              Value: Type.Optional(Type.Number()),
            }),
          ),
        ),
      }),
    ),
    StartTime: Type.Optional(Type.String({ format: 'date-time' })),
    URL: Type.Optional(Type.String()),
    'load-generator': Type.Optional(Type.String()),
  },
  { ref: 'RunnerResults' },
)

export type RunnerResults = Static<typeof RunnerResultsSchema>

export const PerformanceResultSchema = Type.Object(
  {
    mesh: Type.Optional(Type.String()),
    meshery_id: Type.Optional(UUIDSchema),
    name: Type.Optional(Type.String()),
    performance_profile: Type.Optional(UUIDSchema),
    runner_results: Type.Optional(RunnerResultsSchema),
    server_board_config: Type.Optional(Type.Object({})),
    server_metrics: Type.Optional(Type.Object({})),
    test_start_time: Type.Optional(Type.String({ format: 'date-time' })),
    user_id: Type.Optional(UUIDSchema),
  },
  {
    ref: 'PerformanceResult',
    description: 'PerformanceResult represents the result of a performance test',
  },
)

export type PerformanceResult = Static<typeof PerformanceResultSchema>

export const PerformanceResultsAPIResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    results: Type.Optional(Type.Array(PerformanceResultSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PerformanceResultsAPIResponse',
    description:
      'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
  },
)

export type PerformanceResultsAPIResponse = Static<typeof PerformanceResultsAPIResponseSchema>

export const PerformanceSpecSchema = Type.Object(
  {
    ActualQPS: Type.Optional(Type.Number()),
    DetailsURI: Type.Optional(Type.String()),
    EndTime: Type.Optional(Type.String({ format: 'date-time' })),
    EnvID: Type.Optional(Type.String()),
    Latencies: Type.Optional(LatenciesMsSchema),
    MeshConfigID: Type.Optional(Type.String()),
    SMPVersion: Type.Optional(Type.String()),
    StartTime: Type.Optional(Type.String({ format: 'date-time' })),
    TestID: Type.Optional(Type.String()),
  },
  {
    ref: 'PerformanceSpec',
    description:
      'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
  },
)

export type PerformanceSpec = Static<typeof PerformanceSpecSchema>

export const PerformanceTestConfigClientProtocolSchema = Type.Integer({
  ref: 'PerformanceTestConfig_Client_Protocol',
})

export type PerformanceTestConfigClientProtocol = Static<
  typeof PerformanceTestConfigClientProtocolSchema
>

export const PerformanceTestConfigClientSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    connections: Type.Optional(Type.Integer()),
    content_type: Type.Optional(Type.String()),
    cookies: Type.Optional(Type.Record(Type.String(), Type.String())),
    endpoint_urls: Type.Optional(Type.Array(Type.String())),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    internal: Type.Optional(Type.Boolean()),
    load_generator: Type.Optional(Type.String()),
    protocol: Type.Optional(PerformanceTestConfigClientProtocolSchema),
    rps: Type.Optional(Type.Integer()),
  },
  { ref: 'PerformanceTestConfig_Client' },
)

export type PerformanceTestConfigClient = Static<typeof PerformanceTestConfigClientSchema>

export const PerformanceTestConfigSchema = Type.Object(
  {
    clients: Type.Optional(
      Type.Array(PerformanceTestConfigClientSchema, {
        description: 'Single or distributed load generators',
      }),
    ),
    duration: Type.Optional(
      Type.String({ description: 'Length of time the endpoint will be under load' }),
    ),
    id: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    smp_version: Type.Optional(Type.String({ description: 'Spec version' })),
  },
  { ref: 'PerformanceTestConfig' },
)

export type PerformanceTestConfig = Static<typeof PerformanceTestConfigSchema>

export const PerformanceTestParametersSchema = Type.Object(
  {
    c: Type.Optional(Type.Integer({ description: 'concurrent request in number' })),
    dur: Type.Optional(Type.String({ description: 'duration e.g. s for second' })),
    loadGenerator: Type.Optional(
      Type.String({ description: 'load generator for performance test' }),
    ),
    mesh: Type.Optional(Type.String({ description: 'service mesh for performance test' })),
    name: Type.Optional(Type.String({ description: 'name of performance test' })),
    qps: Type.Optional(Type.Integer({ description: 'qps in number' })),
    t: Type.Optional(Type.Integer({ description: 'time in integer e.g. 30' })),
    url: Type.Optional(Type.String({ description: 'url for test' })),
    uuid: Type.Optional(
      Type.String({ format: 'uuid', description: 'test-id of pre-existing test' }),
    ),
  },
  {
    ref: 'PerformanceTestParameters',
    description: 'PerformanceTestParameters contains parameters to run a performance test',
  },
)

export type PerformanceTestParameters = Static<typeof PerformanceTestParametersSchema>

export const PluginConfigArgsSchema = Type.Object(
  {
    Description: Type.String({ description: 'description' }),
    Name: Type.String({ description: 'name' }),
    Settable: Type.Array(Type.String(), { description: 'settable' }),
    Value: Type.Array(Type.String(), { description: 'value' }),
  },
  { ref: 'PluginConfigArgs', description: 'PluginConfigArgs plugin config args' },
)

export type PluginConfigArgs = Static<typeof PluginConfigArgsSchema>

export const PluginEnvSchema = Type.Object(
  {
    Description: Type.String({ description: 'description' }),
    Name: Type.String({ description: 'name' }),
    Settable: Type.Array(Type.String(), { description: 'settable' }),
    Value: Type.String({ description: 'value' }),
  },
  { ref: 'PluginEnv', description: 'PluginEnv plugin env' },
)

export type PluginEnv = Static<typeof PluginEnvSchema>

export const PluginInterfaceTypeSchema = Type.Object(
  {
    Capability: Type.String({ description: 'capability' }),
    Prefix: Type.String({ description: 'prefix' }),
    Version: Type.String({ description: 'version' }),
  },
  { ref: 'PluginInterfaceType', description: 'PluginInterfaceType plugin interface type' },
)

export type PluginInterfaceType = Static<typeof PluginInterfaceTypeSchema>

export const PluginConfigInterfaceSchema = Type.Object(
  {
    ProtocolScheme: Type.Optional(
      Type.String({ description: 'Protocol to use for clients connecting to the plugin.' }),
    ),
    Socket: Type.String({ description: 'socket' }),
    Types: Type.Array(PluginInterfaceTypeSchema, { description: 'types' }),
  },
  {
    ref: 'PluginConfigInterface',
    description: 'PluginConfigInterface The interface between Docker and the plugin',
  },
)

export type PluginConfigInterface = Static<typeof PluginConfigInterfaceSchema>

export const PluginDeviceSchema = Type.Object(
  {
    Description: Type.String({ description: 'description' }),
    Name: Type.String({ description: 'name' }),
    Path: Type.String({ description: 'path' }),
    Settable: Type.Array(Type.String(), { description: 'settable' }),
  },
  { ref: 'PluginDevice', description: 'PluginDevice plugin device' },
)

export type PluginDevice = Static<typeof PluginDeviceSchema>

export const PluginConfigLinuxSchema = Type.Object(
  {
    AllowAllDevices: Type.Boolean({ description: 'allow all devices' }),
    Capabilities: Type.Array(Type.String(), { description: 'capabilities' }),
    Devices: Type.Array(PluginDeviceSchema, { description: 'devices' }),
  },
  { ref: 'PluginConfigLinux', description: 'PluginConfigLinux plugin config linux' },
)

export type PluginConfigLinux = Static<typeof PluginConfigLinuxSchema>

export const PluginMountSchema = Type.Object(
  {
    Description: Type.String({ description: 'description' }),
    Destination: Type.String({ description: 'destination' }),
    Name: Type.String({ description: 'name' }),
    Options: Type.Array(Type.String(), { description: 'options' }),
    Settable: Type.Array(Type.String(), { description: 'settable' }),
    Source: Type.String({ description: 'source' }),
    Type: Type.String({ description: 'type' }),
  },
  { ref: 'PluginMount', description: 'PluginMount plugin mount' },
)

export type PluginMount = Static<typeof PluginMountSchema>

export const PluginConfigNetworkSchema = Type.Object(
  { Type: Type.String({ description: 'type' }) },
  { ref: 'PluginConfigNetwork', description: 'PluginConfigNetwork plugin config network' },
)

export type PluginConfigNetwork = Static<typeof PluginConfigNetworkSchema>

export const PluginConfigUserSchema = Type.Object(
  {
    GID: Type.Optional(Type.Integer({ description: 'g ID' })),
    UID: Type.Optional(Type.Integer({ description: 'UID' })),
  },
  { ref: 'PluginConfigUser', description: 'PluginConfigUser plugin config user' },
)

export type PluginConfigUser = Static<typeof PluginConfigUserSchema>

export const PluginConfigRootfsSchema = Type.Object(
  {
    diff_ids: Type.Optional(Type.Array(Type.String(), { description: 'diff ids' })),
    type: Type.Optional(Type.String({ description: 'type' })),
  },
  { ref: 'PluginConfigRootfs', description: 'PluginConfigRootfs plugin config rootfs' },
)

export type PluginConfigRootfs = Static<typeof PluginConfigRootfsSchema>

export const PluginConfigSchema = Type.Object(
  {
    Args: PluginConfigArgsSchema,
    Description: Type.String({ description: 'description' }),
    DockerVersion: Type.Optional(
      Type.String({ description: 'Docker Version used to create the plugin' }),
    ),
    Documentation: Type.String({ description: 'documentation' }),
    Entrypoint: Type.Array(Type.String(), { description: 'entrypoint' }),
    Env: Type.Array(PluginEnvSchema, { description: 'env' }),
    Interface: PluginConfigInterfaceSchema,
    IpcHost: Type.Boolean({ description: 'ipc host' }),
    Linux: PluginConfigLinuxSchema,
    Mounts: Type.Array(PluginMountSchema, { description: 'mounts' }),
    Network: PluginConfigNetworkSchema,
    PidHost: Type.Boolean({ description: 'pid host' }),
    PropagatedMount: Type.String({ description: 'propagated mount' }),
    User: Type.Optional(PluginConfigUserSchema),
    WorkDir: Type.String({ description: 'work dir' }),
    rootfs: Type.Optional(PluginConfigRootfsSchema),
  },
  { ref: 'PluginConfig' },
)

export type PluginConfig = Static<typeof PluginConfigSchema>

export const PluginSettingsSchema = Type.Object(
  {
    Args: Type.Array(Type.String(), { description: 'args' }),
    Devices: Type.Array(PluginDeviceSchema, { description: 'devices' }),
    Env: Type.Array(Type.String(), { description: 'env' }),
    Mounts: Type.Array(PluginMountSchema, { description: 'mounts' }),
  },
  { ref: 'PluginSettings' },
)

export type PluginSettings = Static<typeof PluginSettingsSchema>

export const PluginSchema = Type.Object(
  {
    Config: PluginConfigSchema,
    Enabled: Type.Boolean({
      description:
        'True if the plugin is running. False if the plugin is not running, only installed.',
    }),
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Name: Type.String({ description: 'name' }),
    PluginReference: Type.Optional(
      Type.String({ description: 'plugin remote reference used to push/pull the plugin' }),
    ),
    Settings: PluginSettingsSchema,
  },
  { ref: 'Plugin', description: 'Plugin A plugin for the Engine API' },
)

export type Plugin = Static<typeof PluginSchema>

export const PortSchema = Type.Object(
  {
    IP: Type.Optional(
      Type.String({ description: "Host IP address that the container's port is mapped to" }),
    ),
    PrivatePort: Type.Integer({ description: 'Port on the container' }),
    PublicPort: Type.Optional(Type.Integer({ description: 'Port exposed on the host' })),
    Type: Type.String({ description: 'type' }),
  },
  { ref: 'Port', description: 'Port An open port on a container' },
)

export type Port = Static<typeof PortSchema>

export const PrometheusSchema = Type.Object(
  {
    prometheusURL: Type.Optional(Type.String()),
    selectedPrometheusBoardsConfigs: Type.Optional(Type.Array(SelectedGrafanaConfigSchema)),
  },
  { ref: 'Prometheus', description: 'Prometheus represents the prometheus session config' },
)

export type Prometheus = Static<typeof PrometheusSchema>

export const PreferenceSchema = Type.Object(
  {
    anonymousPerfResults: Type.Optional(Type.Boolean()),
    anonymousUsageStats: Type.Optional(Type.Boolean()),
    grafana: Type.Optional(GrafanaSchema),
    k8sConfig: Type.Optional(K8SConfigSchema),
    loadTestPrefs: Type.Optional(LoadTestPreferencesSchema),
    meshAdapters: Type.Optional(Type.Array(AdapterSchema)),
    prometheus: Type.Optional(PrometheusSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Preference', description: 'Preference represents the data stored in session / local DB' },
)

export type Preference = Static<typeof PreferenceSchema>

export const PreferenceParamsSchema = Type.Object(
  {
    anonymousPerfResults: Type.Optional(Type.Boolean()),
    anonymousUsageStats: Type.Optional(Type.Boolean()),
  },
  { ref: 'PreferenceParams', description: 'Parameters to updates Anonymous stats' },
)

export type PreferenceParams = Static<typeof PreferenceParamsSchema>

export const ProtocolSchema = Type.String({ ref: 'Protocol' })

export type Protocol = Static<typeof ProtocolSchema>

export const ProviderTypeSchema = Type.String({
  ref: 'ProviderType',
  description: 'ProviderType - for representing provider types',
})

export type ProviderType = Static<typeof ProviderTypeSchema>

export const ProviderPropertiesSchema = Type.Object(
  {
    capabilities: Type.Optional(CapabilitiesSchema),
    extensions: Type.Optional(ExtensionsSchema),
    package_url: Type.Optional(Type.String()),
    package_version: Type.Optional(Type.String()),
    provider_description: Type.Optional(Type.Array(Type.String())),
    provider_name: Type.Optional(Type.String()),
    provider_type: Type.Optional(ProviderTypeSchema),
    provider_url: Type.Optional(Type.String()),
  },
  {
    ref: 'ProviderProperties',
    description: 'ProviderProperties represents the structure of properties that a provider has',
  },
)

export type ProviderProperties = Static<typeof ProviderPropertiesSchema>

export const ScheduleSchema = Type.Object(
  {
    cron_expression: Type.Optional(
      Type.String({
        description: 'CronExpression is the UNIX cron expression (quartz expression)',
      }),
    ),
    id: Type.Optional(UUIDSchema),
  },
  { ref: 'Schedule', description: 'Schedule is the struct for representing schedules' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const SchedulesAPIResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
    schedules: Type.Optional(Type.Array(ScheduleSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'SchedulesAPIResponse', description: 'API response model for SchedulesAPI' },
)

export type SchedulesAPIResponse = Static<typeof SchedulesAPIResponseSchema>

export const ServiceExternalTrafficPolicyTypeSchema = Type.String({
  ref: 'ServiceExternalTrafficPolicyType',
  description: 'Service External Traffic Policy Type string',
})

export type ServiceExternalTrafficPolicyType = Static<typeof ServiceExternalTrafficPolicyTypeSchema>

export const ServicePortSchema = Type.Object(
  {
    appProtocol: Type.Optional(
      Type.String({
        description:
          'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
      }),
    ),
    nodePort: Type.Optional(
      Type.Integer({
        description:
          'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
      }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'The port that will be exposed by this service.' }),
    ),
    protocol: Type.Optional(ProtocolSchema),
    targetPort: Type.Optional(IntOrStringSchema),
  },
  { ref: 'ServicePort' },
)

export type ServicePort = Static<typeof ServicePortSchema>

export const ServiceAffinitySchema = Type.String({
  ref: 'ServiceAffinity',
  description: 'Session Affinity Type string',
})

export type ServiceAffinity = Static<typeof ServiceAffinitySchema>

export const SessionAffinityConfigSchema = Type.Object(
  { clientIP: Type.Optional(ClientIPConfigSchema) },
  { ref: 'SessionAffinityConfig' },
)

export type SessionAffinityConfig = Static<typeof SessionAffinityConfigSchema>

export const ServiceTypeSchema = Type.String({
  ref: 'ServiceType',
  description: 'Service Type string describes ingress methods for a service',
})

export type ServiceType = Static<typeof ServiceTypeSchema>

export const ServiceSpecSchema = Type.Object(
  {
    clusterIP: Type.Optional(
      Type.String({
        description:
          'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
      }),
    ),
    externalIPs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
      }),
    ),
    externalName: Type.Optional(
      Type.String({
        description:
          'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
      }),
    ),
    externalTrafficPolicy: Type.Optional(ServiceExternalTrafficPolicyTypeSchema),
    healthCheckNodePort: Type.Optional(
      Type.Integer({
        description:
          'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
      }),
    ),
    ipFamily: Type.Optional(IPFamilySchema),
    loadBalancerIP: Type.Optional(
      Type.String({
        description:
          'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
      }),
    ),
    loadBalancerSourceRanges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
      }),
    ),
    ports: Type.Optional(
      Type.Array(ServicePortSchema, {
        description:
          'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
      }),
    ),
    publishNotReadyAddresses: Type.Optional(
      Type.Boolean({
        description:
          "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
      }),
    ),
    selector: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
      }),
    ),
    sessionAffinity: Type.Optional(ServiceAffinitySchema),
    sessionAffinityConfig: Type.Optional(SessionAffinityConfigSchema),
    topologyKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
      }),
    ),
    type: Type.Optional(ServiceTypeSchema),
  },
  { ref: 'ServiceSpec' },
)

export type ServiceSpec = Static<typeof ServiceSpecSchema>

export const ServiceStatusSchema = Type.Object(
  { loadBalancer: Type.Optional(LoadBalancerStatusSchema) },
  { ref: 'ServiceStatus' },
)

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const ServiceSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
      }),
    ),
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    clusterName: Type.Optional(
      Type.String({
        description:
          'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
      }),
    ),
    creationTimestamp: Type.Optional(TimeSchema),
    deletionGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      }),
    ),
    deletionTimestamp: Type.Optional(TimeSchema),
    finalizers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
      }),
    ),
    generateName: Type.Optional(
      Type.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
      }),
    ),
    generation: Type.Optional(
      Type.Integer({
        description:
          'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
      }),
    ),
    managedFields: Type.Optional(
      Type.Array(ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
      }),
    ),
    ownerReferences: Type.Optional(
      Type.Array(OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
      }),
    ),
    spec: Type.Optional(ServiceSpecSchema),
    status: Type.Optional(ServiceStatusSchema),
    uid: Type.Optional(UIDSchema),
  },
  {
    ref: 'Service',
    description:
      'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceUpdateResponseSchema = Type.Object(
  {
    Warnings: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional warning messages' }),
    ),
  },
  { ref: 'ServiceUpdateResponse', description: 'ServiceUpdateResponse service update response' },
)

export type ServiceUpdateResponse = Static<typeof ServiceUpdateResponseSchema>

export const VersionSchema = Type.Object(
  {
    build: Type.Optional(Type.String()),
    commitsha: Type.Optional(Type.String()),
    latest: Type.Optional(Type.String()),
    outdated: Type.Optional(Type.Boolean()),
    release_channel: Type.Optional(Type.String()),
  },
  { ref: 'Version' },
)

export type Version = Static<typeof VersionSchema>

export const VolumeUsageDataSchema = Type.Object(
  {
    RefCount: Type.Integer({
      description:
        'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
    }),
    Size: Type.Integer({
      description:
        'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
    }),
  },
  {
    ref: 'VolumeUsageData',
    description:
      'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
  },
)

export type VolumeUsageData = Static<typeof VolumeUsageDataSchema>

export const VolumeSchema = Type.Object(
  {
    CreatedAt: Type.Optional(Type.String({ description: 'Date/Time the volume was created.' })),
    Driver: Type.String({ description: 'Name of the volume driver used by the volume.' }),
    Labels: Type.Record(Type.String(), Type.String(), {
      description: 'User-defined key/value metadata.',
    }),
    Mountpoint: Type.String({ description: 'Mount path of the volume on the host.' }),
    Name: Type.String({ description: 'Name of the volume.' }),
    Options: Type.Record(Type.String(), Type.String(), {
      description: 'The driver specific options used when creating the volume.',
    }),
    Scope: Type.String({
      description:
        'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
    }),
    Status: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description:
          'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
      }),
    ),
    UsageData: Type.Optional(VolumeUsageDataSchema),
  },
  { ref: 'Volume', description: 'Volume volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumeCreateBodySchema = Type.Object(
  {
    Driver: Type.String({ description: 'Name of the volume driver to use.' }),
    DriverOpts: Type.Record(Type.String(), Type.String(), {
      description:
        'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
    }),
    Labels: Type.Record(Type.String(), Type.String(), {
      description: 'User-defined key/value metadata.',
    }),
    Name: Type.String({
      description: "The new volume's name. If not specified, Docker generates a name.",
    }),
  },
  { ref: 'VolumeCreateBody', description: 'VolumeCreateBody Volume configuration' },
)

export type VolumeCreateBody = Static<typeof VolumeCreateBodySchema>

export const VolumeListOKBodySchema = Type.Object(
  {
    Volumes: Type.Array(VolumeSchema, { description: 'List of volumes' }),
    Warnings: Type.Array(Type.String(), {
      description: 'Warnings that occurred when fetching the list of volumes',
    }),
  },
  { ref: 'VolumeListOKBody', description: 'VolumeListOKBody Volume list response' },
)

export type VolumeListOKBody = Static<typeof VolumeListOKBodySchema>

export const TokenSecurityScheme = { in: 'cookie', name: 'token', type: 'apiKey' }

export const PerformanceTestConfigRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PerformanceTestConfigSchema)) },
    'multipart/form-data': { schema: resolver(toStandardSchemaV1(PerformanceTestConfigSchema)) },
  },
}
export const IdPostDeployApplicationFileRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ 'Upload Yaml/Yml File': Type.Optional(Type.String()) })),
      ),
    },
  },
}

export const ApplicationFilesResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MesheryApplicationSchema)) },
  },
  description: 'Returns the response of the application files',
}
export const GrafanaBoardsResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GrafanaBoardSchema))) },
  },
  description: 'Returns Grafana boards and panels',
}
export const GrafanaConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GrafanaSchema)) } },
  description: 'Returns Grafana configs',
}
export const K8sConfigRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(K8SConfigSchema)) } },
  description: 'Returns saved kubernetes config',
}
export const K8sContextsRespWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(K8SContextSchema))) },
  },
  description: 'Returns kubernetes context list',
}
export const ListProvidersRespWrapperResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), ProviderPropertiesSchema))),
    },
  },
  description: 'Returns a list of available providers',
}
export const LoadTestPreferencesWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PerformanceTestConfigSchema)) },
  },
  description: 'Returns load test preferences',
}
export const MesheryAdaptersRespWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AdapterSchema))) },
  },
  description: 'Returns all the meshery adapters',
}
export const MesheryApplicationResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MesheryApplicationSchema)) },
  },
  description: 'Fetches a single Meshery Application',
}
export const MesheryApplicationsResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApplicationsAPIResponseSchema)) },
  },
  description: 'Returns all meshery applications',
}
export const MesheryFilterResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MesheryFilterSchema)) } },
  description: 'Returns a single meshery filter',
}
export const MesheryFiltersResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FiltersAPIResponseSchema)) },
  },
  description: 'Returns all meshery filters',
}
export const MesheryPatternResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MesheryPatternSchema)) } },
  description: 'Returns a single meshery pattern',
}
export const MesheryPatternsResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PatternsAPIResponseSchema)) },
  },
  description: 'Returns all meshery patterns',
}
export const MesheryVersionRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VersionSchema)) } },
  description: 'Returns Meshery version',
}
export const NoContentWrapperResponse = { description: '' }
export const PerfSingleResultRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PerformanceSpecSchema)) } },
  description: 'Returns Single test result',
}
export const PerfTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PreferenceSchema)) } },
  description: 'Returns Perf test preference',
}
export const PerformanceProfileResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PerformanceProfileSchema)) },
  },
  description: 'Returns a single performance profile',
}
export const PerformanceProfilesResponseWrapperResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PerformanceProfilesAPIResponseSchema)),
    },
  },
  description: 'Returns all the performance profiles',
}
export const PerformanceResultsResponseWrapperResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PerformanceResultsAPIResponseSchema)),
    },
  },
  description: 'Returns all performance results',
}
export const PrometheusBoardImportRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GrafanaBoardSchema)) } },
  description: 'Response for prometheus board import',
}
export const PrometheusConfigResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PrometheusSchema)) } },
  description: 'Returns prometheus configuration',
}
export const PrometheusStaticBoardRespWrapperResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), GrafanaBoardSchema))),
    },
  },
  description: 'Returns Prometheus static board',
}
export const SchedulesResponseWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SchedulesAPIResponseSchema)) },
  },
  description: 'Returns List of saved schedules',
}
export const SingleScheduleResponseWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduleSchema)) } },
  description: 'Returns a single schedules',
}
export const SystemAdaptersRespWrapperResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AdapterSchema))) },
  },
  description: 'Return all the adapters',
}
export const UserLoadTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PreferenceSchema)) } },
  description: 'Returns User Load Test Preferencee',
}
export const V1ServicesMapResponseWrapperResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Array(ServiceSchema)))),
    },
  },
  description: 'Returns a map for v1 services',
}
