import { t } from 'elysia'

export const AlertSchema = t.Object(
  {
    uid: t.String({ format: 'uuid' }),
    dimensions: t.Record(t.String(), t.String()),
    startedTimestamp: t.Date({
      example: '2019-07-29T09:12:33.001Z',
      description: 'Timestamp when the Alert started.',
    }),
    startedValue: t.Number({ description: 'Value of the metric that caused the Alert to start.' }),
    lastCheckedTimestamp: t.Date({
      example: '2019-07-29T09:12:33.001Z',
      description: 'Timestamp when the Alert was last checked.',
    }),
    lastCheckedValue: t.Number({
      description: 'Value of the metric when the Alert was last checked.',
    }),
  },
  { title: 'alert' },
)

export const AlertRuleStatusSchema = t.Object(
  {
    alertsCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of times an Alert for the Alert Rule has been started since creation.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ok', 'ongoing'], {
        description:
          'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
        default: undefined,
      }),
    ),
    lastStartedTimestamp: t.Optional(
      t.Date({
        example: '2019-07-29T09:12:33.001Z',
        description: "Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status.",
      }),
    ),
    lastExpiredTimestamp: t.Optional(
      t.Date({
        example: '2019-07-29T09:12:33.001Z',
        description: "Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status.",
      }),
    ),
    lastCheckedTimestamp: t.Optional(
      t.Date({
        example: '2019-07-29T09:12:33.001Z',
        description: 'Timestamp of the last successful check of the Alert Rule.',
      }),
    ),
  },
  { title: 'AlertRuleStatus' },
)

export const SelfLinksSchema = t.Object(
  {
    rel: t.Optional(
      t.String({
        example: '/api/v1/services/environments/prod',
        description:
          '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
      }),
    ),
  },
  {
    description:
      'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
  },
)

export const ResourceMetaSchema = t.Object({
  name: t.Not(t.UnionEnum(['.', '..'], { default: undefined }), {
    example: 'resource-name',
    description:
      'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
  }),
  displayName: t.Optional(
    t.String({
      example: 'My Display Name',
      description:
        '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'This is a sample description string. It provides information about the resource.',
      description:
        '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
    }),
  ),
  kind: t.Optional(
    t.String({
      example: '<collection>-<object>',
      description:
        "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
    }),
  ),
  uid: t.Optional(
    t.String({
      format: 'uuid',
      example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
      description:
        'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      example: ['production_public', 'dev', 'new_app', 'us-west-1', 'emea'],
      description:
        'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: '/services/environments/prod',
      description: 'The `ref` field contains a reference to another NGINX Controller resource.\n',
    }),
  ),
  links: t.Optional(SelfLinksSchema),
  createTime: t.Optional(
    t.Date({
      example: '2019-07-29T09:12:33.001Z',
      description:
        'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
    }),
  ),
  updateTime: t.Optional(
    t.Date({
      example: '2019-07-29T10:12:33.001Z',
      description:
        'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
    }),
  ),
})

export const AlertRuleSchema = t.Object(
  {
    metadata: ResourceMetaSchema,
    userEmail: t.ReadonlyOptional(
      t.String({
        format: 'email',
        description: 'Email of the user who created the Alert Rule.',
        readOnly: true,
      }),
    ),
    metric: t.String({
      example: 'upstream.network.latency.max',
      description: 'A valid metric from the catalog.',
    }),
    aggregation: t.ReadonlyOptional(
      t.String({
        description: 'Aggregation of the metric over the configured period of time.',
        readOnly: true,
      }),
    ),
    filter: t.Optional(
      t.String({
        example:
          "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
        description:
          "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
      }),
    ),
    groupBy: t.Optional(
      t.String({
        example: 'app,environment',
        description:
          'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
      }),
    ),
    threshold: t.Number({
      description: 'Threshold to which the metric value will be compared to.',
    }),
    operator: t.UnionEnum(['ge', 'le'], {
      description:
        'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
      default: undefined,
    }),
    period: t.String({
      example: '1h',
      description:
        'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
    }),
    notificationType: t.Optional(
      t.Literal('email', {
        description:
          'Defines how notifications about triggered Alerts will be delivered to the user.',
      }),
    ),
    emailAddresses: t.Optional(
      t.Array(t.String({ format: 'email', example: 'user@example.com' }), {
        minItems: 1,
        uniqueItems: true,
      }),
    ),
    mute: t.Optional(
      t.Boolean({
        description:
          'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
        default: false,
      }),
    ),
    status: t.ReadonlyOptional(AlertRuleStatusSchema),
  },
  { title: 'AlertRule' },
)

export const ErrorDetailSchema = t.Object({
  description: t.String({
    example:
      'Error doing <action>: <reason for error>. This can lead to <potential consequences>. Try <action> to resolve the issue.',
    description:
      'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
  }),
})

export const ErrorModelSchema = t.Object({
  message: t.String({
    example: 'Error doing <action>.',
    description: 'A human-readable message, in English, that describes the error.\n',
  }),
  code: t.Integer({
    maximum: 9007199254740991,
    example: 1234567,
    description: 'A numeric error code that can be used to identify errors for support purposes.\n',
  }),
  details: t.Optional(t.Array(ErrorDetailSchema)),
})

export const TimeSchema = t.String({
  example: '2019-08-07T09:57:36.088757764Z',
  description:
    'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
})

export const MetricQueryMetadataSchema = t.Object({
  startTime: t.Optional(t.Date({ example: '2019-08-07T09:57:36.088757764Z' })),
  endTime: t.Optional(t.Date({ example: '2019-08-07T09:57:36.088757764Z' })),
  resolution: t.Optional(t.String({ example: '30m' })),
})

export const SeriesSchema = t.Object({
  dimensions: t.Optional(
    t.Record(t.String(), t.String(), { example: { app: 'app1', env: 'prod' } }),
  ),
  timestamps: t.Optional(
    t.Array(t.Date(), { example: ['2019-08-07T09:57:30', '2019-08-07T09:57:35'] }),
  ),
  values: t.Optional(t.Array(t.Number(), { example: [4.2, 4.4] })),
})

export const MetricSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'plus.upstream.response.count' })),
    aggr: t.Optional(
      t.UnionEnum(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN', 'RATE'], {
        example: 'AVG',
        default: undefined,
      }),
    ),
    series: t.Optional(t.Array(SeriesSchema)),
  },
  {
    description:
      'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
  },
)

export const MetricResponseMetadataSchema = t.Object({ warning: t.Optional(t.String()) })

export const MetricQueryResultSchema = t.Object({
  queryMetadata: t.Optional(MetricQueryMetadataSchema),
  metrics: t.Optional(t.Array(MetricSchema)),
  responseMetadata: t.Optional(MetricResponseMetadataSchema),
})

export const NamedLinksSchema = t.Intersect([
  SelfLinksSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({ example: 'production', description: 'The name of the linked resource.\n' }),
      ),
      displayName: t.Optional(
        t.String({
          example: 'Production Environment',
          description: 'A user friendly resource name.',
        }),
      ),
    },
    {
      description:
        'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
    },
  ),
])

export const ResourceRefSchema = t.Object({
  ref: t.String({
    example: '/services/environments/prod',
    description: 'A reference to another NGINX Controller resource.\n',
  }),
  links: t.Optional(NamedLinksSchema),
})

export const MetricDescriptionSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'nginx.http.request.bytes_sent' })),
    description: t.Optional(t.String({ example: 'Number of bytes sent to clients.' })),
    unit: t.Optional(t.String({ example: 'bytes' })),
    aggregations: t.Optional(
      t.Array(t.UnionEnum(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN'], { default: undefined }), {
        example: ['AVG', 'SUM'],
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['counter', 'gauge', 'incremental'], {
        example: 'incremental',
        default: undefined,
      }),
    ),
    categories: t.Optional(
      t.Array(t.String(), {
        example: ['nginx', 'apimgmt_environment', 'apimgmt_definition', 'apimgmt_entry_point'],
        description:
          'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(ResourceRefSchema, {
        description: 'An array of the Dimensions that apply to a Metrics Catalog resource.',
      }),
    ),
  },
  { description: 'The information record for a Metrics Catalog resource.' },
)

export const MetricDescriptionRecordSchema = t.Object({
  metadata: ResourceMetaSchema,
  currentStatus: MetricDescriptionSchema,
})

export const ListMetricsDescriptionsResponseSchema = t.Object({
  items: t.Optional(t.Array(MetricDescriptionRecordSchema)),
})

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export const DimensionDescriptionSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'instance' })),
    description: t.Optional(t.String({ example: 'Instance name.' })),
    type: t.Optional(
      t.UnionEnum(['string', 'int', 'list'], { example: 'string', default: undefined }),
    ),
    metrics: t.Optional(
      t.Array(ResourceRefSchema, {
        description: 'An array of the Metrics that the Dimensions resource applies to.',
      }),
    ),
  },
  { description: 'The information record for a Dimensions Catalog resource.' },
)

export const DimensionDescriptionRecordSchema = t.Object({
  metadata: ResourceMetaSchema,
  currentStatus: DimensionDescriptionSchema,
})

export const ListDimensionsDescriptionsResponseSchema = t.Object({
  items: t.Optional(t.Array(DimensionDescriptionRecordSchema)),
})

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export const PaginationLinksSchema = t.Object({
  next: t.Optional(SelfLinksSchema),
  prev: t.Optional(SelfLinksSchema),
})

export const MetadataPaginationSchema = t.Object({
  pageToken: t.String({ example: '1594048781' }),
  links: t.Optional(PaginationLinksSchema),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3600 })),
})

export const MetadataSchema = t.Object({ pagination: t.Optional(MetadataPaginationSchema) })

export const EventSchema = t.Object(
  {
    timestamp: t.Optional(t.Date({ example: '2019-08-07T09:57:36.088757764Z' })),
    id: t.Optional(t.String({ format: 'uuid', example: '00112233-4455-6677-8899-aabbccddeeff' })),
    message: t.Optional(
      t.String({ example: 'nginx stub_status detected, https://127.0.0.1:443/basic_status' }),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 99 })),
    category: t.Optional(t.String()),
    level: t.Optional(
      t.UnionEnum(['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'], {
        example: 'INFO',
        default: undefined,
      }),
    ),
    hostname: t.Optional(t.String({ example: 'd0784771a503' })),
    alias: t.Optional(t.String({ example: 'my_system' })),
    status: t.Optional(t.String({ example: 'success' })),
    error: t.Optional(t.String()),
    local_id: t.Optional(
      t.String({ example: 'd23c85484ee760ee5f4619c0434e1968b5290964487541da0889964eb783613c' }),
    ),
    root_uuid: t.Optional(t.String({ example: '759e842f6b9f51a7803f57da1e9f5ae8' })),
    tags: t.Optional(t.Array(t.String(), { example: '["tag1", "tag2"]' })),
    instance: t.Optional(t.String({ example: '2' })),
    location: t.Optional(t.String({ example: 'unspecified' })),
    correlationId: t.Optional(t.String({ example: 'e5f355e4de82edd0afcd74ef6c1ee6aa' })),
    'http.request_endpoint': t.Optional(
      t.String({ example: '/services/environments/dev/apps/app/components/25' }),
    ),
    'http.request_method': t.Optional(t.String({ example: 'POST' })),
    user: t.Optional(t.String({ example: 'admin@nginx.test' })),
    environment: t.Optional(t.String({ example: 'dev-environment' })),
    app: t.Optional(t.String({ example: 'finance-app' })),
    component: t.Optional(t.String({ example: 'secure-component' })),
    gateway: t.Optional(t.String({ example: 'dev-gateway' })),
    request_outcome: t.Optional(
      t.UnionEnum(['REJECTED', 'PASSED'], { example: 'REJECTED', default: undefined }),
    ),
    request_outcome_reason: t.Optional(
      t.UnionEnum(
        [
          'SECURITY_WAF_OK',
          'SECURITY_WAF_VIOLATION',
          'SECURITY_WAF_FLAGGED',
          'SECURITY_WAF_BYPASS',
          'SECURITY_NGINX_VIOLATION',
          'SECURITY_WAF_VIOLATION_TRANSPARENT',
        ],
        { example: 'SECURITY_WAF_FLAGGED', default: undefined },
      ),
    ),
    'http.response_code': t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
    'http.hostname': t.Optional(t.String({ example: 'itay-108-117.f5net.com' })),
    'http.remote_addr': t.Optional(t.String({ example: '127.0.0.1' })),
    'http.remote_port': t.Optional(t.Integer({ maximum: 9007199254740991, example: 4000 })),
    'http.server_addr': t.Optional(t.String({ example: '0.0.0.0' })),
    'http.server_port': t.Optional(t.Integer({ maximum: 9007199254740991, example: 80 })),
    'http.request': t.Optional(
      t.String({
        example:
          'GET /test.exe HTTP/1.1\\r\\nUser-Agent: curl/7.29.0\\r\\nHost: localhost\\r\\nAccept: */*\\r\\n',
      }),
    ),
    'waf.support_id': t.Optional(t.String({ example: '161339000577578694' })),
    'waf.signature_ids': t.Optional(t.String({ example: '200001475,200000098' })),
    'waf.policy': t.Optional(t.String({ example: '/Common/policy1' })),
    'waf.attack_types': t.Optional(
      t.String({ example: 'Non-browser Client,Abuse of Functionality,Cross Site Scripting (XSS)' }),
    ),
    'waf.violation_rating': t.Optional(
      t.UnionEnum(['RISK_COULD_NOT_BE_DETERMINED', 'POSSIBLE_ATTACK', 'MOST_LIKELY_ATTACK'], {
        example: 'MOST_LIKELY_ATTACK',
        default: undefined,
      }),
    ),
    'waf.signature_names': t.Optional(
      t.String({ example: 'XSS script tag end (Parameter) (2),XSS script tag (Parameter)' }),
    ),
    'waf.is_truncated': t.Optional(t.String({ example: 'true' })),
    'waf.signature_cves': t.Optional(t.String({ example: 'CVE-2017-8759,CVE-2015-1641' })),
    'waf.sub_violations': t.Optional(
      t.String({ example: 'HTTP protocol compliance failed:Host header contains IP address' }),
    ),
    'waf.violations': t.Optional(
      t.String({
        example:
          'HTTP protocol compliance failed,Illegal meta character in value,Attack signature detected',
      }),
    ),
    'waf.x_forwarded_for_header_value': t.Optional(t.String({ example: '87.233.120.158' })),
    'waf.bot_anomalies': t.Optional(t.String({ example: 'Search Engine Verification Failed' })),
    'waf.bot_category': t.Optional(t.String({ example: 'Search Engine' })),
    'waf.bot_client_class': t.Optional(t.String({ example: 'Malicious Bot' })),
    'waf.bot_signature_name': t.Optional(t.String({ example: 'Google' })),
    'waf.enforced_bot_anomalies': t.Optional(
      t.String({ example: 'Search Engine Verification Failed' }),
    ),
    action_type: t.Optional(t.String({ example: 'login' })),
    action_outcome: t.Optional(t.String({ example: 'success' })),
    'auth_provider.name': t.Optional(t.String({ example: 'local' })),
    'auth_provider.type': t.Optional(t.String({ example: 'BASIC' })),
    resource_name: t.Optional(t.String({ example: 'datadog-forwarder' })),
    big_ip_address: t.Optional(t.String({ example: 'https://87.233.120.158' })),
    workload_health_state: t.Optional(t.String({ example: 'unhealthy' })),
  },
  { description: 'An Event is a system message.' },
)

export const EventQueryResultSchema = t.Object({
  Metadata: t.Optional(MetadataSchema),
  items: t.Optional(t.Array(EventSchema)),
})

export const ForwarderStreamSchema = t.Object(
  {
    outputFormat: t.UnionEnum(['SPLUNK', 'DATADOG', 'SYSLOG', 'OTLP'], {
      example: 'SPLUNK',
      description: 'The format in which you want to send data to the Collector.\n',
      default: undefined,
    }),
    inputDataType: t.UnionEnum(['METRICS', 'EVENTS'], {
      example: 'METRICS',
      description: 'The type of data that the stream is processing.',
      default: undefined,
    }),
    selector: t.String({
      example:
        "names=http.request.count,http.request.*,*latency*&filter=((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
      description:
        "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
    }),
  },
  {
    description:
      'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
  },
)

export const DesiredStateSchema = t.Object({
  integrationRef: ResourceRefSchema,
  collectorType: t.UnionEnum(['DATADOG', 'SPLUNK', 'SYSLOG'], {
    description:
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    default: undefined,
  }),
  streams: t.Array(ForwarderStreamSchema),
})

export const ConfigStateTallySchema = t.Object({
  isConfigured: t.Optional(t.Boolean({ description: 'The configuration operation is complete.' })),
  isConfiguring: t.Optional(
    t.Boolean({
      description: 'The configuration of the resource, or of its child(ren), is in process.',
    }),
  ),
  isError: t.Optional(
    t.Boolean({
      description: 'An error occurred while configuring the resource or its child(ren).',
    }),
  ),
  isDeleting: t.Optional(
    t.Boolean({
      description: 'A delete operation is in progress for the resource or its child(ren).',
    }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of resources to which the configuration operation applies.',
    }),
  ),
  configured: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources that have a complete and valid configuration.',
    }),
  ),
  configuring: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources that are in the process of being configured.',
    }),
  ),
  error: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of resources that have encountered an error during the configuration process.',
    }),
  ),
  deleting: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of resources that are in the process of being deleted.',
    }),
  ),
})

export const ConfigConditionSchema = t.Object({
  type: t.Optional(t.String({ description: 'The condition type.' })),
  message: t.Optional(
    t.String({
      description:
        'A human-readable message that provides additional information about the configuration operation.',
    }),
  ),
})

export const ConfigStateSchema = t.Object(
  {
    selfConfigState: t.Optional(ConfigStateTallySchema),
    childrenConfigState: t.Optional(ConfigStateTallySchema),
    conditions: t.Optional(t.Array(ConfigConditionSchema)),
  },
  {
    description:
      "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
  },
)

export const CurrentStatusSchema = t.Object({
  state: ConfigStateSchema,
  integrationRef: ResourceRefSchema,
  collectorType: t.UnionEnum(['DATADOG', 'SPLUNK', 'SYSLOG', 'OTLP_HTTP', 'OTLP_GRPC'], {
    description:
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    default: undefined,
  }),
  streams: t.Array(ForwarderStreamSchema),
})

export const ForwarderSchema = t.Object(
  {
    metadata: ResourceMetaSchema,
    desiredState: DesiredStateSchema,
    currentStatus: t.Optional(CurrentStatusSchema),
  },
  {
    example: {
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
  },
)

export const ForwarderListResponseSchema = t.Object(
  { items: t.Optional(t.Array(ForwarderSchema, { description: 'List of Forwarder resources.' })) },
  {
    example: {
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
  },
)
