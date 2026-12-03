import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlertSchema = Schema.Struct({
  uid: Schema.String.check(Schema.isUUID()),
  dimensions: Schema.Record(Schema.String, Schema.String),
  startedTimestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the Alert started.',
    jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
  }),
  startedValue: Schema.Number.annotate({
    description: 'Value of the metric that caused the Alert to start.',
  }),
  lastCheckedTimestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the Alert was last checked.',
    jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
  }),
  lastCheckedValue: Schema.Number.annotate({
    description: 'Value of the metric when the Alert was last checked.',
  }),
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertRuleStatusSchema = Schema.Struct({
  alertsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of times an Alert for the Alert Rule has been started since creation.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ok', 'ongoing']).annotate({
      description:
        'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
    }),
  ),
  lastStartedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status.",
      jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
    }),
  ),
  lastExpiredTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status.",
      jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
    }),
  ),
  lastCheckedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the last successful check of the Alert Rule.',
      jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
    }),
  ),
})

export type AlertRuleStatus = Schema.Schema.Type<typeof AlertRuleStatusSchema>

export const SelfLinksSchema = Schema.Struct({
  rel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
      jsonSchemaExamples: ['/api/v1/services/environments/prod'],
    }),
  ),
}).annotate({
  description:
    'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
})

export type SelfLinks = Schema.Schema.Type<typeof SelfLinksSchema>

export const ResourceMetaSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[^A-Z\s\x00-\x1f\x60\x7f\;\*\"\[\]\{\}\\\/%\?:=&\~\^|#<>]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  )
    .annotate({
      description:
        'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
      jsonSchemaExamples: ['resource-name'],
    })
    .check(Schema.makeFilter((input) => typeof input !== 'string')),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      jsonSchemaExamples: ['My Display Name'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      jsonSchemaExamples: [
        'This is a sample description string. It provides information about the resource.',
      ],
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
      jsonSchemaExamples: ['<collection>-<object>'],
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
      jsonSchemaExamples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
      jsonSchemaExamples: [['production_public', 'dev', 'new_app', 'us-west-1', 'emea']],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `ref` field contains a reference to another NGINX Controller resource.\n',
      jsonSchemaExamples: ['/services/environments/prod'],
    }),
  ),
  links: Schema.optionalKey(SelfLinksSchema),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
      jsonSchemaExamples: ['2019-07-29T09:12:33.001Z'],
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
      jsonSchemaExamples: ['2019-07-29T10:12:33.001Z'],
    }),
  ),
})

export type ResourceMeta = Schema.Schema.Type<typeof ResourceMetaSchema>

export const AlertRuleSchema = Schema.Struct({
  metadata: ResourceMetaSchema,
  userEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email of the user who created the Alert Rule.', readOnly: true }),
  ),
  metric: Schema.String.annotate({
    description: 'A valid metric from the catalog.',
    jsonSchemaExamples: ['upstream.network.latency.max'],
  }),
  aggregation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Aggregation of the metric over the configured period of time.',
      readOnly: true,
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
      jsonSchemaExamples: [
        "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
      ],
    }),
  ),
  groupBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
      jsonSchemaExamples: ['app,environment'],
    }),
  ),
  threshold: Schema.Number.annotate({
    description: 'Threshold to which the metric value will be compared to.',
  }),
  operator: Schema.Literals(['ge', 'le']).annotate({
    description:
      'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
  }),
  period: Schema.String.annotate({
    description:
      'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
    jsonSchemaExamples: ['1h'],
  }),
  notificationType: Schema.optionalKey(
    Schema.Literal('email').annotate({
      description:
        'Defines how notifications about triggered Alerts will be delivered to the user.',
    }),
  ),
  emailAddresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  mute: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
  }),
  status: Schema.optionalKey(AlertRuleStatusSchema.annotate({ readOnly: true })),
})

export type AlertRule = Schema.Schema.Type<typeof AlertRuleSchema>

export const ErrorDetailSchema = Schema.Struct({
  description: Schema.String.annotate({
    description:
      'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
    jsonSchemaExamples: [
      'Error doing <action>: <reason for error>. This can lead to <potential consequences>. Try <action> to resolve the issue.',
    ],
  }),
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorModelSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'A human-readable message, in English, that describes the error.\n',
    jsonSchemaExamples: ['Error doing <action>.'],
  }),
  code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'A numeric error code that can be used to identify errors for support purposes.\n',
    jsonSchemaExamples: [1234567],
  }),
  details: Schema.optionalKey(Schema.Array(ErrorDetailSchema)),
})

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const TimeSchema = Schema.String.annotate({
  description:
    'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
  jsonSchemaExamples: ['2019-08-07T09:57:36.088757764Z'],
})

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const MetricQueryMetadataSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-08-07T09:57:36.088757764Z'] }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-08-07T09:57:36.088757764Z'] }),
  ),
  resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30m'] })),
})

export type MetricQueryMetadata = Schema.Schema.Type<typeof MetricQueryMetadataSchema>

export const SeriesSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [{ app: 'app1', env: 'prod' }],
    }),
  ),
  timestamps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: [['2019-08-07T09:57:30', '2019-08-07T09:57:35']] }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[4.2, 4.4]] }),
  ),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const MetricSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['plus.upstream.response.count'] }),
  ),
  aggr: Schema.optionalKey(
    Schema.Literals(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN', 'RATE']).annotate({
      jsonSchemaExamples: ['AVG'],
    }),
  ),
  series: Schema.optionalKey(Schema.Array(SeriesSchema)),
}).annotate({
  description:
    'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
})

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const MetricResponseMetadataSchema = Schema.Struct({
  warning: Schema.optionalKey(Schema.String),
})

export type MetricResponseMetadata = Schema.Schema.Type<typeof MetricResponseMetadataSchema>

export const MetricQueryResultSchema = Schema.Struct({
  queryMetadata: Schema.optionalKey(MetricQueryMetadataSchema),
  metrics: Schema.optionalKey(Schema.Array(MetricSchema)),
  responseMetadata: Schema.optionalKey(MetricResponseMetadataSchema),
})

export type MetricQueryResult = Schema.Schema.Type<typeof MetricQueryResultSchema>

export const NamedLinksSchema = (() => {
  const M0 = SelfLinksSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the linked resource.\n',
        jsonSchemaExamples: ['production'],
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A user friendly resource name.',
        jsonSchemaExamples: ['Production Environment'],
      }),
    ),
  }).annotate({
    description:
      'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NamedLinks = Schema.Schema.Type<typeof NamedLinksSchema>

export const ResourceRefSchema = Schema.Struct({
  ref: Schema.String.annotate({
    description: 'A reference to another NGINX Controller resource.\n',
    jsonSchemaExamples: ['/services/environments/prod'],
  }),
  links: Schema.optionalKey(NamedLinksSchema),
})

export type ResourceRef = Schema.Schema.Type<typeof ResourceRefSchema>

export const MetricDescriptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['nginx.http.request.bytes_sent'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Number of bytes sent to clients.'] }),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bytes'] })),
  aggregations: Schema.optionalKey(
    Schema.Array(Schema.Literals(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN'])).annotate({
      jsonSchemaExamples: [['AVG', 'SUM']],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['counter', 'gauge', 'incremental']).annotate({
      jsonSchemaExamples: ['incremental'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
      jsonSchemaExamples: [
        ['nginx', 'apimgmt_environment', 'apimgmt_definition', 'apimgmt_entry_point'],
      ],
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(ResourceRefSchema).annotate({
      description: 'An array of the Dimensions that apply to a Metrics Catalog resource.',
    }),
  ),
}).annotate({ description: 'The information record for a Metrics Catalog resource.' })

export type MetricDescription = Schema.Schema.Type<typeof MetricDescriptionSchema>

export const MetricDescriptionRecordSchema = Schema.Struct({
  metadata: ResourceMetaSchema,
  currentStatus: MetricDescriptionSchema,
})

export type MetricDescriptionRecord = Schema.Schema.Type<typeof MetricDescriptionRecordSchema>

export const ListMetricsDescriptionsResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(MetricDescriptionRecordSchema)),
})

export type ListMetricsDescriptionsResponse = Schema.Schema.Type<
  typeof ListMetricsDescriptionsResponseSchema
>

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export type MetricDescriptionResponse = Schema.Schema.Type<typeof MetricDescriptionResponseSchema>

export const DimensionDescriptionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['instance'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Instance name.'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['string', 'int', 'list']).annotate({ jsonSchemaExamples: ['string'] }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(ResourceRefSchema).annotate({
      description: 'An array of the Metrics that the Dimensions resource applies to.',
    }),
  ),
}).annotate({ description: 'The information record for a Dimensions Catalog resource.' })

export type DimensionDescription = Schema.Schema.Type<typeof DimensionDescriptionSchema>

export const DimensionDescriptionRecordSchema = Schema.Struct({
  metadata: ResourceMetaSchema,
  currentStatus: DimensionDescriptionSchema,
})

export type DimensionDescriptionRecord = Schema.Schema.Type<typeof DimensionDescriptionRecordSchema>

export const ListDimensionsDescriptionsResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(DimensionDescriptionRecordSchema)),
})

export type ListDimensionsDescriptionsResponse = Schema.Schema.Type<
  typeof ListDimensionsDescriptionsResponseSchema
>

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export type GetDimensionDescriptionResponse = Schema.Schema.Type<
  typeof GetDimensionDescriptionResponseSchema
>

export const PaginationLinksSchema = Schema.Struct({
  next: Schema.optionalKey(SelfLinksSchema),
  prev: Schema.optionalKey(SelfLinksSchema),
})

export type PaginationLinks = Schema.Schema.Type<typeof PaginationLinksSchema>

export const MetadataPaginationSchema = Schema.Struct({
  pageToken: Schema.String.annotate({ jsonSchemaExamples: ['1594048781'] }),
  links: Schema.optionalKey(PaginationLinksSchema),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3600] }),
  ),
})

export type MetadataPagination = Schema.Schema.Type<typeof MetadataPaginationSchema>

export const MetadataSchema = Schema.Struct({
  pagination: Schema.optionalKey(MetadataPaginationSchema),
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const EventSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-08-07T09:57:36.088757764Z'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['00112233-4455-6677-8899-aabbccddeeff'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['nginx stub_status detected, https://127.0.0.1:443/basic_status'],
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [99] }),
  ),
  category: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(
    Schema.Literals(['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL']).annotate({
      jsonSchemaExamples: ['INFO'],
    }),
  ),
  hostname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d0784771a503'] })),
  alias: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my_system'] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['success'] })),
  error: Schema.optionalKey(Schema.String),
  local_id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['d23c85484ee760ee5f4619c0434e1968b5290964487541da0889964eb783613c'],
    }),
  ),
  root_uuid: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['759e842f6b9f51a7803f57da1e9f5ae8'] }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['["tag1", "tag2"]'] }),
  ),
  instance: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
  location: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['unspecified'] })),
  correlationId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['e5f355e4de82edd0afcd74ef6c1ee6aa'] }),
  ),
  'http.request_endpoint': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/services/environments/dev/apps/app/components/25'],
    }),
  ),
  'http.request_method': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
  ),
  user: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin@nginx.test'] })),
  environment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['dev-environment'] }),
  ),
  app: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['finance-app'] })),
  component: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['secure-component'] }),
  ),
  gateway: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dev-gateway'] })),
  request_outcome: Schema.optionalKey(
    Schema.Literals(['REJECTED', 'PASSED']).annotate({ jsonSchemaExamples: ['REJECTED'] }),
  ),
  request_outcome_reason: Schema.optionalKey(
    Schema.Literals([
      'SECURITY_WAF_OK',
      'SECURITY_WAF_VIOLATION',
      'SECURITY_WAF_FLAGGED',
      'SECURITY_WAF_BYPASS',
      'SECURITY_NGINX_VIOLATION',
      'SECURITY_WAF_VIOLATION_TRANSPARENT',
    ]).annotate({ jsonSchemaExamples: ['SECURITY_WAF_FLAGGED'] }),
  ),
  'http.response_code': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  ),
  'http.hostname': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['itay-108-117.f5net.com'] }),
  ),
  'http.remote_addr': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  ),
  'http.remote_port': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4000] }),
  ),
  'http.server_addr': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['0.0.0.0'] }),
  ),
  'http.server_port': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [80] }),
  ),
  'http.request': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'GET /test.exe HTTP/1.1\\r\\nUser-Agent: curl/7.29.0\\r\\nHost: localhost\\r\\nAccept: */*\\r\\n',
      ],
    }),
  ),
  'waf.support_id': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['161339000577578694'] }),
  ),
  'waf.signature_ids': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['200001475,200000098'] }),
  ),
  'waf.policy': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/Common/policy1'] }),
  ),
  'waf.attack_types': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Non-browser Client,Abuse of Functionality,Cross Site Scripting (XSS)'],
    }),
  ),
  'waf.violation_rating': Schema.optionalKey(
    Schema.Literals([
      'RISK_COULD_NOT_BE_DETERMINED',
      'POSSIBLE_ATTACK',
      'MOST_LIKELY_ATTACK',
    ]).annotate({ jsonSchemaExamples: ['MOST_LIKELY_ATTACK'] }),
  ),
  'waf.signature_names': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['XSS script tag end (Parameter) (2),XSS script tag (Parameter)'],
    }),
  ),
  'waf.is_truncated': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  'waf.signature_cves': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['CVE-2017-8759,CVE-2015-1641'] }),
  ),
  'waf.sub_violations': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['HTTP protocol compliance failed:Host header contains IP address'],
    }),
  ),
  'waf.violations': Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'HTTP protocol compliance failed,Illegal meta character in value,Attack signature detected',
      ],
    }),
  ),
  'waf.x_forwarded_for_header_value': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['87.233.120.158'] }),
  ),
  'waf.bot_anomalies': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Search Engine Verification Failed'] }),
  ),
  'waf.bot_category': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Search Engine'] }),
  ),
  'waf.bot_client_class': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Malicious Bot'] }),
  ),
  'waf.bot_signature_name': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Google'] }),
  ),
  'waf.enforced_bot_anomalies': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Search Engine Verification Failed'] }),
  ),
  action_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['login'] })),
  action_outcome: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['success'] })),
  'auth_provider.name': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['local'] }),
  ),
  'auth_provider.type': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['BASIC'] }),
  ),
  resource_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['datadog-forwarder'] }),
  ),
  big_ip_address: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://87.233.120.158'] }),
  ),
  workload_health_state: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['unhealthy'] }),
  ),
}).annotate({ description: 'An Event is a system message.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventQueryResultSchema = Schema.Struct({
  Metadata: Schema.optionalKey(MetadataSchema),
  items: Schema.optionalKey(Schema.Array(EventSchema)),
})

export type EventQueryResult = Schema.Schema.Type<typeof EventQueryResultSchema>

export const ForwarderStreamSchema = Schema.Struct({
  outputFormat: Schema.Literals(['SPLUNK', 'DATADOG', 'SYSLOG', 'OTLP']).annotate({
    description: 'The format in which you want to send data to the Collector.\n',
    jsonSchemaExamples: ['SPLUNK'],
  }),
  inputDataType: Schema.Literals(['METRICS', 'EVENTS']).annotate({
    description: 'The type of data that the stream is processing.',
    jsonSchemaExamples: ['METRICS'],
  }),
  selector: Schema.String.annotate({
    description:
      "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
    jsonSchemaExamples: [
      "names=http.request.count,http.request.*,*latency*&filter=((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
    ],
  }),
}).annotate({
  description:
    'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
})

export type ForwarderStream = Schema.Schema.Type<typeof ForwarderStreamSchema>

export const DesiredStateSchema = Schema.Struct({
  integrationRef: ResourceRefSchema,
  collectorType: Schema.Literals(['DATADOG', 'SPLUNK', 'SYSLOG']).annotate({
    description:
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
  }),
  streams: Schema.Array(ForwarderStreamSchema),
})

export type DesiredState = Schema.Schema.Type<typeof DesiredStateSchema>

export const ConfigStateTallySchema = Schema.Struct({
  isConfigured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The configuration operation is complete.' }),
  ),
  isConfiguring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The configuration of the resource, or of its child(ren), is in process.',
    }),
  ),
  isError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An error occurred while configuring the resource or its child(ren).',
    }),
  ),
  isDeleting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A delete operation is in progress for the resource or its child(ren).',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of resources to which the configuration operation applies.',
    }),
  ),
  configured: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of resources that have a complete and valid configuration.',
    }),
  ),
  configuring: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of resources that are in the process of being configured.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of resources that have encountered an error during the configuration process.',
    }),
  ),
  deleting: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of resources that are in the process of being deleted.',
    }),
  ),
})

export type ConfigStateTally = Schema.Schema.Type<typeof ConfigStateTallySchema>

export const ConfigConditionSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The condition type.' })),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable message that provides additional information about the configuration operation.',
    }),
  ),
})

export type ConfigCondition = Schema.Schema.Type<typeof ConfigConditionSchema>

export const ConfigStateSchema = Schema.Struct({
  selfConfigState: Schema.optionalKey(ConfigStateTallySchema),
  childrenConfigState: Schema.optionalKey(ConfigStateTallySchema),
  conditions: Schema.optionalKey(Schema.Array(ConfigConditionSchema)),
}).annotate({
  description:
    "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
})

export type ConfigState = Schema.Schema.Type<typeof ConfigStateSchema>

export const CurrentStatusSchema = Schema.Struct({
  state: ConfigStateSchema,
  integrationRef: ResourceRefSchema,
  collectorType: Schema.Literals([
    'DATADOG',
    'SPLUNK',
    'SYSLOG',
    'OTLP_HTTP',
    'OTLP_GRPC',
  ]).annotate({
    description:
      'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
  }),
  streams: Schema.Array(ForwarderStreamSchema),
})

export type CurrentStatus = Schema.Schema.Type<typeof CurrentStatusSchema>

export const ForwarderSchema = Schema.Struct({
  metadata: ResourceMetaSchema,
  desiredState: DesiredStateSchema,
  currentStatus: Schema.optionalKey(CurrentStatusSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Forwarder = Schema.Schema.Type<typeof ForwarderSchema>

export const ForwarderListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ForwarderSchema).annotate({ description: 'List of Forwarder resources.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type ForwarderListResponse = Schema.Schema.Type<typeof ForwarderListResponseSchema>

export const ForwarderNameParamsSchema = Schema.String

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
  response: Schema.toStandardSchemaV1(Schema.Array(AlertRuleSchema)),
})

export const postAnalyticsAlertsRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlertRuleSchema),
  response: Schema.toStandardSchemaV1(AlertRuleSchema),
})

export const getAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })),
  response: Schema.toStandardSchemaV1(AlertRuleSchema),
})

export const putAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })),
  json: Schema.toStandardSchemaV1(AlertRuleSchema),
  response: Schema.toStandardSchemaV1(AlertRuleSchema),
})

export const deleteAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlertSchema)),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ alertRuleName: Schema.String, alertId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AlertSchema),
})

export const getAnalyticsCatalogsMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListMetricsDescriptionsResponseSchema),
})

export const getAnalyticsCatalogsMetricsMetricNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String })),
  response: Schema.toStandardSchemaV1(MetricDescriptionRecordSchema),
})

export const getAnalyticsCatalogsDimensionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListDimensionsDescriptionsResponseSchema),
})

export const getAnalyticsCatalogsDimensionsDimensionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dimensionName: Schema.String })),
  response: Schema.toStandardSchemaV1(DimensionDescriptionRecordSchema),
})

export const getAnalyticsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(TimeSchema),
      endTime: Schema.optionalKey(TimeSchema),
      filter: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            "category IN ('agent','controller') AND level='debug' AND count > 100",
          ],
        }),
      ),
      orderBy: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['name ASC,timestamp DESC'] }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1573653786'] })),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      includeTotal: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventQueryResultSchema),
})

export const getAnalyticsEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['00112233-4455-6677-8899-aabbccddeeff'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getAnalyticsForwardersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ForwarderListResponseSchema),
})

export const postAnalyticsForwardersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ForwarderSchema),
  response: Schema.toStandardSchemaV1(ForwarderSchema),
})

export const getAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String })),
  response: Schema.toStandardSchemaV1(ForwarderSchema),
})

export const putAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String })),
  json: Schema.toStandardSchemaV1(ForwarderSchema),
  response: Schema.toStandardSchemaV1(ForwarderSchema),
})

export const deleteAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String })),
  response: Schema.toStandardSchemaV1(ForwarderSchema),
})

export const getAnalyticsMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      names: Schema.String.annotate({
        jsonSchemaExamples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
      }),
      startTime: Schema.optionalKey(TimeSchema),
      endTime: Schema.optionalKey(TimeSchema),
      resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30s'] })),
      filter: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
          ],
        }),
      ),
      groupBy: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
      ),
      seriesLimit: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [25] }),
      ),
      orderSeriesBy: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('SUM DESC')),
      ).annotate({ jsonSchemaExamples: ['MAX DESC'] }),
      dimensions: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetricQueryResultSchema),
})
