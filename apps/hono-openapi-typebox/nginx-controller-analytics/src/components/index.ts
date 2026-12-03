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

export const AlertSchema = Type.Object(
  {
    uid: Type.String({ format: 'uuid' }),
    dimensions: Type.Record(Type.String(), Type.String()),
    startedTimestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the Alert started.',
      examples: ['2019-07-29T09:12:33.001Z'],
    }),
    startedValue: Type.Number({
      description: 'Value of the metric that caused the Alert to start.',
    }),
    lastCheckedTimestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the Alert was last checked.',
      examples: ['2019-07-29T09:12:33.001Z'],
    }),
    lastCheckedValue: Type.Number({
      description: 'Value of the metric when the Alert was last checked.',
    }),
  },
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertRuleStatusSchema = Type.Object(
  {
    alertsCount: Type.Optional(
      Type.Integer({
        description: 'Number of times an Alert for the Alert Rule has been started since creation.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('ok'), Type.Literal('ongoing')], {
        description:
          'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
      }),
    ),
    lastStartedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status.",
        examples: ['2019-07-29T09:12:33.001Z'],
      }),
    ),
    lastExpiredTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status.",
        examples: ['2019-07-29T09:12:33.001Z'],
      }),
    ),
    lastCheckedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last successful check of the Alert Rule.',
        examples: ['2019-07-29T09:12:33.001Z'],
      }),
    ),
  },
  { ref: 'AlertRuleStatus' },
)

export type AlertRuleStatus = Static<typeof AlertRuleStatusSchema>

export const SelfLinksSchema = Type.Object(
  {
    rel: Type.Optional(
      Type.String({
        description:
          '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
        examples: ['/api/v1/services/environments/prod'],
      }),
    ),
  },
  {
    ref: 'SelfLinks',
    description:
      'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
  },
)

export type SelfLinks = Static<typeof SelfLinksSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ResourceMetaSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[^A-Z\\s\\x00-\\x1f\\x60\\x7f\\;\\*\\"\\[\\]\\{\\}\\\\\\/%\\?:=&\\~\\^|#<>]+$',
      minLength: 1,
      maxLength: 1024,
      description:
        'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
      examples: ['resource-name'],
    }),
    displayName: Type.Optional(
      Type.String({
        description:
          '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
        examples: ['My Display Name'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
        examples: [
          'This is a sample description string. It provides information about the resource.',
        ],
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
        examples: ['<collection>-<object>'],
      }),
    ),
    uid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
        examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
        examples: [['production_public', 'dev', 'new_app', 'us-west-1', 'emea']],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'The `ref` field contains a reference to another NGINX Controller resource.\n',
        examples: ['/services/environments/prod'],
      }),
    ),
    links: Type.Optional(SelfLinksSchema),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
        examples: ['2019-07-29T09:12:33.001Z'],
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
        examples: ['2019-07-29T10:12:33.001Z'],
      }),
    ),
  },
  { ref: 'ResourceMeta' },
)

export type ResourceMeta = Static<typeof ResourceMetaSchema>

export const AlertRuleSchema = Type.Object(
  {
    metadata: ResourceMetaSchema,
    userEmail: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email of the user who created the Alert Rule.',
        readOnly: true,
      }),
    ),
    metric: Type.String({
      description: 'A valid metric from the catalog.',
      examples: ['upstream.network.latency.max'],
    }),
    aggregation: Type.Optional(
      Type.String({
        description: 'Aggregation of the metric over the configured period of time.',
        readOnly: true,
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
        examples: [
          "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
        ],
      }),
    ),
    groupBy: Type.Optional(
      Type.String({
        description:
          'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
        examples: ['app,environment'],
      }),
    ),
    threshold: Type.Number({
      description: 'Threshold to which the metric value will be compared to.',
    }),
    operator: Type.Union([Type.Literal('ge'), Type.Literal('le')], {
      description:
        'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
    }),
    period: Type.String({
      description:
        'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
      examples: ['1h'],
    }),
    notificationType: Type.Optional(
      Type.Literal('email', {
        description:
          'Defines how notifications about triggered Alerts will be delivered to the user.',
      }),
    ),
    emailAddresses: Type.Optional(
      Type.Array(Type.String({ format: 'email', examples: ['user@example.com'] }), {
        minItems: 1,
        uniqueItems: true,
      }),
    ),
    mute: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
        default: false,
      }),
    ),
    status: Type.Optional(AlertRuleStatusSchema),
  },
  { ref: 'AlertRule' },
)

export type AlertRule = Static<typeof AlertRuleSchema>

export const ErrorDetailSchema = Type.Object(
  {
    description: Type.String({
      description:
        'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
      examples: [
        'Error doing <action>: <reason for error>. This can lead to <potential consequences>. Try <action> to resolve the issue.',
      ],
    }),
  },
  { ref: 'ErrorDetail' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorModelSchema = Type.Object(
  {
    message: Type.String({
      description: 'A human-readable message, in English, that describes the error.\n',
      examples: ['Error doing <action>.'],
    }),
    code: Type.Integer({
      description:
        'A numeric error code that can be used to identify errors for support purposes.\n',
      examples: [1234567],
    }),
    details: Type.Optional(Type.Array(ErrorDetailSchema)),
  },
  { ref: 'ErrorModel' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const TimeSchema = Type.String({
  ref: 'Time',
  description:
    'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
  examples: ['2019-08-07T09:57:36.088757764Z'],
})

export type Time = Static<typeof TimeSchema>

export const MetricQueryMetadataSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-08-07T09:57:36.088757764Z'] }),
    ),
    endTime: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-08-07T09:57:36.088757764Z'] }),
    ),
    resolution: Type.Optional(Type.String({ examples: ['30m'] })),
  },
  { ref: 'MetricQueryMetadata' },
)

export type MetricQueryMetadata = Static<typeof MetricQueryMetadataSchema>

export const SeriesSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Record(Type.String(), Type.String(), { examples: [{ app: 'app1', env: 'prod' }] }),
    ),
    timestamps: Type.Optional(
      Type.Array(Type.String({ format: 'date-time' }), {
        examples: [['2019-08-07T09:57:30', '2019-08-07T09:57:35']],
      }),
    ),
    values: Type.Optional(Type.Array(Type.Number(), { examples: [[4.2, 4.4]] })),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const MetricSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['plus.upstream.response.count'] })),
    aggr: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVG'),
          Type.Literal('COUNT'),
          Type.Literal('SUM'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('RATE'),
        ],
        { examples: ['AVG'] },
      ),
    ),
    series: Type.Optional(Type.Array(SeriesSchema)),
  },
  {
    ref: 'Metric',
    description:
      'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const MetricResponseMetadataSchema = Type.Object(
  { warning: Type.Optional(Type.String()) },
  { ref: 'MetricResponseMetadata' },
)

export type MetricResponseMetadata = Static<typeof MetricResponseMetadataSchema>

export const MetricQueryResultSchema = Type.Object(
  {
    queryMetadata: Type.Optional(MetricQueryMetadataSchema),
    metrics: Type.Optional(Type.Array(MetricSchema)),
    responseMetadata: Type.Optional(MetricResponseMetadataSchema),
  },
  { ref: 'MetricQueryResult' },
)

export type MetricQueryResult = Static<typeof MetricQueryResultSchema>

export const NamedLinksSchema = Type.Intersect(
  [
    SelfLinksSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'The name of the linked resource.\n',
            examples: ['production'],
          }),
        ),
        displayName: Type.Optional(
          Type.String({
            description: 'A user friendly resource name.',
            examples: ['Production Environment'],
          }),
        ),
      },
      {
        description:
          'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
      },
    ),
  ],
  { ref: 'NamedLinks' },
)

export type NamedLinks = Static<typeof NamedLinksSchema>

export const ResourceRefSchema = Type.Object(
  {
    ref: Type.String({
      description: 'A reference to another NGINX Controller resource.\n',
      examples: ['/services/environments/prod'],
    }),
    links: Type.Optional(NamedLinksSchema),
  },
  { ref: 'ResourceRef' },
)

export type ResourceRef = Static<typeof ResourceRefSchema>

export const MetricDescriptionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['nginx.http.request.bytes_sent'] })),
    description: Type.Optional(Type.String({ examples: ['Number of bytes sent to clients.'] })),
    unit: Type.Optional(Type.String({ examples: ['bytes'] })),
    aggregations: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AVG'),
          Type.Literal('COUNT'),
          Type.Literal('SUM'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
        ]),
        { examples: [['AVG', 'SUM']] },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('counter'), Type.Literal('gauge'), Type.Literal('incremental')], {
        examples: ['incremental'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
        examples: [['nginx', 'apimgmt_environment', 'apimgmt_definition', 'apimgmt_entry_point']],
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(ResourceRefSchema, {
        description: 'An array of the Dimensions that apply to a Metrics Catalog resource.',
      }),
    ),
  },
  {
    ref: 'MetricDescription',
    description: 'The information record for a Metrics Catalog resource.',
  },
)

export type MetricDescription = Static<typeof MetricDescriptionSchema>

export const MetricDescriptionRecordSchema = Type.Object(
  { metadata: ResourceMetaSchema, currentStatus: MetricDescriptionSchema },
  { ref: 'MetricDescriptionRecord' },
)

export type MetricDescriptionRecord = Static<typeof MetricDescriptionRecordSchema>

export const ListMetricsDescriptionsResponseSchema = Type.Object(
  { items: Type.Optional(Type.Array(MetricDescriptionRecordSchema)) },
  { ref: 'ListMetricsDescriptionsResponse' },
)

export type ListMetricsDescriptionsResponse = Static<typeof ListMetricsDescriptionsResponseSchema>

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export type MetricDescriptionResponse = Static<typeof MetricDescriptionResponseSchema>

export const DimensionDescriptionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['instance'] })),
    description: Type.Optional(Type.String({ examples: ['Instance name.'] })),
    type: Type.Optional(
      Type.Union([Type.Literal('string'), Type.Literal('int'), Type.Literal('list')], {
        examples: ['string'],
      }),
    ),
    metrics: Type.Optional(
      Type.Array(ResourceRefSchema, {
        description: 'An array of the Metrics that the Dimensions resource applies to.',
      }),
    ),
  },
  {
    ref: 'DimensionDescription',
    description: 'The information record for a Dimensions Catalog resource.',
  },
)

export type DimensionDescription = Static<typeof DimensionDescriptionSchema>

export const DimensionDescriptionRecordSchema = Type.Object(
  { metadata: ResourceMetaSchema, currentStatus: DimensionDescriptionSchema },
  { ref: 'DimensionDescriptionRecord' },
)

export type DimensionDescriptionRecord = Static<typeof DimensionDescriptionRecordSchema>

export const ListDimensionsDescriptionsResponseSchema = Type.Object(
  { items: Type.Optional(Type.Array(DimensionDescriptionRecordSchema)) },
  { ref: 'ListDimensionsDescriptionsResponse' },
)

export type ListDimensionsDescriptionsResponse = Static<
  typeof ListDimensionsDescriptionsResponseSchema
>

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export type GetDimensionDescriptionResponse = Static<typeof GetDimensionDescriptionResponseSchema>

export const PaginationLinksSchema = Type.Object(
  { next: Type.Optional(SelfLinksSchema), prev: Type.Optional(SelfLinksSchema) },
  { ref: 'PaginationLinks' },
)

export type PaginationLinks = Static<typeof PaginationLinksSchema>

export const MetadataPaginationSchema = Type.Object(
  {
    pageToken: Type.String({ examples: ['1594048781'] }),
    links: Type.Optional(PaginationLinksSchema),
    total: Type.Optional(Type.Integer({ examples: [3600] })),
  },
  { ref: 'MetadataPagination' },
)

export type MetadataPagination = Static<typeof MetadataPaginationSchema>

export const MetadataSchema = Type.Object(
  { pagination: Type.Optional(MetadataPaginationSchema) },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const EventSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-08-07T09:57:36.088757764Z'] }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['00112233-4455-6677-8899-aabbccddeeff'] }),
    ),
    message: Type.Optional(
      Type.String({ examples: ['nginx stub_status detected, https://127.0.0.1:443/basic_status'] }),
    ),
    count: Type.Optional(Type.Integer({ examples: [99] })),
    category: Type.Optional(Type.String()),
    level: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEBUG'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
          Type.Literal('CRITICAL'),
        ],
        { examples: ['INFO'] },
      ),
    ),
    hostname: Type.Optional(Type.String({ examples: ['d0784771a503'] })),
    alias: Type.Optional(Type.String({ examples: ['my_system'] })),
    status: Type.Optional(Type.String({ examples: ['success'] })),
    error: Type.Optional(Type.String()),
    local_id: Type.Optional(
      Type.String({
        examples: ['d23c85484ee760ee5f4619c0434e1968b5290964487541da0889964eb783613c'],
      }),
    ),
    root_uuid: Type.Optional(Type.String({ examples: ['759e842f6b9f51a7803f57da1e9f5ae8'] })),
    tags: Type.Optional(Type.Array(Type.String(), { examples: ['["tag1", "tag2"]'] })),
    instance: Type.Optional(Type.String({ examples: ['2'] })),
    location: Type.Optional(Type.String({ examples: ['unspecified'] })),
    correlationId: Type.Optional(Type.String({ examples: ['e5f355e4de82edd0afcd74ef6c1ee6aa'] })),
    'http.request_endpoint': Type.Optional(
      Type.String({ examples: ['/services/environments/dev/apps/app/components/25'] }),
    ),
    'http.request_method': Type.Optional(Type.String({ examples: ['POST'] })),
    user: Type.Optional(Type.String({ examples: ['admin@nginx.test'] })),
    environment: Type.Optional(Type.String({ examples: ['dev-environment'] })),
    app: Type.Optional(Type.String({ examples: ['finance-app'] })),
    component: Type.Optional(Type.String({ examples: ['secure-component'] })),
    gateway: Type.Optional(Type.String({ examples: ['dev-gateway'] })),
    request_outcome: Type.Optional(
      Type.Union([Type.Literal('REJECTED'), Type.Literal('PASSED')], { examples: ['REJECTED'] }),
    ),
    request_outcome_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECURITY_WAF_OK'),
          Type.Literal('SECURITY_WAF_VIOLATION'),
          Type.Literal('SECURITY_WAF_FLAGGED'),
          Type.Literal('SECURITY_WAF_BYPASS'),
          Type.Literal('SECURITY_NGINX_VIOLATION'),
          Type.Literal('SECURITY_WAF_VIOLATION_TRANSPARENT'),
        ],
        { examples: ['SECURITY_WAF_FLAGGED'] },
      ),
    ),
    'http.response_code': Type.Optional(Type.Integer({ examples: [200] })),
    'http.hostname': Type.Optional(Type.String({ examples: ['itay-108-117.f5net.com'] })),
    'http.remote_addr': Type.Optional(Type.String({ examples: ['127.0.0.1'] })),
    'http.remote_port': Type.Optional(Type.Integer({ examples: [4000] })),
    'http.server_addr': Type.Optional(Type.String({ examples: ['0.0.0.0'] })),
    'http.server_port': Type.Optional(Type.Integer({ examples: [80] })),
    'http.request': Type.Optional(
      Type.String({
        examples: [
          'GET /test.exe HTTP/1.1\\r\\nUser-Agent: curl/7.29.0\\r\\nHost: localhost\\r\\nAccept: */*\\r\\n',
        ],
      }),
    ),
    'waf.support_id': Type.Optional(Type.String({ examples: ['161339000577578694'] })),
    'waf.signature_ids': Type.Optional(Type.String({ examples: ['200001475,200000098'] })),
    'waf.policy': Type.Optional(Type.String({ examples: ['/Common/policy1'] })),
    'waf.attack_types': Type.Optional(
      Type.String({
        examples: ['Non-browser Client,Abuse of Functionality,Cross Site Scripting (XSS)'],
      }),
    ),
    'waf.violation_rating': Type.Optional(
      Type.Union(
        [
          Type.Literal('RISK_COULD_NOT_BE_DETERMINED'),
          Type.Literal('POSSIBLE_ATTACK'),
          Type.Literal('MOST_LIKELY_ATTACK'),
        ],
        { examples: ['MOST_LIKELY_ATTACK'] },
      ),
    ),
    'waf.signature_names': Type.Optional(
      Type.String({ examples: ['XSS script tag end (Parameter) (2),XSS script tag (Parameter)'] }),
    ),
    'waf.is_truncated': Type.Optional(Type.String({ examples: ['true'] })),
    'waf.signature_cves': Type.Optional(Type.String({ examples: ['CVE-2017-8759,CVE-2015-1641'] })),
    'waf.sub_violations': Type.Optional(
      Type.String({
        examples: ['HTTP protocol compliance failed:Host header contains IP address'],
      }),
    ),
    'waf.violations': Type.Optional(
      Type.String({
        examples: [
          'HTTP protocol compliance failed,Illegal meta character in value,Attack signature detected',
        ],
      }),
    ),
    'waf.x_forwarded_for_header_value': Type.Optional(
      Type.String({ examples: ['87.233.120.158'] }),
    ),
    'waf.bot_anomalies': Type.Optional(
      Type.String({ examples: ['Search Engine Verification Failed'] }),
    ),
    'waf.bot_category': Type.Optional(Type.String({ examples: ['Search Engine'] })),
    'waf.bot_client_class': Type.Optional(Type.String({ examples: ['Malicious Bot'] })),
    'waf.bot_signature_name': Type.Optional(Type.String({ examples: ['Google'] })),
    'waf.enforced_bot_anomalies': Type.Optional(
      Type.String({ examples: ['Search Engine Verification Failed'] }),
    ),
    action_type: Type.Optional(Type.String({ examples: ['login'] })),
    action_outcome: Type.Optional(Type.String({ examples: ['success'] })),
    'auth_provider.name': Type.Optional(Type.String({ examples: ['local'] })),
    'auth_provider.type': Type.Optional(Type.String({ examples: ['BASIC'] })),
    resource_name: Type.Optional(Type.String({ examples: ['datadog-forwarder'] })),
    big_ip_address: Type.Optional(Type.String({ examples: ['https://87.233.120.158'] })),
    workload_health_state: Type.Optional(Type.String({ examples: ['unhealthy'] })),
  },
  { ref: 'Event', description: 'An Event is a system message.' },
)

export type Event = Static<typeof EventSchema>

export const EventQueryResultSchema = Type.Object(
  { Metadata: Type.Optional(MetadataSchema), items: Type.Optional(Type.Array(EventSchema)) },
  { ref: 'EventQueryResult' },
)

export type EventQueryResult = Static<typeof EventQueryResultSchema>

export const ForwarderStreamSchema = Type.Object(
  {
    outputFormat: Type.Union(
      [
        Type.Literal('SPLUNK'),
        Type.Literal('DATADOG'),
        Type.Literal('SYSLOG'),
        Type.Literal('OTLP'),
      ],
      {
        description: 'The format in which you want to send data to the Collector.\n',
        examples: ['SPLUNK'],
      },
    ),
    inputDataType: Type.Union([Type.Literal('METRICS'), Type.Literal('EVENTS')], {
      description: 'The type of data that the stream is processing.',
      examples: ['METRICS'],
    }),
    selector: Type.String({
      description:
        "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
      examples: [
        "names=http.request.count,http.request.*,*latency*&filter=((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
      ],
    }),
  },
  {
    ref: 'ForwarderStream',
    description:
      'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
  },
)

export type ForwarderStream = Static<typeof ForwarderStreamSchema>

export const DesiredStateSchema = Type.Object(
  {
    integrationRef: ResourceRefSchema,
    collectorType: Type.Union(
      [Type.Literal('DATADOG'), Type.Literal('SPLUNK'), Type.Literal('SYSLOG')],
      {
        description:
          'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
      },
    ),
    streams: Type.Array(ForwarderStreamSchema),
  },
  { ref: 'DesiredState' },
)

export type DesiredState = Static<typeof DesiredStateSchema>

export const ConfigStateTallySchema = Type.Object(
  {
    isConfigured: Type.Optional(
      Type.Boolean({ description: 'The configuration operation is complete.' }),
    ),
    isConfiguring: Type.Optional(
      Type.Boolean({
        description: 'The configuration of the resource, or of its child(ren), is in process.',
      }),
    ),
    isError: Type.Optional(
      Type.Boolean({
        description: 'An error occurred while configuring the resource or its child(ren).',
      }),
    ),
    isDeleting: Type.Optional(
      Type.Boolean({
        description: 'A delete operation is in progress for the resource or its child(ren).',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of resources to which the configuration operation applies.',
      }),
    ),
    configured: Type.Optional(
      Type.Integer({
        description: 'The number of resources that have a complete and valid configuration.',
      }),
    ),
    configuring: Type.Optional(
      Type.Integer({
        description: 'The number of resources that are in the process of being configured.',
      }),
    ),
    error: Type.Optional(
      Type.Integer({
        description:
          'The number of resources that have encountered an error during the configuration process.',
      }),
    ),
    deleting: Type.Optional(
      Type.Integer({
        description: 'The number of resources that are in the process of being deleted.',
      }),
    ),
  },
  { ref: 'ConfigStateTally' },
)

export type ConfigStateTally = Static<typeof ConfigStateTallySchema>

export const ConfigConditionSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The condition type.' })),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable message that provides additional information about the configuration operation.',
      }),
    ),
  },
  { ref: 'ConfigCondition' },
)

export type ConfigCondition = Static<typeof ConfigConditionSchema>

export const ConfigStateSchema = Type.Object(
  {
    selfConfigState: Type.Optional(ConfigStateTallySchema),
    childrenConfigState: Type.Optional(ConfigStateTallySchema),
    conditions: Type.Optional(Type.Array(ConfigConditionSchema)),
  },
  {
    ref: 'ConfigState',
    description:
      "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
  },
)

export type ConfigState = Static<typeof ConfigStateSchema>

export const CurrentStatusSchema = Type.Object(
  {
    state: ConfigStateSchema,
    integrationRef: ResourceRefSchema,
    collectorType: Type.Union(
      [
        Type.Literal('DATADOG'),
        Type.Literal('SPLUNK'),
        Type.Literal('SYSLOG'),
        Type.Literal('OTLP_HTTP'),
        Type.Literal('OTLP_GRPC'),
      ],
      {
        description:
          'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
      },
    ),
    streams: Type.Array(ForwarderStreamSchema),
  },
  { ref: 'CurrentStatus' },
)

export type CurrentStatus = Static<typeof CurrentStatusSchema>

export const ForwarderSchema = Type.Object(
  {
    metadata: ResourceMetaSchema,
    desiredState: DesiredStateSchema,
    currentStatus: Type.Optional(CurrentStatusSchema),
  },
  {
    ref: 'Forwarder',
    examples: [
      {
        metadata: {
          name: 'splunk',
          displayName: 'Splunk - Metrics',
          description: 'Metrics forwarder going to Splunk HEC',
          kind: 'forwarder',
          uid: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
          links: { rel: '/api/v1/analytics/forwarders/splunk' },
          createTime: '2019-07-29T09:12:33.001Z',
          updateTime: '2019-07-29T10:12:33.001Z',
        },
        desiredState: {
          collectorType: 'SPLUNK',
          integrationRef: { ref: '/platform/integrations/new_splunk_hec' },
          streams: [
            {
              inputDataType: 'METRICS',
              outputFormat: 'SPLUNK',
              selector: "names=http.request.bytes_rcvd&filter=app='myapp'",
            },
            {
              inputDataType: 'METRICS',
              outputFormat: 'SPLUNK',
              selector: "names=http.request.count&filter=app='myapp'",
            },
          ],
        },
        currentStatus: {
          state: {
            selfConfigState: {
              isConfigured: false,
              isConfiguring: true,
              isError: false,
              isDeleting: false,
              total: 1,
              configured: 0,
              configuring: 1,
              error: 0,
              deleting: 0,
            },
          },
          collectorType: 'SPLUNK',
          integrationRef: { ref: '/platform/integrations/splunk_hec' },
          streams: [
            {
              inputDataType: 'METRICS',
              outputFormat: 'SPLUNK',
              selector: "names=http.request.bytes_rcvd&filter=app='myapp'",
            },
            {
              inputDataType: 'METRICS',
              outputFormat: 'SPLUNK',
              selector: "names=http.request.count&filter=app='myapp'",
            },
          ],
        },
      },
    ],
  },
)

export type Forwarder = Static<typeof ForwarderSchema>

export const ForwarderListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ForwarderSchema, { description: 'List of Forwarder resources.' }),
    ),
  },
  {
    ref: 'ForwarderListResponse',
    examples: [
      {
        items: [
          {
            metadata: {
              name: 'splunk',
              displayName: 'Splunk - Metrics',
              description: 'Metrics forwarder going to Splunk HEC',
              kind: 'forwarder',
              uid: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
              links: { rel: '/api/v1/analytics/forwarders/splunk' },
              createTime: '2019-07-29T09:12:33.001Z',
              updateTime: '2019-07-29T10:12:33.001Z',
            },
            desiredState: {
              collectorType: 'SPLUNK',
              integrationRef: { ref: '/platform/integrations/splunk_hec' },
              streams: [
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: 'names=http.request.bytes_rcvd',
                },
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: 'names=http.request.count',
                },
              ],
            },
            currentStatus: {
              state: {
                selfConfigState: {
                  isConfigured: true,
                  isConfiguring: false,
                  isError: false,
                  isDeleting: false,
                  total: 1,
                  configured: 1,
                  configuring: 0,
                  error: 0,
                  deleting: 0,
                },
                conditions: [{ type: 'error', message: 'integration reference not found' }],
              },
              collectorType: 'SPLUNK',
              integrationRef: { ref: '/platform/integrations/splunk_hec' },
              streams: [
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.bytes_rcvd&filter=app='myapp'",
                },
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.count&filter=app='myapp'",
                },
              ],
            },
          },
          {
            metadata: {
              name: 'splunk',
              displayName: 'Splunk - Metrics',
              description: 'Metrics forwarder going to Splunk HEC',
              kind: 'forwarder',
              uid: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
              links: { rel: '/api/v1/analytics/forwarders/splunk' },
              createTime: '2019-07-29T09:12:33.001Z',
              updateTime: '2019-07-29T10:12:33.001Z',
            },
            desiredState: {
              collectorType: 'SPLUNK',
              integrationRef: { ref: '/platform/integrations/splunk_hec' },
              streams: [
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.bytes_rcvd&filter=app='myapp'",
                },
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.count&filter=app='myapp'",
                },
              ],
            },
            currentStatus: {
              state: {
                selfConfigState: {
                  isConfigured: true,
                  isConfiguring: false,
                  isError: false,
                  isDeleting: false,
                  total: 0,
                  configured: 1,
                  configuring: 0,
                  error: 0,
                  deleting: 0,
                },
                conditions: [{ type: 'error', message: 'integration reference not found' }],
              },
              collectorType: 'SPLUNK',
              integrationRef: { ref: '/platform/integrations/splunk_hec' },
              streams: [
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.bytes_rcvd&filter=app='myapp'",
                },
                {
                  inputDataType: 'METRICS',
                  outputFormat: 'SPLUNK',
                  selector: "names=http.request.count&filter=app='myapp'",
                },
              ],
            },
          },
        ],
      },
    ],
  },
)

export type ForwarderListResponse = Static<typeof ForwarderListResponseSchema>

export const ForwarderNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'session' }

export const BadRequestResponse = {
  description:
    'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'User authentication is invalid or missing.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
export const ForbiddenResponse = {
  description: 'The request failed due to insufficient privileges.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
export const InternalResponse = {
  description: 'The request cannot be processed because of an internal server error.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
export const NotFoundResponse = {
  description: 'The requested resource was not found or is unavailable.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
export const ConflictResponse = {
  description: 'The request failed due to a conflict with an existing resource.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
}
