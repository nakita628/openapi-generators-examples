import { t } from 'elysia'

export const OpCategorySchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SupportedOperationSchema = t.Object({
  category: t.Optional(OpCategorySchema),
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const AdapterSchema = t.Object(
  {
    adapter_location: t.Optional(t.String()),
    git_commit_sha: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ops: t.Optional(t.Array(SupportedOperationSchema)),
    version: t.Optional(t.String()),
  },
  { description: 'Adapter represents an adapter in Meshery' },
)

export const AlertEvaluatorSchema = t.Object({
  params: t.Optional(t.Array(t.Number({ format: 'double' }))),
  type: t.Optional(t.String()),
})

export const AlertOperatorSchema = t.Object({ type: t.Optional(t.String()) })

export const AlertQuerySchema = t.Object({ params: t.Optional(t.Array(t.String())) })

export const AlertReducerSchema = t.Object({
  params: t.Optional(t.Array(t.String())),
  type: t.Optional(t.String()),
})

export const AlertConditionSchema = t.Object({
  evaluator: t.Optional(AlertEvaluatorSchema),
  operator: t.Optional(AlertOperatorSchema),
  query: t.Optional(AlertQuerySchema),
  reducer: t.Optional(AlertReducerSchema),
  type: t.Optional(t.String()),
})

export const AlertNotificationSchema = t.Object(
  {
    disableResolveMessage: t.Optional(t.Boolean()),
    frequency: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isDefault: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    sendReminder: t.Optional(t.Boolean()),
    settings: t.Optional(t.Object({})),
    type: t.Optional(t.String()),
    uid: t.Optional(t.String()),
  },
  {
    description:
      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
  },
)

export const AlertSchema = t.Object({
  alertRuleTags: t.Optional(t.Record(t.String(), t.String())),
  conditions: t.Optional(t.Array(AlertConditionSchema)),
  executionErrorState: t.Optional(t.String()),
  for: t.Optional(t.String()),
  frequency: t.Optional(t.String()),
  handler: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
  name: t.Optional(t.String()),
  noDataState: t.Optional(t.String()),
  notifications: t.Optional(t.Array(AlertNotificationSchema)),
})

export const UUIDSchema = t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }), {
  title: 'UUID is an array type to represent the value of a UUID, as defined in RFC-4122.',
})

export const MapSchema = t.Record(t.String(), t.Object({}), {
  title: 'Map type is an alias for map[string]interface{}',
  description:
    'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
})

export const MesheryApplicationSchema = t.Object(
  {
    application_file: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    id: t.Optional(UUIDSchema),
    location: t.Optional(MapSchema),
    name: t.Optional(t.String()),
    updated_at: t.Optional(t.Date()),
    user_id: t.Optional(
      t.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  { description: 'MesheryApplication represents the applications that needs to be saved' },
)

export const ApplicationsAPIResponseSchema = t.Object(
  {
    applications: t.Optional(t.Array(MesheryApplicationSchema)),
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  {
    description:
      'ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server',
  },
)

export const AuthenticateOKBodySchema = t.Object(
  {
    IdentityToken: t.String({
      description: 'An opaque token used to authenticate a user after a successful login',
    }),
    Status: t.String({ description: 'The status of the authentication' }),
  },
  { description: 'AuthenticateOKBody authenticate o k body' },
)

export const FloatStringSchema = t.Object(
  { Valid: t.Optional(t.Boolean()), Value: t.Optional(t.Number({ format: 'double' })) },
  {
    title:
      'FloatString represents special type for json values that could be strings or ints: 100 or "100"',
  },
)

export const AxisSchema = t.Object(
  {
    decimals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(t.String()),
    label: t.Optional(t.String()),
    logBase: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    max: t.Optional(FloatStringSchema),
    min: t.Optional(FloatStringSchema),
    show: t.Optional(t.Boolean()),
  },
  { description: 'for a graph panel' },
)

export const BoolStringSchema = t.Object({
  Flag: t.Optional(t.Boolean()),
  Value: t.Optional(t.String()),
})

export const FeatureSchema = t.String({
  description: 'Feature is a type to store the features of the provider',
})

export const CapabilitySchema = t.Object(
  { endpoint: t.Optional(t.String()), feature: t.Optional(FeatureSchema) },
  { description: 'Capability is a capability of Provider indicating whether a feature is present' },
)

export const CapabilitiesSchema = t.Array(CapabilitySchema, {
  description: 'Capabilities is the collection of capability',
})

export const ClientIPConfigSchema = t.Object(
  {
    timeoutSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
      }),
    ),
  },
  { title: 'ClientIPConfig represents the configurations of Client IP based session affinity.' },
)

export const ColumnSchema = t.Object(
  { text: t.Optional(t.String()), value: t.Optional(t.String()) },
  { description: 'for a table' },
)

export const ValueMapSchema = t.Object(
  { op: t.Optional(t.String()), text: t.Optional(t.String()), value: t.Optional(t.String()) },
  { description: 'for a stat' },
)

export const ColumnStyleSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    colorMode: t.Optional(t.String()),
    colors: t.Optional(t.Array(t.String())),
    dateFormat: t.Optional(t.String()),
    decimals: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    link: t.Optional(t.Boolean()),
    linkTargetBlank: t.Optional(t.Boolean()),
    linkTooltip: t.Optional(t.String()),
    linkUrl: t.Optional(t.String()),
    mappingType: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pattern: t.Optional(t.String()),
    thresholds: t.Optional(t.Array(t.String())),
    type: t.Optional(t.String()),
    unit: t.Optional(t.String()),
    valueMaps: t.Optional(t.Array(ValueMapSchema)),
  },
  { description: 'for a table' },
)

export const ContainerChangeResponseItemSchema = t.Object(
  {
    Kind: t.Integer({ format: 'uint8', maximum: 9007199254740991, description: 'Kind of change' }),
    Path: t.String({ description: 'Path to file that has changed' }),
  },
  {
    description:
      'ContainerChangeResponseItem change item in response to ContainerChanges operation',
  },
)

export const ContainerCreateCreatedBodySchema = t.Object(
  {
    Id: t.String({ description: 'The ID of the created container' }),
    Warnings: t.Array(t.String(), {
      description: 'Warnings encountered when creating the container',
    }),
  },
  { description: 'ContainerCreateCreatedBody OK response to ContainerCreate operation' },
)

export const ContainerTopOKBodySchema = t.Object(
  {
    Processes: t.Array(t.Array(t.String()), {
      description:
        'Each process running in the container, where each is process is an array of values corresponding to the titles',
    }),
    Titles: t.Array(t.String(), { description: 'The ps column titles' }),
  },
  { description: 'ContainerTopOKBody OK response to ContainerTop operation' },
)

export const ContainerUpdateOKBodySchema = t.Object(
  { Warnings: t.Array(t.String(), { description: 'warnings' }) },
  { description: 'ContainerUpdateOKBody OK response to ContainerUpdate operation' },
)

export const ContainerWaitOKBodyErrorSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'Details of an error' })) },
  { description: 'ContainerWaitOKBodyError container waiting error, if any' },
)

export const ContainerWaitOKBodySchema = t.Object(
  {
    Error: ContainerWaitOKBodyErrorSchema,
    StatusCode: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Exit code of the container',
    }),
  },
  { description: 'ContainerWaitOKBody OK response to ContainerWait operation' },
)

export const ErrorResponseSchema = t.Object(
  { message: t.String({ description: 'The error message.' }) },
  { title: 'ErrorResponse Represents an error.' },
)

export const GraphQLExtensionSchema = t.Object(
  { component: t.Optional(t.String()), path: t.Optional(t.String()) },
  { description: 'GraphQLExtension describes the graphql server extension point in the backend' },
)

export const GraphQLExtensionsSchema = t.Array(GraphQLExtensionSchema, {
  description: 'GraphQLExtensions is a collection of GraphQLExtension endpoints',
})

export const HrefSchema = t.Object(
  { external: t.Optional(t.Boolean()), uri: t.Optional(t.String()) },
  { description: 'Href describes a link along with its type' },
)

export const NavigatorExtensionSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(
        t.Array(Self, { description: 'NavigatorExtensions is a collection of NavigatorExtension' }),
      ),
      component: t.Optional(t.String()),
      href: t.Optional(HrefSchema),
      icon: t.Optional(t.String()),
      link: t.Optional(t.Boolean()),
      show: t.Optional(t.Boolean()),
      title: t.Optional(t.String()),
    },
    { description: 'NavigatorExtension describes the Navigator extension point in the UI' },
  ),
)

export const NavigatorExtensionsSchema = t.Array(NavigatorExtensionSchema, {
  description: 'NavigatorExtensions is a collection of NavigatorExtension',
})

export const UserPrefsExtensionSchema = t.Object(
  { component: t.Optional(t.String()) },
  { description: 'UserPrefsExtension describes the user preference extension point in the UI' },
)

export const UserPrefsExtensionsSchema = t.Array(UserPrefsExtensionSchema, {
  description: 'UserPrefsExtensions is a collection of UserPrefsExtension',
})

export const ExtensionsSchema = t.Object(
  {
    graphql: t.Optional(GraphQLExtensionsSchema),
    navigator: t.Optional(NavigatorExtensionsSchema),
    user_prefs: t.Optional(UserPrefsExtensionsSchema),
  },
  { description: 'Extensions defines the UI extension points' },
)

export const FieldConfigSchema = t.Object({
  defaults: t.Optional(
    t.Object({
      threshold: t.Optional(
        t.Object({
          mode: t.Optional(t.String()),
          steps: t.Optional(
            t.Array(t.Object({ color: t.Optional(t.String()), value: t.Optional(t.String()) })),
          ),
        }),
      ),
      unit: t.Optional(t.String()),
    }),
  ),
})

export const FieldsV1Schema = t.Object(
  {},
  {
    title: 'FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.',
    description:
      "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export const MesheryFilterSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    filter_file: t.Optional(t.String()),
    id: t.Optional(UUIDSchema),
    location: t.Optional(MapSchema),
    name: t.Optional(t.String()),
    updated_at: t.Optional(t.Date()),
    user_id: t.Optional(
      t.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  { description: 'MesheryFilter represents the filters that needs to be saved' },
)

export const FiltersAPIResponseSchema = t.Object(
  {
    filters: t.Optional(t.Array(MesheryFilterSchema)),
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  { description: 'FiltersAPIResponse response retruned by filterfile endpoint on meshery server' },
)

export const GaugeSchema = t.Object(
  {
    maxValue: t.Optional(t.Number({ format: 'float' })),
    minValue: t.Optional(t.Number({ format: 'float' })),
    show: t.Optional(t.Boolean()),
    thresholdLabels: t.Optional(t.Boolean()),
    thresholdMarkers: t.Optional(t.Boolean()),
  },
  { description: 'for a stat' },
)

export const LegendSchema = t.Object(
  {
    alignAsTable: t.Optional(t.Boolean()),
    avg: t.Optional(t.Boolean()),
    current: t.Optional(t.Boolean()),
    hideEmpty: t.Optional(t.Boolean()),
    hideZero: t.Optional(t.Boolean()),
    max: t.Optional(t.Boolean()),
    min: t.Optional(t.Boolean()),
    rightSide: t.Optional(t.Boolean()),
    show: t.Optional(t.Boolean()),
    sideWidth: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean()),
    values: t.Optional(t.Boolean()),
  },
  { description: 'for a graph panel' },
)

export const LinkSchema = t.Object({
  asDropdown: t.Optional(t.Boolean()),
  dashUri: t.Optional(t.String()),
  dashboard: t.Optional(t.String()),
  icon: t.Optional(t.String()),
  includeVars: t.Optional(t.Boolean()),
  keepTime: t.Optional(t.Boolean()),
  params: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  targetBlank: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
  tooltip: t.Optional(t.String()),
  type: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const MapTypeSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const IntStringSchema = t.Object(
  {
    Valid: t.Optional(t.Boolean()),
    Value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    title:
      'IntString represents special type for json values that could be strings or ints: 100 or "100"',
  },
)

export const OptionsSchema = t.Object({
  colorMode: t.Optional(t.String()),
  content: t.Optional(t.String()),
  displayMode: t.Optional(t.String()),
  graphMode: t.Optional(t.String()),
  justifyMode: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  orientation: t.Optional(t.String()),
  reduceOptions: t.Optional(
    t.Object({
      calcs: t.Optional(t.Array(t.String())),
      fields: t.Optional(t.String()),
      values: t.Optional(t.Boolean()),
    }),
  ),
  textMode: t.Optional(t.String()),
})

export const RangeMapSchema = t.Object({
  from: t.Optional(t.String()),
  text: t.Optional(t.String()),
  to: t.Optional(t.String()),
})

export const SeriesOverrideSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    bars: t.Optional(t.Boolean()),
    color: t.Optional(t.String()),
    dashes: t.Optional(t.Boolean()),
    fill: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fillBelowTo: t.Optional(t.String()),
    legend: t.Optional(t.Boolean()),
    lines: t.Optional(t.Boolean()),
    linewidth: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    nullPointMode: t.Optional(t.String()),
    stack: t.Optional(BoolStringSchema),
    transform: t.Optional(t.String()),
    yaxis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    zindex: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'for a graph panel' },
)

export const SortSchema = t.Object(
  {
    col: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    desc: t.Optional(t.Boolean()),
  },
  { description: 'for a graph panel' },
)

export const SparkLineSchema = t.Object(
  {
    fillColor: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    lineColor: t.Optional(t.String()),
    show: t.Optional(t.Boolean()),
    ymax: t.Optional(t.Number({ format: 'double' })),
    ymin: t.Optional(t.Number({ format: 'double' })),
  },
  { description: 'for a stat' },
)

export const StackdriverAlignOptionSchema = t.Object(
  {
    label: t.Optional(t.String()),
    metricKinds: t.Optional(t.Array(t.String())),
    text: t.Optional(t.String()),
    value: t.Optional(t.String()),
    valueTypes: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
  },
)

export const StackdriverAlignOptionsSchema = t.Object(
  {
    expanded: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
    options: t.Optional(t.Array(StackdriverAlignOptionSchema)),
  },
  {
    description:
      'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
  },
)

export const TargetSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    aliasBy: t.Optional(t.String()),
    alignOptions: t.Optional(t.Array(StackdriverAlignOptionsSchema)),
    alignmentPeriod: t.Optional(t.String()),
    bucketAggs: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          id: t.Optional(t.String()),
          settings: t.Optional(
            t.Object({
              interval: t.Optional(t.String()),
              min_doc_count: t.Optional(t.Object({})),
              order: t.Optional(t.String()),
              orderBy: t.Optional(t.String()),
              size: t.Optional(t.String()),
            }),
          ),
          type: t.Optional(t.String()),
        }),
      ),
    ),
    crossSeriesReducer: t.Optional(t.String()),
    datasource: t.Optional(t.String()),
    dimensions: t.Optional(t.Record(t.String(), t.String())),
    dsType: t.Optional(t.String({ description: 'For Elasticsearch' })),
    expr: t.Optional(t.String({ description: 'For Prometheus' })),
    filters: t.Optional(t.Array(t.String())),
    format: t.Optional(t.String()),
    group: t.Optional(
      t.Array(t.Object({ params: t.Optional(t.Array(t.String())), type: t.Optional(t.String()) })),
    ),
    groupBys: t.Optional(t.Array(t.String())),
    hide: t.Optional(t.Boolean()),
    instant: t.Optional(t.Boolean()),
    interval: t.Optional(t.String()),
    intervalFactor: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    legendFormat: t.Optional(t.String()),
    measurement: t.Optional(t.String({ description: 'For InfluxDB' })),
    metricColumn: t.Optional(t.String()),
    metricKind: t.Optional(t.String()),
    metricName: t.Optional(t.String()),
    metricType: t.Optional(t.String()),
    metrics: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String()),
          id: t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
      ),
    ),
    namespace: t.Optional(t.String({ description: 'For CloudWatch' })),
    perSeriesAligner: t.Optional(t.String()),
    period: t.Optional(t.String()),
    projectName: t.Optional(
      t.String({
        description:
          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
      }),
    ),
    query: t.Optional(t.String()),
    rawQuery: t.Optional(t.Boolean()),
    rawSql: t.Optional(t.String()),
    refId: t.Optional(t.String()),
    region: t.Optional(t.String()),
    select: t.Optional(
      t.Array(
        t.Array(
          t.Object({ params: t.Optional(t.Array(t.String())), type: t.Optional(t.String()) }),
        ),
      ),
    ),
    statistics: t.Optional(t.Array(t.String())),
    step: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    table: t.Optional(t.String({ description: 'For PostgreSQL' })),
    target: t.Optional(t.String({ description: 'For Graphite' })),
    timeColumn: t.Optional(t.String()),
    timeField: t.Optional(t.String()),
    valueType: t.Optional(t.String()),
    where: t.Optional(
      t.Array(
        t.Object({
          datatype: t.Optional(t.String()),
          name: t.Optional(t.String()),
          params: t.Optional(t.Array(t.String())),
          type: t.Optional(t.String()),
        }),
      ),
    ),
  },
  { description: 'for an any panel' },
)

export const ThresholdSchema = t.Object({
  colorMode: t.Optional(t.String({ description: 'critical, warning, ok, custom' })),
  fill: t.Optional(t.Boolean()),
  fillColor: t.Optional(
    t.String({ description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")' }),
  ),
  line: t.Optional(t.Boolean()),
  lineColor: t.Optional(
    t.String({ description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")' }),
  ),
  op: t.Optional(t.String({ description: 'gt or lt' })),
  value: t.Optional(
    t.Number({
      format: 'float',
      description: 'the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold',
    }),
  ),
  yaxis: t.Optional(t.String({ description: 'left or right' })),
})

export const TooltipSchema = t.Object({
  msResolution: t.Optional(t.Boolean()),
  shared: t.Optional(t.Boolean()),
  sort: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value_type: t.Optional(t.String()),
})

export const PanelSchema = t.Recursive((Self) =>
  t.Object({
    alert: t.Optional(AlertSchema),
    aliasColors: t.Optional(t.Object({})),
    bars: t.Optional(t.Boolean()),
    cards: t.Optional(
      t.Object({
        cardPadding: t.Optional(t.Number({ format: 'double' })),
        cardRound: t.Optional(t.Number({ format: 'double' })),
      }),
    ),
    collapsed: t.Optional(t.Boolean()),
    color: t.Optional(
      t.Object({
        cardColor: t.Optional(t.String()),
        colorScale: t.Optional(t.String()),
        colorScheme: t.Optional(t.String()),
        exponent: t.Optional(t.Number({ format: 'double' })),
        max: t.Optional(t.Number({ format: 'double' })),
        min: t.Optional(t.Number({ format: 'double' })),
        mode: t.Optional(t.String()),
      }),
    ),
    colorBackground: t.Optional(t.Boolean()),
    colorValue: t.Optional(t.Boolean()),
    colors: t.Optional(t.Array(t.String())),
    columns: t.Optional(t.Array(ColumnSchema)),
    content: t.Optional(t.String()),
    dashLength: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    dashboardTags: t.Optional(t.Array(t.String())),
    dashes: t.Optional(t.Boolean()),
    dataFormat: t.Optional(t.String()),
    datasource: t.Optional(t.String()),
    decimals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    editable: t.Optional(t.Boolean()),
    error: t.Optional(t.Boolean()),
    fieldConfig: t.Optional(FieldConfigSchema),
    fill: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    folderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(t.String()),
    gauge: t.Optional(GaugeSchema),
    gridPos: t.Optional(
      t.Object({
        h: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        w: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        x: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        y: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
    headings: t.Optional(t.Boolean()),
    height: t.Optional(t.Object({})),
    hideTimeOverride: t.Optional(t.Boolean()),
    hideZeroBuckets: t.Optional(t.Boolean()),
    highlightCards: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    isNew: t.Optional(t.Boolean()),
    leftYAxisLabel: t.Optional(t.String()),
    legend: t.Optional(LegendSchema),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lines: t.Optional(t.Boolean()),
    linewidth: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    links: t.Optional(t.Array(LinkSchema)),
    mappingType: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    mappingTypes: t.Optional(t.Array(MapTypeSchema)),
    maxDataPoints: t.Optional(IntStringSchema),
    minSpan: t.Optional(t.Number({ format: 'float' })),
    mode: t.Optional(t.String()),
    nameFilter: t.Optional(t.String()),
    nullPointMode: t.Optional(t.String()),
    onlyAlertsOnDashboard: t.Optional(t.Boolean()),
    options: t.Optional(OptionsSchema),
    pageSize: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    panels: t.Optional(t.Array(Self)),
    percentage: t.Optional(t.Boolean()),
    pointradius: t.Optional(t.Number({ format: 'float' })),
    points: t.Optional(t.Boolean()),
    postfix: t.Optional(t.String()),
    postfixFontSize: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    prefixFontSize: t.Optional(t.String()),
    query: t.Optional(t.String()),
    rangeMaps: t.Optional(t.Array(RangeMapSchema)),
    recent: t.Optional(t.Boolean()),
    renderer: t.Optional(t.String()),
    repeat: t.Optional(t.String()),
    repeatPanelId: t.Optional(
      t.Integer({
        format: 'uint64',
        maximum: 9007199254740991,
        description: 'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
      }),
    ),
    reverseYBuckets: t.Optional(t.Boolean()),
    rightYAxisLabel: t.Optional(t.String()),
    scopedVars: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          selected: t.Optional(t.Boolean()),
          text: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
    ),
    scroll: t.Optional(t.Boolean()),
    search: t.Optional(t.Boolean()),
    seriesOverrides: t.Optional(t.Array(SeriesOverrideSchema)),
    show: t.Optional(t.String()),
    showHeader: t.Optional(t.Boolean()),
    sort: t.Optional(SortSchema),
    sortOrder: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    spaceLength: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    span: t.Optional(t.Number({ format: 'float' })),
    sparkline: t.Optional(SparkLineSchema),
    stack: t.Optional(t.Boolean()),
    starred: t.Optional(t.Boolean()),
    stateFilter: t.Optional(t.Array(t.String())),
    steppedLine: t.Optional(t.Boolean()),
    styles: t.Optional(t.Array(ColumnStyleSchema)),
    tags: t.Optional(t.Array(t.String())),
    targets: t.Optional(t.Array(TargetSchema)),
    thresholds: t.Optional(t.String()),
    timeFrom: t.Optional(t.String()),
    timeShift: t.Optional(t.String()),
    title: t.Optional(t.String()),
    tooltip: t.Optional(TooltipSchema),
    tooltipDecimals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    transform: t.Optional(t.String()),
    transparent: t.Optional(t.Boolean()),
    type: t.Optional(t.String()),
    valueFontSize: t.Optional(t.String()),
    valueMaps: t.Optional(t.Array(ValueMapSchema)),
    valueName: t.Optional(t.String()),
    'x-axis': t.Optional(t.Boolean()),
    xAxis: t.Optional(t.Object({ show: t.Optional(t.Boolean()) })),
    xBucketNumber: t.Optional(t.Number({ format: 'double' })),
    xBucketSize: t.Optional(t.String()),
    xaxis: t.Optional(AxisSchema),
    'y-axis': t.Optional(t.Boolean()),
    yAxis: t.Optional(
      t.Object({
        decimals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        format: t.Optional(t.String()),
        logBase: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        max: t.Optional(t.String()),
        min: t.Optional(t.String()),
        show: t.Optional(t.Boolean()),
        splitFactor: t.Optional(t.Number({ format: 'double' })),
      }),
    ),
    yBucketBound: t.Optional(t.String()),
    yBucketNumber: t.Optional(t.Number({ format: 'double' })),
    yBucketSize: t.Optional(t.Number({ format: 'double' })),
    y_formats: t.Optional(t.Array(t.String())),
    yaxes: t.Optional(t.Array(AxisSchema)),
  }),
)

export const GrafanaDataSourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
  },
  { description: 'GrafanaDataSource represents a Grafana datasource like Prometheus' },
)

export const GrafanaTemplateVarsSchema = t.Object(
  {
    datasource: t.Optional(GrafanaDataSourceSchema),
    hide: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    query: t.Optional(t.String()),
    value: t.Optional(t.Object({})),
  },
  { description: 'GrafanaTemplateVars represents template variables in a bboard' },
)

export const GrafanaBoardSchema = t.Object(
  {
    org_id: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    panels: t.Optional(t.Array(PanelSchema)),
    slug: t.Optional(t.String()),
    template_vars: t.Optional(t.Array(GrafanaTemplateVarsSchema)),
    title: t.Optional(t.String()),
    uid: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  },
  { description: 'GrafanaBoard represents a Grafana board' },
)

export const SelectedGrafanaConfigSchema = t.Object(
  {
    board: t.Optional(GrafanaBoardSchema),
    panels: t.Optional(t.Array(PanelSchema)),
    templateVars: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
  },
)

export const GrafanaSchema = t.Object(
  {
    grafanaAPIKey: t.Optional(t.String()),
    grafanaURL: t.Optional(t.String()),
    selectedBoardsConfigs: t.Optional(
      t.Array(SelectedGrafanaConfigSchema, {
        description: 'GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`',
      }),
    ),
  },
  { description: 'Grafana represents the Grafana session config' },
)

export const GrafanaConfigParamsSchema = t.Object(
  { grafanaAPIKey: t.Optional(t.String()), grafanaURL: t.Optional(t.String()) },
  { description: 'Parameters to save Grafana configuration' },
)

export const GraphDriverDataSchema = t.Object(
  {
    Data: t.Record(t.String(), t.String(), { description: 'data' }),
    Name: t.String({ description: 'name' }),
  },
  { title: "GraphDriverData Information about a container's graph driver." },
)

export const HistoryResponseItemSchema = t.Object(
  {
    Comment: t.String({ description: 'comment' }),
    Created: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'created' }),
    CreatedBy: t.String({ description: 'created by' }),
    Id: t.String({ description: 'Id' }),
    Size: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'size' }),
    Tags: t.Array(t.String(), { description: 'tags' }),
  },
  {
    description:
      'HistoryResponseItem individual image layer information in response to ImageHistory operation',
  },
)

export const IPFamilySchema = t.String({
  description:
    'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
})

export const IdResponseSchema = t.Object(
  { Id: t.String({ description: 'The id of the newly created object.' }) },
  { description: 'IDResponse Response to an API call that returns just an Id' },
)

export const ImageDeleteResponseItemSchema = t.Object(
  {
    Deleted: t.Optional(t.String({ description: 'The image ID of an image that was deleted' })),
    Untagged: t.Optional(t.String({ description: 'The image ID of an image that was untagged' })),
  },
  { description: 'ImageDeleteResponseItem image delete response item' },
)

export const ImageSummarySchema = t.Object(
  {
    Containers: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'containers',
    }),
    Created: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'created' }),
    Id: t.String({ description: 'Id' }),
    Labels: t.Record(t.String(), t.String(), { description: 'labels' }),
    ParentId: t.String({ description: 'parent Id' }),
    RepoDigests: t.Array(t.String(), { description: 'repo digests' }),
    RepoTags: t.Array(t.String(), { description: 'repo tags' }),
    SharedSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'shared size',
    }),
    Size: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'size' }),
    VirtualSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'virtual size',
    }),
  },
  { description: 'ImageSummary image summary' },
)

export const TypeSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Type represents the stored type of IntOrString.',
})

export const IntOrStringSchema = t.Object(
  {
    IntVal: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    StrVal: t.Optional(t.String()),
    Type: t.Optional(TypeSchema),
  },
  {
    title:
      'IntOrString is a type that can hold an int32 or a string.  When used in\nJSON or YAML marshalling and unmarshalling, it produces or consumes the\ninner type.  This allows you to have, for example, a JSON field that can\naccept a name or number.\nTODO: Rename to Int32OrString',
    description:
      '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
  },
)

export const K8SNodeSchema = t.Object(
  {
    allocatable_cpu: t.Optional(t.String()),
    allocatable_memory: t.Optional(t.String()),
    architecture: t.Optional(t.String()),
    capacity_cpu: t.Optional(t.String()),
    capacity_memory: t.Optional(t.String()),
    container_runtime_version: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    internal_ip: t.Optional(t.String()),
    kubelet_version: t.Optional(t.String()),
    kubeproxy_version: t.Optional(t.String()),
    operating_system: t.Optional(t.String()),
    os_image: t.Optional(t.String()),
  },
  { description: 'K8SNode - represents a kubernetes node' },
)

export const K8SConfigSchema = t.Object(
  {
    clusterConfigured: t.Optional(t.Boolean()),
    config: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    configuredServer: t.Optional(t.String()),
    contextName: t.Optional(t.String()),
    inClusterConfig: t.Optional(t.Boolean()),
    k8sfile: t.Optional(t.String()),
    nodes: t.Optional(t.Array(K8SNodeSchema)),
    server_version: t.Optional(t.String()),
  },
  { description: 'K8SConfig represents all the k8s session config' },
)

export const K8SContextSchema = t.Object(
  {
    clusterName: t.Optional(t.String()),
    contextName: t.Optional(t.String()),
    currentContext: t.Optional(
      t.Boolean({ description: 'ContextDisplayName string `json:"context-display-name"`' }),
    ),
  },
  { description: 'K8SContext is just used to send contexts to the UI' },
)

export const LatenciesMsSchema = t.Object(
  {
    Average: t.Optional(t.Number({ format: 'double' })),
    Max: t.Optional(t.Number({ format: 'double' })),
    Min: t.Optional(t.Number({ format: 'double' })),
    P50: t.Optional(t.Number({ format: 'double' })),
    P90: t.Optional(t.Number({ format: 'double' })),
    P99: t.Optional(t.Number({ format: 'double' })),
  },
  { description: 'LatenciesMs - represents a collection of important latencies' },
)

export const LoadBalancerIngressSchema = t.Object(
  {
    hostname: t.Optional(
      t.String({
        description:
          'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
      }),
    ),
    ip: t.Optional(
      t.String({
        description:
          'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
      }),
    ),
  },
  {
    title: 'LoadBalancerIngress represents the status of a load-balancer ingress point:',
    description: 'traffic intended for the service should be sent to an ingress point.',
  },
)

export const LoadBalancerStatusSchema = t.Object(
  {
    ingress: t.Optional(
      t.Array(LoadBalancerIngressSchema, {
        description:
          'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
      }),
    ),
  },
  { title: 'LoadBalancerStatus represents the status of a load-balancer.' },
)

export const LoadTestPreferencesSchema = t.Object(
  {
    c: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    gen: t.Optional(t.String()),
    qps: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    t: t.Optional(t.String()),
  },
  { description: 'LoadTestPreferences represents the load test preferences' },
)

export const ManagedFieldsOperationTypeSchema = t.String({
  title:
    'ManagedFieldsOperationType is the type of operation which lead to a ManagedFieldsEntry being created.',
})

export const TimeSchema = t.Object(
  {},
  {
    title:
      'Time is a wrapper around time.Time which supports correct\nmarshaling to YAML and JSON.  Wrappers are provided for many\nof the factory methods that the time package offers.',
    description:
      '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
  },
)

export const ManagedFieldsEntrySchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
      }),
    ),
    fieldsType: t.Optional(
      t.String({
        description:
          'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: t.Optional(FieldsV1Schema),
    manager: t.Optional(
      t.String({ description: 'Manager is an identifier of the workflow managing these fields.' }),
    ),
    operation: t.Optional(ManagedFieldsOperationTypeSchema),
    time: t.Optional(TimeSchema),
  },
  {
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
  },
)

export const MesheryPatternSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    id: t.Optional(UUIDSchema),
    location: t.Optional(MapSchema),
    name: t.Optional(t.String()),
    pattern_file: t.Optional(t.String()),
    updated_at: t.Optional(t.Date()),
    user_id: t.Optional(
      t.String({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      }),
    ),
  },
  { description: 'MesheryPattern represents the patterns that needs to be saved' },
)

export const UIDSchema = t.String({
  description:
    "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
})

export const OwnerReferenceSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version of the referent.' })),
    blockOwnerDeletion: t.Optional(
      t.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
      }),
    ),
    controller: t.Optional(
      t.Boolean({
        description: 'If true, this reference points to the managing controller.\n+optional',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
      }),
    ),
    uid: t.Optional(UIDSchema),
  },
  {
    description:
      'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
  },
)

export const PatternsAPIResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    patterns: t.Optional(t.Array(MesheryPatternSchema)),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  {
    description: 'PatternsAPIResponse response retruned by patternfile endpoint on meshery server',
  },
)

export const StringArraySchema = t.Array(t.String(), {
  title: 'StringArray represents a one-dimensional array of the PostgreSQL character types.',
})

export const PerformanceProfileSchema = t.Object(
  {
    concurrent_request: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    content_type: t.Optional(t.String()),
    created_at: t.Optional(TimeSchema),
    duration: t.Optional(t.String()),
    endpoints: t.Optional(StringArraySchema),
    id: t.Optional(UUIDSchema),
    last_run: t.Optional(TimeSchema),
    load_generators: t.Optional(StringArraySchema),
    name: t.Optional(t.String()),
    qps: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    request_body: t.Optional(t.String()),
    request_cookies: t.Optional(t.String()),
    request_headers: t.Optional(t.String()),
    schedule: t.Optional(UUIDSchema),
    service_mesh: t.Optional(t.String()),
    total_results: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    updated_at: t.Optional(TimeSchema),
  },
  { description: 'PerformanceProfile represents the performance profile that needs\nto be saved' },
)

export const PerformanceProfileParametersSchema = t.Object(
  {
    concurrent_request: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'number of concurrent requests',
      }),
    ),
    duration: t.Optional(t.String({ description: 'duration of tests e.g. 30s' })),
    endpoints: t.Optional(
      t.Array(t.String(), { description: 'array of urls of performance results' }),
    ),
    load_generators: t.Optional(t.Array(t.String(), { description: 'array of load generators' })),
    name: t.Optional(t.String({ description: 'name of performance profile' })),
    qps: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'qps in integer' }),
    ),
    service_mesh: t.Optional(t.String({ description: 'service mesh for performance tests' })),
  },
  {
    description:
      'PerformanceProfileParameters structs contains parameters to save a performance profile',
  },
)

export const PerformanceProfilesAPIResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    profiles: t.Optional(t.Array(PerformanceProfileSchema)),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  {
    description:
      'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
  },
)

export const RunnerResultsSchema = t.Object({
  ActualDuration: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  ActualQPS: t.Optional(t.Number({ format: 'double' })),
  DurationHistogram: t.Optional(
    t.Object({
      Avg: t.Optional(t.Number({ format: 'double' })),
      Max: t.Optional(t.Number({ format: 'double' })),
      Min: t.Optional(t.Number({ format: 'double' })),
      Percentiles: t.Optional(
        t.Array(
          t.Object({
            Percentile: t.Optional(t.Number({ format: 'double' })),
            Value: t.Optional(t.Number({ format: 'double' })),
          }),
        ),
      ),
    }),
  ),
  StartTime: t.Optional(t.Date()),
  URL: t.Optional(t.String()),
  'load-generator': t.Optional(t.String()),
})

export const PerformanceResultSchema = t.Object(
  {
    mesh: t.Optional(t.String()),
    meshery_id: t.Optional(UUIDSchema),
    name: t.Optional(t.String()),
    performance_profile: t.Optional(UUIDSchema),
    runner_results: t.Optional(RunnerResultsSchema),
    server_board_config: t.Optional(t.Object({})),
    server_metrics: t.Optional(t.Object({})),
    test_start_time: t.Optional(t.Date()),
    user_id: t.Optional(UUIDSchema),
  },
  { description: 'PerformanceResult represents the result of a performance test' },
)

export const PerformanceResultsAPIResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    results: t.Optional(t.Array(PerformanceResultSchema)),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  {
    description:
      'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
  },
)

export const PerformanceSpecSchema = t.Object(
  {
    ActualQPS: t.Optional(t.Number({ format: 'double' })),
    DetailsURI: t.Optional(t.String()),
    EndTime: t.Optional(t.Date()),
    EnvID: t.Optional(t.String()),
    Latencies: t.Optional(LatenciesMsSchema),
    MeshConfigID: t.Optional(t.String()),
    SMPVersion: t.Optional(t.String()),
    StartTime: t.Optional(t.Date()),
    TestID: t.Optional(t.String()),
  },
  {
    description:
      'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
  },
)

export const PerformanceTestConfigClientProtocolSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const PerformanceTestConfigClientSchema = t.Object({
  body: t.Optional(t.String()),
  connections: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  content_type: t.Optional(t.String()),
  cookies: t.Optional(t.Record(t.String(), t.String())),
  endpoint_urls: t.Optional(t.Array(t.String())),
  headers: t.Optional(t.Record(t.String(), t.String())),
  internal: t.Optional(t.Boolean()),
  load_generator: t.Optional(t.String()),
  protocol: t.Optional(PerformanceTestConfigClientProtocolSchema),
  rps: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PerformanceTestConfigSchema = t.Object({
  clients: t.Optional(
    t.Array(PerformanceTestConfigClientSchema, {
      description: 'Single or distributed load generators',
    }),
  ),
  duration: t.Optional(t.String({ description: 'Length of time the endpoint will be under load' })),
  id: t.Optional(t.String()),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  smp_version: t.Optional(t.String({ description: 'Spec version' })),
})

export const PerformanceTestParametersSchema = t.Object(
  {
    c: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'concurrent request in number',
      }),
    ),
    dur: t.Optional(t.String({ description: 'duration e.g. s for second' })),
    loadGenerator: t.Optional(t.String({ description: 'load generator for performance test' })),
    mesh: t.Optional(t.String({ description: 'service mesh for performance test' })),
    name: t.Optional(t.String({ description: 'name of performance test' })),
    qps: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'qps in number' }),
    ),
    t: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'time in integer e.g. 30',
      }),
    ),
    url: t.Optional(t.String({ description: 'url for test' })),
    uuid: t.Optional(t.String({ format: 'uuid', description: 'test-id of pre-existing test' })),
  },
  { description: 'PerformanceTestParameters contains parameters to run a performance test' },
)

export const PluginConfigArgsSchema = t.Object(
  {
    Description: t.String({ description: 'description' }),
    Name: t.String({ description: 'name' }),
    Settable: t.Array(t.String(), { description: 'settable' }),
    Value: t.Array(t.String(), { description: 'value' }),
  },
  { description: 'PluginConfigArgs plugin config args' },
)

export const PluginEnvSchema = t.Object(
  {
    Description: t.String({ description: 'description' }),
    Name: t.String({ description: 'name' }),
    Settable: t.Array(t.String(), { description: 'settable' }),
    Value: t.String({ description: 'value' }),
  },
  { description: 'PluginEnv plugin env' },
)

export const PluginInterfaceTypeSchema = t.Object(
  {
    Capability: t.String({ description: 'capability' }),
    Prefix: t.String({ description: 'prefix' }),
    Version: t.String({ description: 'version' }),
  },
  { description: 'PluginInterfaceType plugin interface type' },
)

export const PluginConfigInterfaceSchema = t.Object(
  {
    ProtocolScheme: t.Optional(
      t.String({ description: 'Protocol to use for clients connecting to the plugin.' }),
    ),
    Socket: t.String({ description: 'socket' }),
    Types: t.Array(PluginInterfaceTypeSchema, { description: 'types' }),
  },
  { description: 'PluginConfigInterface The interface between Docker and the plugin' },
)

export const PluginDeviceSchema = t.Object(
  {
    Description: t.String({ description: 'description' }),
    Name: t.String({ description: 'name' }),
    Path: t.String({ description: 'path' }),
    Settable: t.Array(t.String(), { description: 'settable' }),
  },
  { description: 'PluginDevice plugin device' },
)

export const PluginConfigLinuxSchema = t.Object(
  {
    AllowAllDevices: t.Boolean({ description: 'allow all devices' }),
    Capabilities: t.Array(t.String(), { description: 'capabilities' }),
    Devices: t.Array(PluginDeviceSchema, { description: 'devices' }),
  },
  { description: 'PluginConfigLinux plugin config linux' },
)

export const PluginMountSchema = t.Object(
  {
    Description: t.String({ description: 'description' }),
    Destination: t.String({ description: 'destination' }),
    Name: t.String({ description: 'name' }),
    Options: t.Array(t.String(), { description: 'options' }),
    Settable: t.Array(t.String(), { description: 'settable' }),
    Source: t.String({ description: 'source' }),
    Type: t.String({ description: 'type' }),
  },
  { description: 'PluginMount plugin mount' },
)

export const PluginConfigNetworkSchema = t.Object(
  { Type: t.String({ description: 'type' }) },
  { description: 'PluginConfigNetwork plugin config network' },
)

export const PluginConfigUserSchema = t.Object(
  {
    GID: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'g ID' }),
    ),
    UID: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'UID' })),
  },
  { description: 'PluginConfigUser plugin config user' },
)

export const PluginConfigRootfsSchema = t.Object(
  {
    diff_ids: t.Optional(t.Array(t.String(), { description: 'diff ids' })),
    type: t.Optional(t.String({ description: 'type' })),
  },
  { description: 'PluginConfigRootfs plugin config rootfs' },
)

export const PluginConfigSchema = t.Object(
  {
    Args: PluginConfigArgsSchema,
    Description: t.String({ description: 'description' }),
    DockerVersion: t.Optional(
      t.String({ description: 'Docker Version used to create the plugin' }),
    ),
    Documentation: t.String({ description: 'documentation' }),
    Entrypoint: t.Array(t.String(), { description: 'entrypoint' }),
    Env: t.Array(PluginEnvSchema, { description: 'env' }),
    Interface: PluginConfigInterfaceSchema,
    IpcHost: t.Boolean({ description: 'ipc host' }),
    Linux: PluginConfigLinuxSchema,
    Mounts: t.Array(PluginMountSchema, { description: 'mounts' }),
    Network: PluginConfigNetworkSchema,
    PidHost: t.Boolean({ description: 'pid host' }),
    PropagatedMount: t.String({ description: 'propagated mount' }),
    User: t.Optional(PluginConfigUserSchema),
    WorkDir: t.String({ description: 'work dir' }),
    rootfs: t.Optional(PluginConfigRootfsSchema),
  },
  { title: 'PluginConfig The config of a plugin.' },
)

export const PluginSettingsSchema = t.Object(
  {
    Args: t.Array(t.String(), { description: 'args' }),
    Devices: t.Array(PluginDeviceSchema, { description: 'devices' }),
    Env: t.Array(t.String(), { description: 'env' }),
    Mounts: t.Array(PluginMountSchema, { description: 'mounts' }),
  },
  { title: 'PluginSettings Settings that can be modified by users.' },
)

export const PluginSchema = t.Object(
  {
    Config: PluginConfigSchema,
    Enabled: t.Boolean({
      description:
        'True if the plugin is running. False if the plugin is not running, only installed.',
    }),
    Id: t.Optional(t.String({ description: 'Id' })),
    Name: t.String({ description: 'name' }),
    PluginReference: t.Optional(
      t.String({ description: 'plugin remote reference used to push/pull the plugin' }),
    ),
    Settings: PluginSettingsSchema,
  },
  { description: 'Plugin A plugin for the Engine API' },
)

export const PortSchema = t.Object(
  {
    IP: t.Optional(
      t.String({ description: "Host IP address that the container's port is mapped to" }),
    ),
    PrivatePort: t.Integer({
      format: 'uint16',
      maximum: 9007199254740991,
      description: 'Port on the container',
    }),
    PublicPort: t.Optional(
      t.Integer({
        format: 'uint16',
        maximum: 9007199254740991,
        description: 'Port exposed on the host',
      }),
    ),
    Type: t.String({ description: 'type' }),
  },
  { description: 'Port An open port on a container' },
)

export const PrometheusSchema = t.Object(
  {
    prometheusURL: t.Optional(t.String()),
    selectedPrometheusBoardsConfigs: t.Optional(t.Array(SelectedGrafanaConfigSchema)),
  },
  { description: 'Prometheus represents the prometheus session config' },
)

export const PreferenceSchema = t.Object(
  {
    anonymousPerfResults: t.Optional(t.Boolean()),
    anonymousUsageStats: t.Optional(t.Boolean()),
    grafana: t.Optional(GrafanaSchema),
    k8sConfig: t.Optional(K8SConfigSchema),
    loadTestPrefs: t.Optional(LoadTestPreferencesSchema),
    meshAdapters: t.Optional(t.Array(AdapterSchema)),
    prometheus: t.Optional(PrometheusSchema),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'Preference represents the data stored in session / local DB' },
)

export const PreferenceParamsSchema = t.Object(
  { anonymousPerfResults: t.Optional(t.Boolean()), anonymousUsageStats: t.Optional(t.Boolean()) },
  { description: 'Parameters to updates Anonymous stats' },
)

export const ProtocolSchema = t.String({
  title: 'Protocol defines network protocols supported for things like container ports.',
})

export const ProviderTypeSchema = t.String({
  description: 'ProviderType - for representing provider types',
})

export const ProviderPropertiesSchema = t.Object(
  {
    capabilities: t.Optional(CapabilitiesSchema),
    extensions: t.Optional(ExtensionsSchema),
    package_url: t.Optional(t.String()),
    package_version: t.Optional(t.String()),
    provider_description: t.Optional(t.Array(t.String())),
    provider_name: t.Optional(t.String()),
    provider_type: t.Optional(ProviderTypeSchema),
    provider_url: t.Optional(t.String()),
  },
  { description: 'ProviderProperties represents the structure of properties that a provider has' },
)

export const ScheduleSchema = t.Object(
  {
    cron_expression: t.Optional(
      t.String({ description: 'CronExpression is the UNIX cron expression (quartz expression)' }),
    ),
    id: t.Optional(UUIDSchema),
  },
  { description: 'Schedule is the struct for representing schedules' },
)

export const SchedulesAPIResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    schedules: t.Optional(t.Array(ScheduleSchema)),
    total_count: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  },
  { description: 'API response model for SchedulesAPI' },
)

export const ServiceExternalTrafficPolicyTypeSchema = t.String({
  description: 'Service External Traffic Policy Type string',
})

export const ServicePortSchema = t.Object(
  {
    appProtocol: t.Optional(
      t.String({
        description:
          'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
      }),
    ),
    nodePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port that will be exposed by this service.',
      }),
    ),
    protocol: t.Optional(ProtocolSchema),
    targetPort: t.Optional(IntOrStringSchema),
  },
  { title: "ServicePort contains information on service's port." },
)

export const ServiceAffinitySchema = t.String({ description: 'Session Affinity Type string' })

export const SessionAffinityConfigSchema = t.Object(
  { clientIP: t.Optional(ClientIPConfigSchema) },
  { title: 'SessionAffinityConfig represents the configurations of session affinity.' },
)

export const ServiceTypeSchema = t.String({
  description: 'Service Type string describes ingress methods for a service',
})

export const ServiceSpecSchema = t.Object(
  {
    clusterIP: t.Optional(
      t.String({
        description:
          'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
      }),
    ),
    externalIPs: t.Optional(
      t.Array(t.String(), {
        description:
          'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
      }),
    ),
    externalName: t.Optional(
      t.String({
        description:
          'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
      }),
    ),
    externalTrafficPolicy: t.Optional(ServiceExternalTrafficPolicyTypeSchema),
    healthCheckNodePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
      }),
    ),
    ipFamily: t.Optional(IPFamilySchema),
    loadBalancerIP: t.Optional(
      t.String({
        description:
          'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
      }),
    ),
    loadBalancerSourceRanges: t.Optional(
      t.Array(t.String(), {
        description:
          'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
      }),
    ),
    ports: t.Optional(
      t.Array(ServicePortSchema, {
        description:
          'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
      }),
    ),
    publishNotReadyAddresses: t.Optional(
      t.Boolean({
        description:
          "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
      }),
    ),
    selector: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
      }),
    ),
    sessionAffinity: t.Optional(ServiceAffinitySchema),
    sessionAffinityConfig: t.Optional(SessionAffinityConfigSchema),
    topologyKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
      }),
    ),
    type: t.Optional(ServiceTypeSchema),
  },
  { title: 'ServiceSpec describes the attributes that a user creates on a service.' },
)

export const ServiceStatusSchema = t.Object(
  { loadBalancer: t.Optional(LoadBalancerStatusSchema) },
  { title: 'ServiceStatus represents the current status of a service.' },
)

export const ServiceSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
      }),
    ),
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    clusterName: t.Optional(
      t.String({
        description:
          'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
      }),
    ),
    creationTimestamp: t.Optional(TimeSchema),
    deletionGracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      }),
    ),
    deletionTimestamp: t.Optional(TimeSchema),
    finalizers: t.Optional(
      t.Array(t.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
      }),
    ),
    generateName: t.Optional(
      t.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
      }),
    ),
    generation: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
      }),
    ),
    managedFields: t.Optional(
      t.Array(ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
      }),
    ),
    ownerReferences: t.Optional(
      t.Array(OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      }),
    ),
    selfLink: t.Optional(
      t.String({
        description:
          'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
      }),
    ),
    spec: t.Optional(ServiceSpecSchema),
    status: t.Optional(ServiceStatusSchema),
    uid: t.Optional(UIDSchema),
  },
  {
    description:
      'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
  },
)

export const ServiceUpdateResponseSchema = t.Object(
  { Warnings: t.Optional(t.Array(t.String(), { description: 'Optional warning messages' })) },
  { description: 'ServiceUpdateResponse service update response' },
)

export const VersionSchema = t.Object(
  {
    build: t.Optional(t.String()),
    commitsha: t.Optional(t.String()),
    latest: t.Optional(t.String()),
    outdated: t.Optional(t.Boolean()),
    release_channel: t.Optional(t.String()),
  },
  { title: 'Version defines the Json payload structure for version api\\' },
)

export const VolumeUsageDataSchema = t.Object(
  {
    RefCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
    }),
    Size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
    }),
  },
  {
    description:
      'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
  },
)

export const VolumeSchema = t.Object(
  {
    CreatedAt: t.Optional(t.String({ description: 'Date/Time the volume was created.' })),
    Driver: t.String({ description: 'Name of the volume driver used by the volume.' }),
    Labels: t.Record(t.String(), t.String(), { description: 'User-defined key/value metadata.' }),
    Mountpoint: t.String({ description: 'Mount path of the volume on the host.' }),
    Name: t.String({ description: 'Name of the volume.' }),
    Options: t.Record(t.String(), t.String(), {
      description: 'The driver specific options used when creating the volume.',
    }),
    Scope: t.String({
      description:
        'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
    }),
    Status: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
      }),
    ),
    UsageData: t.Optional(VolumeUsageDataSchema),
  },
  { description: 'Volume volume' },
)

export const VolumeCreateBodySchema = t.Object(
  {
    Driver: t.String({ description: 'Name of the volume driver to use.' }),
    DriverOpts: t.Record(t.String(), t.String(), {
      description:
        'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
    }),
    Labels: t.Record(t.String(), t.String(), { description: 'User-defined key/value metadata.' }),
    Name: t.String({
      description: "The new volume's name. If not specified, Docker generates a name.",
    }),
  },
  { description: 'VolumeCreateBody Volume configuration' },
)

export const VolumeListOKBodySchema = t.Object(
  {
    Volumes: t.Array(VolumeSchema, { description: 'List of volumes' }),
    Warnings: t.Array(t.String(), {
      description: 'Warnings that occurred when fetching the list of volumes',
    }),
  },
  { description: 'VolumeListOKBody Volume list response' },
)
