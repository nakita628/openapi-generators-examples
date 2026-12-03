import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlertSchema = z.object({
  uid: z.uuid(),
  dimensions: z.record(z.string(), z.string()),
  startedTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the Alert started.',
      examples: ['2019-07-29T09:12:33.001Z'],
    }),
  startedValue: z
    .number()
    .meta({ description: 'Value of the metric that caused the Alert to start.' }),
  lastCheckedTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the Alert was last checked.',
      examples: ['2019-07-29T09:12:33.001Z'],
    }),
  lastCheckedValue: z
    .number()
    .meta({ description: 'Value of the metric when the Alert was last checked.' }),
})

export type Alert = z.infer<typeof AlertSchema>

export const AlertRuleStatusSchema = z.object({
  alertsCount: z
    .int()
    .meta({
      description: 'Number of times an Alert for the Alert Rule has been started since creation.',
    })
    .exactOptional(),
  status: z
    .enum(['ok', 'ongoing'])
    .meta({
      description:
        'Alert Rule status:\n- `ok`: All the Alerts have expired or have never started.\n- `ongoing`: At least one Alert is currently ongoing.\n',
    })
    .exactOptional(),
  lastStartedTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: "Timestamp when the Alert Rule transfered from 'ok' to 'ongoing' status.",
      examples: ['2019-07-29T09:12:33.001Z'],
    })
    .exactOptional(),
  lastExpiredTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: "Timestamp when the Alert Rule transfered from 'ongoing' to 'ok' status.",
      examples: ['2019-07-29T09:12:33.001Z'],
    })
    .exactOptional(),
  lastCheckedTimestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp of the last successful check of the Alert Rule.',
      examples: ['2019-07-29T09:12:33.001Z'],
    })
    .exactOptional(),
})

export type AlertRuleStatus = z.infer<typeof AlertRuleStatusSchema>

export const SelfLinksSchema = z
  .object({
    rel: z
      .string()
      .meta({
        description:
          '`rel` contains the complete path fragment of a URI and can be used\nto construct a query to the object.\n',
        examples: ['/api/v1/services/environments/prod'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The SelfLinks object contains a link from the resource to itself.\nThis object is used only in responses.\n',
  })

export type SelfLinks = z.infer<typeof SelfLinksSchema>

export const ResourceMetaSchema = z.object({
  name: z
    .string()
    .regex(/^[^A-Z\s\x00-\x1f\x60\x7f\;\*\"\[\]\{\}\\\/%\?:=&\~\^|#<>]+$/)
    .min(1)
    .max(1024)
    .meta({
      description:
        'Resource name is a unique identifier for a resource within the context of a namespace.\nResource names must conform to [RFC 1738 Section 2.2](https://www.ietf.org/rfc/rfc1738.txt) and have a valid syntax for email addresses. The following rules are enforced:\n\n- do not utilize URL encoding;\n- do not include spaces;\n- do not use uppercase characters, for example, \'A-Z\'; extended character sets are supported;\n- do not use the following characters: `"`, `*`, `:`, `;`, `/`, `\\`, `%`, `?`, `hash`, `=`, `&`, `|`, `~`, `^`, `{`, `}`, `[`, `]`, `<`, `>`;\n- cannot start or end with an `@` sign;\n- cannot be only `.` or `..`\n\nFor example: For a collection resource located at\n\n`https://controller.example.com/api/v1/services/apps/shopping_@1`\n\nthe resource name is "shopping_@1".\n',
      examples: ['resource-name'],
    })
    .refine((val) => typeof val !== 'string'),
  displayName: z
    .string()
    .meta({
      description:
        '`displayName` is a user friendly resource name. It can be used to define \na longer, and less constrained, name for a resource.\n\nDisplay names:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      examples: ['My Display Name'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        '`description` is a free-form text property. You can use it to provide information that helps \nto identify the resource.\n\nDescriptions:\n\n- are optional (defaults to an empty string if no value is provided),\n- do not have to be unique, \n- cannot be assigned by the server.\n',
      examples: [
        'This is a sample description string. It provides information about the resource.',
      ],
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        "Kind is a string representation of an API resource's data type.\nIt is assigned by the server and cannot be changed. \n\nWhen creating a `kind`, the server uses hyphens to connect word segments; \nsingleton and collection item resources are not pluralized.\n",
      examples: ['<collection>-<object>'],
    })
    .exactOptional(),
  uid: z
    .uuid()
    .meta({
      description:
        'Unique Identifier (UID)\n\nUID is a unique identifier in time and space for a resource. \nWhen you create a resource, the server assigns a UID to the resource.\n\nRefer to [IETF RFC 4122](https://tools.ietf.org/html/rfc4122) for more information.\n',
      examples: ['d290f1ee-6c54-4b01-90e6-d701748f0851'],
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description:
        'You can assign `tags` to a resource as a way to help map, scope, \nand organize resources. \n\nThe system uses tag selectors to specify selection criteria that \nmatch resources that have particular tags.\n',
      examples: [['production_public', 'dev', 'new_app', 'us-west-1', 'emea']],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'The `ref` field contains a reference to another NGINX Controller resource.\n',
      examples: ['/services/environments/prod'],
    })
    .exactOptional(),
  links: SelfLinksSchema.exactOptional(),
  createTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp that represents the server time when the resource was created.\n\nCreate time is not guaranteed to be set in "happens-before" order\nacross separate operations.\n\nIn JSON format, `create_time` type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n\nFor example: 2018-04-01T01:30:15.01Z\n\nCreate Time is assigned by the server and cannot be changed.\n',
      examples: ['2019-07-29T09:12:33.001Z'],
    })
    .exactOptional(),
  updateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp that represents the server time when the resource was last modified.\n\nResources that have never been updated do not have an `update_time` stamp.\n\nThe default value for resources that have never been updated is the local \nlanguage-specific equivalent of "null".\n\nIn JSON format, `update_time` type is encoded as a string as described in \n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt).\n',
      examples: ['2019-07-29T10:12:33.001Z'],
    })
    .exactOptional(),
})

export type ResourceMeta = z.infer<typeof ResourceMetaSchema>

export const AlertRuleSchema = z.object({
  metadata: ResourceMetaSchema,
  userEmail: z
    .email()
    .meta({ description: 'Email of the user who created the Alert Rule.', readOnly: true })
    .exactOptional(),
  metric: z
    .string()
    .meta({
      description: 'A valid metric from the catalog.',
      examples: ['upstream.network.latency.max'],
    }),
  aggregation: z
    .string()
    .meta({
      description: 'Aggregation of the metric over the configured period of time.',
      readOnly: true,
    })
    .exactOptional(),
  filter: z
    .string()
    .meta({
      description:
        "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
      examples: [
        "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
      ],
    })
    .exactOptional(),
  groupBy: z
    .string()
    .meta({
      description:
        'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
      examples: ['app,environment'],
    })
    .exactOptional(),
  threshold: z
    .number()
    .meta({ description: 'Threshold to which the metric value will be compared to.' }),
  operator: z
    .enum(['ge', 'le'])
    .meta({
      description:
        'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
    }),
  period: z
    .string()
    .meta({
      description:
        'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
      examples: ['1h'],
    }),
  notificationType: z
    .literal('email')
    .meta({
      description:
        'Defines how notifications about triggered Alerts will be delivered to the user.',
    })
    .exactOptional(),
  emailAddresses: z
    .array(z.email().meta({ examples: ['user@example.com'] }))
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  mute: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
    })
    .exactOptional(),
  status: AlertRuleStatusSchema.meta({ readOnly: true }).exactOptional(),
})

export type AlertRule = z.infer<typeof AlertRuleSchema>

export const ErrorDetailSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'A detailed error message returned by the server. \n\nThese messages contain the following information, where applicable:\n\n- What happened.\n- Why it happened.\n- What the consequences are (if any).\n- Recommended action to take to resolve the issue.\n',
      examples: [
        'Error doing <action>: <reason for error>. This can lead to <potential consequences>. Try <action> to resolve the issue.',
      ],
    }),
})

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorModelSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'A human-readable message, in English, that describes the error.\n',
      examples: ['Error doing <action>.'],
    }),
  code: z
    .int()
    .meta({
      description:
        'A numeric error code that can be used to identify errors for support purposes.\n',
      examples: [1234567],
    }),
  details: z.array(ErrorDetailSchema).exactOptional(),
})

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const TimeSchema = z
  .string()
  .meta({
    description:
      'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
    examples: ['2019-08-07T09:57:36.088757764Z'],
  })

export type Time = z.infer<typeof TimeSchema>

export const MetricQueryMetadataSchema = z.object({
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2019-08-07T09:57:36.088757764Z'] })
    .exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2019-08-07T09:57:36.088757764Z'] })
    .exactOptional(),
  resolution: z
    .string()
    .meta({ examples: ['30m'] })
    .exactOptional(),
})

export type MetricQueryMetadata = z.infer<typeof MetricQueryMetadataSchema>

export const SeriesSchema = z.object({
  dimensions: z
    .record(z.string(), z.string())
    .meta({ examples: [{ app: 'app1', env: 'prod' }] })
    .exactOptional(),
  timestamps: z
    .array(z.iso.datetime({ offset: true }))
    .meta({ examples: [['2019-08-07T09:57:30', '2019-08-07T09:57:35']] })
    .exactOptional(),
  values: z
    .array(z.number())
    .meta({ examples: [[4.2, 4.4]] })
    .exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const MetricSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['plus.upstream.response.count'] })
      .exactOptional(),
    aggr: z
      .enum(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN', 'RATE'])
      .meta({ examples: ['AVG'] })
      .exactOptional(),
    series: z.array(SeriesSchema).exactOptional(),
  })
  .meta({
    description:
      'Metrics provide a means of measuring and analyzing the performance of your systems and of NGINX Controller.',
  })

export type Metric = z.infer<typeof MetricSchema>

export const MetricResponseMetadataSchema = z.object({ warning: z.string().exactOptional() })

export type MetricResponseMetadata = z.infer<typeof MetricResponseMetadataSchema>

export const MetricQueryResultSchema = z.object({
  queryMetadata: MetricQueryMetadataSchema.exactOptional(),
  metrics: z.array(MetricSchema).exactOptional(),
  responseMetadata: MetricResponseMetadataSchema.exactOptional(),
})

export type MetricQueryResult = z.infer<typeof MetricQueryResultSchema>

export const NamedLinksSchema = z.intersection(
  SelfLinksSchema,
  z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the linked resource.\n', examples: ['production'] })
        .exactOptional(),
      displayName: z
        .string()
        .meta({
          description: 'A user friendly resource name.',
          examples: ['Production Environment'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains information about the object being referred to.\n\nThese are generally details -- like the object name and display name --\nthat are useful to a consumer of the API that performs further\nprocessing. \n\nThis object is only present in responses.\n  \n',
    }),
)

export type NamedLinks = z.infer<typeof NamedLinksSchema>

export const ResourceRefSchema = z.object({
  ref: z
    .string()
    .meta({
      description: 'A reference to another NGINX Controller resource.\n',
      examples: ['/services/environments/prod'],
    }),
  links: NamedLinksSchema.exactOptional(),
})

export type ResourceRef = z.infer<typeof ResourceRefSchema>

export const MetricDescriptionSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['nginx.http.request.bytes_sent'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Number of bytes sent to clients.'] })
      .exactOptional(),
    unit: z
      .string()
      .meta({ examples: ['bytes'] })
      .exactOptional(),
    aggregations: z
      .array(z.enum(['AVG', 'COUNT', 'SUM', 'MAX', 'MIN']))
      .meta({ examples: [['AVG', 'SUM']] })
      .exactOptional(),
    type: z
      .enum(['counter', 'gauge', 'incremental'])
      .meta({ examples: ['incremental'] })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description:
          'An array of freeform strings containing the category(ies) of a Metrics Catalog resource.',
        examples: [['nginx', 'apimgmt_environment', 'apimgmt_definition', 'apimgmt_entry_point']],
      })
      .exactOptional(),
    dimensions: z
      .array(ResourceRefSchema)
      .meta({ description: 'An array of the Dimensions that apply to a Metrics Catalog resource.' })
      .exactOptional(),
  })
  .meta({ description: 'The information record for a Metrics Catalog resource.' })

export type MetricDescription = z.infer<typeof MetricDescriptionSchema>

export const MetricDescriptionRecordSchema = z.object({
  metadata: ResourceMetaSchema,
  currentStatus: MetricDescriptionSchema,
})

export type MetricDescriptionRecord = z.infer<typeof MetricDescriptionRecordSchema>

export const ListMetricsDescriptionsResponseSchema = z.object({
  items: z.array(MetricDescriptionRecordSchema).exactOptional(),
})

export type ListMetricsDescriptionsResponse = z.infer<typeof ListMetricsDescriptionsResponseSchema>

export const MetricDescriptionResponseSchema = MetricDescriptionRecordSchema

export type MetricDescriptionResponse = z.infer<typeof MetricDescriptionResponseSchema>

export const DimensionDescriptionSchema = z
  .object({
    name: z
      .string()
      .meta({ examples: ['instance'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Instance name.'] })
      .exactOptional(),
    type: z
      .enum(['string', 'int', 'list'])
      .meta({ examples: ['string'] })
      .exactOptional(),
    metrics: z
      .array(ResourceRefSchema)
      .meta({ description: 'An array of the Metrics that the Dimensions resource applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'The information record for a Dimensions Catalog resource.' })

export type DimensionDescription = z.infer<typeof DimensionDescriptionSchema>

export const DimensionDescriptionRecordSchema = z.object({
  metadata: ResourceMetaSchema,
  currentStatus: DimensionDescriptionSchema,
})

export type DimensionDescriptionRecord = z.infer<typeof DimensionDescriptionRecordSchema>

export const ListDimensionsDescriptionsResponseSchema = z.object({
  items: z.array(DimensionDescriptionRecordSchema).exactOptional(),
})

export type ListDimensionsDescriptionsResponse = z.infer<
  typeof ListDimensionsDescriptionsResponseSchema
>

export const GetDimensionDescriptionResponseSchema = DimensionDescriptionRecordSchema

export type GetDimensionDescriptionResponse = z.infer<typeof GetDimensionDescriptionResponseSchema>

export const PaginationLinksSchema = z.object({
  next: SelfLinksSchema.exactOptional(),
  prev: SelfLinksSchema.exactOptional(),
})

export type PaginationLinks = z.infer<typeof PaginationLinksSchema>

export const MetadataPaginationSchema = z.object({
  pageToken: z.string().meta({ examples: ['1594048781'] }),
  links: PaginationLinksSchema.exactOptional(),
  total: z
    .int()
    .meta({ examples: [3600] })
    .exactOptional(),
})

export type MetadataPagination = z.infer<typeof MetadataPaginationSchema>

export const MetadataSchema = z.object({ pagination: MetadataPaginationSchema.exactOptional() })

export type Metadata = z.infer<typeof MetadataSchema>

export const EventSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-08-07T09:57:36.088757764Z'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['nginx stub_status detected, https://127.0.0.1:443/basic_status'] })
      .exactOptional(),
    count: z
      .int()
      .meta({ examples: [99] })
      .exactOptional(),
    category: z.string().exactOptional(),
    level: z
      .enum(['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'])
      .meta({ examples: ['INFO'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ examples: ['d0784771a503'] })
      .exactOptional(),
    alias: z
      .string()
      .meta({ examples: ['my_system'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['success'] })
      .exactOptional(),
    error: z.string().exactOptional(),
    local_id: z
      .string()
      .meta({ examples: ['d23c85484ee760ee5f4619c0434e1968b5290964487541da0889964eb783613c'] })
      .exactOptional(),
    root_uuid: z
      .string()
      .meta({ examples: ['759e842f6b9f51a7803f57da1e9f5ae8'] })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ examples: ['["tag1", "tag2"]'] })
      .exactOptional(),
    instance: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    location: z
      .string()
      .meta({ examples: ['unspecified'] })
      .exactOptional(),
    correlationId: z
      .string()
      .meta({ examples: ['e5f355e4de82edd0afcd74ef6c1ee6aa'] })
      .exactOptional(),
    'http.request_endpoint': z
      .string()
      .meta({ examples: ['/services/environments/dev/apps/app/components/25'] })
      .exactOptional(),
    'http.request_method': z
      .string()
      .meta({ examples: ['POST'] })
      .exactOptional(),
    user: z
      .string()
      .meta({ examples: ['admin@nginx.test'] })
      .exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['dev-environment'] })
      .exactOptional(),
    app: z
      .string()
      .meta({ examples: ['finance-app'] })
      .exactOptional(),
    component: z
      .string()
      .meta({ examples: ['secure-component'] })
      .exactOptional(),
    gateway: z
      .string()
      .meta({ examples: ['dev-gateway'] })
      .exactOptional(),
    request_outcome: z
      .enum(['REJECTED', 'PASSED'])
      .meta({ examples: ['REJECTED'] })
      .exactOptional(),
    request_outcome_reason: z
      .enum([
        'SECURITY_WAF_OK',
        'SECURITY_WAF_VIOLATION',
        'SECURITY_WAF_FLAGGED',
        'SECURITY_WAF_BYPASS',
        'SECURITY_NGINX_VIOLATION',
        'SECURITY_WAF_VIOLATION_TRANSPARENT',
      ])
      .meta({ examples: ['SECURITY_WAF_FLAGGED'] })
      .exactOptional(),
    'http.response_code': z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
    'http.hostname': z
      .string()
      .meta({ examples: ['itay-108-117.f5net.com'] })
      .exactOptional(),
    'http.remote_addr': z
      .string()
      .meta({ examples: ['127.0.0.1'] })
      .exactOptional(),
    'http.remote_port': z
      .int()
      .meta({ examples: [4000] })
      .exactOptional(),
    'http.server_addr': z
      .string()
      .meta({ examples: ['0.0.0.0'] })
      .exactOptional(),
    'http.server_port': z
      .int()
      .meta({ examples: [80] })
      .exactOptional(),
    'http.request': z
      .string()
      .meta({
        examples: [
          'GET /test.exe HTTP/1.1\\r\\nUser-Agent: curl/7.29.0\\r\\nHost: localhost\\r\\nAccept: */*\\r\\n',
        ],
      })
      .exactOptional(),
    'waf.support_id': z
      .string()
      .meta({ examples: ['161339000577578694'] })
      .exactOptional(),
    'waf.signature_ids': z
      .string()
      .meta({ examples: ['200001475,200000098'] })
      .exactOptional(),
    'waf.policy': z
      .string()
      .meta({ examples: ['/Common/policy1'] })
      .exactOptional(),
    'waf.attack_types': z
      .string()
      .meta({ examples: ['Non-browser Client,Abuse of Functionality,Cross Site Scripting (XSS)'] })
      .exactOptional(),
    'waf.violation_rating': z
      .enum(['RISK_COULD_NOT_BE_DETERMINED', 'POSSIBLE_ATTACK', 'MOST_LIKELY_ATTACK'])
      .meta({ examples: ['MOST_LIKELY_ATTACK'] })
      .exactOptional(),
    'waf.signature_names': z
      .string()
      .meta({ examples: ['XSS script tag end (Parameter) (2),XSS script tag (Parameter)'] })
      .exactOptional(),
    'waf.is_truncated': z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    'waf.signature_cves': z
      .string()
      .meta({ examples: ['CVE-2017-8759,CVE-2015-1641'] })
      .exactOptional(),
    'waf.sub_violations': z
      .string()
      .meta({ examples: ['HTTP protocol compliance failed:Host header contains IP address'] })
      .exactOptional(),
    'waf.violations': z
      .string()
      .meta({
        examples: [
          'HTTP protocol compliance failed,Illegal meta character in value,Attack signature detected',
        ],
      })
      .exactOptional(),
    'waf.x_forwarded_for_header_value': z
      .string()
      .meta({ examples: ['87.233.120.158'] })
      .exactOptional(),
    'waf.bot_anomalies': z
      .string()
      .meta({ examples: ['Search Engine Verification Failed'] })
      .exactOptional(),
    'waf.bot_category': z
      .string()
      .meta({ examples: ['Search Engine'] })
      .exactOptional(),
    'waf.bot_client_class': z
      .string()
      .meta({ examples: ['Malicious Bot'] })
      .exactOptional(),
    'waf.bot_signature_name': z
      .string()
      .meta({ examples: ['Google'] })
      .exactOptional(),
    'waf.enforced_bot_anomalies': z
      .string()
      .meta({ examples: ['Search Engine Verification Failed'] })
      .exactOptional(),
    action_type: z
      .string()
      .meta({ examples: ['login'] })
      .exactOptional(),
    action_outcome: z
      .string()
      .meta({ examples: ['success'] })
      .exactOptional(),
    'auth_provider.name': z
      .string()
      .meta({ examples: ['local'] })
      .exactOptional(),
    'auth_provider.type': z
      .string()
      .meta({ examples: ['BASIC'] })
      .exactOptional(),
    resource_name: z
      .string()
      .meta({ examples: ['datadog-forwarder'] })
      .exactOptional(),
    big_ip_address: z
      .string()
      .meta({ examples: ['https://87.233.120.158'] })
      .exactOptional(),
    workload_health_state: z
      .string()
      .meta({ examples: ['unhealthy'] })
      .exactOptional(),
  })
  .meta({ description: 'An Event is a system message.' })

export type Event = z.infer<typeof EventSchema>

export const EventQueryResultSchema = z.object({
  Metadata: MetadataSchema.exactOptional(),
  items: z.array(EventSchema).exactOptional(),
})

export type EventQueryResult = z.infer<typeof EventQueryResultSchema>

export const ForwarderStreamSchema = z
  .object({
    outputFormat: z
      .enum(['SPLUNK', 'DATADOG', 'SYSLOG', 'OTLP'])
      .meta({
        description: 'The format in which you want to send data to the Collector.\n',
        examples: ['SPLUNK'],
      }),
    inputDataType: z
      .enum(['METRICS', 'EVENTS'])
      .meta({
        description: 'The type of data that the stream is processing.',
        examples: ['METRICS'],
      }),
    selector: z
      .string()
      .meta({
        description:
          "The selector object limits the amount of data sent from NGINX Controller to the desired Collector.\nThe format of this parameter depends on the `inputDataType` value (either `METRICS` or `EVENTS`).\nAn empty selector indicates that all collected data is going to be forwarded to the Collector.\nEnsure sending all your data out of NGINX Controller does not cause additional charges.\n\n\nSelector elements and rules for `inputDataType`=`METRICS`:\nAllowed parameters: `excluded_names`, `names`, `filter`. The `filter` parameter and its behavior is not specific to `METRICS` `inputDataType`.\n\n`excluded_names` parameter consists of zero or more metric names that should not be forwarded\n`names` parameter consists of zero or more metric names that should be forwarded\nThe specific rules for these parameters are as follows:\n- if no value is provided or the only value is a wildcard (`*`), then all metric names will be forwarded.\n- if an explicit list of metric names is provided, all of these metrics will be forwarded.\n- any metric name can contain wildcard (`*`) character(s), in which case it will be resolved to all valid metrics that match the pattern.\n- `excluded_names` can be composed of metrics names and a wildcard (`*`) which should not be forwarded\n- any metric resolved from a `names` wildcard can be removed by an explicit or wildcard metric from `excluded_names`\n- any metric provided explicitly (full name without a wildcard) in the `names` parameter cannot be excluded by\n  a wildcard or an explicit metric from the `excluded_names` parameter. That is, `names=system.cpu.idle&excluded_names=system.*`\n  results in an error\n- `excluded_names` parameter is always applied after the resolution of the metrics from `names` parameter\n\nMake sure that all metrics provided in the `names` and `excluded_names` parameters resolve to an existing catalog metric or metrics.\n\nSample use:\n- `names=http.request.count, http.request.bytes_sent` indicates that only samples of those two metrics will be forwarded\n- `filter=app='myapp' & (env='prod' or env='dev')` indicates that only samples related to desired app/env will be forwarded,\nalso objects that does not contain filtered dimensions won't be sent\n- `names=http.request.count, http.request.bytes_sent&filter=app='myapp' AND (env='prod' or env='dev')` combines both above\n- `excluded_names=nginx.http.request.*` all metrics except matching `http.request.*` will be forwarded\n- `excluded_names=nginx.http.request.time.*&names=nginx.http.request.*` `excluded_names` can be combined\n  with the `names` parameter to exclude metrics that were selected with a wildcard in the `names` parameters\n\n\nFiltering rules for `inputDataType`=`EVENTS`:\nAllowed parameters: `filter`. The `filter` parameter and its behavior is not specific to `EVENTS` `inputDataType`.\n\n\nFilter parameter:\nFilter parameter is shared between all supported data types and has the same behavior when used with any of them.\nIt consists of one or more predicates in the form  `<dimension><operator><dimension value>` where:\n- `<dimension>` is the name of the dimension,\n- `<operator>` is one of the supported operators (`=`, `!=`, `<`, `<=`, `>=` `>`, `in` or `not`),\n- `<dimension value>` is value of the dimension(s) that you want to filter on,\n- `<dimension> and <dimension value>` is case sensitive.\n\nFor example: 'count > 100'.\nPredicates can be combined into logical expressions using `OR`, `AND`, and `(` `)`.\nWrapping predicates in single quotes is recommended to ensure that the full query string is processed correctly.\n\nFor matching values, wildcard (`*`) use is supported.\n\nMake sure that all dimensions provided in the `filter` parameters resolve to an existing catalog dimension.\n\nAny expression with dimension not present in filtered metric/event will evaluate to `false`. This enables user\nto create filter which will forward metric/event with dimension not valid for particular metric/event but as whole filter expression\nwill evaluate to true and only parts will evaluate to false. Example:\n- `filter=file_path='/etc/hosts' OR instance='instance_name'` will forward `http.request.body_bytes_sent` as `file_path` dimension is invalid but whole expression will evaluate to true\n- `filter=file_path='/etc/hosts' AND instance='instance_name'` will not forward `http.request.body_bytes_sent` as `file_path` dimension is invalid and whole expression will always evaluate to false, but will forward `sytem.disk.used` which has both dimensions\n",
        examples: [
          "names=http.request.count,http.request.*,*latency*&filter=((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
        ],
      }),
  })
  .meta({
    description:
      'There is no global limitation on number of streams.\n\nWhen creating a Stream, be sure that the metrics you select are not already included in an existing Stream.\nWhen you add the same metrics to multiple Streams -- which is known as "overlapping Streams" -- you may see significant performance degradation and data duplication. The duplicated data may not be interpreted correctly by the Collector.\n',
  })

export type ForwarderStream = z.infer<typeof ForwarderStreamSchema>

export const DesiredStateSchema = z.object({
  integrationRef: ResourceRefSchema,
  collectorType: z
    .enum(['DATADOG', 'SPLUNK', 'SYSLOG'])
    .meta({
      description:
        'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    }),
  streams: z.array(ForwarderStreamSchema),
})

export type DesiredState = z.infer<typeof DesiredStateSchema>

export const ConfigStateTallySchema = z.object({
  isConfigured: z
    .boolean()
    .meta({ description: 'The configuration operation is complete.' })
    .exactOptional(),
  isConfiguring: z
    .boolean()
    .meta({
      description: 'The configuration of the resource, or of its child(ren), is in process.',
    })
    .exactOptional(),
  isError: z
    .boolean()
    .meta({ description: 'An error occurred while configuring the resource or its child(ren).' })
    .exactOptional(),
  isDeleting: z
    .boolean()
    .meta({ description: 'A delete operation is in progress for the resource or its child(ren).' })
    .exactOptional(),
  total: z
    .int()
    .meta({
      description: 'The total number of resources to which the configuration operation applies.',
    })
    .exactOptional(),
  configured: z
    .int()
    .meta({ description: 'The number of resources that have a complete and valid configuration.' })
    .exactOptional(),
  configuring: z
    .int()
    .meta({ description: 'The number of resources that are in the process of being configured.' })
    .exactOptional(),
  error: z
    .int()
    .meta({
      description:
        'The number of resources that have encountered an error during the configuration process.',
    })
    .exactOptional(),
  deleting: z
    .int()
    .meta({ description: 'The number of resources that are in the process of being deleted.' })
    .exactOptional(),
})

export type ConfigStateTally = z.infer<typeof ConfigStateTallySchema>

export const ConfigConditionSchema = z.object({
  type: z.string().meta({ description: 'The condition type.' }).exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'A human-readable message that provides additional information about the configuration operation.',
    })
    .exactOptional(),
})

export type ConfigCondition = z.infer<typeof ConfigConditionSchema>

export const ConfigStateSchema = z
  .object({
    selfConfigState: ConfigStateTallySchema.exactOptional(),
    childrenConfigState: ConfigStateTallySchema.exactOptional(),
    conditions: z.array(ConfigConditionSchema).exactOptional(),
  })
  .meta({
    description:
      "A representation of the resource's current configuration state \nthat comprises the status of the resource itself (`selfConfigState`) and any child \nresources (`childrenConfigState`).\n\nThe conditions array provides additional information during configuration changes.\n",
  })

export type ConfigState = z.infer<typeof ConfigStateSchema>

export const CurrentStatusSchema = z.object({
  state: ConfigStateSchema,
  integrationRef: ResourceRefSchema,
  collectorType: z
    .enum(['DATADOG', 'SPLUNK', 'SYSLOG', 'OTLP_HTTP', 'OTLP_GRPC'])
    .meta({
      description:
        'The type of Collector receiving forwarded data. The parameter sets the communication protocol\nand how the Forwarder monitors the liveness of the Collector.\n',
    }),
  streams: z.array(ForwarderStreamSchema),
})

export type CurrentStatus = z.infer<typeof CurrentStatusSchema>

export const ForwarderSchema = z
  .object({
    metadata: ResourceMetaSchema,
    desiredState: DesiredStateSchema,
    currentStatus: CurrentStatusSchema.exactOptional(),
  })
  .meta({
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
  })

export type Forwarder = z.infer<typeof ForwarderSchema>

export const ForwarderListResponseSchema = z
  .object({
    items: z
      .array(ForwarderSchema)
      .meta({ description: 'List of Forwarder resources.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ForwarderListResponse = z.infer<typeof ForwarderListResponseSchema>

export const ForwarderNameParamsSchema = z.string()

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

export const getAnalyticsAlertsRulesHandler = defineHandler({ response: z.array(AlertRuleSchema) })

export const postAnalyticsAlertsRulesHandler = defineHandler({
  json: AlertRuleSchema,
  response: AlertRuleSchema,
})

export const getAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: z.object({ alertRuleName: z.string() }),
  response: AlertRuleSchema,
})

export const putAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: z.object({ alertRuleName: z.string() }),
  json: AlertRuleSchema,
  response: AlertRuleSchema,
})

export const deleteAnalyticsAlertsRulesAlertRuleNameHandler = defineHandler({
  param: z.object({ alertRuleName: z.string() }),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsHandler = defineHandler({
  param: z.object({ alertRuleName: z.string() }),
  response: z.array(AlertSchema),
})

export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler = defineHandler({
  param: z.object({ alertRuleName: z.string(), alertId: z.uuid() }),
  response: AlertSchema,
})

export const getAnalyticsCatalogsMetricsHandler = defineHandler({
  response: ListMetricsDescriptionsResponseSchema,
})

export const getAnalyticsCatalogsMetricsMetricNameHandler = defineHandler({
  param: z.object({ metricName: z.string() }),
  response: MetricDescriptionRecordSchema,
})

export const getAnalyticsCatalogsDimensionsHandler = defineHandler({
  response: ListDimensionsDescriptionsResponseSchema,
})

export const getAnalyticsCatalogsDimensionsDimensionNameHandler = defineHandler({
  param: z.object({ dimensionName: z.string() }),
  response: DimensionDescriptionRecordSchema,
})

export const getAnalyticsEventsHandler = defineHandler({
  query: z.object({
    startTime: TimeSchema.exactOptional(),
    endTime: TimeSchema.exactOptional(),
    filter: z
      .string()
      .meta({ examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"] })
      .exactOptional(),
    orderBy: z
      .string()
      .meta({ examples: ['name ASC,timestamp DESC'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ examples: ['1573653786'] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .meta({ examples: [10] })
      .exactOptional(),
    includeTotal: z
      .stringbool()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: EventQueryResultSchema,
})

export const getAnalyticsEventsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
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
  param: z.object({ forwarderName: z.string() }),
  response: ForwarderSchema,
})

export const putAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: z.object({ forwarderName: z.string() }),
  json: ForwarderSchema,
  response: ForwarderSchema,
})

export const deleteAnalyticsForwardersForwarderNameHandler = defineHandler({
  param: z.object({ forwarderName: z.string() }),
  response: ForwarderSchema,
})

export const getAnalyticsMetricsHandler = defineHandler({
  query: z.object({
    names: z
      .string()
      .meta({ examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'] }),
    startTime: TimeSchema.exactOptional(),
    endTime: TimeSchema.exactOptional(),
    resolution: z
      .string()
      .meta({ examples: ['30s'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        examples: [
          "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
        ],
      })
      .exactOptional(),
    groupBy: z
      .string()
      .meta({ examples: ['app,environment'] })
      .exactOptional(),
    seriesLimit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [25] })
      .exactOptional(),
    orderSeriesBy: z
      .string()
      .default('SUM DESC')
      .meta({ examples: ['MAX DESC'] })
      .exactOptional(),
    dimensions: z
      .string()
      .meta({ examples: ['app,environment'] })
      .exactOptional(),
  }),
  response: MetricQueryResultSchema,
})
