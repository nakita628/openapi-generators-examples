import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlertSchema = type({
  uid: 'string.uuid',
  dimensions: type({ '[string]': 'string' }),
  startedTimestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the Alert started.'),
  startedValue: type('number').describe('Value of the metric that caused the Alert to start.'),
  lastCheckedTimestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the Alert was last checked.'),
  lastCheckedValue: type('number').describe('Value of the metric when the Alert was last checked.'),
})

export type Alert = typeof AlertSchema.infer

export const AlertRuleStatusSchema = type({
  'alertsCount?': type('number.integer').describe(
    'Number of times an Alert for the Alert Rule has been started since creation.',
  ),
  'status?': type("'ok' | 'ongoing'").describe(
    'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
  ),
  'lastStartedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status."),
  'lastExpiredTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status."),
  'lastCheckedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last successful check of the Alert Rule.'),
})

export type AlertRuleStatus = typeof AlertRuleStatusSchema.infer

export const SelfLinksSchema = type({
  'rel?': type('string').describe(
    '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
  ),
}).describe(
  'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
)

export type SelfLinks = typeof SelfLinksSchema.infer

export const ResourceMetaSchema = type({
  name: type('string')
    .and(/^[^A-Z\s\x00-\x1f\x60\x7f\;\*\"\[\]\{\}\\\/%\?:=&\~\^|#<>]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
    )
    .narrow((data: unknown) => typeof data !== 'string'),
  'displayName?': type('string').describe(
    '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
  ),
  'description?': type('string').describe(
    '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
  ),
  'kind?': type('string').describe(
    "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
  ),
  'uid?': type('string.uuid').describe(
    'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
  ),
  'tags?': type('string[]').describe(
    'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
  ),
  'ref?': type('string').describe(
    'The `ref` field contains a reference to another NGINX Controller resource.\n',
  ),
  'links?': SelfLinksSchema,
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
  ),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
  ),
})

export type ResourceMeta = typeof ResourceMetaSchema.infer

export const AlertRuleSchema = type({
  metadata: ResourceMetaSchema,
  'userEmail?': type('string.email').describe('Email of the user who created the Alert Rule.'),
  metric: type('string').describe('A valid metric from the catalog.'),
  'aggregation?': type('string').describe(
    'Aggregation of the metric over the configured period of time.',
  ),
  'filter?': type('string').describe(
    "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
  ),
  'groupBy?': type('string').describe(
    'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
  ),
  threshold: type('number').describe('Threshold to which the metric value will be compared to.'),
  operator: type("'ge' | 'le'").describe(
    'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
  ),
  period: type('string').describe(
    'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
  ),
  'notificationType?': type("'email'").describe(
    'Defines how notifications about triggered Alerts will be delivered to the user.',
  ),
  'emailAddresses?': type('string.email[]')
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'mute?': type('boolean').describe(
    'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
  ),
  'status?': AlertRuleStatusSchema,
})

export type AlertRule = typeof AlertRuleSchema.infer

export const ErrorDetailSchema = type({
  description: type('string').describe(
    'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
  ),
})

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorModelSchema = type({
  message: type('string').describe(
    'A human-readable message, in English, that describes the error.\n',
  ),
  code: type('number.integer').describe(
    'A numeric error code that can be used to identify errors for support purposes.\n',
  ),
  'details?': type(ErrorDetailSchema).array(),
})

export type ErrorModel = typeof ErrorModelSchema.infer

export const TimeSchema = type('string').describe(
  'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
)

export type Time = typeof TimeSchema.infer

export const MetricQueryMetadataSchema = type({
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'resolution?': 'string',
})

export type MetricQueryMetadata = typeof MetricQueryMetadataSchema.infer

export const SeriesSchema = type({
  'dimensions?': type({ '[string]': 'string' }),
  'timestamps?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).array(),
  'values?': 'number[]',
})

export type Series = typeof SeriesSchema.infer

export const MetricSchema = type({
  'name?': 'string',
  'aggr?': "'AVG' | 'COUNT' | 'SUM' | 'MAX' | 'MIN' | 'RATE'",
  'series?': type(SeriesSchema).array(),
}).describe(
  'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
)

export type Metric = typeof MetricSchema.infer

export const MetricResponseMetadataSchema = type({ 'warning?': 'string' })

export type MetricResponseMetadata = typeof MetricResponseMetadataSchema.infer

export const MetricQueryResultSchema = type({
  'queryMetadata?': MetricQueryMetadataSchema,
  'metrics?': type(MetricSchema).array(),
  'responseMetadata?': MetricResponseMetadataSchema,
})

export type MetricQueryResult = typeof MetricQueryResultSchema.infer

export const NamedLinksSchema = type(SelfLinksSchema).and(
  type({
    'name?': type('string').describe('The name of the linked resource.\n'),
    'displayName?': type('string').describe('A user friendly resource name.'),
  }).describe(
    'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
  ),
)

export type NamedLinks = typeof NamedLinksSchema.infer

export const ResourceRefSchema = type({
  ref: type('string').describe('A reference to another NGINX Controller resource.\n'),
  'links?': NamedLinksSchema,
})

export type ResourceRef = typeof ResourceRefSchema.infer

export const MetricDescriptionSchema = type({
  'name?': 'string',
  'description?': 'string',
  'unit?': 'string',
  'aggregations?': type("'AVG' | 'COUNT' | 'SUM' | 'MAX' | 'MIN'").array(),
  'type?': "'counter' | 'gauge' | 'incremental'",
  'categories?': type('string[]').describe(
    'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
  ),
  'dimensions?': type(ResourceRefSchema)
    .array()
    .describe('An array of the Dimensions that apply to a Metrics Catalog resource.'),
}).describe('The information record for a Metrics Catalog resource.')

export type MetricDescription = typeof MetricDescriptionSchema.infer

export const MetricDescriptionRecordSchema = type({
  metadata: ResourceMetaSchema,
  currentStatus: MetricDescriptionSchema,
})

export type MetricDescriptionRecord = typeof MetricDescriptionRecordSchema.infer

export const ListMetricsDescriptionsResponseSchema = type({
  'items?': type(MetricDescriptionRecordSchema).array(),
})

export type ListMetricsDescriptionsResponse = typeof ListMetricsDescriptionsResponseSchema.infer

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export type MetricDescriptionResponse = typeof MetricDescriptionResponseSchema.infer

export const DimensionDescriptionSchema = type({
  'name?': 'string',
  'description?': 'string',
  'type?': "'string' | 'int' | 'list'",
  'metrics?': type(ResourceRefSchema)
    .array()
    .describe('An array of the Metrics that the Dimensions resource applies to.'),
}).describe('The information record for a Dimensions Catalog resource.')

export type DimensionDescription = typeof DimensionDescriptionSchema.infer

export const DimensionDescriptionRecordSchema = type({
  metadata: ResourceMetaSchema,
  currentStatus: DimensionDescriptionSchema,
})

export type DimensionDescriptionRecord = typeof DimensionDescriptionRecordSchema.infer

export const ListDimensionsDescriptionsResponseSchema = type({
  'items?': type(DimensionDescriptionRecordSchema).array(),
})

export type ListDimensionsDescriptionsResponse =
  typeof ListDimensionsDescriptionsResponseSchema.infer

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export type GetDimensionDescriptionResponse = typeof GetDimensionDescriptionResponseSchema.infer

export const PaginationLinksSchema = type({ 'next?': SelfLinksSchema, 'prev?': SelfLinksSchema })

export type PaginationLinks = typeof PaginationLinksSchema.infer

export const MetadataPaginationSchema = type({
  pageToken: 'string',
  'links?': PaginationLinksSchema,
  'total?': 'number.integer',
})

export type MetadataPagination = typeof MetadataPaginationSchema.infer

export const MetadataSchema = type({ 'pagination?': MetadataPaginationSchema })

export type Metadata = typeof MetadataSchema.infer

export const EventSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'message?': 'string',
  'count?': 'number.integer',
  'category?': 'string',
  'level?': "'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL'",
  'hostname?': 'string',
  'alias?': 'string',
  'status?': 'string',
  'error?': 'string',
  'local_id?': 'string',
  'root_uuid?': 'string',
  'tags?': 'string[]',
  'instance?': 'string',
  'location?': 'string',
  'correlationId?': 'string',
  'http.request_endpoint?': 'string',
  'http.request_method?': 'string',
  'user?': 'string',
  'environment?': 'string',
  'app?': 'string',
  'component?': 'string',
  'gateway?': 'string',
  'request_outcome?': "'REJECTED' | 'PASSED'",
  'request_outcome_reason?':
    "'SECURITY_WAF_OK' | 'SECURITY_WAF_VIOLATION' | 'SECURITY_WAF_FLAGGED' | 'SECURITY_WAF_BYPASS' | 'SECURITY_NGINX_VIOLATION' | 'SECURITY_WAF_VIOLATION_TRANSPARENT'",
  'http.response_code?': 'number.integer',
  'http.hostname?': 'string',
  'http.remote_addr?': 'string',
  'http.remote_port?': 'number.integer',
  'http.server_addr?': 'string',
  'http.server_port?': 'number.integer',
  'http.request?': 'string',
  'waf.support_id?': 'string',
  'waf.signature_ids?': 'string',
  'waf.policy?': 'string',
  'waf.attack_types?': 'string',
  'waf.violation_rating?':
    "'RISK_COULD_NOT_BE_DETERMINED' | 'POSSIBLE_ATTACK' | 'MOST_LIKELY_ATTACK'",
  'waf.signature_names?': 'string',
  'waf.is_truncated?': 'string',
  'waf.signature_cves?': 'string',
  'waf.sub_violations?': 'string',
  'waf.violations?': 'string',
  'waf.x_forwarded_for_header_value?': 'string',
  'waf.bot_anomalies?': 'string',
  'waf.bot_category?': 'string',
  'waf.bot_client_class?': 'string',
  'waf.bot_signature_name?': 'string',
  'waf.enforced_bot_anomalies?': 'string',
  'action_type?': 'string',
  'action_outcome?': 'string',
  'auth_provider.name?': 'string',
  'auth_provider.type?': 'string',
  'resource_name?': 'string',
  'big_ip_address?': 'string',
  'workload_health_state?': 'string',
}).describe('An Event is a system message.')

export type Event = typeof EventSchema.infer

export const EventQueryResultSchema = type({
  'Metadata?': MetadataSchema,
  'items?': type(EventSchema).array(),
})

export type EventQueryResult = typeof EventQueryResultSchema.infer

export const ForwarderStreamSchema = type({
  outputFormat: type("'SPLUNK' | 'DATADOG' | 'SYSLOG' | 'OTLP'").describe(
    'The format in which you want to send data to the Collector.\n',
  ),
  inputDataType: type("'METRICS' | 'EVENTS'").describe(
    'The type of data that the stream is processing.',
  ),
  selector: type('string').describe(
    "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
  ),
}).describe(
  'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
)

export type ForwarderStream = typeof ForwarderStreamSchema.infer

export const DesiredStateSchema = type({
  integrationRef: ResourceRefSchema,
  collectorType: type("'DATADOG' | 'SPLUNK' | 'SYSLOG'").describe(
    'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
  ),
  streams: type(ForwarderStreamSchema).array(),
})

export type DesiredState = typeof DesiredStateSchema.infer

export const ConfigStateTallySchema = type({
  'isConfigured?': type('boolean').describe('The configuration operation is complete.'),
  'isConfiguring?': type('boolean').describe(
    'The configuration of the resource, or of its child(ren), is in process.',
  ),
  'isError?': type('boolean').describe(
    'An error occurred while configuring the resource or its child(ren).',
  ),
  'isDeleting?': type('boolean').describe(
    'A delete operation is in progress for the resource or its child(ren).',
  ),
  'total?': type('number.integer').describe(
    'The total number of resources to which the configuration operation applies.',
  ),
  'configured?': type('number.integer').describe(
    'The number of resources that have a complete and valid configuration.',
  ),
  'configuring?': type('number.integer').describe(
    'The number of resources that are in the process of being configured.',
  ),
  'error?': type('number.integer').describe(
    'The number of resources that have encountered an error during the configuration process.',
  ),
  'deleting?': type('number.integer').describe(
    'The number of resources that are in the process of being deleted.',
  ),
})

export type ConfigStateTally = typeof ConfigStateTallySchema.infer

export const ConfigConditionSchema = type({
  'type?': type('string').describe('The condition type.'),
  'message?': type('string').describe(
    'A human-readable message that provides additional information about the configuration operation.',
  ),
})

export type ConfigCondition = typeof ConfigConditionSchema.infer

export const ConfigStateSchema = type({
  'selfConfigState?': ConfigStateTallySchema,
  'childrenConfigState?': ConfigStateTallySchema,
  'conditions?': type(ConfigConditionSchema).array(),
}).describe(
  "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
)

export type ConfigState = typeof ConfigStateSchema.infer

export const CurrentStatusSchema = type({
  state: ConfigStateSchema,
  integrationRef: ResourceRefSchema,
  collectorType: type("'DATADOG' | 'SPLUNK' | 'SYSLOG' | 'OTLP_HTTP' | 'OTLP_GRPC'").describe(
    'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
  ),
  streams: type(ForwarderStreamSchema).array(),
})

export type CurrentStatus = typeof CurrentStatusSchema.infer

export const ForwarderSchema = type({
  metadata: ResourceMetaSchema,
  desiredState: DesiredStateSchema,
  'currentStatus?': CurrentStatusSchema,
})

export type Forwarder = typeof ForwarderSchema.infer

export const ForwarderListResponseSchema = type({
  'items?': type(ForwarderSchema).array().describe('List of Forwarder resources.'),
})

export type ForwarderListResponse = typeof ForwarderListResponseSchema.infer

export const ForwarderNameParamsSchema = type('string')

export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'session' }

export const BadRequestResponse = {
  description:
    'Bad input parameter, or possibly a bad URI. Check the input for typos and try again.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}
export const UnauthorizedResponse = {
  description: 'User authentication is invalid or missing.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}
export const ForbiddenResponse = {
  description: 'The request failed due to insufficient privileges.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}
export const InternalResponse = {
  description: 'The request cannot be processed because of an internal server error.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}
export const NotFoundResponse = {
  description: 'The requested resource was not found or is unavailable.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}
export const ConflictResponse = {
  description: 'The request failed due to a conflict with an existing resource.\n',
  content: { 'application/json': { schema: ErrorModelSchema } },
}

export const getAnalyticsAlertsRulesHandler = defineHandler({
  response: { '~standard': type(AlertRuleSchema).array()['~standard'] },
})

export const postAnalyticsAlertsRulesHandler = defineHandler({
  json: { '~standard': AlertRuleSchema['~standard'] },
  response: { '~standard': AlertRuleSchema['~standard'] },
})

export const getAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: { '~standard': type({ alertRuleName: 'string' })['~standard'] },
  response: { '~standard': AlertRuleSchema['~standard'] },
})

export const putAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: { '~standard': type({ alertRuleName: 'string' })['~standard'] },
  json: { '~standard': AlertRuleSchema['~standard'] },
  response: { '~standard': AlertRuleSchema['~standard'] },
})

export const deleteAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: { '~standard': type({ alertRuleName: 'string' })['~standard'] },
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsHandler = defineHandler({
  param: { '~standard': type({ alertRuleName: 'string' })['~standard'] },
  response: { '~standard': type(AlertSchema).array()['~standard'] },
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alertRuleName: 'string', alertId: 'string.uuid' })['~standard'] },
  response: { '~standard': AlertSchema['~standard'] },
})

export const getAnalyticsCatalogsMetricsHandler = defineHandler({
  response: { '~standard': ListMetricsDescriptionsResponseSchema['~standard'] },
})

export const getAnalyticsCatalogsMetricsMetricNameHandler = defineHandler({
  param: { '~standard': type({ metricName: 'string' })['~standard'] },
  response: { '~standard': MetricDescriptionRecordSchema['~standard'] },
})

export const getAnalyticsCatalogsDimensionsHandler = defineHandler({
  response: { '~standard': ListDimensionsDescriptionsResponseSchema['~standard'] },
})

export const getAnalyticsCatalogsDimensionsDimensionNameHandler = defineHandler({
  param: { '~standard': type({ dimensionName: 'string' })['~standard'] },
  response: { '~standard': DimensionDescriptionRecordSchema['~standard'] },
})

export const getAnalyticsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': TimeSchema,
      'endTime?': TimeSchema,
      'filter?': 'string',
      'orderBy?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeTotal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EventQueryResultSchema['~standard'] },
})

export const getAnalyticsEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getAnalyticsForwardersHandler = defineHandler({
  response: { '~standard': ForwarderListResponseSchema['~standard'] },
})

export const postAnalyticsForwardersHandler = defineHandler({
  json: { '~standard': ForwarderSchema['~standard'] },
  response: { '~standard': ForwarderSchema['~standard'] },
})

export const getAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: { '~standard': type({ forwarderName: 'string' })['~standard'] },
  response: { '~standard': ForwarderSchema['~standard'] },
})

export const putAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: { '~standard': type({ forwarderName: 'string' })['~standard'] },
  json: { '~standard': ForwarderSchema['~standard'] },
  response: { '~standard': ForwarderSchema['~standard'] },
})

export const deleteAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: { '~standard': type({ forwarderName: 'string' })['~standard'] },
  response: { '~standard': ForwarderSchema['~standard'] },
})

export const getAnalyticsMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      names: 'string',
      'startTime?': TimeSchema,
      'endTime?': TimeSchema,
      'resolution?': 'string',
      'filter?': 'string',
      'groupBy?': 'string',
      'seriesLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderSeriesBy?': 'string',
      'dimensions?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetricQueryResultSchema['~standard'] },
})
