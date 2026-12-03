import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OpCategorySchema = z.int32()

export type OpCategory = z.infer<typeof OpCategorySchema>

export const SupportedOperationSchema = z.object({
  category: OpCategorySchema.exactOptional(),
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type SupportedOperation = z.infer<typeof SupportedOperationSchema>

export const AdapterSchema = z
  .object({
    adapter_location: z.string().exactOptional(),
    git_commit_sha: z.string().exactOptional(),
    name: z.string().exactOptional(),
    ops: z.array(SupportedOperationSchema).exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'Adapter represents an adapter in Meshery' })

export type Adapter = z.infer<typeof AdapterSchema>

export const AlertEvaluatorSchema = z.object({
  params: z.array(z.number()).exactOptional(),
  type: z.string().exactOptional(),
})

export type AlertEvaluator = z.infer<typeof AlertEvaluatorSchema>

export const AlertOperatorSchema = z.object({ type: z.string().exactOptional() })

export type AlertOperator = z.infer<typeof AlertOperatorSchema>

export const AlertQuerySchema = z.object({ params: z.array(z.string()).exactOptional() })

export type AlertQuery = z.infer<typeof AlertQuerySchema>

export const AlertReducerSchema = z.object({
  params: z.array(z.string()).exactOptional(),
  type: z.string().exactOptional(),
})

export type AlertReducer = z.infer<typeof AlertReducerSchema>

export const AlertConditionSchema = z.object({
  evaluator: AlertEvaluatorSchema.exactOptional(),
  operator: AlertOperatorSchema.exactOptional(),
  query: AlertQuerySchema.exactOptional(),
  reducer: AlertReducerSchema.exactOptional(),
  type: z.string().exactOptional(),
})

export type AlertCondition = z.infer<typeof AlertConditionSchema>

export const AlertNotificationSchema = z
  .object({
    disableResolveMessage: z.boolean().exactOptional(),
    frequency: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isDefault: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    sendReminder: z.boolean().exactOptional(),
    settings: z.object({}).exactOptional(),
    type: z.string().exactOptional(),
    uid: z.string().exactOptional(),
  })
  .meta({
    description:
      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
  })

export type AlertNotification = z.infer<typeof AlertNotificationSchema>

export const AlertSchema = z.object({
  alertRuleTags: z.record(z.string(), z.string()).exactOptional(),
  conditions: z.array(AlertConditionSchema).exactOptional(),
  executionErrorState: z.string().exactOptional(),
  for: z.string().exactOptional(),
  frequency: z.string().exactOptional(),
  handler: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  message: z.string().exactOptional(),
  name: z.string().exactOptional(),
  noDataState: z.string().exactOptional(),
  notifications: z.array(AlertNotificationSchema).exactOptional(),
})

export type Alert = z.infer<typeof AlertSchema>

export const UUIDSchema = z.array(z.int())

export type UUID = z.infer<typeof UUIDSchema>

export const MapSchema = z
  .record(z.string(), z.object({}))
  .meta({
    description:
      'It implements native SQL driver interfaces and hence can\nbe used for SQL json or jsonb types as a drop in replacement\nof golang native maps',
  })

export type Map = z.infer<typeof MapSchema>

export const MesheryApplicationSchema = z
  .object({
    application_file: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: UUIDSchema.exactOptional(),
    location: MapSchema.exactOptional(),
    name: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      })
      .exactOptional(),
  })
  .meta({ description: 'MesheryApplication represents the applications that needs to be saved' })

export type MesheryApplication = z.infer<typeof MesheryApplicationSchema>

export const ApplicationsAPIResponseSchema = z
  .object({
    applications: z.array(MesheryApplicationSchema).exactOptional(),
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({
    description:
      'ApplicationsAPIResponse response retruned by patternfile endpoint on meshery server',
  })

export type ApplicationsAPIResponse = z.infer<typeof ApplicationsAPIResponseSchema>

export const AuthenticateOKBodySchema = z
  .object({
    IdentityToken: z
      .string()
      .meta({
        description: 'An opaque token used to authenticate a user after a successful login',
      }),
    Status: z.string().meta({ description: 'The status of the authentication' }),
  })
  .meta({ description: 'AuthenticateOKBody authenticate o k body' })

export type AuthenticateOKBody = z.infer<typeof AuthenticateOKBodySchema>

export const FloatStringSchema = z.object({
  Valid: z.boolean().exactOptional(),
  Value: z.number().exactOptional(),
})

export type FloatString = z.infer<typeof FloatStringSchema>

export const AxisSchema = z
  .object({
    decimals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    format: z.string().exactOptional(),
    label: z.string().exactOptional(),
    logBase: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    max: FloatStringSchema.exactOptional(),
    min: FloatStringSchema.exactOptional(),
    show: z.boolean().exactOptional(),
  })
  .meta({ description: 'for a graph panel' })

export type Axis = z.infer<typeof AxisSchema>

export const BoolStringSchema = z.object({
  Flag: z.boolean().exactOptional(),
  Value: z.string().exactOptional(),
})

export type BoolString = z.infer<typeof BoolStringSchema>

export const FeatureSchema = z
  .string()
  .meta({ description: 'Feature is a type to store the features of the provider' })

export type Feature = z.infer<typeof FeatureSchema>

export const CapabilitySchema = z
  .object({ endpoint: z.string().exactOptional(), feature: FeatureSchema.exactOptional() })
  .meta({
    description: 'Capability is a capability of Provider indicating whether a feature is present',
  })

export type Capability = z.infer<typeof CapabilitySchema>

export const CapabilitiesSchema = z
  .array(CapabilitySchema)
  .meta({ description: 'Capabilities is the collection of capability' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ClientIPConfigSchema = z.object({
  timeoutSeconds: z
    .int32()
    .meta({
      description:
        'timeoutSeconds specifies the seconds of ClientIP type session sticky time.\nThe value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP".\nDefault value is 10800(for 3 hours).\n+optional',
    })
    .exactOptional(),
})

export type ClientIPConfig = z.infer<typeof ClientIPConfigSchema>

export const ColumnSchema = z
  .object({ text: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'for a table' })

export type Column = z.infer<typeof ColumnSchema>

export const ValueMapSchema = z
  .object({
    op: z.string().exactOptional(),
    text: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ description: 'for a stat' })

export type ValueMap = z.infer<typeof ValueMapSchema>

export const ColumnStyleSchema = z
  .object({
    alias: z.string().exactOptional(),
    colorMode: z.string().exactOptional(),
    colors: z.array(z.string()).exactOptional(),
    dateFormat: z.string().exactOptional(),
    decimals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    link: z.boolean().exactOptional(),
    linkTargetBlank: z.boolean().exactOptional(),
    linkTooltip: z.string().exactOptional(),
    linkUrl: z.string().exactOptional(),
    mappingType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pattern: z.string().exactOptional(),
    thresholds: z.array(z.string()).exactOptional(),
    type: z.string().exactOptional(),
    unit: z.string().exactOptional(),
    valueMaps: z.array(ValueMapSchema).exactOptional(),
  })
  .meta({ description: 'for a table' })

export type ColumnStyle = z.infer<typeof ColumnStyleSchema>

export const ContainerChangeResponseItemSchema = z
  .object({
    Kind: z.int().meta({ description: 'Kind of change' }),
    Path: z.string().meta({ description: 'Path to file that has changed' }),
  })
  .meta({
    description:
      'ContainerChangeResponseItem change item in response to ContainerChanges operation',
  })

export type ContainerChangeResponseItem = z.infer<typeof ContainerChangeResponseItemSchema>

export const ContainerCreateCreatedBodySchema = z
  .object({
    Id: z.string().meta({ description: 'The ID of the created container' }),
    Warnings: z
      .array(z.string())
      .meta({ description: 'Warnings encountered when creating the container' }),
  })
  .meta({ description: 'ContainerCreateCreatedBody OK response to ContainerCreate operation' })

export type ContainerCreateCreatedBody = z.infer<typeof ContainerCreateCreatedBodySchema>

export const ContainerTopOKBodySchema = z
  .object({
    Processes: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Each process running in the container, where each is process is an array of values corresponding to the titles',
      }),
    Titles: z.array(z.string()).meta({ description: 'The ps column titles' }),
  })
  .meta({ description: 'ContainerTopOKBody OK response to ContainerTop operation' })

export type ContainerTopOKBody = z.infer<typeof ContainerTopOKBodySchema>

export const ContainerUpdateOKBodySchema = z
  .object({ Warnings: z.array(z.string()).meta({ description: 'warnings' }) })
  .meta({ description: 'ContainerUpdateOKBody OK response to ContainerUpdate operation' })

export type ContainerUpdateOKBody = z.infer<typeof ContainerUpdateOKBodySchema>

export const ContainerWaitOKBodyErrorSchema = z
  .object({ Message: z.string().meta({ description: 'Details of an error' }).exactOptional() })
  .meta({ description: 'ContainerWaitOKBodyError container waiting error, if any' })

export type ContainerWaitOKBodyError = z.infer<typeof ContainerWaitOKBodyErrorSchema>

export const ContainerWaitOKBodySchema = z
  .object({
    Error: ContainerWaitOKBodyErrorSchema,
    StatusCode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Exit code of the container' }),
  })
  .meta({ description: 'ContainerWaitOKBody OK response to ContainerWait operation' })

export type ContainerWaitOKBody = z.infer<typeof ContainerWaitOKBodySchema>

export const ErrorResponseSchema = z.object({
  message: z.string().meta({ description: 'The error message.' }),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GraphQLExtensionSchema = z
  .object({ component: z.string().exactOptional(), path: z.string().exactOptional() })
  .meta({
    description: 'GraphQLExtension describes the graphql server extension point in the backend',
  })

export type GraphQLExtension = z.infer<typeof GraphQLExtensionSchema>

export const GraphQLExtensionsSchema = z
  .array(GraphQLExtensionSchema)
  .meta({ description: 'GraphQLExtensions is a collection of GraphQLExtension endpoints' })

export type GraphQLExtensions = z.infer<typeof GraphQLExtensionsSchema>

export const HrefSchema = z
  .object({ external: z.boolean().exactOptional(), uri: z.string().exactOptional() })
  .meta({ description: 'Href describes a link along with its type' })

export type Href = z.infer<typeof HrefSchema>

type NavigatorExtensionsType = z.infer<typeof NavigatorExtensionSchema>[]

export const NavigatorExtensionsSchema: z.ZodType<NavigatorExtensionsType> = z
  .array(z.lazy(() => NavigatorExtensionSchema))
  .meta({ description: 'NavigatorExtensions is a collection of NavigatorExtension' })

export type NavigatorExtensions = z.infer<typeof NavigatorExtensionsSchema>

type NavigatorExtensionType = {
  children?: z.infer<typeof NavigatorExtensionsSchema>
  component?: string
  href?: z.infer<typeof HrefSchema>
  icon?: string
  link?: boolean
  show?: boolean
  title?: string
}

export const NavigatorExtensionSchema: z.ZodType<NavigatorExtensionType> = z
  .object({
    children: z.lazy(() => NavigatorExtensionsSchema).exactOptional(),
    component: z.string().exactOptional(),
    href: HrefSchema.exactOptional(),
    icon: z.string().exactOptional(),
    link: z.boolean().exactOptional(),
    show: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'NavigatorExtension describes the Navigator extension point in the UI' })

export type NavigatorExtension = z.infer<typeof NavigatorExtensionSchema>

export const UserPrefsExtensionSchema = z
  .object({ component: z.string().exactOptional() })
  .meta({
    description: 'UserPrefsExtension describes the user preference extension point in the UI',
  })

export type UserPrefsExtension = z.infer<typeof UserPrefsExtensionSchema>

export const UserPrefsExtensionsSchema = z
  .array(UserPrefsExtensionSchema)
  .meta({ description: 'UserPrefsExtensions is a collection of UserPrefsExtension' })

export type UserPrefsExtensions = z.infer<typeof UserPrefsExtensionsSchema>

export const ExtensionsSchema = z
  .object({
    graphql: GraphQLExtensionsSchema.exactOptional(),
    navigator: NavigatorExtensionsSchema.exactOptional(),
    user_prefs: UserPrefsExtensionsSchema.exactOptional(),
  })
  .meta({ description: 'Extensions defines the UI extension points' })

export type Extensions = z.infer<typeof ExtensionsSchema>

export const FieldConfigSchema = z.object({
  defaults: z
    .object({
      threshold: z
        .object({
          mode: z.string().exactOptional(),
          steps: z
            .array(
              z.object({ color: z.string().exactOptional(), value: z.string().exactOptional() }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      unit: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type FieldConfig = z.infer<typeof FieldConfigSchema>

export const FieldsV1Schema = z
  .object({})
  .meta({
    description:
      "Each key is either a '.' representing the field itself, and will always map to an empty set,\nor a string representing a sub-field or item. The string will follow one of these four formats:\n'f:<name>', where <name> is the name of a field in a struct, or key in a map\n'v:<value>', where <value> is the exact json formatted value of a list item\n'i:<index>', where <index> is position of a item in a list\n'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values\nIf a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  })

export type FieldsV1 = z.infer<typeof FieldsV1Schema>

export const MesheryFilterSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    filter_file: z.string().exactOptional(),
    id: UUIDSchema.exactOptional(),
    location: MapSchema.exactOptional(),
    name: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      })
      .exactOptional(),
  })
  .meta({ description: 'MesheryFilter represents the filters that needs to be saved' })

export type MesheryFilter = z.infer<typeof MesheryFilterSchema>

export const FiltersAPIResponseSchema = z
  .object({
    filters: z.array(MesheryFilterSchema).exactOptional(),
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({
    description: 'FiltersAPIResponse response retruned by filterfile endpoint on meshery server',
  })

export type FiltersAPIResponse = z.infer<typeof FiltersAPIResponseSchema>

export const GaugeSchema = z
  .object({
    maxValue: z.float32().exactOptional(),
    minValue: z.float32().exactOptional(),
    show: z.boolean().exactOptional(),
    thresholdLabels: z.boolean().exactOptional(),
    thresholdMarkers: z.boolean().exactOptional(),
  })
  .meta({ description: 'for a stat' })

export type Gauge = z.infer<typeof GaugeSchema>

export const LegendSchema = z
  .object({
    alignAsTable: z.boolean().exactOptional(),
    avg: z.boolean().exactOptional(),
    current: z.boolean().exactOptional(),
    hideEmpty: z.boolean().exactOptional(),
    hideZero: z.boolean().exactOptional(),
    max: z.boolean().exactOptional(),
    min: z.boolean().exactOptional(),
    rightSide: z.boolean().exactOptional(),
    show: z.boolean().exactOptional(),
    sideWidth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    total: z.boolean().exactOptional(),
    values: z.boolean().exactOptional(),
  })
  .meta({ description: 'for a graph panel' })

export type Legend = z.infer<typeof LegendSchema>

export const LinkSchema = z.object({
  asDropdown: z.boolean().exactOptional(),
  dashUri: z.string().exactOptional(),
  dashboard: z.string().exactOptional(),
  icon: z.string().exactOptional(),
  includeVars: z.boolean().exactOptional(),
  keepTime: z.boolean().exactOptional(),
  params: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  targetBlank: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
  tooltip: z.string().exactOptional(),
  type: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const MapTypeSchema = z.object({
  name: z.string().exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type MapType = z.infer<typeof MapTypeSchema>

export const IntStringSchema = z.object({
  Valid: z.boolean().exactOptional(),
  Value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IntString = z.infer<typeof IntStringSchema>

export const OptionsSchema = z.object({
  colorMode: z.string().exactOptional(),
  content: z.string().exactOptional(),
  displayMode: z.string().exactOptional(),
  graphMode: z.string().exactOptional(),
  justifyMode: z.string().exactOptional(),
  mode: z.string().exactOptional(),
  orientation: z.string().exactOptional(),
  reduceOptions: z
    .object({
      calcs: z.array(z.string()).exactOptional(),
      fields: z.string().exactOptional(),
      values: z.boolean().exactOptional(),
    })
    .exactOptional(),
  textMode: z.string().exactOptional(),
})

export type Options = z.infer<typeof OptionsSchema>

export const RangeMapSchema = z.object({
  from: z.string().exactOptional(),
  text: z.string().exactOptional(),
  to: z.string().exactOptional(),
})

export type RangeMap = z.infer<typeof RangeMapSchema>

export const SeriesOverrideSchema = z
  .object({
    alias: z.string().exactOptional(),
    bars: z.boolean().exactOptional(),
    color: z.string().exactOptional(),
    dashes: z.boolean().exactOptional(),
    fill: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fillBelowTo: z.string().exactOptional(),
    legend: z.boolean().exactOptional(),
    lines: z.boolean().exactOptional(),
    linewidth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nullPointMode: z.string().exactOptional(),
    stack: BoolStringSchema.exactOptional(),
    transform: z.string().exactOptional(),
    yaxis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    zindex: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'for a graph panel' })

export type SeriesOverride = z.infer<typeof SeriesOverrideSchema>

export const SortSchema = z
  .object({
    col: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    desc: z.boolean().exactOptional(),
  })
  .meta({ description: 'for a graph panel' })

export type Sort = z.infer<typeof SortSchema>

export const SparkLineSchema = z
  .object({
    fillColor: z.string().exactOptional(),
    full: z.boolean().exactOptional(),
    lineColor: z.string().exactOptional(),
    show: z.boolean().exactOptional(),
    ymax: z.number().exactOptional(),
    ymin: z.number().exactOptional(),
  })
  .meta({ description: 'for a stat' })

export type SparkLine = z.infer<typeof SparkLineSchema>

export const StackdriverAlignOptionSchema = z
  .object({
    label: z.string().exactOptional(),
    metricKinds: z.array(z.string()).exactOptional(),
    text: z.string().exactOptional(),
    value: z.string().exactOptional(),
    valueTypes: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
  })

export type StackdriverAlignOption = z.infer<typeof StackdriverAlignOptionSchema>

export const StackdriverAlignOptionsSchema = z
  .object({
    expanded: z.boolean().exactOptional(),
    label: z.string().exactOptional(),
    options: z.array(StackdriverAlignOptionSchema).exactOptional(),
  })
  .meta({
    description:
      'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
  })

export type StackdriverAlignOptions = z.infer<typeof StackdriverAlignOptionsSchema>

export const TargetSchema = z
  .object({
    alias: z.string().exactOptional(),
    aliasBy: z.string().exactOptional(),
    alignOptions: z.array(StackdriverAlignOptionsSchema).exactOptional(),
    alignmentPeriod: z.string().exactOptional(),
    bucketAggs: z
      .array(
        z.object({
          field: z.string().exactOptional(),
          id: z.string().exactOptional(),
          settings: z
            .object({
              interval: z.string().exactOptional(),
              min_doc_count: z.object({}).exactOptional(),
              order: z.string().exactOptional(),
              orderBy: z.string().exactOptional(),
              size: z.string().exactOptional(),
            })
            .exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    crossSeriesReducer: z.string().exactOptional(),
    datasource: z.string().exactOptional(),
    dimensions: z.record(z.string(), z.string()).exactOptional(),
    dsType: z.string().meta({ description: 'For Elasticsearch' }).exactOptional(),
    expr: z.string().meta({ description: 'For Prometheus' }).exactOptional(),
    filters: z.array(z.string()).exactOptional(),
    format: z.string().exactOptional(),
    group: z
      .array(
        z.object({ params: z.array(z.string()).exactOptional(), type: z.string().exactOptional() }),
      )
      .exactOptional(),
    groupBys: z.array(z.string()).exactOptional(),
    hide: z.boolean().exactOptional(),
    instant: z.boolean().exactOptional(),
    interval: z.string().exactOptional(),
    intervalFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    legendFormat: z.string().exactOptional(),
    measurement: z.string().meta({ description: 'For InfluxDB' }).exactOptional(),
    metricColumn: z.string().exactOptional(),
    metricKind: z.string().exactOptional(),
    metricName: z.string().exactOptional(),
    metricType: z.string().exactOptional(),
    metrics: z
      .array(
        z.object({
          field: z.string().exactOptional(),
          id: z.string().exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    namespace: z.string().meta({ description: 'For CloudWatch' }).exactOptional(),
    perSeriesAligner: z.string().exactOptional(),
    period: z.string().exactOptional(),
    projectName: z
      .string()
      .meta({
        description:
          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
      })
      .exactOptional(),
    query: z.string().exactOptional(),
    rawQuery: z.boolean().exactOptional(),
    rawSql: z.string().exactOptional(),
    refId: z.string().exactOptional(),
    region: z.string().exactOptional(),
    select: z
      .array(
        z.array(
          z.object({
            params: z.array(z.string()).exactOptional(),
            type: z.string().exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    statistics: z.array(z.string()).exactOptional(),
    step: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    table: z.string().meta({ description: 'For PostgreSQL' }).exactOptional(),
    target: z.string().meta({ description: 'For Graphite' }).exactOptional(),
    timeColumn: z.string().exactOptional(),
    timeField: z.string().exactOptional(),
    valueType: z.string().exactOptional(),
    where: z
      .array(
        z.object({
          datatype: z.string().exactOptional(),
          name: z.string().exactOptional(),
          params: z.array(z.string()).exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'for an any panel' })

export type Target = z.infer<typeof TargetSchema>

export const ThresholdSchema = z.object({
  colorMode: z.string().meta({ description: 'critical, warning, ok, custom' }).exactOptional(),
  fill: z.boolean().exactOptional(),
  fillColor: z
    .string()
    .meta({ description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")' })
    .exactOptional(),
  line: z.boolean().exactOptional(),
  lineColor: z
    .string()
    .meta({ description: 'hexadecimal color (e.g. #629e51, only when ColorMode is "custom")' })
    .exactOptional(),
  op: z.string().meta({ description: 'gt or lt' }).exactOptional(),
  value: z
    .float32()
    .meta({
      description: 'the alert threshold value, we do not omitempty, since 0 is a valid\nthreshold',
    })
    .exactOptional(),
  yaxis: z.string().meta({ description: 'left or right' }).exactOptional(),
})

export type Threshold = z.infer<typeof ThresholdSchema>

export const TooltipSchema = z.object({
  msResolution: z.boolean().exactOptional(),
  shared: z.boolean().exactOptional(),
  sort: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value_type: z.string().exactOptional(),
})

export type Tooltip = z.infer<typeof TooltipSchema>

type PanelType = {
  alert?: z.infer<typeof AlertSchema>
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
  colors?: string[]
  columns?: z.infer<typeof ColumnSchema>[]
  content?: string
  dashLength?: number
  dashboardTags?: string[]
  dashes?: boolean
  dataFormat?: string
  datasource?: string
  decimals?: number
  description?: string
  editable?: boolean
  error?: boolean
  fieldConfig?: z.infer<typeof FieldConfigSchema>
  fill?: number
  folderId?: number
  format?: string
  gauge?: z.infer<typeof GaugeSchema>
  gridPos?: { h?: number; w?: number; x?: number; y?: number }
  headings?: boolean
  height?: { [key: string]: unknown }
  hideTimeOverride?: boolean
  hideZeroBuckets?: boolean
  highlightCards?: boolean
  id?: number
  isNew?: boolean
  leftYAxisLabel?: string
  legend?: z.infer<typeof LegendSchema>
  limit?: number
  lines?: boolean
  linewidth?: number
  links?: z.infer<typeof LinkSchema>[]
  mappingType?: number
  mappingTypes?: z.infer<typeof MapTypeSchema>[]
  maxDataPoints?: z.infer<typeof IntStringSchema>
  minSpan?: number
  mode?: string
  nameFilter?: string
  nullPointMode?: string
  onlyAlertsOnDashboard?: boolean
  options?: z.infer<typeof OptionsSchema>
  pageSize?: number
  panels?: PanelType[]
  percentage?: boolean
  pointradius?: number
  points?: boolean
  postfix?: string
  postfixFontSize?: string
  prefix?: string
  prefixFontSize?: string
  query?: string
  rangeMaps?: z.infer<typeof RangeMapSchema>[]
  recent?: boolean
  renderer?: string
  repeat?: string
  repeatPanelId?: number
  reverseYBuckets?: boolean
  rightYAxisLabel?: string
  scopedVars?: { [key: string]: { selected?: boolean; text?: string; value?: string } }
  scroll?: boolean
  search?: boolean
  seriesOverrides?: z.infer<typeof SeriesOverrideSchema>[]
  show?: string
  showHeader?: boolean
  sort?: z.infer<typeof SortSchema>
  sortOrder?: number
  spaceLength?: number
  span?: number
  sparkline?: z.infer<typeof SparkLineSchema>
  stack?: boolean
  starred?: boolean
  stateFilter?: string[]
  steppedLine?: boolean
  styles?: z.infer<typeof ColumnStyleSchema>[]
  tags?: string[]
  targets?: z.infer<typeof TargetSchema>[]
  thresholds?: string
  timeFrom?: string
  timeShift?: string
  title?: string
  tooltip?: z.infer<typeof TooltipSchema>
  tooltipDecimals?: number
  transform?: string
  transparent?: boolean
  type?: string
  valueFontSize?: string
  valueMaps?: z.infer<typeof ValueMapSchema>[]
  valueName?: string
  'x-axis'?: boolean
  xAxis?: { show?: boolean }
  xBucketNumber?: number
  xBucketSize?: string
  xaxis?: z.infer<typeof AxisSchema>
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
  y_formats?: string[]
  yaxes?: z.infer<typeof AxisSchema>[]
}

export const PanelSchema: z.ZodType<PanelType> = z.object({
  alert: AlertSchema.exactOptional(),
  aliasColors: z.object({}).exactOptional(),
  bars: z.boolean().exactOptional(),
  cards: z
    .object({ cardPadding: z.number().exactOptional(), cardRound: z.number().exactOptional() })
    .exactOptional(),
  collapsed: z.boolean().exactOptional(),
  color: z
    .object({
      cardColor: z.string().exactOptional(),
      colorScale: z.string().exactOptional(),
      colorScheme: z.string().exactOptional(),
      exponent: z.number().exactOptional(),
      max: z.number().exactOptional(),
      min: z.number().exactOptional(),
      mode: z.string().exactOptional(),
    })
    .exactOptional(),
  colorBackground: z.boolean().exactOptional(),
  colorValue: z.boolean().exactOptional(),
  colors: z.array(z.string()).exactOptional(),
  columns: z.array(ColumnSchema).exactOptional(),
  content: z.string().exactOptional(),
  dashLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  dashboardTags: z.array(z.string()).exactOptional(),
  dashes: z.boolean().exactOptional(),
  dataFormat: z.string().exactOptional(),
  datasource: z.string().exactOptional(),
  decimals: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
  editable: z.boolean().exactOptional(),
  error: z.boolean().exactOptional(),
  fieldConfig: FieldConfigSchema.exactOptional(),
  fill: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  folderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  format: z.string().exactOptional(),
  gauge: GaugeSchema.exactOptional(),
  gridPos: z
    .object({
      h: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      w: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      x: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      y: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  headings: z.boolean().exactOptional(),
  height: z.object({}).exactOptional(),
  hideTimeOverride: z.boolean().exactOptional(),
  hideZeroBuckets: z.boolean().exactOptional(),
  highlightCards: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  isNew: z.boolean().exactOptional(),
  leftYAxisLabel: z.string().exactOptional(),
  legend: LegendSchema.exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lines: z.boolean().exactOptional(),
  linewidth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  links: z.array(LinkSchema).exactOptional(),
  mappingType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  mappingTypes: z.array(MapTypeSchema).exactOptional(),
  maxDataPoints: IntStringSchema.exactOptional(),
  minSpan: z.float32().exactOptional(),
  mode: z.string().exactOptional(),
  nameFilter: z.string().exactOptional(),
  nullPointMode: z.string().exactOptional(),
  onlyAlertsOnDashboard: z.boolean().exactOptional(),
  options: OptionsSchema.exactOptional(),
  pageSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  panels: z.array(z.lazy(() => PanelSchema)).exactOptional(),
  percentage: z.boolean().exactOptional(),
  pointradius: z.float32().exactOptional(),
  points: z.boolean().exactOptional(),
  postfix: z.string().exactOptional(),
  postfixFontSize: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
  prefixFontSize: z.string().exactOptional(),
  query: z.string().exactOptional(),
  rangeMaps: z.array(RangeMapSchema).exactOptional(),
  recent: z.boolean().exactOptional(),
  renderer: z.string().exactOptional(),
  repeat: z.string().exactOptional(),
  repeatPanelId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'RepeatIteration *int64   `json:"repeatIteration,omitempty"`' })
    .exactOptional(),
  reverseYBuckets: z.boolean().exactOptional(),
  rightYAxisLabel: z.string().exactOptional(),
  scopedVars: z
    .record(
      z.string(),
      z.object({
        selected: z.boolean().exactOptional(),
        text: z.string().exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  scroll: z.boolean().exactOptional(),
  search: z.boolean().exactOptional(),
  seriesOverrides: z.array(SeriesOverrideSchema).exactOptional(),
  show: z.string().exactOptional(),
  showHeader: z.boolean().exactOptional(),
  sort: SortSchema.exactOptional(),
  sortOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  spaceLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  span: z.float32().exactOptional(),
  sparkline: SparkLineSchema.exactOptional(),
  stack: z.boolean().exactOptional(),
  starred: z.boolean().exactOptional(),
  stateFilter: z.array(z.string()).exactOptional(),
  steppedLine: z.boolean().exactOptional(),
  styles: z.array(ColumnStyleSchema).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  targets: z.array(TargetSchema).exactOptional(),
  thresholds: z.string().exactOptional(),
  timeFrom: z.string().exactOptional(),
  timeShift: z.string().exactOptional(),
  title: z.string().exactOptional(),
  tooltip: TooltipSchema.exactOptional(),
  tooltipDecimals: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  transform: z.string().exactOptional(),
  transparent: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  valueFontSize: z.string().exactOptional(),
  valueMaps: z.array(ValueMapSchema).exactOptional(),
  valueName: z.string().exactOptional(),
  'x-axis': z.boolean().exactOptional(),
  xAxis: z.object({ show: z.boolean().exactOptional() }).exactOptional(),
  xBucketNumber: z.number().exactOptional(),
  xBucketSize: z.string().exactOptional(),
  xaxis: AxisSchema.exactOptional(),
  'y-axis': z.boolean().exactOptional(),
  yAxis: z
    .object({
      decimals: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      format: z.string().exactOptional(),
      logBase: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      max: z.string().exactOptional(),
      min: z.string().exactOptional(),
      show: z.boolean().exactOptional(),
      splitFactor: z.number().exactOptional(),
    })
    .exactOptional(),
  yBucketBound: z.string().exactOptional(),
  yBucketNumber: z.number().exactOptional(),
  yBucketSize: z.number().exactOptional(),
  y_formats: z.array(z.string()).exactOptional(),
  yaxes: z.array(AxisSchema).exactOptional(),
})

export type Panel = z.infer<typeof PanelSchema>

export const GrafanaDataSourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'GrafanaDataSource represents a Grafana datasource like Prometheus' })

export type GrafanaDataSource = z.infer<typeof GrafanaDataSourceSchema>

export const GrafanaTemplateVarsSchema = z
  .object({
    datasource: GrafanaDataSourceSchema.exactOptional(),
    hide: z.int().exactOptional(),
    name: z.string().exactOptional(),
    query: z.string().exactOptional(),
    value: z.object({}).exactOptional(),
  })
  .meta({ description: 'GrafanaTemplateVars represents template variables in a bboard' })

export type GrafanaTemplateVars = z.infer<typeof GrafanaTemplateVarsSchema>

export const GrafanaBoardSchema = z
  .object({
    org_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    panels: z.array(PanelSchema).exactOptional(),
    slug: z.string().exactOptional(),
    template_vars: z.array(GrafanaTemplateVarsSchema).exactOptional(),
    title: z.string().exactOptional(),
    uid: z.string().exactOptional(),
    uri: z.string().exactOptional(),
  })
  .meta({ description: 'GrafanaBoard represents a Grafana board' })

export type GrafanaBoard = z.infer<typeof GrafanaBoardSchema>

export const SelectedGrafanaConfigSchema = z
  .object({
    board: GrafanaBoardSchema.exactOptional(),
    panels: z.array(PanelSchema).exactOptional(),
    templateVars: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
  })

export type SelectedGrafanaConfig = z.infer<typeof SelectedGrafanaConfigSchema>

export const GrafanaSchema = z
  .object({
    grafanaAPIKey: z.string().exactOptional(),
    grafanaURL: z.string().exactOptional(),
    selectedBoardsConfigs: z
      .array(SelectedGrafanaConfigSchema)
      .meta({
        description: 'GrafanaBoardSearch string          `json:"grafanaBoardSearch,omitempty"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Grafana represents the Grafana session config' })

export type Grafana = z.infer<typeof GrafanaSchema>

export const GrafanaConfigParamsSchema = z
  .object({ grafanaAPIKey: z.string().exactOptional(), grafanaURL: z.string().exactOptional() })
  .meta({ description: 'Parameters to save Grafana configuration' })

export type GrafanaConfigParams = z.infer<typeof GrafanaConfigParamsSchema>

export const GraphDriverDataSchema = z.object({
  Data: z.record(z.string(), z.string()).meta({ description: 'data' }),
  Name: z.string().meta({ description: 'name' }),
})

export type GraphDriverData = z.infer<typeof GraphDriverDataSchema>

export const HistoryResponseItemSchema = z
  .object({
    Comment: z.string().meta({ description: 'comment' }),
    Created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'created' }),
    CreatedBy: z.string().meta({ description: 'created by' }),
    Id: z.string().meta({ description: 'Id' }),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'size' }),
    Tags: z.array(z.string()).meta({ description: 'tags' }),
  })
  .meta({
    description:
      'HistoryResponseItem individual image layer information in response to ImageHistory operation',
  })

export type HistoryResponseItem = z.infer<typeof HistoryResponseItemSchema>

export const IPFamilySchema = z
  .string()
  .meta({
    description:
      'IPFamily represents the IP Family (IPv4 or IPv6). This type is used\nto express the family of an IP expressed by a type (i.e. service.Spec.IPFamily)',
  })

export type IPFamily = z.infer<typeof IPFamilySchema>

export const IdResponseSchema = z
  .object({ Id: z.string().meta({ description: 'The id of the newly created object.' }) })
  .meta({ description: 'IDResponse Response to an API call that returns just an Id' })

export type IdResponse = z.infer<typeof IdResponseSchema>

export const ImageDeleteResponseItemSchema = z
  .object({
    Deleted: z
      .string()
      .meta({ description: 'The image ID of an image that was deleted' })
      .exactOptional(),
    Untagged: z
      .string()
      .meta({ description: 'The image ID of an image that was untagged' })
      .exactOptional(),
  })
  .meta({ description: 'ImageDeleteResponseItem image delete response item' })

export type ImageDeleteResponseItem = z.infer<typeof ImageDeleteResponseItemSchema>

export const ImageSummarySchema = z
  .object({
    Containers: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'containers' }),
    Created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'created' }),
    Id: z.string().meta({ description: 'Id' }),
    Labels: z.record(z.string(), z.string()).meta({ description: 'labels' }),
    ParentId: z.string().meta({ description: 'parent Id' }),
    RepoDigests: z.array(z.string()).meta({ description: 'repo digests' }),
    RepoTags: z.array(z.string()).meta({ description: 'repo tags' }),
    SharedSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'shared size' }),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'size' }),
    VirtualSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'virtual size' }),
  })
  .meta({ description: 'ImageSummary image summary' })

export type ImageSummary = z.infer<typeof ImageSummarySchema>

export const TypeSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type Type = z.infer<typeof TypeSchema>

export const IntOrStringSchema = z
  .object({
    IntVal: z.int32().exactOptional(),
    StrVal: z.string().exactOptional(),
    Type: TypeSchema.exactOptional(),
  })
  .meta({
    description:
      '+protobuf=true\n+protobuf.options.(gogoproto.goproto_stringer)=false\n+k8s:openapi-gen=true',
  })

export type IntOrString = z.infer<typeof IntOrStringSchema>

export const K8SNodeSchema = z
  .object({
    allocatable_cpu: z.string().exactOptional(),
    allocatable_memory: z.string().exactOptional(),
    architecture: z.string().exactOptional(),
    capacity_cpu: z.string().exactOptional(),
    capacity_memory: z.string().exactOptional(),
    container_runtime_version: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    internal_ip: z.string().exactOptional(),
    kubelet_version: z.string().exactOptional(),
    kubeproxy_version: z.string().exactOptional(),
    operating_system: z.string().exactOptional(),
    os_image: z.string().exactOptional(),
  })
  .meta({ description: 'K8SNode - represents a kubernetes node' })

export type K8SNode = z.infer<typeof K8SNodeSchema>

export const K8SConfigSchema = z
  .object({
    clusterConfigured: z.boolean().exactOptional(),
    config: z.array(z.int()).exactOptional(),
    configuredServer: z.string().exactOptional(),
    contextName: z.string().exactOptional(),
    inClusterConfig: z.boolean().exactOptional(),
    k8sfile: z.string().exactOptional(),
    nodes: z.array(K8SNodeSchema).exactOptional(),
    server_version: z.string().exactOptional(),
  })
  .meta({ description: 'K8SConfig represents all the k8s session config' })

export type K8SConfig = z.infer<typeof K8SConfigSchema>

export const K8SContextSchema = z
  .object({
    clusterName: z.string().exactOptional(),
    contextName: z.string().exactOptional(),
    currentContext: z
      .boolean()
      .meta({ description: 'ContextDisplayName string `json:"context-display-name"`' })
      .exactOptional(),
  })
  .meta({ description: 'K8SContext is just used to send contexts to the UI' })

export type K8SContext = z.infer<typeof K8SContextSchema>

export const LatenciesMsSchema = z
  .object({
    Average: z.number().exactOptional(),
    Max: z.number().exactOptional(),
    Min: z.number().exactOptional(),
    P50: z.number().exactOptional(),
    P90: z.number().exactOptional(),
    P99: z.number().exactOptional(),
  })
  .meta({ description: 'LatenciesMs - represents a collection of important latencies' })

export type LatenciesMs = z.infer<typeof LatenciesMsSchema>

export const LoadBalancerIngressSchema = z
  .object({
    hostname: z
      .string()
      .meta({
        description:
          'Hostname is set for load-balancer ingress points that are DNS based\n(typically AWS load-balancers)\n+optional',
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description:
          'IP is set for load-balancer ingress points that are IP based\n(typically GCE or OpenStack load-balancers)\n+optional',
      })
      .exactOptional(),
  })
  .meta({ description: 'traffic intended for the service should be sent to an ingress point.' })

export type LoadBalancerIngress = z.infer<typeof LoadBalancerIngressSchema>

export const LoadBalancerStatusSchema = z.object({
  ingress: z
    .array(LoadBalancerIngressSchema)
    .meta({
      description:
        'Ingress is a list containing ingress points for the load-balancer.\nTraffic intended for the service should be sent to these ingress points.\n+optional',
    })
    .exactOptional(),
})

export type LoadBalancerStatus = z.infer<typeof LoadBalancerStatusSchema>

export const LoadTestPreferencesSchema = z
  .object({
    c: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    gen: z.string().exactOptional(),
    qps: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    t: z.string().exactOptional(),
  })
  .meta({ description: 'LoadTestPreferences represents the load test preferences' })

export type LoadTestPreferences = z.infer<typeof LoadTestPreferencesSchema>

export const ManagedFieldsOperationTypeSchema = z.string()

export type ManagedFieldsOperationType = z.infer<typeof ManagedFieldsOperationTypeSchema>

export const TimeSchema = z
  .object({})
  .meta({
    description:
      '+protobuf.options.marshal=false\n+protobuf.as=Timestamp\n+protobuf.options.(gogoproto.goproto_stringer)=false',
  })

export type Time = z.infer<typeof TimeSchema>

export const ManagedFieldsEntrySchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
      })
      .exactOptional(),
    fieldsType: z
      .string()
      .meta({
        description:
          'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
      })
      .exactOptional(),
    fieldsV1: FieldsV1Schema.exactOptional(),
    manager: z
      .string()
      .meta({ description: 'Manager is an identifier of the workflow managing these fields.' })
      .exactOptional(),
    operation: ManagedFieldsOperationTypeSchema.exactOptional(),
    time: TimeSchema.exactOptional(),
  })
  .meta({
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource\nthat the fieldset applies to.',
  })

export type ManagedFieldsEntry = z.infer<typeof ManagedFieldsEntrySchema>

export const MesheryPatternSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: UUIDSchema.exactOptional(),
    location: MapSchema.exactOptional(),
    name: z.string().exactOptional(),
    pattern_file: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z
      .string()
      .meta({
        description:
          "Meshery doesn't have the user id fields\nbut the remote provider is allowed to provide one",
      })
      .exactOptional(),
  })
  .meta({ description: 'MesheryPattern represents the patterns that needs to be saved' })

export type MesheryPattern = z.infer<typeof MesheryPatternSchema>

export const UIDSchema = z
  .string()
  .meta({
    description:
      "UID is a type that holds unique ID values, including UUIDs.  Because we\ndon't ONLY use UUIDs, this is an alias to string.  Being a type captures\nintent and helps make sure that UIDs and names do not get conflated.",
  })

export type UID = z.infer<typeof UIDSchema>

export const OwnerReferenceSchema = z
  .object({
    apiVersion: z.string().meta({ description: 'API version of the referent.' }).exactOptional(),
    blockOwnerDeletion: z
      .boolean()
      .meta({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
      })
      .exactOptional(),
    controller: z
      .boolean()
      .meta({
        description: 'If true, this reference points to the managing controller.\n+optional',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the referent.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names',
      })
      .exactOptional(),
    uid: UIDSchema.exactOptional(),
  })
  .meta({
    description:
      'OwnerReference contains enough information to let you identify an owning\nobject. An owning object must be in the same namespace as the dependent, or\nbe cluster-scoped, so there is no namespace field.',
  })

export type OwnerReference = z.infer<typeof OwnerReferenceSchema>

export const PatternsAPIResponseSchema = z
  .object({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    patterns: z.array(MesheryPatternSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({
    description: 'PatternsAPIResponse response retruned by patternfile endpoint on meshery server',
  })

export type PatternsAPIResponse = z.infer<typeof PatternsAPIResponseSchema>

export const StringArraySchema = z.array(z.string())

export type StringArray = z.infer<typeof StringArraySchema>

export const PerformanceProfileSchema = z
  .object({
    concurrent_request: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content_type: z.string().exactOptional(),
    created_at: TimeSchema.exactOptional(),
    duration: z.string().exactOptional(),
    endpoints: StringArraySchema.exactOptional(),
    id: UUIDSchema.exactOptional(),
    last_run: TimeSchema.exactOptional(),
    load_generators: StringArraySchema.exactOptional(),
    name: z.string().exactOptional(),
    qps: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    request_body: z.string().exactOptional(),
    request_cookies: z.string().exactOptional(),
    request_headers: z.string().exactOptional(),
    schedule: UUIDSchema.exactOptional(),
    service_mesh: z.string().exactOptional(),
    total_results: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    updated_at: TimeSchema.exactOptional(),
  })
  .meta({
    description: 'PerformanceProfile represents the performance profile that needs\nto be saved',
  })

export type PerformanceProfile = z.infer<typeof PerformanceProfileSchema>

export const PerformanceProfileParametersSchema = z
  .object({
    concurrent_request: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'number of concurrent requests' })
      .exactOptional(),
    duration: z.string().meta({ description: 'duration of tests e.g. 30s' }).exactOptional(),
    endpoints: z
      .array(z.string())
      .meta({ description: 'array of urls of performance results' })
      .exactOptional(),
    load_generators: z
      .array(z.string())
      .meta({ description: 'array of load generators' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of performance profile' }).exactOptional(),
    qps: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'qps in integer' })
      .exactOptional(),
    service_mesh: z
      .string()
      .meta({ description: 'service mesh for performance tests' })
      .exactOptional(),
  })
  .meta({
    description:
      'PerformanceProfileParameters structs contains parameters to save a performance profile',
  })

export type PerformanceProfileParameters = z.infer<typeof PerformanceProfileParametersSchema>

export const PerformanceProfilesAPIResponseSchema = z
  .object({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    profiles: z.array(PerformanceProfileSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({
    description:
      'PerformanceProfilesAPIResponse response retruned by performance endpoint on meshery server',
  })

export type PerformanceProfilesAPIResponse = z.infer<typeof PerformanceProfilesAPIResponseSchema>

export const RunnerResultsSchema = z.object({
  ActualDuration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  ActualQPS: z.number().exactOptional(),
  DurationHistogram: z
    .object({
      Avg: z.number().exactOptional(),
      Max: z.number().exactOptional(),
      Min: z.number().exactOptional(),
      Percentiles: z
        .array(
          z.object({ Percentile: z.number().exactOptional(), Value: z.number().exactOptional() }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  StartTime: z.iso.datetime({ offset: true }).exactOptional(),
  URL: z.string().exactOptional(),
  'load-generator': z.string().exactOptional(),
})

export type RunnerResults = z.infer<typeof RunnerResultsSchema>

export const PerformanceResultSchema = z
  .object({
    mesh: z.string().exactOptional(),
    meshery_id: UUIDSchema.exactOptional(),
    name: z.string().exactOptional(),
    performance_profile: UUIDSchema.exactOptional(),
    runner_results: RunnerResultsSchema.exactOptional(),
    server_board_config: z.object({}).exactOptional(),
    server_metrics: z.object({}).exactOptional(),
    test_start_time: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'PerformanceResult represents the result of a performance test' })

export type PerformanceResult = z.infer<typeof PerformanceResultSchema>

export const PerformanceResultsAPIResponseSchema = z
  .object({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    results: z.array(PerformanceResultSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({
    description:
      'PerformanceResultsAPIResponse response retruned by performance endpoint on meshery server',
  })

export type PerformanceResultsAPIResponse = z.infer<typeof PerformanceResultsAPIResponseSchema>

export const PerformanceSpecSchema = z
  .object({
    ActualQPS: z.number().exactOptional(),
    DetailsURI: z.string().exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    EnvID: z.string().exactOptional(),
    Latencies: LatenciesMsSchema.exactOptional(),
    MeshConfigID: z.string().exactOptional(),
    SMPVersion: z.string().exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    TestID: z.string().exactOptional(),
  })
  .meta({
    description:
      'PerformanceSpec - represents SMP, see here https://github.com/layer5io/service-mesh-performance-specification',
  })

export type PerformanceSpec = z.infer<typeof PerformanceSpecSchema>

export const PerformanceTestConfigClientProtocolSchema = z.int32()

export type PerformanceTestConfigClientProtocol = z.infer<
  typeof PerformanceTestConfigClientProtocolSchema
>

export const PerformanceTestConfigClientSchema = z.object({
  body: z.string().exactOptional(),
  connections: z.int32().exactOptional(),
  content_type: z.string().exactOptional(),
  cookies: z.record(z.string(), z.string()).exactOptional(),
  endpoint_urls: z.array(z.string()).exactOptional(),
  headers: z.record(z.string(), z.string()).exactOptional(),
  internal: z.boolean().exactOptional(),
  load_generator: z.string().exactOptional(),
  protocol: PerformanceTestConfigClientProtocolSchema.exactOptional(),
  rps: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PerformanceTestConfigClient = z.infer<typeof PerformanceTestConfigClientSchema>

export const PerformanceTestConfigSchema = z.object({
  clients: z
    .array(PerformanceTestConfigClientSchema)
    .meta({ description: 'Single or distributed load generators' })
    .exactOptional(),
  duration: z
    .string()
    .meta({ description: 'Length of time the endpoint will be under load' })
    .exactOptional(),
  id: z.string().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  smp_version: z.string().meta({ description: 'Spec version' }).exactOptional(),
})

export type PerformanceTestConfig = z.infer<typeof PerformanceTestConfigSchema>

export const PerformanceTestParametersSchema = z
  .object({
    c: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'concurrent request in number' })
      .exactOptional(),
    dur: z.string().meta({ description: 'duration e.g. s for second' }).exactOptional(),
    loadGenerator: z
      .string()
      .meta({ description: 'load generator for performance test' })
      .exactOptional(),
    mesh: z.string().meta({ description: 'service mesh for performance test' }).exactOptional(),
    name: z.string().meta({ description: 'name of performance test' }).exactOptional(),
    qps: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'qps in number' })
      .exactOptional(),
    t: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'time in integer e.g. 30' })
      .exactOptional(),
    url: z.string().meta({ description: 'url for test' }).exactOptional(),
    uuid: z.uuid().meta({ description: 'test-id of pre-existing test' }).exactOptional(),
  })
  .meta({ description: 'PerformanceTestParameters contains parameters to run a performance test' })

export type PerformanceTestParameters = z.infer<typeof PerformanceTestParametersSchema>

export const PluginConfigArgsSchema = z
  .object({
    Description: z.string().meta({ description: 'description' }),
    Name: z.string().meta({ description: 'name' }),
    Settable: z.array(z.string()).meta({ description: 'settable' }),
    Value: z.array(z.string()).meta({ description: 'value' }),
  })
  .meta({ description: 'PluginConfigArgs plugin config args' })

export type PluginConfigArgs = z.infer<typeof PluginConfigArgsSchema>

export const PluginEnvSchema = z
  .object({
    Description: z.string().meta({ description: 'description' }),
    Name: z.string().meta({ description: 'name' }),
    Settable: z.array(z.string()).meta({ description: 'settable' }),
    Value: z.string().meta({ description: 'value' }),
  })
  .meta({ description: 'PluginEnv plugin env' })

export type PluginEnv = z.infer<typeof PluginEnvSchema>

export const PluginInterfaceTypeSchema = z
  .object({
    Capability: z.string().meta({ description: 'capability' }),
    Prefix: z.string().meta({ description: 'prefix' }),
    Version: z.string().meta({ description: 'version' }),
  })
  .meta({ description: 'PluginInterfaceType plugin interface type' })

export type PluginInterfaceType = z.infer<typeof PluginInterfaceTypeSchema>

export const PluginConfigInterfaceSchema = z
  .object({
    ProtocolScheme: z
      .string()
      .meta({ description: 'Protocol to use for clients connecting to the plugin.' })
      .exactOptional(),
    Socket: z.string().meta({ description: 'socket' }),
    Types: z.array(PluginInterfaceTypeSchema).meta({ description: 'types' }),
  })
  .meta({ description: 'PluginConfigInterface The interface between Docker and the plugin' })

export type PluginConfigInterface = z.infer<typeof PluginConfigInterfaceSchema>

export const PluginDeviceSchema = z
  .object({
    Description: z.string().meta({ description: 'description' }),
    Name: z.string().meta({ description: 'name' }),
    Path: z.string().meta({ description: 'path' }),
    Settable: z.array(z.string()).meta({ description: 'settable' }),
  })
  .meta({ description: 'PluginDevice plugin device' })

export type PluginDevice = z.infer<typeof PluginDeviceSchema>

export const PluginConfigLinuxSchema = z
  .object({
    AllowAllDevices: z.boolean().meta({ description: 'allow all devices' }),
    Capabilities: z.array(z.string()).meta({ description: 'capabilities' }),
    Devices: z.array(PluginDeviceSchema).meta({ description: 'devices' }),
  })
  .meta({ description: 'PluginConfigLinux plugin config linux' })

export type PluginConfigLinux = z.infer<typeof PluginConfigLinuxSchema>

export const PluginMountSchema = z
  .object({
    Description: z.string().meta({ description: 'description' }),
    Destination: z.string().meta({ description: 'destination' }),
    Name: z.string().meta({ description: 'name' }),
    Options: z.array(z.string()).meta({ description: 'options' }),
    Settable: z.array(z.string()).meta({ description: 'settable' }),
    Source: z.string().meta({ description: 'source' }),
    Type: z.string().meta({ description: 'type' }),
  })
  .meta({ description: 'PluginMount plugin mount' })

export type PluginMount = z.infer<typeof PluginMountSchema>

export const PluginConfigNetworkSchema = z
  .object({ Type: z.string().meta({ description: 'type' }) })
  .meta({ description: 'PluginConfigNetwork plugin config network' })

export type PluginConfigNetwork = z.infer<typeof PluginConfigNetworkSchema>

export const PluginConfigUserSchema = z
  .object({
    GID: z.uint32().meta({ description: 'g ID' }).exactOptional(),
    UID: z.uint32().meta({ description: 'UID' }).exactOptional(),
  })
  .meta({ description: 'PluginConfigUser plugin config user' })

export type PluginConfigUser = z.infer<typeof PluginConfigUserSchema>

export const PluginConfigRootfsSchema = z
  .object({
    diff_ids: z.array(z.string()).meta({ description: 'diff ids' }).exactOptional(),
    type: z.string().meta({ description: 'type' }).exactOptional(),
  })
  .meta({ description: 'PluginConfigRootfs plugin config rootfs' })

export type PluginConfigRootfs = z.infer<typeof PluginConfigRootfsSchema>

export const PluginConfigSchema = z.object({
  Args: PluginConfigArgsSchema,
  Description: z.string().meta({ description: 'description' }),
  DockerVersion: z
    .string()
    .meta({ description: 'Docker Version used to create the plugin' })
    .exactOptional(),
  Documentation: z.string().meta({ description: 'documentation' }),
  Entrypoint: z.array(z.string()).meta({ description: 'entrypoint' }),
  Env: z.array(PluginEnvSchema).meta({ description: 'env' }),
  Interface: PluginConfigInterfaceSchema,
  IpcHost: z.boolean().meta({ description: 'ipc host' }),
  Linux: PluginConfigLinuxSchema,
  Mounts: z.array(PluginMountSchema).meta({ description: 'mounts' }),
  Network: PluginConfigNetworkSchema,
  PidHost: z.boolean().meta({ description: 'pid host' }),
  PropagatedMount: z.string().meta({ description: 'propagated mount' }),
  User: PluginConfigUserSchema.exactOptional(),
  WorkDir: z.string().meta({ description: 'work dir' }),
  rootfs: PluginConfigRootfsSchema.exactOptional(),
})

export type PluginConfig = z.infer<typeof PluginConfigSchema>

export const PluginSettingsSchema = z.object({
  Args: z.array(z.string()).meta({ description: 'args' }),
  Devices: z.array(PluginDeviceSchema).meta({ description: 'devices' }),
  Env: z.array(z.string()).meta({ description: 'env' }),
  Mounts: z.array(PluginMountSchema).meta({ description: 'mounts' }),
})

export type PluginSettings = z.infer<typeof PluginSettingsSchema>

export const PluginSchema = z
  .object({
    Config: PluginConfigSchema,
    Enabled: z
      .boolean()
      .meta({
        description:
          'True if the plugin is running. False if the plugin is not running, only installed.',
      }),
    Id: z.string().meta({ description: 'Id' }).exactOptional(),
    Name: z.string().meta({ description: 'name' }),
    PluginReference: z
      .string()
      .meta({ description: 'plugin remote reference used to push/pull the plugin' })
      .exactOptional(),
    Settings: PluginSettingsSchema,
  })
  .meta({ description: 'Plugin A plugin for the Engine API' })

export type Plugin = z.infer<typeof PluginSchema>

export const PortSchema = z
  .object({
    IP: z
      .string()
      .meta({ description: "Host IP address that the container's port is mapped to" })
      .exactOptional(),
    PrivatePort: z.int().meta({ description: 'Port on the container' }),
    PublicPort: z.int().meta({ description: 'Port exposed on the host' }).exactOptional(),
    Type: z.string().meta({ description: 'type' }),
  })
  .meta({ description: 'Port An open port on a container' })

export type Port = z.infer<typeof PortSchema>

export const PrometheusSchema = z
  .object({
    prometheusURL: z.string().exactOptional(),
    selectedPrometheusBoardsConfigs: z.array(SelectedGrafanaConfigSchema).exactOptional(),
  })
  .meta({ description: 'Prometheus represents the prometheus session config' })

export type Prometheus = z.infer<typeof PrometheusSchema>

export const PreferenceSchema = z
  .object({
    anonymousPerfResults: z.boolean().exactOptional(),
    anonymousUsageStats: z.boolean().exactOptional(),
    grafana: GrafanaSchema.exactOptional(),
    k8sConfig: K8SConfigSchema.exactOptional(),
    loadTestPrefs: LoadTestPreferencesSchema.exactOptional(),
    meshAdapters: z.array(AdapterSchema).exactOptional(),
    prometheus: PrometheusSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Preference represents the data stored in session / local DB' })

export type Preference = z.infer<typeof PreferenceSchema>

export const PreferenceParamsSchema = z
  .object({
    anonymousPerfResults: z.boolean().exactOptional(),
    anonymousUsageStats: z.boolean().exactOptional(),
  })
  .meta({ description: 'Parameters to updates Anonymous stats' })

export type PreferenceParams = z.infer<typeof PreferenceParamsSchema>

export const ProtocolSchema = z.string()

export type Protocol = z.infer<typeof ProtocolSchema>

export const ProviderTypeSchema = z
  .string()
  .meta({ description: 'ProviderType - for representing provider types' })

export type ProviderType = z.infer<typeof ProviderTypeSchema>

export const ProviderPropertiesSchema = z
  .object({
    capabilities: CapabilitiesSchema.exactOptional(),
    extensions: ExtensionsSchema.exactOptional(),
    package_url: z.string().exactOptional(),
    package_version: z.string().exactOptional(),
    provider_description: z.array(z.string()).exactOptional(),
    provider_name: z.string().exactOptional(),
    provider_type: ProviderTypeSchema.exactOptional(),
    provider_url: z.string().exactOptional(),
  })
  .meta({
    description: 'ProviderProperties represents the structure of properties that a provider has',
  })

export type ProviderProperties = z.infer<typeof ProviderPropertiesSchema>

export const ScheduleSchema = z
  .object({
    cron_expression: z
      .string()
      .meta({ description: 'CronExpression is the UNIX cron expression (quartz expression)' })
      .exactOptional(),
    id: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'Schedule is the struct for representing schedules' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const SchedulesAPIResponseSchema = z
  .object({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    page_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    schedules: z.array(ScheduleSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
  })
  .meta({ description: 'API response model for SchedulesAPI' })

export type SchedulesAPIResponse = z.infer<typeof SchedulesAPIResponseSchema>

export const ServiceExternalTrafficPolicyTypeSchema = z
  .string()
  .meta({ description: 'Service External Traffic Policy Type string' })

export type ServiceExternalTrafficPolicyType = z.infer<
  typeof ServiceExternalTrafficPolicyTypeSchema
>

export const ServicePortSchema = z.object({
  appProtocol: z
    .string()
    .meta({
      description:
        'The application protocol for this port.\nThis field follows standard Kubernetes label syntax.\nUn-prefixed names are reserved for IANA standard service names (as per\nRFC-6335 and http://www.iana.org/assignments/service-names).\nNon-standard protocols should use prefixed names such as\nmycompany.com/my-custom-protocol.\nField can be enabled with ServiceAppProtocol feature gate.\n+optional',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "The name of this port within the service. This must be a DNS_LABEL.\nAll ports within a ServiceSpec must have unique names. When considering\nthe endpoints for a Service, this must match the 'name' field in the\nEndpointPort.\nOptional if only one ServicePort is defined on this service.\n+optional",
    })
    .exactOptional(),
  nodePort: z
    .int32()
    .meta({
      description:
        'The port on each node on which this service is exposed when type=NodePort or LoadBalancer.\nUsually assigned by the system. If specified, it will be allocated to the service\nif unused or else creation of the service will fail.\nDefault is to auto-allocate a port if the ServiceType of this Service requires one.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport\n+optional',
    })
    .exactOptional(),
  port: z
    .int32()
    .meta({ description: 'The port that will be exposed by this service.' })
    .exactOptional(),
  protocol: ProtocolSchema.exactOptional(),
  targetPort: IntOrStringSchema.exactOptional(),
})

export type ServicePort = z.infer<typeof ServicePortSchema>

export const ServiceAffinitySchema = z
  .string()
  .meta({ description: 'Session Affinity Type string' })

export type ServiceAffinity = z.infer<typeof ServiceAffinitySchema>

export const SessionAffinityConfigSchema = z.object({
  clientIP: ClientIPConfigSchema.exactOptional(),
})

export type SessionAffinityConfig = z.infer<typeof SessionAffinityConfigSchema>

export const ServiceTypeSchema = z
  .string()
  .meta({ description: 'Service Type string describes ingress methods for a service' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const ServiceSpecSchema = z.object({
  clusterIP: z
    .string()
    .meta({
      description:
        'clusterIP is the IP address of the service and is usually assigned\nrandomly by the master. If an address is specified manually and is not in\nuse by others, it will be allocated to the service; otherwise, creation\nof the service will fail. This field can not be changed through updates.\nValid values are "None", empty string (""), or a valid IP address. "None"\ncan be specified for headless services when proxying is not required.\nOnly applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if\ntype is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+optional',
    })
    .exactOptional(),
  externalIPs: z
    .array(z.string())
    .meta({
      description:
        'externalIPs is a list of IP addresses for which nodes in the cluster\nwill also accept traffic for this service.  These IPs are not managed by\nKubernetes.  The user is responsible for ensuring that traffic arrives\nat a node with this IP.  A common example is external load-balancers\nthat are not part of the Kubernetes system.\n+optional',
    })
    .exactOptional(),
  externalName: z
    .string()
    .meta({
      description:
        'externalName is the external reference that kubedns or equivalent will\nreturn as a CNAME record for this service. No proxying will be involved.\nMust be a valid RFC-1123 hostname (https://tools.ietf.org/html/rfc1123)\nand requires Type to be ExternalName.\n+optional',
    })
    .exactOptional(),
  externalTrafficPolicy: ServiceExternalTrafficPolicyTypeSchema.exactOptional(),
  healthCheckNodePort: z
    .int32()
    .meta({
      description:
        'healthCheckNodePort specifies the healthcheck nodePort for the service.\nIf not specified, HealthCheckNodePort is created by the service api\nbackend with the allocated nodePort. Will use user-specified nodePort value\nif specified by the client. Only effects when Type is set to LoadBalancer\nand ExternalTrafficPolicy is set to Local.\n+optional',
    })
    .exactOptional(),
  ipFamily: IPFamilySchema.exactOptional(),
  loadBalancerIP: z
    .string()
    .meta({
      description:
        'Only applies to Service Type: LoadBalancer\nLoadBalancer will get created with the IP specified in this field.\nThis feature depends on whether the underlying cloud-provider supports specifying\nthe loadBalancerIP when a load balancer is created.\nThis field will be ignored if the cloud-provider does not support the feature.\n+optional',
    })
    .exactOptional(),
  loadBalancerSourceRanges: z
    .array(z.string())
    .meta({
      description:
        'If specified and supported by the platform, this will restrict traffic through the cloud-provider\nload-balancer will be restricted to the specified client IPs. This field will be ignored if the\ncloud-provider does not support the feature."\nMore info: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/\n+optional',
    })
    .exactOptional(),
  ports: z
    .array(ServicePortSchema)
    .meta({
      description:
        'The list of ports that are exposed by this service.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies\n+patchMergeKey=port\n+patchStrategy=merge\n+listType=map\n+listMapKey=port\n+listMapKey=protocol',
    })
    .exactOptional(),
  publishNotReadyAddresses: z
    .boolean()
    .meta({
      description:
        "publishNotReadyAddresses, when set to true, indicates that DNS implementations\nmust publish the notReadyAddresses of subsets for the Endpoints associated with\nthe Service. The default value is false.\nThe primary use case for setting this field is to use a StatefulSet's Headless Service\nto propagate SRV records for its Pods without respect to their readiness for purpose\nof peer discovery.\n+optional",
    })
    .exactOptional(),
  selector: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Route service traffic to pods with label keys and values matching this\nselector. If empty or not present, the service is assumed to have an\nexternal process managing its endpoints, which Kubernetes will not\nmodify. Only applies to types ClusterIP, NodePort, and LoadBalancer.\nIgnored if type is ExternalName.\nMore info: https://kubernetes.io/docs/concepts/services-networking/service/\n+optional',
    })
    .exactOptional(),
  sessionAffinity: ServiceAffinitySchema.exactOptional(),
  sessionAffinityConfig: SessionAffinityConfigSchema.exactOptional(),
  topologyKeys: z
    .array(z.string())
    .meta({
      description:
        'topologyKeys is a preference-order list of topology keys which\nimplementations of services should use to preferentially sort endpoints\nwhen accessing this Service, it can not be used at the same time as\nexternalTrafficPolicy=Local.\nTopology keys must be valid label keys and at most 16 keys may be specified.\nEndpoints are chosen based on the first topology key with available backends.\nIf this field is specified and all entries have no backends that match\nthe topology of the client, the service has no backends for that client\nand connections should fail.\nThe special value "*" may be used to mean "any topology". This catch-all\nvalue, if used, only makes sense as the last value in the list.\nIf this is not specified or empty, no topology constraints will be applied.\n+optional',
    })
    .exactOptional(),
  type: ServiceTypeSchema.exactOptional(),
})

export type ServiceSpec = z.infer<typeof ServiceSpecSchema>

export const ServiceStatusSchema = z.object({
  loadBalancer: LoadBalancerStatusSchema.exactOptional(),
})

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const ServiceSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: http://kubernetes.io/docs/user-guide/annotations\n+optional',
      })
      .exactOptional(),
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      })
      .exactOptional(),
    clusterName: z
      .string()
      .meta({
        description:
          'The name of the cluster which the object belongs to.\nThis is used to distinguish resources with same name and namespace in different clusters.\nThis field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.\n+optional',
      })
      .exactOptional(),
    creationTimestamp: TimeSchema.exactOptional(),
    deletionGracePeriodSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      })
      .exactOptional(),
    deletionTimestamp: TimeSchema.exactOptional(),
    finalizers: z
      .array(z.string())
      .meta({
        description:
          'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge',
      })
      .exactOptional(),
    generateName: z
      .string()
      .meta({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will\nNOT return a 409 - instead, it will either return 201 Created or 500 with Reason\nServerTimeout indicating a unique name could not be found in the time allotted, and the client\nshould retry (optionally after the time indicated in the Retry-After header).\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
      })
      .exactOptional(),
    generation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: http://kubernetes.io/docs/user-guide/labels\n+optional',
      })
      .exactOptional(),
    managedFields: z
      .array(ManagedFieldsEntrySchema)
      .meta({
        description:
          "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/identifiers#names\n+optional',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'Namespace defines the space within each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: http://kubernetes.io/docs/user-guide/namespaces\n+optional',
      })
      .exactOptional(),
    ownerReferences: z
      .array(OwnerReferenceSchema)
      .meta({
        description:
          'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge',
      })
      .exactOptional(),
    resourceVersion: z
      .string()
      .meta({
        description:
          'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({
        description:
          'SelfLink is a URL representing this object.\nPopulated by the system.\nRead-only.\n\nDEPRECATED\nKubernetes will stop propagating this field in 1.20 release and the field is planned\nto be removed in 1.21 release.\n+optional',
      })
      .exactOptional(),
    spec: ServiceSpecSchema.exactOptional(),
    status: ServiceStatusSchema.exactOptional(),
    uid: UIDSchema.exactOptional(),
  })
  .meta({
    description:
      'Service is a named abstraction of software service (for example, mysql) consisting of local port\n(for example 3306) that the proxy listens on, and the selector that determines which pods\nwill answer requests sent through the proxy.',
  })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceUpdateResponseSchema = z
  .object({
    Warnings: z
      .array(z.string())
      .meta({ description: 'Optional warning messages' })
      .exactOptional(),
  })
  .meta({ description: 'ServiceUpdateResponse service update response' })

export type ServiceUpdateResponse = z.infer<typeof ServiceUpdateResponseSchema>

export const VersionSchema = z.object({
  build: z.string().exactOptional(),
  commitsha: z.string().exactOptional(),
  latest: z.string().exactOptional(),
  outdated: z.boolean().exactOptional(),
  release_channel: z.string().exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const VolumeUsageDataSchema = z
  .object({
    RefCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of containers referencing this volume. This field\nis set to `-1` if the reference-count is not available.',
      }),
    Size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Amount of disk space used by the volume (in bytes). This information\nis only available for volumes created with the `"local"` volume\ndriver. For volumes created with other volume drivers, this field\nis set to `-1` ("not available")',
      }),
  })
  .meta({
    description:
      'VolumeUsageData Usage details about the volume. This information is used by the\n`GET /system/df` endpoint, and omitted in other endpoints.',
  })

export type VolumeUsageData = z.infer<typeof VolumeUsageDataSchema>

export const VolumeSchema = z
  .object({
    CreatedAt: z
      .string()
      .meta({ description: 'Date/Time the volume was created.' })
      .exactOptional(),
    Driver: z.string().meta({ description: 'Name of the volume driver used by the volume.' }),
    Labels: z
      .record(z.string(), z.string())
      .meta({ description: 'User-defined key/value metadata.' }),
    Mountpoint: z.string().meta({ description: 'Mount path of the volume on the host.' }),
    Name: z.string().meta({ description: 'Name of the volume.' }),
    Options: z
      .record(z.string(), z.string())
      .meta({ description: 'The driver specific options used when creating the volume.' }),
    Scope: z
      .string()
      .meta({
        description:
          'The level at which the volume exists. Either `global` for cluster-wide, or `local` for machine level.',
      }),
    Status: z
      .record(z.string(), z.object({}))
      .meta({
        description:
          'Low-level details about the volume, provided by the volume driver.\nDetails are returned as a map with key/value pairs:\n`{"key":"value","key2":"value2"}`.\n\nThe `Status` field is optional, and is omitted if the volume driver\ndoes not support this feature.',
      })
      .exactOptional(),
    UsageData: VolumeUsageDataSchema.exactOptional(),
  })
  .meta({ description: 'Volume volume' })

export type Volume = z.infer<typeof VolumeSchema>

export const VolumeCreateBodySchema = z
  .object({
    Driver: z.string().meta({ description: 'Name of the volume driver to use.' }),
    DriverOpts: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A mapping of driver options and values. These options are passed directly to the driver and are driver specific.',
      }),
    Labels: z
      .record(z.string(), z.string())
      .meta({ description: 'User-defined key/value metadata.' }),
    Name: z
      .string()
      .meta({ description: "The new volume's name. If not specified, Docker generates a name." }),
  })
  .meta({ description: 'VolumeCreateBody Volume configuration' })

export type VolumeCreateBody = z.infer<typeof VolumeCreateBodySchema>

export const VolumeListOKBodySchema = z
  .object({
    Volumes: z.array(VolumeSchema).meta({ description: 'List of volumes' }),
    Warnings: z
      .array(z.string())
      .meta({ description: 'Warnings that occurred when fetching the list of volumes' }),
  })
  .meta({ description: 'VolumeListOKBody Volume list response' })

export type VolumeListOKBody = z.infer<typeof VolumeListOKBodySchema>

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
      schema: z.object({ 'Upload Yaml/Yml File': z.file().exactOptional() }),
    },
  },
}

export const ApplicationFilesResponseWrapperResponse = {
  content: { 'application/json': { schema: MesheryApplicationSchema } },
  description: 'Returns the response of the application files',
}
export const GrafanaBoardsResponseWrapperResponse = {
  content: { 'application/json': { schema: z.array(GrafanaBoardSchema) } },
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
  content: { 'application/json': { schema: z.array(K8SContextSchema) } },
  description: 'Returns kubernetes context list',
}
export const ListProvidersRespWrapperResponse = {
  content: { 'application/json': { schema: z.record(z.string(), ProviderPropertiesSchema) } },
  description: 'Returns a list of available providers',
}
export const LoadTestPreferencesWrapperResponse = {
  content: { 'application/json': { schema: PerformanceTestConfigSchema } },
  description: 'Returns load test preferences',
}
export const MesheryAdaptersRespWrapperResponse = {
  content: { 'application/json': { schema: z.array(AdapterSchema) } },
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
  content: { 'application/json': { schema: z.record(z.string(), GrafanaBoardSchema) } },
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
  content: { 'application/json': { schema: z.array(AdapterSchema) } },
  description: 'Return all the adapters',
}
export const UserLoadTestPrefsRespWrapperResponse = {
  content: { 'application/json': { schema: PreferenceSchema } },
  description: 'Returns User Load Test Preferencee',
}
export const V1ServicesMapResponseWrapperResponse = {
  content: { 'application/json': { schema: z.record(z.string(), z.array(ServiceSchema)) } },
  description: 'Returns a map for v1 services',
}

export const getApiApplicationIndexHandler = defineHandler({
  response: ApplicationsAPIResponseSchema,
})

export const postApiApplicationIndexHandler = defineHandler({ response: MesheryApplicationSchema })

export const postApiApplicationDeployHandler = defineHandler({
  form: z.object({ 'Upload Yaml/Yml File': z.file().exactOptional() }),
  response: MesheryApplicationSchema,
})

export const deleteApiApplicationDeployHandler = defineHandler({})

export const getApiApplicationIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MesheryApplicationSchema,
})

export const deleteApiApplicationIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiFilterHandler = defineHandler({ response: FiltersAPIResponseSchema })

export const postApiFilterHandler = defineHandler({ response: MesheryFilterSchema })

export const getApiFilterFileIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MesheryFilterSchema,
})

export const getApiFilterIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MesheryFilterSchema,
})

export const deleteApiFilterIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiOamTypeHandler = defineHandler({ param: z.object({ type: z.string() }) })

export const postApiOamTypeHandler = defineHandler({ param: z.object({ type: z.string() }) })

export const getApiPatternHandler = defineHandler({ response: PatternsAPIResponseSchema })

export const postApiPatternHandler = defineHandler({ response: MesheryPatternSchema })

export const postApiPatternDeployHandler = defineHandler({
  form: z.object({ 'Upload Yaml/Yml File': z.file().exactOptional() }),
})

export const deleteApiPatternDeployHandler = defineHandler({})

export const getApiPatternIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MesheryPatternSchema,
})

export const deleteApiPatternIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getApiPerfProfileHandler = defineHandler({
  form: z.object({
    clients: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            body: z.string().exactOptional(),
            connections: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            content_type: z.string().exactOptional(),
            cookies: z.record(z.string(), z.string()).exactOptional(),
            endpoint_urls: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            headers: z.record(z.string(), z.string()).exactOptional(),
            internal: z.stringbool().exactOptional(),
            load_generator: z.string().exactOptional(),
            protocol: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            rps: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          }),
        ),
      )
      .meta({ description: 'Single or distributed load generators' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Length of time the endpoint will be under load' })
      .exactOptional(),
    id: z.string().exactOptional(),
    labels: z.record(z.string(), z.string()).exactOptional(),
    name: z.string().exactOptional(),
    smp_version: z.string().meta({ description: 'Spec version' }).exactOptional(),
  }),
  json: PerformanceTestConfigSchema,
})

export const getApiPerfProfileResultHandler = defineHandler({
  response: PerformanceResultsAPIResponseSchema,
})

export const getApiPerfProfileResultIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PerformanceSpecSchema,
})

export const getApiProviderHandler = defineHandler({
  query: z.object({ provider: z.string().exactOptional() }),
})

export const getApiProviderCapabilitiesHandler = defineHandler({})

export const getApiProviderExtensionHandler = defineHandler({})

export const getApiProvidersHandler = defineHandler({
  response: z.record(z.string(), ProviderPropertiesSchema),
})

export const postApiSystemAdapterManageHandler = defineHandler({
  form: z.string(),
  json: z.string(),
  response: z.array(AdapterSchema),
})

export const deleteApiSystemAdapterManageHandler = defineHandler({
  query: z.object({ adapter: z.string().exactOptional() }),
})

export const postApiSystemAdapterOperationHandler = defineHandler({
  query: z.object({
    adapter: z.string().exactOptional(),
    query: z.string().exactOptional(),
    customBody: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    deleteOp: z.string().exactOptional(),
  }),
})

export const getApiSystemAdaptersHandler = defineHandler({
  query: z.object({ adapter: z.string().exactOptional() }),
  response: z.array(AdapterSchema),
})

export const postApiSystemKubernetesHandler = defineHandler({ response: K8SConfigSchema })

export const deleteApiSystemKubernetesHandler = defineHandler({})

export const postApiSystemKubernetesContextsHandler = defineHandler({
  response: z.array(K8SContextSchema),
})

export const getApiSystemKubernetesPingHandler = defineHandler({})

export const getApiSystemMeshsyncGrafanaHandler = defineHandler({
  response: z.record(z.string(), z.array(ServiceSchema)),
})

export const getApiSystemMeshsyncPrometheusHandler = defineHandler({
  response: z.record(z.string(), z.array(ServiceSchema)),
})

export const getApiSystemSyncHandler = defineHandler({ response: PreferenceSchema })

export const getApiSystemVersionHandler = defineHandler({ response: VersionSchema })

export const postApiTelemetryMetricsBoardImportHandler = defineHandler({
  response: GrafanaBoardSchema,
})

export const postApiTelemetryMetricsBoardsHandler = defineHandler({
  form: z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z
        .object({
          board: z
            .object({
              org_id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
              panels: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      alert: z
                        .object({
                          alertRuleTags: z.record(z.string(), z.string()).exactOptional(),
                          conditions: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  evaluator: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                  val,
                                                )
                                                  ? Number(val)
                                                  : val,
                                              z.number(),
                                            ),
                                          ),
                                        )
                                        .exactOptional(),
                                      type: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  operator: AlertOperatorSchema.exactOptional(),
                                  query: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string()),
                                        )
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                  reducer: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string()),
                                        )
                                        .exactOptional(),
                                      type: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  type: z.string().exactOptional(),
                                }),
                              ),
                            )
                            .exactOptional(),
                          executionErrorState: z.string().exactOptional(),
                          for: z.string().exactOptional(),
                          frequency: z.string().exactOptional(),
                          handler: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          message: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                          noDataState: z.string().exactOptional(),
                          notifications: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    disableResolveMessage: z.stringbool().exactOptional(),
                                    frequency: z.string().exactOptional(),
                                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    isDefault: z.stringbool().exactOptional(),
                                    name: z.string().exactOptional(),
                                    sendReminder: z.stringbool().exactOptional(),
                                    settings: z.object({}).exactOptional(),
                                    type: z.string().exactOptional(),
                                    uid: z.string().exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                  }),
                              ),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      aliasColors: z.object({}).exactOptional(),
                      bars: z.stringbool().exactOptional(),
                      cards: z
                        .object({
                          cardPadding: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          cardRound: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      collapsed: z.stringbool().exactOptional(),
                      color: z
                        .object({
                          cardColor: z.string().exactOptional(),
                          colorScale: z.string().exactOptional(),
                          colorScheme: z.string().exactOptional(),
                          exponent: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          max: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          min: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          mode: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      colorBackground: z.stringbool().exactOptional(),
                      colorValue: z.stringbool().exactOptional(),
                      colors: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      columns: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ColumnSchema),
                        )
                        .exactOptional(),
                      content: z.string().exactOptional(),
                      dashLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      dashboardTags: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      dashes: z.stringbool().exactOptional(),
                      dataFormat: z.string().exactOptional(),
                      datasource: z.string().exactOptional(),
                      decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      description: z.string().exactOptional(),
                      editable: z.stringbool().exactOptional(),
                      error: z.stringbool().exactOptional(),
                      fieldConfig: z
                        .object({
                          defaults: z
                            .object({
                              threshold: z
                                .object({
                                  mode: z.string().exactOptional(),
                                  steps: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(
                                        z.object({
                                          color: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        }),
                                      ),
                                    )
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              unit: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      folderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      format: z.string().exactOptional(),
                      gauge: z
                        .object({
                          maxValue: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          minValue: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          show: z.stringbool().exactOptional(),
                          thresholdLabels: z.stringbool().exactOptional(),
                          thresholdMarkers: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a stat' })
                        .exactOptional(),
                      gridPos: z
                        .object({
                          h: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          w: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          x: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          y: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        })
                        .exactOptional(),
                      headings: z.stringbool().exactOptional(),
                      height: z.object({}).exactOptional(),
                      hideTimeOverride: z.stringbool().exactOptional(),
                      hideZeroBuckets: z.stringbool().exactOptional(),
                      highlightCards: z.stringbool().exactOptional(),
                      id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      isNew: z.stringbool().exactOptional(),
                      leftYAxisLabel: z.string().exactOptional(),
                      legend: z
                        .object({
                          alignAsTable: z.stringbool().exactOptional(),
                          avg: z.stringbool().exactOptional(),
                          current: z.stringbool().exactOptional(),
                          hideEmpty: z.stringbool().exactOptional(),
                          hideZero: z.stringbool().exactOptional(),
                          max: z.stringbool().exactOptional(),
                          min: z.stringbool().exactOptional(),
                          rightSide: z.stringbool().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          sideWidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          total: z.stringbool().exactOptional(),
                          values: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      lines: z.stringbool().exactOptional(),
                      linewidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      links: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              asDropdown: z.stringbool().exactOptional(),
                              dashUri: z.string().exactOptional(),
                              dashboard: z.string().exactOptional(),
                              icon: z.string().exactOptional(),
                              includeVars: z.stringbool().exactOptional(),
                              keepTime: z.stringbool().exactOptional(),
                              params: z.string().exactOptional(),
                              tags: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .exactOptional(),
                              targetBlank: z.stringbool().exactOptional(),
                              title: z.string().exactOptional(),
                              tooltip: z.string().exactOptional(),
                              type: z.string().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                      mappingType: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      mappingTypes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              name: z.string().exactOptional(),
                              value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                      maxDataPoints: z
                        .object({
                          Valid: z.stringbool().exactOptional(),
                          Value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        })
                        .exactOptional(),
                      minSpan: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      mode: z.string().exactOptional(),
                      nameFilter: z.string().exactOptional(),
                      nullPointMode: z.string().exactOptional(),
                      onlyAlertsOnDashboard: z.stringbool().exactOptional(),
                      options: z
                        .object({
                          colorMode: z.string().exactOptional(),
                          content: z.string().exactOptional(),
                          displayMode: z.string().exactOptional(),
                          graphMode: z.string().exactOptional(),
                          justifyMode: z.string().exactOptional(),
                          mode: z.string().exactOptional(),
                          orientation: z.string().exactOptional(),
                          reduceOptions: z
                            .object({
                              calcs: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .exactOptional(),
                              fields: z.string().exactOptional(),
                              values: z.stringbool().exactOptional(),
                            })
                            .exactOptional(),
                          textMode: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      pageSize: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      panels: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(PanelSchema),
                        )
                        .exactOptional(),
                      percentage: z.stringbool().exactOptional(),
                      pointradius: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      points: z.stringbool().exactOptional(),
                      postfix: z.string().exactOptional(),
                      postfixFontSize: z.string().exactOptional(),
                      prefix: z.string().exactOptional(),
                      prefixFontSize: z.string().exactOptional(),
                      query: z.string().exactOptional(),
                      rangeMaps: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(RangeMapSchema),
                        )
                        .exactOptional(),
                      recent: z.stringbool().exactOptional(),
                      renderer: z.string().exactOptional(),
                      repeat: z.string().exactOptional(),
                      repeatPanelId: z.coerce
                        .bigint()
                        .pipe(z.uint64())
                        .meta({
                          description:
                            'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                        })
                        .exactOptional(),
                      reverseYBuckets: z.stringbool().exactOptional(),
                      rightYAxisLabel: z.string().exactOptional(),
                      scopedVars: z
                        .record(
                          z.string(),
                          z.object({
                            selected: z.stringbool().exactOptional(),
                            text: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      scroll: z.stringbool().exactOptional(),
                      search: z.stringbool().exactOptional(),
                      seriesOverrides: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                bars: z.stringbool().exactOptional(),
                                color: z.string().exactOptional(),
                                dashes: z.stringbool().exactOptional(),
                                fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                fillBelowTo: z.string().exactOptional(),
                                legend: z.stringbool().exactOptional(),
                                lines: z.stringbool().exactOptional(),
                                linewidth: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                nullPointMode: z.string().exactOptional(),
                                stack: z
                                  .object({
                                    Flag: z.stringbool().exactOptional(),
                                    Value: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                transform: z.string().exactOptional(),
                                yaxis: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                zindex: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              })
                              .meta({ description: 'for a graph panel' }),
                          ),
                        )
                        .exactOptional(),
                      show: z.string().exactOptional(),
                      showHeader: z.stringbool().exactOptional(),
                      sort: z
                        .object({
                          col: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          desc: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      sortOrder: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      spaceLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      span: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      sparkline: z
                        .object({
                          fillColor: z.string().exactOptional(),
                          full: z.stringbool().exactOptional(),
                          lineColor: z.string().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          ymax: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          ymin: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'for a stat' })
                        .exactOptional(),
                      stack: z.stringbool().exactOptional(),
                      starred: z.stringbool().exactOptional(),
                      stateFilter: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      steppedLine: z.stringbool().exactOptional(),
                      styles: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                colorMode: z.string().exactOptional(),
                                colors: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                dateFormat: z.string().exactOptional(),
                                decimals: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                                link: z.stringbool().exactOptional(),
                                linkTargetBlank: z.stringbool().exactOptional(),
                                linkTooltip: z.string().exactOptional(),
                                linkUrl: z.string().exactOptional(),
                                mappingType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                pattern: z.string().exactOptional(),
                                thresholds: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                type: z.string().exactOptional(),
                                unit: z.string().exactOptional(),
                                valueMaps: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(ValueMapSchema),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'for a table' }),
                          ),
                        )
                        .exactOptional(),
                      tags: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      targets: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                aliasBy: z.string().exactOptional(),
                                alignOptions: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z
                                        .object({
                                          expanded: z.stringbool().exactOptional(),
                                          label: z.string().exactOptional(),
                                          options: z
                                            .preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z
                                                  .object({
                                                    label: z.string().exactOptional(),
                                                    metricKinds: z
                                                      .preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(z.string()),
                                                      )
                                                      .exactOptional(),
                                                    text: z.string().exactOptional(),
                                                    value: z.string().exactOptional(),
                                                    valueTypes: z
                                                      .preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(z.string()),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                  }),
                                              ),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                        }),
                                    ),
                                  )
                                  .exactOptional(),
                                alignmentPeriod: z.string().exactOptional(),
                                bucketAggs: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        field: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        settings: z
                                          .object({
                                            interval: z.string().exactOptional(),
                                            min_doc_count: z.object({}).exactOptional(),
                                            order: z.string().exactOptional(),
                                            orderBy: z.string().exactOptional(),
                                            size: z.string().exactOptional(),
                                          })
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                crossSeriesReducer: z.string().exactOptional(),
                                datasource: z.string().exactOptional(),
                                dimensions: z.record(z.string(), z.string()).exactOptional(),
                                dsType: z
                                  .string()
                                  .meta({ description: 'For Elasticsearch' })
                                  .exactOptional(),
                                expr: z
                                  .string()
                                  .meta({ description: 'For Prometheus' })
                                  .exactOptional(),
                                filters: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                format: z.string().exactOptional(),
                                group: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        params: z
                                          .preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          )
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                groupBys: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                hide: z.stringbool().exactOptional(),
                                instant: z.stringbool().exactOptional(),
                                interval: z.string().exactOptional(),
                                intervalFactor: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                legendFormat: z.string().exactOptional(),
                                measurement: z
                                  .string()
                                  .meta({ description: 'For InfluxDB' })
                                  .exactOptional(),
                                metricColumn: z.string().exactOptional(),
                                metricKind: z.string().exactOptional(),
                                metricName: z.string().exactOptional(),
                                metricType: z.string().exactOptional(),
                                metrics: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        field: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                namespace: z
                                  .string()
                                  .meta({ description: 'For CloudWatch' })
                                  .exactOptional(),
                                perSeriesAligner: z.string().exactOptional(),
                                period: z.string().exactOptional(),
                                projectName: z
                                  .string()
                                  .meta({
                                    description:
                                      'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                  })
                                  .exactOptional(),
                                query: z.string().exactOptional(),
                                rawQuery: z.stringbool().exactOptional(),
                                rawSql: z.string().exactOptional(),
                                refId: z.string().exactOptional(),
                                region: z.string().exactOptional(),
                                select: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            params: z
                                              .preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.string()),
                                              )
                                              .exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      ),
                                    ),
                                  )
                                  .exactOptional(),
                                statistics: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                step: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                table: z
                                  .string()
                                  .meta({ description: 'For PostgreSQL' })
                                  .exactOptional(),
                                target: z
                                  .string()
                                  .meta({ description: 'For Graphite' })
                                  .exactOptional(),
                                timeColumn: z.string().exactOptional(),
                                timeField: z.string().exactOptional(),
                                valueType: z.string().exactOptional(),
                                where: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        datatype: z.string().exactOptional(),
                                        name: z.string().exactOptional(),
                                        params: z
                                          .preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          )
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'for an any panel' }),
                          ),
                        )
                        .exactOptional(),
                      thresholds: z.string().exactOptional(),
                      timeFrom: z.string().exactOptional(),
                      timeShift: z.string().exactOptional(),
                      title: z.string().exactOptional(),
                      tooltip: z
                        .object({
                          msResolution: z.stringbool().exactOptional(),
                          shared: z.stringbool().exactOptional(),
                          sort: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          value_type: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      tooltipDecimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      transform: z.string().exactOptional(),
                      transparent: z.stringbool().exactOptional(),
                      type: z.string().exactOptional(),
                      valueFontSize: z.string().exactOptional(),
                      valueMaps: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ValueMapSchema),
                        )
                        .exactOptional(),
                      valueName: z.string().exactOptional(),
                      'x-axis': z.stringbool().exactOptional(),
                      xAxis: z.object({ show: z.stringbool().exactOptional() }).exactOptional(),
                      xBucketNumber: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      xBucketSize: z.string().exactOptional(),
                      xaxis: z
                        .object({
                          decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          format: z.string().exactOptional(),
                          label: z.string().exactOptional(),
                          logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          max: z
                            .object({
                              Valid: z.stringbool().exactOptional(),
                              Value: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          min: z
                            .object({
                              Valid: z.stringbool().exactOptional(),
                              Value: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          show: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      'y-axis': z.stringbool().exactOptional(),
                      yAxis: z
                        .object({
                          decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          format: z.string().exactOptional(),
                          logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          max: z.string().exactOptional(),
                          min: z.string().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          splitFactor: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      yBucketBound: z.string().exactOptional(),
                      yBucketNumber: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      yBucketSize: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      y_formats: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      yaxes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                format: z.string().exactOptional(),
                                label: z.string().exactOptional(),
                                logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                max: z
                                  .object({
                                    Valid: z.stringbool().exactOptional(),
                                    Value: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' &&
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      )
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                min: z
                                  .object({
                                    Valid: z.stringbool().exactOptional(),
                                    Value: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' &&
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      )
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                show: z.stringbool().exactOptional(),
                              })
                              .meta({ description: 'for a graph panel' }),
                          ),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              slug: z.string().exactOptional(),
              template_vars: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        datasource: z
                          .object({
                            id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                            name: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'GrafanaDataSource represents a Grafana datasource like Prometheus',
                          })
                          .exactOptional(),
                        hide: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        name: z.string().exactOptional(),
                        query: z.string().exactOptional(),
                        value: z.object({}).exactOptional(),
                      })
                      .meta({
                        description:
                          'GrafanaTemplateVars represents template variables in a bboard',
                      }),
                  ),
                )
                .exactOptional(),
              title: z.string().exactOptional(),
              uid: z.string().exactOptional(),
              uri: z.string().exactOptional(),
            })
            .meta({ description: 'GrafanaBoard represents a Grafana board' })
            .exactOptional(),
          panels: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  alert: z
                    .object({
                      alertRuleTags: z.record(z.string(), z.string()).exactOptional(),
                      conditions: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              evaluator: z
                                .object({
                                  params: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                              val,
                                            )
                                              ? Number(val)
                                              : val,
                                          z.number(),
                                        ),
                                      ),
                                    )
                                    .exactOptional(),
                                  type: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              operator: AlertOperatorSchema.exactOptional(),
                              query: z
                                .object({
                                  params: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(z.string()),
                                    )
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              reducer: z
                                .object({
                                  params: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(z.string()),
                                    )
                                    .exactOptional(),
                                  type: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              type: z.string().exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                      executionErrorState: z.string().exactOptional(),
                      for: z.string().exactOptional(),
                      frequency: z.string().exactOptional(),
                      handler: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      message: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      noDataState: z.string().exactOptional(),
                      notifications: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                disableResolveMessage: z.stringbool().exactOptional(),
                                frequency: z.string().exactOptional(),
                                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                isDefault: z.stringbool().exactOptional(),
                                name: z.string().exactOptional(),
                                sendReminder: z.stringbool().exactOptional(),
                                settings: z.object({}).exactOptional(),
                                type: z.string().exactOptional(),
                                uid: z.string().exactOptional(),
                              })
                              .meta({
                                description:
                                  'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                              }),
                          ),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  aliasColors: z.object({}).exactOptional(),
                  bars: z.stringbool().exactOptional(),
                  cards: z
                    .object({
                      cardPadding: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      cardRound: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  collapsed: z.stringbool().exactOptional(),
                  color: z
                    .object({
                      cardColor: z.string().exactOptional(),
                      colorScale: z.string().exactOptional(),
                      colorScheme: z.string().exactOptional(),
                      exponent: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      max: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      min: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      mode: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  colorBackground: z.stringbool().exactOptional(),
                  colorValue: z.stringbool().exactOptional(),
                  colors: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  columns: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(ColumnSchema),
                    )
                    .exactOptional(),
                  content: z.string().exactOptional(),
                  dashLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  dashboardTags: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  dashes: z.stringbool().exactOptional(),
                  dataFormat: z.string().exactOptional(),
                  datasource: z.string().exactOptional(),
                  decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  description: z.string().exactOptional(),
                  editable: z.stringbool().exactOptional(),
                  error: z.stringbool().exactOptional(),
                  fieldConfig: z
                    .object({
                      defaults: z
                        .object({
                          threshold: z
                            .object({
                              mode: z.string().exactOptional(),
                              steps: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      color: z.string().exactOptional(),
                                      value: z.string().exactOptional(),
                                    }),
                                  ),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          unit: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  folderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  format: z.string().exactOptional(),
                  gauge: z
                    .object({
                      maxValue: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      minValue: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      show: z.stringbool().exactOptional(),
                      thresholdLabels: z.stringbool().exactOptional(),
                      thresholdMarkers: z.stringbool().exactOptional(),
                    })
                    .meta({ description: 'for a stat' })
                    .exactOptional(),
                  gridPos: z
                    .object({
                      h: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      w: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      x: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      y: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    })
                    .exactOptional(),
                  headings: z.stringbool().exactOptional(),
                  height: z.object({}).exactOptional(),
                  hideTimeOverride: z.stringbool().exactOptional(),
                  hideZeroBuckets: z.stringbool().exactOptional(),
                  highlightCards: z.stringbool().exactOptional(),
                  id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  isNew: z.stringbool().exactOptional(),
                  leftYAxisLabel: z.string().exactOptional(),
                  legend: z
                    .object({
                      alignAsTable: z.stringbool().exactOptional(),
                      avg: z.stringbool().exactOptional(),
                      current: z.stringbool().exactOptional(),
                      hideEmpty: z.stringbool().exactOptional(),
                      hideZero: z.stringbool().exactOptional(),
                      max: z.stringbool().exactOptional(),
                      min: z.stringbool().exactOptional(),
                      rightSide: z.stringbool().exactOptional(),
                      show: z.stringbool().exactOptional(),
                      sideWidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      total: z.stringbool().exactOptional(),
                      values: z.stringbool().exactOptional(),
                    })
                    .meta({ description: 'for a graph panel' })
                    .exactOptional(),
                  limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  lines: z.stringbool().exactOptional(),
                  linewidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  links: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          asDropdown: z.stringbool().exactOptional(),
                          dashUri: z.string().exactOptional(),
                          dashboard: z.string().exactOptional(),
                          icon: z.string().exactOptional(),
                          includeVars: z.stringbool().exactOptional(),
                          keepTime: z.stringbool().exactOptional(),
                          params: z.string().exactOptional(),
                          tags: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          targetBlank: z.stringbool().exactOptional(),
                          title: z.string().exactOptional(),
                          tooltip: z.string().exactOptional(),
                          type: z.string().exactOptional(),
                          url: z.string().exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                  mappingType: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  mappingTypes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          name: z.string().exactOptional(),
                          value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                  maxDataPoints: z
                    .object({
                      Valid: z.stringbool().exactOptional(),
                      Value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    })
                    .exactOptional(),
                  minSpan: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                  mode: z.string().exactOptional(),
                  nameFilter: z.string().exactOptional(),
                  nullPointMode: z.string().exactOptional(),
                  onlyAlertsOnDashboard: z.stringbool().exactOptional(),
                  options: z
                    .object({
                      colorMode: z.string().exactOptional(),
                      content: z.string().exactOptional(),
                      displayMode: z.string().exactOptional(),
                      graphMode: z.string().exactOptional(),
                      justifyMode: z.string().exactOptional(),
                      mode: z.string().exactOptional(),
                      orientation: z.string().exactOptional(),
                      reduceOptions: z
                        .object({
                          calcs: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          fields: z.string().exactOptional(),
                          values: z.stringbool().exactOptional(),
                        })
                        .exactOptional(),
                      textMode: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  pageSize: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  panels: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(PanelSchema),
                    )
                    .exactOptional(),
                  percentage: z.stringbool().exactOptional(),
                  pointradius: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                  points: z.stringbool().exactOptional(),
                  postfix: z.string().exactOptional(),
                  postfixFontSize: z.string().exactOptional(),
                  prefix: z.string().exactOptional(),
                  prefixFontSize: z.string().exactOptional(),
                  query: z.string().exactOptional(),
                  rangeMaps: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(RangeMapSchema),
                    )
                    .exactOptional(),
                  recent: z.stringbool().exactOptional(),
                  renderer: z.string().exactOptional(),
                  repeat: z.string().exactOptional(),
                  repeatPanelId: z.coerce
                    .bigint()
                    .pipe(z.uint64())
                    .meta({
                      description: 'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                    })
                    .exactOptional(),
                  reverseYBuckets: z.stringbool().exactOptional(),
                  rightYAxisLabel: z.string().exactOptional(),
                  scopedVars: z
                    .record(
                      z.string(),
                      z.object({
                        selected: z.stringbool().exactOptional(),
                        text: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  scroll: z.stringbool().exactOptional(),
                  search: z.stringbool().exactOptional(),
                  seriesOverrides: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            alias: z.string().exactOptional(),
                            bars: z.stringbool().exactOptional(),
                            color: z.string().exactOptional(),
                            dashes: z.stringbool().exactOptional(),
                            fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            fillBelowTo: z.string().exactOptional(),
                            legend: z.stringbool().exactOptional(),
                            lines: z.stringbool().exactOptional(),
                            linewidth: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            nullPointMode: z.string().exactOptional(),
                            stack: z
                              .object({
                                Flag: z.stringbool().exactOptional(),
                                Value: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            transform: z.string().exactOptional(),
                            yaxis: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            zindex: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          })
                          .meta({ description: 'for a graph panel' }),
                      ),
                    )
                    .exactOptional(),
                  show: z.string().exactOptional(),
                  showHeader: z.stringbool().exactOptional(),
                  sort: z
                    .object({
                      col: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      desc: z.stringbool().exactOptional(),
                    })
                    .meta({ description: 'for a graph panel' })
                    .exactOptional(),
                  sortOrder: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  spaceLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  span: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    )
                    .exactOptional(),
                  sparkline: z
                    .object({
                      fillColor: z.string().exactOptional(),
                      full: z.stringbool().exactOptional(),
                      lineColor: z.string().exactOptional(),
                      show: z.stringbool().exactOptional(),
                      ymax: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      ymin: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                    })
                    .meta({ description: 'for a stat' })
                    .exactOptional(),
                  stack: z.stringbool().exactOptional(),
                  starred: z.stringbool().exactOptional(),
                  stateFilter: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  steppedLine: z.stringbool().exactOptional(),
                  styles: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            alias: z.string().exactOptional(),
                            colorMode: z.string().exactOptional(),
                            colors: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .exactOptional(),
                            dateFormat: z.string().exactOptional(),
                            decimals: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                            link: z.stringbool().exactOptional(),
                            linkTargetBlank: z.stringbool().exactOptional(),
                            linkTooltip: z.string().exactOptional(),
                            linkUrl: z.string().exactOptional(),
                            mappingType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            pattern: z.string().exactOptional(),
                            thresholds: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .exactOptional(),
                            type: z.string().exactOptional(),
                            unit: z.string().exactOptional(),
                            valueMaps: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(ValueMapSchema),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'for a table' }),
                      ),
                    )
                    .exactOptional(),
                  tags: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  targets: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            alias: z.string().exactOptional(),
                            aliasBy: z.string().exactOptional(),
                            alignOptions: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      expanded: z.stringbool().exactOptional(),
                                      label: z.string().exactOptional(),
                                      options: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(
                                            z
                                              .object({
                                                label: z.string().exactOptional(),
                                                metricKinds: z
                                                  .preprocess(
                                                    (val) =>
                                                      val === undefined || Array.isArray(val)
                                                        ? val
                                                        : [val],
                                                    z.array(z.string()),
                                                  )
                                                  .exactOptional(),
                                                text: z.string().exactOptional(),
                                                value: z.string().exactOptional(),
                                                valueTypes: z
                                                  .preprocess(
                                                    (val) =>
                                                      val === undefined || Array.isArray(val)
                                                        ? val
                                                        : [val],
                                                    z.array(z.string()),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                              }),
                                          ),
                                        )
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                    }),
                                ),
                              )
                              .exactOptional(),
                            alignmentPeriod: z.string().exactOptional(),
                            bucketAggs: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.object({
                                    field: z.string().exactOptional(),
                                    id: z.string().exactOptional(),
                                    settings: z
                                      .object({
                                        interval: z.string().exactOptional(),
                                        min_doc_count: z.object({}).exactOptional(),
                                        order: z.string().exactOptional(),
                                        orderBy: z.string().exactOptional(),
                                        size: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    type: z.string().exactOptional(),
                                  }),
                                ),
                              )
                              .exactOptional(),
                            crossSeriesReducer: z.string().exactOptional(),
                            datasource: z.string().exactOptional(),
                            dimensions: z.record(z.string(), z.string()).exactOptional(),
                            dsType: z
                              .string()
                              .meta({ description: 'For Elasticsearch' })
                              .exactOptional(),
                            expr: z
                              .string()
                              .meta({ description: 'For Prometheus' })
                              .exactOptional(),
                            filters: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .exactOptional(),
                            format: z.string().exactOptional(),
                            group: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.object({
                                    params: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    type: z.string().exactOptional(),
                                  }),
                                ),
                              )
                              .exactOptional(),
                            groupBys: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .exactOptional(),
                            hide: z.stringbool().exactOptional(),
                            instant: z.stringbool().exactOptional(),
                            interval: z.string().exactOptional(),
                            intervalFactor: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            legendFormat: z.string().exactOptional(),
                            measurement: z
                              .string()
                              .meta({ description: 'For InfluxDB' })
                              .exactOptional(),
                            metricColumn: z.string().exactOptional(),
                            metricKind: z.string().exactOptional(),
                            metricName: z.string().exactOptional(),
                            metricType: z.string().exactOptional(),
                            metrics: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.object({
                                    field: z.string().exactOptional(),
                                    id: z.string().exactOptional(),
                                    type: z.string().exactOptional(),
                                  }),
                                ),
                              )
                              .exactOptional(),
                            namespace: z
                              .string()
                              .meta({ description: 'For CloudWatch' })
                              .exactOptional(),
                            perSeriesAligner: z.string().exactOptional(),
                            period: z.string().exactOptional(),
                            projectName: z
                              .string()
                              .meta({
                                description:
                                  'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                              })
                              .exactOptional(),
                            query: z.string().exactOptional(),
                            rawQuery: z.stringbool().exactOptional(),
                            rawSql: z.string().exactOptional(),
                            refId: z.string().exactOptional(),
                            region: z.string().exactOptional(),
                            select: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        params: z
                                          .preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          )
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  ),
                                ),
                              )
                              .exactOptional(),
                            statistics: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string()),
                              )
                              .exactOptional(),
                            step: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            table: z
                              .string()
                              .meta({ description: 'For PostgreSQL' })
                              .exactOptional(),
                            target: z
                              .string()
                              .meta({ description: 'For Graphite' })
                              .exactOptional(),
                            timeColumn: z.string().exactOptional(),
                            timeField: z.string().exactOptional(),
                            valueType: z.string().exactOptional(),
                            where: z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z.object({
                                    datatype: z.string().exactOptional(),
                                    name: z.string().exactOptional(),
                                    params: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    type: z.string().exactOptional(),
                                  }),
                                ),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'for an any panel' }),
                      ),
                    )
                    .exactOptional(),
                  thresholds: z.string().exactOptional(),
                  timeFrom: z.string().exactOptional(),
                  timeShift: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  tooltip: z
                    .object({
                      msResolution: z.stringbool().exactOptional(),
                      shared: z.stringbool().exactOptional(),
                      sort: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      value_type: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  tooltipDecimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                  transform: z.string().exactOptional(),
                  transparent: z.stringbool().exactOptional(),
                  type: z.string().exactOptional(),
                  valueFontSize: z.string().exactOptional(),
                  valueMaps: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(ValueMapSchema),
                    )
                    .exactOptional(),
                  valueName: z.string().exactOptional(),
                  'x-axis': z.stringbool().exactOptional(),
                  xAxis: z.object({ show: z.stringbool().exactOptional() }).exactOptional(),
                  xBucketNumber: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  xBucketSize: z.string().exactOptional(),
                  xaxis: z
                    .object({
                      decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      format: z.string().exactOptional(),
                      label: z.string().exactOptional(),
                      logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      max: z
                        .object({
                          Valid: z.stringbool().exactOptional(),
                          Value: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      min: z
                        .object({
                          Valid: z.stringbool().exactOptional(),
                          Value: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      show: z.stringbool().exactOptional(),
                    })
                    .meta({ description: 'for a graph panel' })
                    .exactOptional(),
                  'y-axis': z.stringbool().exactOptional(),
                  yAxis: z
                    .object({
                      decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      format: z.string().exactOptional(),
                      logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      max: z.string().exactOptional(),
                      min: z.string().exactOptional(),
                      show: z.stringbool().exactOptional(),
                      splitFactor: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  yBucketBound: z.string().exactOptional(),
                  yBucketNumber: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  yBucketSize: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .exactOptional(),
                  y_formats: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .exactOptional(),
                  yaxes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            format: z.string().exactOptional(),
                            label: z.string().exactOptional(),
                            logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            max: z
                              .object({
                                Valid: z.stringbool().exactOptional(),
                                Value: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' &&
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number(),
                                  )
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            min: z
                              .object({
                                Valid: z.stringbool().exactOptional(),
                                Value: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' &&
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number(),
                                  )
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            show: z.stringbool().exactOptional(),
                          })
                          .meta({ description: 'for a graph panel' }),
                      ),
                    )
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          templateVars: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
        }),
    ),
  ),
  json: z.array(SelectedGrafanaConfigSchema),
})

export const getApiTelemetryMetricsConfigHandler = defineHandler({ response: PrometheusSchema })

export const postApiTelemetryMetricsConfigHandler = defineHandler({
  form: z.string(),
  json: z.string(),
})

export const deleteApiTelemetryMetricsConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({
  query: z.object({ dashboardSearch: z.string().exactOptional() }),
  response: z.array(GrafanaBoardSchema),
})

export const postApiTelemetryMetricsGrafanaBoardsHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaConfigHandler = defineHandler({ response: GrafanaSchema })

export const postApiTelemetryMetricsGrafanaConfigHandler = defineHandler({
  form: GrafanaConfigParamsSchema,
  json: GrafanaConfigParamsSchema,
})

export const deleteApiTelemetryMetricsGrafanaConfigHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaPingHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaQueryHandler = defineHandler({})

export const getApiTelemetryMetricsGrafanaScanHandler = defineHandler({
  response: z.record(z.string(), z.array(ServiceSchema)),
})

export const getApiTelemetryMetricsPingHandler = defineHandler({})

export const getApiTelemetryMetricsQueryHandler = defineHandler({})

export const getApiTelemetryMetricsStaticBoardHandler = defineHandler({
  response: z.record(z.string(), GrafanaBoardSchema),
})

export const getApiUserLoginHandler = defineHandler({})

export const getApiUserLogoutHandler = defineHandler({})

export const getApiUserPerformanceProfilesHandler = defineHandler({
  response: PerformanceProfilesAPIResponseSchema,
})

export const postApiUserPerformanceProfilesHandler = defineHandler({
  form: z
    .object({
      concurrent_request: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'number of concurrent requests' })
        .exactOptional(),
      duration: z.string().meta({ description: 'duration of tests e.g. 30s' }).exactOptional(),
      endpoints: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'array of urls of performance results' })
        .exactOptional(),
      load_generators: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'array of load generators' })
        .exactOptional(),
      name: z.string().meta({ description: 'name of performance profile' }).exactOptional(),
      qps: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'qps in integer' })
        .exactOptional(),
      service_mesh: z
        .string()
        .meta({ description: 'service mesh for performance tests' })
        .exactOptional(),
    })
    .meta({
      description:
        'PerformanceProfileParameters structs contains parameters to save a performance profile',
    }),
  json: PerformanceProfileParametersSchema,
  response: PerformanceProfileSchema,
})

export const getApiUserPerformanceProfilesResultsHandler = defineHandler({
  response: PerformanceResultsAPIResponseSchema,
})

export const getApiUserPerformanceProfilesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PerformanceProfileSchema,
})

export const deleteApiUserPerformanceProfilesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const getApiUserPerformanceProfilesIdResultsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PerformanceResultsAPIResponseSchema,
})

export const getApiUserPerformanceProfilesIdRunHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiUserPrefsHandler = defineHandler({ response: PreferenceSchema })

export const postApiUserPrefsHandler = defineHandler({ response: PreferenceSchema })

export const getApiUserPrefsPerfHandler = defineHandler({
  query: z.object({ uuid: z.uuid().exactOptional() }),
  response: PerformanceTestConfigSchema,
})

export const postApiUserPrefsPerfHandler = defineHandler({
  form: z.object({
    clients: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            body: z.string().exactOptional(),
            connections: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            content_type: z.string().exactOptional(),
            cookies: z.record(z.string(), z.string()).exactOptional(),
            endpoint_urls: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            headers: z.record(z.string(), z.string()).exactOptional(),
            internal: z.stringbool().exactOptional(),
            load_generator: z.string().exactOptional(),
            protocol: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            rps: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          }),
        ),
      )
      .meta({ description: 'Single or distributed load generators' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Length of time the endpoint will be under load' })
      .exactOptional(),
    id: z.string().exactOptional(),
    labels: z.record(z.string(), z.string()).exactOptional(),
    name: z.string().exactOptional(),
    smp_version: z.string().meta({ description: 'Spec version' }).exactOptional(),
  }),
  json: PerformanceTestConfigSchema,
})

export const deleteApiUserPrefsPerfHandler = defineHandler({
  query: z.object({ uuid: z.uuid().exactOptional() }),
})

export const getApiUserSchedulesHandler = defineHandler({ response: SchedulesAPIResponseSchema })

export const postApiUserSchedulesHandler = defineHandler({ response: ScheduleSchema })

export const getApiUserSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ScheduleSchema,
})

export const deleteApiUserSchedulesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SchedulesAPIResponseSchema,
})

export const getApiUserTokenHandler = defineHandler({})

export const postApiUserTokenHandler = defineHandler({})

export const getProviderHandler = defineHandler({})
