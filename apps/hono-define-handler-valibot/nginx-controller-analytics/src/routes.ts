import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlertSchema = v.object({
  uid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dimensions: v.record(v.string(), v.string()),
  startedTimestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the Alert started.'),
    v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
  ),
  startedValue: v.pipe(
    v.number(),
    v.description('Value of the metric that caused the Alert to start.'),
  ),
  lastCheckedTimestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the Alert was last checked.'),
    v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
  ),
  lastCheckedValue: v.pipe(
    v.number(),
    v.description('Value of the metric when the Alert was last checked.'),
  ),
})

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertRuleStatusSchema = v.partial(
  v.object({
    alertsCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of times an Alert for the Alert Rule has been started since creation.'),
    ),
    status: v.pipe(
      v.picklist(['ok', 'ongoing']),
      v.description(
        'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
      ),
    ),
    lastStartedTimestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status."),
      v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
    ),
    lastExpiredTimestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status."),
      v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
    ),
    lastCheckedTimestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the last successful check of the Alert Rule.'),
      v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
    ),
  }),
)

export type AlertRuleStatus = v.InferOutput<typeof AlertRuleStatusSchema>

export const SelfLinksSchema = v.pipe(
  v.partial(
    v.object({
      rel: v.pipe(
        v.string(),
        v.description(
          '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
        ),
        v.metadata({ examples: ['/api/v1/services/environments/prod'] }),
      ),
    }),
  ),
  v.description(
    'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
  ),
)

export type SelfLinks = v.InferOutput<typeof SelfLinksSchema>

export const ResourceMetaSchema = v.object({
  name: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[^A-Z\s\x00-\x1f\x60\x7f\;\*\"\[\]\{\}\\\/%\?:=&\~\^|#<>]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(1024),
    ),
    v.description(
      'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
    ),
    v.metadata({ examples: ['resource-name'] }),
    v.check((input) => typeof input !== 'string'),
  ),
  displayName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      ),
      v.metadata({ examples: ['My Display Name'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      ),
      v.metadata({
        examples: [
          'This is a sample description string. It provides information about the resource.',
        ],
      }),
    ),
  ),
  kind: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
      ),
      v.metadata({ examples: ['<collection>-<object>'] }),
    ),
  ),
  uid: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
      ),
      v.metadata({ examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
      ),
      v.metadata({ examples: [['production_public', 'dev', 'new_app', 'us-west-1', 'emea']] }),
    ),
  ),
  ref: v.optional(
    v.pipe(
      v.string(),
      v.description('The `ref` field contains a reference to another NGINX Controller resource.\n'),
      v.metadata({ examples: ['/services/environments/prod'] }),
    ),
  ),
  links: v.optional(SelfLinksSchema),
  createTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
      ),
      v.metadata({ examples: ['2019-07-29T09:12:33.001Z'] }),
    ),
  ),
  updateTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
      ),
      v.metadata({ examples: ['2019-07-29T10:12:33.001Z'] }),
    ),
  ),
})

export type ResourceMeta = v.InferOutput<typeof ResourceMetaSchema>

export const AlertRuleSchema = v.object({
  metadata: ResourceMetaSchema,
  userEmail: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email of the user who created the Alert Rule.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  metric: v.pipe(
    v.string(),
    v.description('A valid metric from the catalog.'),
    v.metadata({ examples: ['upstream.network.latency.max'] }),
  ),
  aggregation: v.optional(
    v.pipe(
      v.string(),
      v.description('Aggregation of the metric over the configured period of time.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  filter: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
      ),
      v.metadata({
        examples: [
          "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
        ],
      }),
    ),
  ),
  groupBy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
      ),
      v.metadata({ examples: ['app,environment'] }),
    ),
  ),
  threshold: v.pipe(
    v.number(),
    v.description('Threshold to which the metric value will be compared to.'),
  ),
  operator: v.pipe(
    v.picklist(['ge', 'le']),
    v.description(
      'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
    ),
  ),
  period: v.pipe(
    v.string(),
    v.description(
      'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
    ),
    v.metadata({ examples: ['1h'] }),
  ),
  notificationType: v.optional(
    v.pipe(
      v.literal('email'),
      v.description(
        'Defines how notifications about triggered Alerts will be delivered to the user.',
      ),
    ),
  ),
  emailAddresses: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  mute: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
    ),
  ),
  status: v.optional(v.pipe(AlertRuleStatusSchema, v.metadata({ readOnly: true }))),
})

export type AlertRule = v.InferOutput<typeof AlertRuleSchema>

export const ErrorDetailSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description(
      'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
    ),
    v.metadata({
      examples: [
        'Error doing <action>: <reason for error>. This can lead to <potential consequences>. Try <action> to resolve the issue.',
      ],
    }),
  ),
})

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorModelSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('A human-readable message, in English, that describes the error.\n'),
    v.metadata({ examples: ['Error doing <action>.'] }),
  ),
  code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A numeric error code that can be used to identify errors for support purposes.\n',
    ),
    v.metadata({ examples: [1234567] }),
  ),
  details: v.optional(v.array(ErrorDetailSchema)),
})

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.description(
    'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
  ),
  v.metadata({ examples: ['2019-08-07T09:57:36.088757764Z'] }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const MetricQueryMetadataSchema = v.partial(
  v.object({
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-08-07T09:57:36.088757764Z'] }),
    ),
    endTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-08-07T09:57:36.088757764Z'] }),
    ),
    resolution: v.pipe(v.string(), v.metadata({ examples: ['30m'] })),
  }),
)

export type MetricQueryMetadata = v.InferOutput<typeof MetricQueryMetadataSchema>

export const SeriesSchema = v.partial(
  v.object({
    dimensions: v.pipe(
      v.record(v.string(), v.string()),
      v.metadata({ examples: [{ app: 'app1', env: 'prod' }] }),
    ),
    timestamps: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: [['2019-08-07T09:57:30', '2019-08-07T09:57:35']] }),
    ),
    values: v.pipe(v.array(v.number()), v.metadata({ examples: [[4.2, 4.4]] })),
  }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['plus.upstream.response.count'] })),
      aggr: v.pipe(
        v.picklist(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN', 'RATE']),
        v.metadata({ examples: ['AVG'] }),
      ),
      series: v.array(SeriesSchema),
    }),
  ),
  v.description(
    'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
  ),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetricResponseMetadataSchema = v.partial(v.object({ warning: v.string() }))

export type MetricResponseMetadata = v.InferOutput<typeof MetricResponseMetadataSchema>

export const MetricQueryResultSchema = v.partial(
  v.object({
    queryMetadata: MetricQueryMetadataSchema,
    metrics: v.array(MetricSchema),
    responseMetadata: MetricResponseMetadataSchema,
  }),
)

export type MetricQueryResult = v.InferOutput<typeof MetricQueryResultSchema>

export const NamedLinksSchema = v.intersect([
  SelfLinksSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the linked resource.\n'),
          v.metadata({ examples: ['production'] }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('A user friendly resource name.'),
          v.metadata({ examples: ['Production Environment'] }),
        ),
      }),
    ),
    v.description(
      'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
    ),
  ),
])

export type NamedLinks = v.InferOutput<typeof NamedLinksSchema>

export const ResourceRefSchema = v.object({
  ref: v.pipe(
    v.string(),
    v.description('A reference to another NGINX Controller resource.\n'),
    v.metadata({ examples: ['/services/environments/prod'] }),
  ),
  links: v.optional(NamedLinksSchema),
})

export type ResourceRef = v.InferOutput<typeof ResourceRefSchema>

export const MetricDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['nginx.http.request.bytes_sent'] })),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['Number of bytes sent to clients.'] }),
      ),
      unit: v.pipe(v.string(), v.metadata({ examples: ['bytes'] })),
      aggregations: v.pipe(
        v.array(v.picklist(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN'])),
        v.metadata({ examples: [['AVG', 'SUM']] }),
      ),
      type: v.pipe(
        v.picklist(['counter', 'gauge', 'incremental']),
        v.metadata({ examples: ['incremental'] }),
      ),
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
        ),
        v.metadata({
          examples: [['nginx', 'apimgmt_environment', 'apimgmt_definition', 'apimgmt_entry_point']],
        }),
      ),
      dimensions: v.pipe(
        v.array(ResourceRefSchema),
        v.description('An array of the Dimensions that apply to a Metrics Catalog resource.'),
      ),
    }),
  ),
  v.description('The information record for a Metrics Catalog resource.'),
)

export type MetricDescription = v.InferOutput<typeof MetricDescriptionSchema>

export const MetricDescriptionRecordSchema = v.object({
  metadata: ResourceMetaSchema,
  currentStatus: MetricDescriptionSchema,
})

export type MetricDescriptionRecord = v.InferOutput<typeof MetricDescriptionRecordSchema>

export const ListMetricsDescriptionsResponseSchema = v.partial(
  v.object({ items: v.array(MetricDescriptionRecordSchema) }),
)

export type ListMetricsDescriptionsResponse = v.InferOutput<
  typeof ListMetricsDescriptionsResponseSchema
>

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export type MetricDescriptionResponse = v.InferOutput<typeof MetricDescriptionResponseSchema>

export const DimensionDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['instance'] })),
      description: v.pipe(v.string(), v.metadata({ examples: ['Instance name.'] })),
      type: v.pipe(v.picklist(['string', 'int', 'list']), v.metadata({ examples: ['string'] })),
      metrics: v.pipe(
        v.array(ResourceRefSchema),
        v.description('An array of the Metrics that the Dimensions resource applies to.'),
      ),
    }),
  ),
  v.description('The information record for a Dimensions Catalog resource.'),
)

export type DimensionDescription = v.InferOutput<typeof DimensionDescriptionSchema>

export const DimensionDescriptionRecordSchema = v.object({
  metadata: ResourceMetaSchema,
  currentStatus: DimensionDescriptionSchema,
})

export type DimensionDescriptionRecord = v.InferOutput<typeof DimensionDescriptionRecordSchema>

export const ListDimensionsDescriptionsResponseSchema = v.partial(
  v.object({ items: v.array(DimensionDescriptionRecordSchema) }),
)

export type ListDimensionsDescriptionsResponse = v.InferOutput<
  typeof ListDimensionsDescriptionsResponseSchema
>

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export type GetDimensionDescriptionResponse = v.InferOutput<
  typeof GetDimensionDescriptionResponseSchema
>

export const PaginationLinksSchema = v.partial(
  v.object({ next: SelfLinksSchema, prev: SelfLinksSchema }),
)

export type PaginationLinks = v.InferOutput<typeof PaginationLinksSchema>

export const MetadataPaginationSchema = v.object({
  pageToken: v.pipe(v.string(), v.metadata({ examples: ['1594048781'] })),
  links: v.optional(PaginationLinksSchema),
  total: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3600] }))),
})

export type MetadataPagination = v.InferOutput<typeof MetadataPaginationSchema>

export const MetadataSchema = v.partial(v.object({ pagination: MetadataPaginationSchema }))

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-08-07T09:57:36.088757764Z'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }),
      ),
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: ['nginx stub_status detected, https://127.0.0.1:443/basic_status'],
        }),
      ),
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [99] })),
      category: v.string(),
      level: v.pipe(
        v.picklist(['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL']),
        v.metadata({ examples: ['INFO'] }),
      ),
      hostname: v.pipe(v.string(), v.metadata({ examples: ['d0784771a503'] })),
      alias: v.pipe(v.string(), v.metadata({ examples: ['my_system'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      error: v.string(),
      local_id: v.pipe(
        v.string(),
        v.metadata({
          examples: ['d23c85484ee760ee5f4619c0434e1968b5290964487541da0889964eb783613c'],
        }),
      ),
      root_uuid: v.pipe(v.string(), v.metadata({ examples: ['759e842f6b9f51a7803f57da1e9f5ae8'] })),
      tags: v.pipe(v.array(v.string()), v.metadata({ examples: ['["tag1", "tag2"]'] })),
      instance: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      location: v.pipe(v.string(), v.metadata({ examples: ['unspecified'] })),
      correlationId: v.pipe(
        v.string(),
        v.metadata({ examples: ['e5f355e4de82edd0afcd74ef6c1ee6aa'] }),
      ),
      'http.request_endpoint': v.pipe(
        v.string(),
        v.metadata({ examples: ['/services/environments/dev/apps/app/components/25'] }),
      ),
      'http.request_method': v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
      user: v.pipe(v.string(), v.metadata({ examples: ['admin@nginx.test'] })),
      environment: v.pipe(v.string(), v.metadata({ examples: ['dev-environment'] })),
      app: v.pipe(v.string(), v.metadata({ examples: ['finance-app'] })),
      component: v.pipe(v.string(), v.metadata({ examples: ['secure-component'] })),
      gateway: v.pipe(v.string(), v.metadata({ examples: ['dev-gateway'] })),
      request_outcome: v.pipe(
        v.picklist(['REJECTED', 'PASSED']),
        v.metadata({ examples: ['REJECTED'] }),
      ),
      request_outcome_reason: v.pipe(
        v.picklist([
          'SECURITY_WAF_OK',
          'SECURITY_WAF_VIOLATION',
          'SECURITY_WAF_FLAGGED',
          'SECURITY_WAF_BYPASS',
          'SECURITY_NGINX_VIOLATION',
          'SECURITY_WAF_VIOLATION_TRANSPARENT',
        ]),
        v.metadata({ examples: ['SECURITY_WAF_FLAGGED'] }),
      ),
      'http.response_code': v.pipe(
        v.pipe(v.number(), v.integer()),
        v.metadata({ examples: [200] }),
      ),
      'http.hostname': v.pipe(v.string(), v.metadata({ examples: ['itay-108-117.f5net.com'] })),
      'http.remote_addr': v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
      'http.remote_port': v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4000] })),
      'http.server_addr': v.pipe(v.string(), v.metadata({ examples: ['0.0.0.0'] })),
      'http.server_port': v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [80] })),
      'http.request': v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'GET /test.exe HTTP/1.1\\r\\nUser-Agent: curl/7.29.0\\r\\nHost: localhost\\r\\nAccept: */*\\r\\n',
          ],
        }),
      ),
      'waf.support_id': v.pipe(v.string(), v.metadata({ examples: ['161339000577578694'] })),
      'waf.signature_ids': v.pipe(v.string(), v.metadata({ examples: ['200001475,200000098'] })),
      'waf.policy': v.pipe(v.string(), v.metadata({ examples: ['/Common/policy1'] })),
      'waf.attack_types': v.pipe(
        v.string(),
        v.metadata({
          examples: ['Non-browser Client,Abuse of Functionality,Cross Site Scripting (XSS)'],
        }),
      ),
      'waf.violation_rating': v.pipe(
        v.picklist(['RISK_COULD_NOT_BE_DETERMINED', 'POSSIBLE_ATTACK', 'MOST_LIKELY_ATTACK']),
        v.metadata({ examples: ['MOST_LIKELY_ATTACK'] }),
      ),
      'waf.signature_names': v.pipe(
        v.string(),
        v.metadata({ examples: ['XSS script tag end (Parameter) (2),XSS script tag (Parameter)'] }),
      ),
      'waf.is_truncated': v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      'waf.signature_cves': v.pipe(
        v.string(),
        v.metadata({ examples: ['CVE-2017-8759,CVE-2015-1641'] }),
      ),
      'waf.sub_violations': v.pipe(
        v.string(),
        v.metadata({
          examples: ['HTTP protocol compliance failed:Host header contains IP address'],
        }),
      ),
      'waf.violations': v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'HTTP protocol compliance failed,Illegal meta character in value,Attack signature detected',
          ],
        }),
      ),
      'waf.x_forwarded_for_header_value': v.pipe(
        v.string(),
        v.metadata({ examples: ['87.233.120.158'] }),
      ),
      'waf.bot_anomalies': v.pipe(
        v.string(),
        v.metadata({ examples: ['Search Engine Verification Failed'] }),
      ),
      'waf.bot_category': v.pipe(v.string(), v.metadata({ examples: ['Search Engine'] })),
      'waf.bot_client_class': v.pipe(v.string(), v.metadata({ examples: ['Malicious Bot'] })),
      'waf.bot_signature_name': v.pipe(v.string(), v.metadata({ examples: ['Google'] })),
      'waf.enforced_bot_anomalies': v.pipe(
        v.string(),
        v.metadata({ examples: ['Search Engine Verification Failed'] }),
      ),
      action_type: v.pipe(v.string(), v.metadata({ examples: ['login'] })),
      action_outcome: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      'auth_provider.name': v.pipe(v.string(), v.metadata({ examples: ['local'] })),
      'auth_provider.type': v.pipe(v.string(), v.metadata({ examples: ['BASIC'] })),
      resource_name: v.pipe(v.string(), v.metadata({ examples: ['datadog-forwarder'] })),
      big_ip_address: v.pipe(v.string(), v.metadata({ examples: ['https://87.233.120.158'] })),
      workload_health_state: v.pipe(v.string(), v.metadata({ examples: ['unhealthy'] })),
    }),
  ),
  v.description('An Event is a system message.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventQueryResultSchema = v.partial(
  v.object({ Metadata: MetadataSchema, items: v.array(EventSchema) }),
)

export type EventQueryResult = v.InferOutput<typeof EventQueryResultSchema>

export const ForwarderStreamSchema = v.pipe(
  v.object({
    outputFormat: v.pipe(
      v.picklist(['SPLUNK', 'DATADOG', 'SYSLOG', 'OTLP']),
      v.description('The format in which you want to send data to the Collector.\n'),
      v.metadata({ examples: ['SPLUNK'] }),
    ),
    inputDataType: v.pipe(
      v.picklist(['METRICS', 'EVENTS']),
      v.description('The type of data that the stream is processing.'),
      v.metadata({ examples: ['METRICS'] }),
    ),
    selector: v.pipe(
      v.string(),
      v.description(
        "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
      ),
      v.metadata({
        examples: [
          "names=http.request.count,http.request.*,*latency*&filter=((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
        ],
      }),
    ),
  }),
  v.description(
    'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
  ),
)

export type ForwarderStream = v.InferOutput<typeof ForwarderStreamSchema>

export const DesiredStateSchema = v.object({
  integrationRef: ResourceRefSchema,
  collectorType: v.pipe(
    v.picklist(['DATADOG', 'SPLUNK', 'SYSLOG']),
    v.description(
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    ),
  ),
  streams: v.array(ForwarderStreamSchema),
})

export type DesiredState = v.InferOutput<typeof DesiredStateSchema>

export const ConfigStateTallySchema = v.partial(
  v.object({
    isConfigured: v.pipe(v.boolean(), v.description('The configuration operation is complete.')),
    isConfiguring: v.pipe(
      v.boolean(),
      v.description('The configuration of the resource, or of its child(ren), is in process.'),
    ),
    isError: v.pipe(
      v.boolean(),
      v.description('An error occurred while configuring the resource or its child(ren).'),
    ),
    isDeleting: v.pipe(
      v.boolean(),
      v.description('A delete operation is in progress for the resource or its child(ren).'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of resources to which the configuration operation applies.'),
    ),
    configured: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of resources that have a complete and valid configuration.'),
    ),
    configuring: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of resources that are in the process of being configured.'),
    ),
    error: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of resources that have encountered an error during the configuration process.',
      ),
    ),
    deleting: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of resources that are in the process of being deleted.'),
    ),
  }),
)

export type ConfigStateTally = v.InferOutput<typeof ConfigStateTallySchema>

export const ConfigConditionSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.description('The condition type.')),
    message: v.pipe(
      v.string(),
      v.description(
        'A human-readable message that provides additional information about the configuration operation.',
      ),
    ),
  }),
)

export type ConfigCondition = v.InferOutput<typeof ConfigConditionSchema>

export const ConfigStateSchema = v.pipe(
  v.partial(
    v.object({
      selfConfigState: ConfigStateTallySchema,
      childrenConfigState: ConfigStateTallySchema,
      conditions: v.array(ConfigConditionSchema),
    }),
  ),
  v.description(
    "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
  ),
)

export type ConfigState = v.InferOutput<typeof ConfigStateSchema>

export const CurrentStatusSchema = v.object({
  state: ConfigStateSchema,
  integrationRef: ResourceRefSchema,
  collectorType: v.pipe(
    v.picklist(['DATADOG', 'SPLUNK', 'SYSLOG', 'OTLP_HTTP', 'OTLP_GRPC']),
    v.description(
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    ),
  ),
  streams: v.array(ForwarderStreamSchema),
})

export type CurrentStatus = v.InferOutput<typeof CurrentStatusSchema>

export const ForwarderSchema = v.pipe(
  v.object({
    metadata: ResourceMetaSchema,
    desiredState: DesiredStateSchema,
    currentStatus: v.optional(CurrentStatusSchema),
  }),
  v.metadata({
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
  }),
)

export type Forwarder = v.InferOutput<typeof ForwarderSchema>

export const ForwarderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(ForwarderSchema), v.description('List of Forwarder resources.')),
    }),
  ),
  v.metadata({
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
  }),
)

export type ForwarderListResponse = v.InferOutput<typeof ForwarderListResponseSchema>

export const ForwarderNameParamsSchema = v.string()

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

export const getAnalyticsAlertsRulesHandler = defineHandler({ response: v.array(AlertRuleSchema) })

export const postAnalyticsAlertsRulesHandler = defineHandler({
  json: AlertRuleSchema,
  response: AlertRuleSchema,
})

export const getAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: v.object({ alertRuleName: v.string() }),
  response: AlertRuleSchema,
})

export const putAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: v.object({ alertRuleName: v.string() }),
  json: AlertRuleSchema,
  response: AlertRuleSchema,
})

export const deleteAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: v.object({ alertRuleName: v.string() }),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsHandler = defineHandler({
  param: v.object({ alertRuleName: v.string() }),
  response: v.array(AlertSchema),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler = defineHandler({
  param: v.object({
    alertRuleName: v.string(),
    alertId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AlertSchema,
})

export const getAnalyticsCatalogsMetricsHandler = defineHandler({
  response: ListMetricsDescriptionsResponseSchema,
})

export const getAnalyticsCatalogsMetricsMetricNameHandler = defineHandler({
  param: v.object({ metricName: v.string() }),
  response: MetricDescriptionRecordSchema,
})

export const getAnalyticsCatalogsDimensionsHandler = defineHandler({
  response: ListDimensionsDescriptionsResponseSchema,
})

export const getAnalyticsCatalogsDimensionsDimensionNameHandler = defineHandler({
  param: v.object({ dimensionName: v.string() }),
  response: DimensionDescriptionRecordSchema,
})

export const getAnalyticsEventsHandler = defineHandler({
  query: v.object({
    startTime: v.optional(TimeSchema),
    endTime: v.optional(TimeSchema),
    filter: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
        }),
      ),
    ),
    orderBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['name ASC,timestamp DESC'] }))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1573653786'] }))),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    includeTotal: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: EventQueryResultSchema,
})

export const getAnalyticsEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] })),
  }),
  response: EventSchema,
})

export const getAnalyticsForwardersHandler = defineHandler({
  response: ForwarderListResponseSchema,
})

export const postAnalyticsForwardersHandler = defineHandler({
  json: ForwarderSchema,
  response: ForwarderSchema,
})

export const getAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: v.object({ forwarderName: v.string() }),
  response: ForwarderSchema,
})

export const putAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: v.object({ forwarderName: v.string() }),
  json: ForwarderSchema,
  response: ForwarderSchema,
})

export const deleteAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: v.object({ forwarderName: v.string() }),
  response: ForwarderSchema,
})

export const getAnalyticsMetricsHandler = defineHandler({
  query: v.object({
    names: v.pipe(
      v.string(),
      v.metadata({ examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'] }),
    ),
    startTime: v.optional(TimeSchema),
    endTime: v.optional(TimeSchema),
    resolution: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30s'] }))),
    filter: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
          ],
        }),
      ),
    ),
    groupBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
    seriesLimit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [25] }),
      ),
    ),
    orderSeriesBy: v.pipe(
      v.optional(v.string(), 'SUM DESC'),
      v.metadata({ examples: ['MAX DESC'] }),
    ),
    dimensions: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
  }),
  response: MetricQueryResultSchema,
})
