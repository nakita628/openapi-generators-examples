import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ServiceNowFieldMappingSchema = Schema.Struct({
  servicenow_field: Schema.String.annotate({
    description:
      'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  }),
  event_field: Schema.String.annotate({
    description: 'The event field that the ServiceNow value is mapped to.',
  }),
  type: Schema.optionalKey(
    Schema.Literals(['query', 'enriched', 'discriminator']).annotate({
      description:
        "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
    }),
  ),
}).annotate({ identifier: 'ServiceNowFieldMapping' })

export type ServiceNowFieldMapping = Schema.Schema.Type<typeof ServiceNowFieldMappingSchema>

export const ServiceNowTableSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
      readOnly: true,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
    }),
  ),
  ci_table_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
    }),
  ),
  query_filter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
    }),
  ),
  field_mappings: Schema.optionalKey(
    Schema.Array(ServiceNowFieldMappingSchema).annotate({
      description:
        'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['disabled', 'syncing', 'active', 'error']).annotate({
      description:
        'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date/time the table configuration was created.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date/time the table configuration was last updated.',
      readOnly: true,
    }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ServiceNowTable' })

export type ServiceNowTable = Schema.Schema.Type<typeof ServiceNowTableSchema>

export const ServiceNowCredentialsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
      readOnly: true,
    }),
  ),
  instance_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ServiceNow password. Only accepted in requests and never returned in responses.',
      writeOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the credentials were created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the credentials were last updated.', readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date/time the credentials were deleted, or `null` if they have not been deleted.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ServiceNowCredentials' })

export type ServiceNowCredentials = Schema.Schema.Type<typeof ServiceNowCredentialsSchema>

export const ServiceNowIntegrationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the integration.' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description of the integration.',
    }),
  ),
  cmdb_tables: Schema.optionalKey(
    Schema.Array(ServiceNowTableSchema).annotate({
      description:
        'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.NullOr(ServiceNowCredentialsSchema).annotate({
      description:
        'The ServiceNow credentials associated with the account, or `null` if no credentials have been configured. Credentials are managed through the credentials endpoints, not through this object.',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the integration was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the integration was last updated.', readOnly: true }),
  ),
}).annotate({ identifier: 'ServiceNowIntegration' })

export type ServiceNowIntegration = Schema.Schema.Type<typeof ServiceNowIntegrationSchema>

export const ServiceNowFieldMappingInputSchema = Schema.Struct({
  servicenow_field: Schema.String.annotate({
    description:
      'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  }),
  event_field: Schema.String.annotate({
    description: 'The event field that the ServiceNow value is mapped to.',
  }),
  type: Schema.optionalKey(
    Schema.Literal('query').annotate({
      description:
        'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
    }),
  ),
}).annotate({ identifier: 'ServiceNowFieldMappingInput' })

export type ServiceNowFieldMappingInput = Schema.Schema.Type<
  typeof ServiceNowFieldMappingInputSchema
>

export const ServiceNowTableInputSchema = Schema.Struct({
  display_name: Schema.String.annotate({
    description:
      'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
  }),
  ci_table_name: Schema.String.annotate({
    description:
      'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
  }),
  query_filter: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
    }),
  ),
  field_mappings: Schema.Array(ServiceNowFieldMappingInputSchema)
    .check(Schema.isMinLength(2), Schema.isMaxLength(20))
    .annotate({
      description:
        'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
    }),
}).annotate({ identifier: 'ServiceNowTableInput' })

export type ServiceNowTableInput = Schema.Schema.Type<typeof ServiceNowTableInputSchema>

export const ServiceNowCredentialsInputSchema = Schema.Struct({
  instance_endpoint: Schema.String.annotate({
    description:
      'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
  }),
  user: Schema.String.annotate({
    description:
      'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
  }),
  password: Schema.String.annotate({
    description:
      'The ServiceNow password. Only accepted in requests and never returned in responses.',
    writeOnly: true,
  }),
}).annotate({ identifier: 'ServiceNowCredentialsInput' })

export type ServiceNowCredentialsInput = Schema.Schema.Type<typeof ServiceNowCredentialsInputSchema>

export const EnrichmentFieldSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The name of the field. Unique within the schema (case-insensitive).',
  }),
  type: Schema.Literals(['query', 'enriched', 'discriminator']).annotate({
    description:
      'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
  }),
}).annotate({ identifier: 'EnrichmentField' })

export type EnrichmentField = Schema.Schema.Type<typeof EnrichmentFieldSchema>

export const EnrichmentSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the enrichment schema.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the resource.',
      jsonSchemaExamples: ['enrichment_schema'],
      readOnly: true,
    }),
  ),
  integration_type: Schema.optionalKey(
    Schema.Literals(['CSV', 'SERVICENOW']).annotate({
      description:
        'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Display name of the enrichment schema.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ),
    ).annotate({ description: 'Description of this set of enrichment data.' }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(EnrichmentFieldSchema)
      .check(Schema.isMinLength(2), Schema.isMaxLength(25))
      .annotate({
        description:
          'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
      }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the schema was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the schema was last updated.', readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Timestamp when the schema was deleted, or `null` if it has not been deleted.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'EnrichmentSchema' })

export type EnrichmentSchema = Schema.Schema.Type<typeof EnrichmentSchemaSchema>

export const EnrichmentRecordSchema = Schema.Struct({
  record_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for this enrichment record.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the resource.',
      jsonSchemaExamples: ['enrichment_record'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the record was created.', readOnly: true }),
  ),
  enrichment_data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The enrichment data for this record, as key-value pairs keyed by field name.',
    }),
  ),
}).annotate({ identifier: 'EnrichmentRecord' })

export type EnrichmentRecord = Schema.Schema.Type<typeof EnrichmentRecordSchema>

export const ReferenceSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(Schema.makeFilter((input) => ['type', 'id'].every((key) => key in input))),
    )(input),
  ),
).annotate({ identifier: 'Reference' })

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const ContactMethodReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'email_contact_method_reference',
        'phone_contact_method_reference',
        'push_notification_contact_method_reference',
        'sms_contact_method_reference',
        'whatsapp_contact_method_reference',
      ]),
    ),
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
})().annotate({ identifier: 'ContactMethodReference' })

export type ContactMethodReference = Schema.Schema.Type<typeof ContactMethodReferenceSchema>

export const StatusUpdateNotificationRuleSchema = Schema.Struct({
  contact_method: ContactMethodReferenceSchema,
})
  .annotate({
    description: 'A rule for contacting the user for Incident Status Updates.',
    jsonSchemaExamples: [
      { contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' } },
    ],
  })
  .annotate({ identifier: 'StatusUpdateNotificationRule' })

export type StatusUpdateNotificationRule = Schema.Schema.Type<
  typeof StatusUpdateNotificationRuleSchema
>

export const AnalyticsModelSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      created_at_start: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
          jsonSchemaExamples: ['2024-01-01T00:00:00+05:00'],
        }),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
          jsonSchemaExamples: ['2024-02-01T00:00:00Z'],
        }),
      ),
      urgency: Schema.optionalKey(
        Schema.Literals(['high', 'low']).annotate({
          description:
            'Any incidents whose urgency does not match the provided string will be omitted from the results.',
          jsonSchemaExamples: ['high'],
        }),
      ),
      major: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
          jsonSchemaExamples: [true],
        }),
      ),
      min_ackowledgements: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      min_timeout_escalations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      min_manual_escalations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      team_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
        }),
      ),
      service_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
        }),
      ),
      escalation_policy_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['PDJXDF3', 'PG4EHNS']],
        }),
      ),
      priority_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
        }),
      ),
      priority_names: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['P1', 'P2', 'P3']],
        }),
      ),
      pd_advance_used: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({
      description:
        'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
    }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      jsonSchemaExamples: ['Etc/UTC'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Literals(['asc', 'desc']).annotate({
      description:
        'The order in which the results were sorted; asc for ascending, desc for descending.',
    }),
  ),
  order_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The column that was used for ordering the results.',
      jsonSchemaExamples: ['created_at'],
    }),
  ),
  aggregate_unit: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['day', 'week', 'month'])).annotate({
      description:
        'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
      jsonSchemaExamples: ['day'],
    }),
  ),
}).annotate({ identifier: 'AnalyticsModel' })

export type AnalyticsModel = Schema.Schema.Type<typeof AnalyticsModelSchema>

export const AnalyticsIncidentMetricsSchema = Schema.Struct({
  mean_assignment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
    }),
  ),
  mean_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
    }),
  ),
  mean_engaged_user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
    }),
  ),
  mean_seconds_to_engage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
    }),
  ),
  mean_seconds_to_first_ack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean time between the start of an incident, and the first responder to acknowledge.',
    }),
  ),
  mean_seconds_to_mobilize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
    }),
  ),
  mean_seconds_to_resolve: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Mean time from when an incident was triggered until it was resolved.',
    }),
  ),
  mean_user_defined_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
    }),
  ),
  range_start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
    }),
  ),
  service_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the team to which the incident was assigned. Not included when aggregating by all.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the team to which the incident was assigned. Not included when aggregating by all.',
    }),
  ),
  total_business_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
    }),
  ),
  total_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
    }),
  ),
  total_escalation_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
    }),
  ),
  total_incident_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of incidents that were created.',
    }),
  ),
  total_incidents_acknowledged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
    }),
  ),
  total_incidents_auto_resolved: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
    }),
  ),
  total_incidents_manual_escalated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were manually escalated.',
    }),
  ),
  total_incidents_reassigned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were reassigned.',
    }),
  ),
  total_incidents_timeout_escalated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were escalated due to timeouts.',
    }),
  ),
  total_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique interruptions.',
    }),
  ),
  total_notifications: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of incident notifications sent via email, SMS, phone call and push.',
    }),
  ),
  total_off_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
    }),
  ),
  total_sleep_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
    }),
  ),
  total_snoozed_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of seconds incidents were snoozed.',
    }),
  ),
  total_user_defined_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
    }),
  ),
  up_time_pct: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsIncidentMetrics' })

export type AnalyticsIncidentMetrics = Schema.Schema.Type<typeof AnalyticsIncidentMetricsSchema>

export const AnalyticsIncidentMetricsEscalationPolicySchema = Schema.Struct({
  distinct_responder_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Distinct count of responders who engaged in incidents on the escalation policy',
    }),
  ),
  escalation_policy_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
    }),
  ),
  escalation_policy_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
    }),
  ),
  mean_assignment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
    }),
  ),
  mean_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
    }),
  ),
  mean_engaged_user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
    }),
  ),
  mean_seconds_to_engage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
    }),
  ),
  mean_seconds_to_first_ack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean time between the start of an incident, and the first responder to acknowledge.',
    }),
  ),
  mean_seconds_to_mobilize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
    }),
  ),
  mean_seconds_to_resolve: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Mean time from when an incident was triggered until it was resolved.',
    }),
  ),
  mean_user_defined_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
    }),
  ),
  range_start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the team the incident was assigned to. Not included when aggregating by all.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the team the incident was assigned to. Not included when aggregating by all.',
    }),
  ),
  total_business_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
    }),
  ),
  total_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
    }),
  ),
  total_escalation_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
    }),
  ),
  total_incident_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of incidents that were created.',
    }),
  ),
  total_incidents_acknowledged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
    }),
  ),
  total_incidents_auto_resolved: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
    }),
  ),
  total_incidents_manual_escalated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were manually escalated.',
    }),
  ),
  total_incidents_reassigned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were reassigned.',
    }),
  ),
  total_incidents_timeout_escalated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents that were escalated due to timeouts.',
    }),
  ),
  total_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique interruptions.',
    }),
  ),
  total_notifications: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of incident notifications sent via email, SMS, phone call and push.',
    }),
  ),
  total_off_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
    }),
  ),
  total_sleep_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
    }),
  ),
  total_snoozed_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of seconds incidents were snoozed.',
    }),
  ),
  total_user_defined_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
    }),
  ),
  up_time_pct: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsIncidentMetricsEscalationPolicy' })

export type AnalyticsIncidentMetricsEscalationPolicy = Schema.Schema.Type<
  typeof AnalyticsIncidentMetricsEscalationPolicySchema
>

export const AnalyticsPdAdvanceUsageFilterSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      created_at_start: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
          jsonSchemaExamples: ['2024-01-01T00:00:00+05:00'],
        }),
      ),
      created_at_end: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
          jsonSchemaExamples: ['2024-02-01T00:00:00Z'],
        }),
      ),
      incident_created_at_start: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
          jsonSchemaExamples: ['2024-01-01T00:00:00+05:00'],
        }),
      ),
      incident_created_at_end: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
          jsonSchemaExamples: ['2024-02-01T00:00:00Z'],
        }),
      ),
      urgency: Schema.optionalKey(
        Schema.Literals(['high', 'low']).annotate({
          description:
            'Any incidents whose urgency does not match the provided string will be omitted from the results.',
          jsonSchemaExamples: ['high'],
        }),
      ),
      major: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
          jsonSchemaExamples: [true],
        }),
      ),
      min_ackowledgements: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      min_timeout_escalations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      min_manual_escalations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
          jsonSchemaExamples: [1],
        }),
      ),
      team_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
        }),
      ),
      service_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
        }),
      ),
      escalation_policy_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['PDJXDF3', 'PG4EHNS']],
        }),
      ),
      priority_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
        }),
      ),
      priority_names: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['P1', 'P2', 'P3']],
        }),
      ),
    }).annotate({
      description:
        'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
    }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      jsonSchemaExamples: ['Etc/UTC'],
    }),
  ),
}).annotate({ identifier: 'AnalyticsPdAdvanceUsageFilter' })

export type AnalyticsPdAdvanceUsageFilter = Schema.Schema.Type<
  typeof AnalyticsPdAdvanceUsageFilterSchema
>

export const AnalyticsResponderFilterSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      date_range_start: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
          jsonSchemaExamples: ['2023-10-01T00:00:00+05:00'],
        }),
      ),
      date_range_end: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
          jsonSchemaExamples: ['2023-10-01T00:00:00Z'],
        }),
      ),
      urgency: Schema.optionalKey(
        Schema.Literals(['high', 'low']).annotate({
          description:
            'Any incidents whose urgency does not match the provided string will be omitted from the results.',
          jsonSchemaExamples: ['high'],
        }),
      ),
      team_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
        }),
      ),
      responder_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
          jsonSchemaExamples: [['PDJXDF3', 'PG4EHNS']],
        }),
      ),
      priority_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
        }),
      ),
      priority_names: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          jsonSchemaExamples: [['P1', 'P2', 'P3']],
        }),
      ),
    }).annotate({
      description:
        'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
    }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time zone to use for the results and grouping.',
      jsonSchemaExamples: ['Etc/UTC'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Literals(['asc', 'desc']).annotate({
      description:
        'The order in which the results were sorted; asc for ascending, desc for descending.',
    }),
  ),
  order_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The column that was used for ordering the results.',
      jsonSchemaExamples: ['user_id'],
    }),
  ),
}).annotate({ identifier: 'AnalyticsResponderFilter' })

export type AnalyticsResponderFilter = Schema.Schema.Type<typeof AnalyticsResponderFilterSchema>

export const AnalyticsResponderMetricsSchema = Schema.Struct({
  mean_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
    }),
  ),
  mean_time_to_acknowledge_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
    }),
  ),
  responder_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the responder (user). Not included when aggregating by all responders.',
    }),
  ),
  responder_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the responder (user). Not included when aggregating by all responders.',
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the team associated with the responder. Not included when aggregating by all responders.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the team associated with the responder. Not included when aggregating by all responders.',
    }),
  ),
  total_business_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
    }),
  ),
  total_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
    }),
  ),
  total_incident_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of incidents that were created.',
    }),
  ),
  total_incidents_acknowledged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
    }),
  ),
  total_incidents_manual_escalated_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
    }),
  ),
  total_incidents_manual_escalated_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents the user was manually escalated to.',
    }),
  ),
  total_incidents_reassigned_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
    }),
  ),
  total_incidents_reassigned_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents the user was reassigned to.',
    }),
  ),
  total_incidents_timeout_escalated_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of the user’s assigned incidents that were escalated due to timeouts.',
    }),
  ),
  total_incidents_timeout_escalated_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of incidents the user was escalated to due to timeouts.',
    }),
  ),
  total_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique interruptions.',
    }),
  ),
  total_notifications: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total count of incident notifications sent via email, SMS, phone call and push.',
    }),
  ),
  total_off_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
    }),
  ),
  total_seconds_on_call: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total seconds the responder was on call.',
    }),
  ),
  total_seconds_on_call_level_1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total seconds the responder was on call at level 1 of their escalation policy.',
    }),
  ),
  total_seconds_on_call_level_2_plus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
    }),
  ),
  total_sleep_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsResponderMetrics' })

export type AnalyticsResponderMetrics = Schema.Schema.Type<typeof AnalyticsResponderMetricsSchema>

export const AnalyticsRawIncidentSchema = Schema.Struct({
  acknowledged_user_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the users who acknowledged the incident.',
    }),
  ),
  acknowledged_user_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The names of the users who acknowledged the incident.',
    }),
  ),
  acknowledgement_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of acknowledgements in the incident.',
    }),
  ),
  active_user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of responders who either acknowledged the incident or accepted a responder request.',
    }),
  ),
  assigned_user_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the users who were assigned the incident.',
    }),
  ),
  assigned_user_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The names of the users who were assigned the incident.',
    }),
  ),
  assignment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
    }),
  ),
  auto_resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
    }),
  ),
  business_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the incident was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The incident description' }),
  ),
  engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
    }),
  ),
  engaged_user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
    }),
  ),
  escalation_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
    }),
  ),
  escalation_policy_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the escalation policy the incident was assigned to.',
    }),
  ),
  escalation_policy_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the escalation policy the incident was assigned to.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Incident ID' })),
  incident_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The PagerDuty incident number.' }),
  ),
  incident_type_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Incident Type.' }),
  ),
  incident_type_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Incident Type.' }),
  ),
  joined_user_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The IDs of the users who either acknowledged the incident or accepted a responder request.',
    }),
  ),
  joined_user_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of the users who either acknowledged the incident or accepted a responder request.',
    }),
  ),
  major: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
    }),
  ),
  manual_escalation_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of manual escalations in the incident.',
    }),
  ),
  off_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
    }),
  ),
  priority_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "ID of the incident's priority level." }),
  ),
  priority_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The user-provided short name of the priority.',
    }),
  ),
  priority_order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The numerical value used to sort priorities. Higher values are higher priority.',
    }),
  ),
  reassignment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of reassignments in the incident.',
    }),
  ),
  resolved_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the incident was resolved.' }),
  ),
  resolved_by_user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the user who resolved the incident.' }),
  ),
  resolved_by_user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the user who resolved the incident.' }),
  ),
  seconds_to_engage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
    }),
  ),
  seconds_to_first_ack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time between the start of an incident, and the first responder to acknowledge.',
    }),
  ),
  seconds_to_mobilize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
    }),
  ),
  seconds_to_resolve: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time from when an incident was triggered until it was resolved.',
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the service that the incident triggered on.' }),
  ),
  service_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the service that the incident triggered on.' }),
  ),
  sleep_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
    }),
  ),
  snoozed_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total seconds the incident has been snoozed for.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the team the incident was assigned to.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the team the incident was assigned to.',
    }),
  ),
  timeout_escalation_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of timeout escalations in the incident.',
    }),
  ),
  total_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique interruptions in the incident.',
    }),
  ),
  total_notifications: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of notifications sent for the incident.',
    }),
  ),
  urgency: Schema.optionalKey(Schema.String.annotate({ description: 'Notification level' })),
  user_defined_effort_seconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
    }),
  ),
}).annotate({ identifier: 'AnalyticsRawIncident' })

export type AnalyticsRawIncident = Schema.Schema.Type<typeof AnalyticsRawIncidentSchema>

export const AnalyticsRawIncidentResponsesSchema = Schema.Struct({
  responder_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the user associated with the Incident Response.',
    }),
  ),
  responder_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the user associated with the Incident Response.',
    }),
  ),
  response_status: Schema.optionalKey(
    Schema.Literals(['joined', 'pending', 'declined']).annotate({
      description: "Status of the user's interaction with the Incident notification.",
    }),
  ),
  responder_type: Schema.optionalKey(
    Schema.Literals(['assigned', 'reassigned', 'escalated', 'added_responder']).annotate({
      description:
        'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
    }),
  ),
  requested_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the user was requested.' }),
  ),
  responded_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the user responded to the request.' }),
  ),
  time_to_respond_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsRawIncidentResponses' })

export type AnalyticsRawIncidentResponses = Schema.Schema.Type<
  typeof AnalyticsRawIncidentResponsesSchema
>

export const AnalyticsRawResponderIncidentsSchema = Schema.Struct({
  incident_created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the incident was created.' }),
  ),
  incident_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The incident description.' }),
  ),
  incident_id: Schema.optionalKey(Schema.String.annotate({ description: 'Incident ID' })),
  incident_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The PagerDuty incident number.' }),
  ),
  incident_priority_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "ID of the incident's priority level." }),
  ),
  incident_priority_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The user-provided short name of the priority.',
    }),
  ),
  incident_priority_order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The numerical value used to sort priorities. Higher values are higher priority.',
    }),
  ),
  incident_urgency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notification level' }),
  ),
  mean_time_to_acknowledge_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
    }),
  ),
  responder_id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the responder.' })),
  responder_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the responder.' }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the service that the incident triggered on.' }),
  ),
  service_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the service that the incident triggered on.' }),
  ),
  service_team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the team that owns the related service.',
    }),
  ),
  service_team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the team that owns the related service.',
    }),
  ),
  total_acknowledgements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total acknowledgements from the responder on the incident.',
    }),
  ),
  total_business_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
    }),
  ),
  total_engaged_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
    }),
  ),
  total_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of unique interruptions for the responder during the incident.',
    }),
  ),
  total_manual_escalations_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was manually escalated away from the incident.',
    }),
  ),
  total_manual_escalations_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was manually escalated to the incident.',
    }),
  ),
  total_off_hour_interruptions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
    }),
  ),
  total_reassignments_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was reassigned away from the incident.',
    }),
  ),
  total_reassignments_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was reassigned to the incident.',
    }),
  ),
  total_sleep_hour_interruptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
    }),
  ),
  total_timeout_escalations_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was escalated away from the incident due to timeout.',
    }),
  ),
  total_timeout_escalations_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total times the responder was escalated to the incident due to timeout.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsRawResponderIncidents' })

export type AnalyticsRawResponderIncidents = Schema.Schema.Type<
  typeof AnalyticsRawResponderIncidentsSchema
>

export const AnalyticsRawUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Obfuscated ID of the user.' })),
  user_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the user.' })),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the user.' })),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Account ID the user belongs to.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'User description, if available.' }),
  ),
  time_zone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "User's configured time zone." }),
  ),
  role: Schema.optionalKey(Schema.String.annotate({ description: "User's role in the account." })),
  team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the team the user belongs to, if any.',
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the team the user belongs to, if any.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp indicating when the user was created.' }),
  ),
  last_sign_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: "Timestamp of the user's last sign-in, if available." }),
  ),
  default_notification_channel_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of notification channels configured for this user.',
    }),
  ),
  escalation_policies_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of escalation policies this user is part of.',
    }),
  ),
  schedules_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of schedules this user is part of.',
    }),
  ),
  channel_types_configured: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of notification channel types configured for this user.',
    }),
  ),
  team_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of teams this user belongs to.',
    }),
  ),
  downloaded_mobile_app: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has downloaded the mobile app.' }),
  ),
  notification_methods: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has notification methods configured.',
    }),
  ),
  on_escalation_policy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is part of any escalation policy.' }),
  ),
  on_schedule: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is part of any schedule.' }),
  ),
  signed_up: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has signed up (based on last_sign_in_at not being null).',
    }),
  ),
}).annotate({ identifier: 'AnalyticsRawUser' })

export type AnalyticsRawUser = Schema.Schema.Type<typeof AnalyticsRawUserSchema>

export const AnalyticsUserFilterConditionsSchema = Schema.Struct({
  created_at_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start of the date range to search' }),
  ),
  created_at_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end of the date range to search' }),
  ),
  team_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of team IDs. Only users belonging to these teams will be included in results.',
    }),
  ),
  user_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of user IDs. Only these users will be included in results.',
    }),
  ),
  role_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of role IDs. Only users with these roles will be included in results.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsUserFilterConditions' })

export type AnalyticsUserFilterConditions = Schema.Schema.Type<
  typeof AnalyticsUserFilterConditionsSchema
>

export const AnalyticsUserFilterSchema = Schema.Struct({
  filters: Schema.optionalKey(AnalyticsUserFilterConditionsSchema),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      jsonSchemaExamples: ['Etc/UTC'],
    }),
  ),
  order: Schema.Literals(['asc', 'desc'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
    .annotate({
      description:
        'The order in which the results were sorted; asc for ascending, desc for descending.',
    }),
  order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('user_id'))).annotate({
    description: 'The column that was used for ordering the results.',
    jsonSchemaExamples: ['user_id'],
  }),
  aggregate_unit: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['day', 'week', 'month'])).annotate({
      description:
        'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
      jsonSchemaExamples: ['day'],
    }),
  ),
  limit: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
    .annotate({
      description:
        'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
    }),
  starting_after: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
    }),
  ),
  ending_before: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsUserFilter' })

export type AnalyticsUserFilter = Schema.Schema.Type<typeof AnalyticsUserFilterSchema>

export const AnalyticsUserMetricsSchema = Schema.Struct({
  total_downloaded_mobile_app_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users who have downloaded the mobile app.',
    }),
  ),
  total_downloaded_mobile_app_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The percentage of users who have downloaded the mobile app.' }),
  ),
  total_on_escalation_policy_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users who are on at least one escalation policy.',
    }),
  ),
  total_on_escalation_policy_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The percentage of users who are on at least one escalation policy.',
    }),
  ),
  total_signed_up_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users who have signed up (completed onboarding).',
    }),
  ),
  total_signed_up_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The percentage of users who have signed up.' }),
  ),
  total_user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of users in the account that match the filters.',
    }),
  ),
  total_with_notification_methods_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users who have at least one notification method configured.',
    }),
  ),
  total_with_notification_methods_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The percentage of users who have at least one notification method configured.',
    }),
  ),
}).annotate({ identifier: 'AnalyticsUserMetrics' })

export type AnalyticsUserMetrics = Schema.Schema.Type<typeof AnalyticsUserMetricsSchema>

export const UserReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('user_reference')) })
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
})().annotate({ identifier: 'UserReference' })

export type UserReference = Schema.Schema.Type<typeof UserReferenceSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.optionalKey(
    Schema.Literals([
      'sms_notification',
      'email_notification',
      'phone_notification',
      'push_notification',
    ]).annotate({ description: 'The type of notification.', readOnly: true }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the notification was sent', readOnly: true }),
  ),
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address where the notification was sent. This will be null for notification type `push_notification`.',
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserReferenceSchema),
  conferenceAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address of the conference bridge' }),
  ),
  status: Schema.optionalKey(Schema.String),
  '': Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const ChannelSchema = Schema.Union([
  Schema.Struct({
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Will be `nagios`' })),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Same as `host`' })),
    host: Schema.optionalKey(Schema.String.annotate({ description: 'Nagios host' })),
    service: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Nagios service that created the event, if applicable',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({ description: 'State that caused the event' }),
    ),
    details: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Additional details of the incident' }),
    ),
  }),
  Schema.Struct({
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Will be `api`' })),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Same as `description`' })),
    service_key: Schema.optionalKey(Schema.String.annotate({ description: 'API service key' })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the event' }),
    ),
    incident_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Incident deduping string' }),
    ),
    details: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Additional details of the incident' }),
    ),
  }),
  Schema.Struct({
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Will be `email`' })),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Same as `subject`' })),
    to: Schema.optionalKey(Schema.String.annotate({ description: 'To address of the email' })),
    from: Schema.optionalKey(Schema.String.annotate({ description: 'From address of the email' })),
    subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject of the email' })),
    body: Schema.optionalKey(Schema.String.annotate({ description: 'Body of the email' })),
    body_content_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Content type of the email body. Will be `text/plain` or `text/html`',
      }),
    ),
    raw_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL for raw text of email' }),
    ),
    html_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
      }),
    ),
  }),
  Schema.Struct({
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Will be `web_trigger`' })),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Same as `subject`' })),
    subject: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subject of the web trigger' }),
    ),
    details: Schema.optionalKey(
      Schema.String.annotate({ description: 'Details about the web trigger' }),
    ),
  }),
  Schema.Struct({
    type: Schema.String.annotate({ description: 'Will be `website`' }),
    duration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
      }),
    ),
  }),
])
  .annotate({
    description:
      'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
  })
  .annotate({ identifier: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const AgentReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['user_reference', 'service_reference', 'integration_reference']),
    ),
  }).annotate({
    description:
      'The agent (user, service or integration) that created or modified the Incident Log Entry.',
    readOnly: true,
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
})().annotate({ identifier: 'AgentReference' })

export type AgentReference = Schema.Schema.Type<typeof AgentReferenceSchema>

export const ContextSchema = Schema.Struct({
  type: Schema.Literals(['link', 'image']).annotate({
    description: 'The type of context being attached to the incident.',
  }),
  href: Schema.optionalKey(Schema.String.annotate({ description: "The link's target url" })),
  src: Schema.optionalKey(Schema.String.annotate({ description: "The image's source url" })),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The alternate display for an image' }),
  ),
}).annotate({ identifier: 'Context' })

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ServiceReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('service_reference')) })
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
})().annotate({ identifier: 'ServiceReference' })

export type ServiceReference = Schema.Schema.Type<typeof ServiceReferenceSchema>

export const IncidentReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('incident_reference')) })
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
})().annotate({ identifier: 'IncidentReference' })

export type IncidentReference = Schema.Schema.Type<typeof IncidentReferenceSchema>

export const TeamReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('team_reference')) })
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
})().annotate({ identifier: 'TeamReference' })

export type TeamReference = Schema.Schema.Type<typeof TeamReferenceSchema>

export const LogEntrySchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals([
            'acknowledge_log_entry',
            'annotate_log_entry',
            'assign_log_entry',
            'delegate_log_entry',
            'escalate_log_entry',
            'exhaust_escalation_path_log_entry',
            'notify_log_entry',
            'reach_ack_limit_log_entry',
            'reach_trigger_limit_log_entry',
            'repeat_escalation_path_log_entry',
            'resolve_log_entry',
            'snooze_log_entry',
            'trigger_log_entry',
            'unacknowledge_log_entry',
            'urgency_change_log_entry',
            'field_value_change_log_entry',
            'custom_field_value_change_log_entry',
          ]),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time at which the log entry was created.', readOnly: true }),
        ),
        channel: Schema.optionalKey(ChannelSchema),
        agent: Schema.optionalKey(AgentReferenceSchema),
        note: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional field containing a note, if one was included with the log entry.',
            readOnly: true,
          }),
        ),
        contexts: Schema.optionalKey(
          Schema.Array(ContextSchema).annotate({
            description:
              'Contexts to be included with the trigger such as links to graphs or images.',
            readOnly: true,
          }),
        ),
        service: Schema.optionalKey(ServiceReferenceSchema),
        incident: Schema.optionalKey(IncidentReferenceSchema),
        teams: Schema.optionalKey(
          Schema.Array(TeamReferenceSchema).annotate({
            description: 'Will consist of references unless included',
            readOnly: true,
          }),
        ),
        event_details: Schema.optionalKey(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Additional details about the event.' }),
            ),
          }).annotate({ readOnly: true }),
        ),
        changeset: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'String record of custom field updates',
            jsonSchemaExamples: [
              ['Updated serial_number to 123', 'Updated affected_room to ["Queen West"]'],
            ],
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'LogEntry' })

export type LogEntry = Schema.Schema.Type<typeof LogEntrySchema>

export const FieldValueChangeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('field_value_change_log_entry')),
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
})().annotate({ identifier: 'FieldValueChangeLogEntry' })

export type FieldValueChangeLogEntry = Schema.Schema.Type<typeof FieldValueChangeLogEntrySchema>

export const CustomFieldValueChangeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('custom_field_value_change_log_entry')),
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
})().annotate({ identifier: 'CustomFieldValueChangeLogEntry' })

export type CustomFieldValueChangeLogEntry = Schema.Schema.Type<
  typeof CustomFieldValueChangeLogEntrySchema
>

export const AuditRecordSchema = Schema.Struct({
  id: Schema.String,
  self: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Record URL.' })),
  execution_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date/time the action executed, in ISO8601 format and millisecond precision.',
  }),
  execution_context: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        request_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Request Id' }),
        ),
        remote_address: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'remote address' }),
        ),
      }),
    ).annotate({ description: 'Action execution context' }),
  ),
  actors: Schema.optionalKey(Schema.NullOr(Schema.Array(ReferenceSchema))),
  method: Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    truncated_token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Truncated token containing the last 4 chars of the token's actual value.",
        jsonSchemaExamples: ['3xyz'],
      }),
    ),
    type: AuditMethodTypeSchemaParamsSchema,
  }).annotate({ description: 'The method information' }),
  root_resource: ReferenceSchema,
  action: Schema.String.annotate({ jsonSchemaExamples: ['create'] }),
  details: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        resource: ReferenceSchema,
        fields: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Name of the resource field',
                  jsonSchemaExamples: ['name'],
                }),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Human readable description of the resource field',
                    jsonSchemaExamples: ['First and Last name'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'new or updated value of the field',
                    jsonSchemaExamples: ['Jonathan'],
                  }),
                ),
                before_value: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'previous or deleted value of the field',
                    jsonSchemaExamples: ['John'],
                  }),
                ),
              }).annotate({
                description:
                  "Information about the affected field.\nWhen available, field's before and after values are returned:\n  \n#### Resource creation\n- `value` MAY be returned\n\n#### Resource update\n- `value` MAY be returned\n- `before_value` MAY be returned\n\n#### Resource deletion\n- `before_value` MAY be returned\n",
              }),
            ),
          ).annotate({
            description:
              'A set of fields that have been affected.\nThe fields that have not been affected MAY be returned.\n',
          }),
        ),
        references: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Name of the reference field',
                  jsonSchemaExamples: ['team_members'],
                }),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Human readable description of the references field',
                    jsonSchemaExamples: ['First and Last name'],
                  }),
                ),
                added: Schema.optionalKey(Schema.NullOr(Schema.Array(ReferenceSchema))),
                removed: Schema.optionalKey(Schema.NullOr(Schema.Array(ReferenceSchema))),
              }),
            ),
          ).annotate({ description: 'A set of references that have been affected.' }),
        ),
      }),
    ).annotate({
      description:
        'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
    }),
  ),
})
  .annotate({ description: 'An Audit Trail record', readOnly: true })
  .annotate({ identifier: 'AuditRecord' })

export type AuditRecord = Schema.Schema.Type<typeof AuditRecordSchema>

export const AuditMetadataSchema = Schema.Struct({
  messages: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Message about the result'] })),
    ),
  ),
}).annotate({ identifier: 'AuditMetadata' })

export type AuditMetadata = Schema.Schema.Type<typeof AuditMetadataSchema>

export const CursorPaginationSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
    readOnly: true,
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description:
      'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
    jsonSchemaExamples: ['dXNlcjaVMzc5V0ZYTlo='],
    readOnly: true,
  }),
}).annotate({ identifier: 'CursorPagination' })

export type CursorPagination = Schema.Schema.Type<typeof CursorPaginationSchema>

export const AuditRecordResponseSchemaSchema = (() => {
  const M0 = Schema.Struct({
    records: Schema.Array(AuditRecordSchema),
    response_metadata: Schema.optionalKey(Schema.NullOr(Schema.Union([AuditMetadataSchema]))),
  })
  const M1 = CursorPaginationSchema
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
})().annotate({ identifier: 'AuditRecordResponseSchema' })

export type AuditRecordResponseSchema = Schema.Schema.Type<typeof AuditRecordResponseSchemaSchema>

export const AutoPauseNotificationsParametersSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates whether alerts should be automatically suspended when identified as transient',
  }),
  timeout: Schema.optionalKey(
    Schema.Literals([0, 120, 180, 300, 600, 900]).annotate({
      description:
        'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
    }),
  ),
  recommended_timeout: Schema.optionalKey(
    Schema.Literals([120, 180, 300, 600, 900]).annotate({
      description:
        'The recommended timeout setting for this service based on prior alert patterns.',
    }),
  ),
})
  .annotate({
    description:
      'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
    jsonSchemaExamples: [{ enabled: true, timeout: 300 }],
  })
  .annotate({ identifier: 'AutoPauseNotificationsParameters' })

export type AutoPauseNotificationsParameters = Schema.Schema.Type<
  typeof AutoPauseNotificationsParametersSchema
>

export const AutomationActionsRunnerTypeEnumSchema = Schema.Literals(['sidecar', 'runbook'])
  .annotate({
    description:
      'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
    jsonSchemaExamples: ['runbook'],
  })
  .annotate({ identifier: 'AutomationActionsRunnerTypeEnum' })

export type AutomationActionsRunnerTypeEnum = Schema.Schema.Type<
  typeof AutomationActionsRunnerTypeEnumSchema
>

export const AutomationActionsRunbookBaseURISchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)
  .annotate({
    description:
      'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
    jsonSchemaExamples: ['subdomain'],
  })
  .annotate({ identifier: 'AutomationActionsRunbookBaseURI' })

export type AutomationActionsRunbookBaseURI = Schema.Schema.Type<
  typeof AutomationActionsRunbookBaseURISchema
>

export const AutomationActionsRunnerStatusEnumSchema = Schema.Literals([
  'Configured',
  'NotConfigured',
])
  .annotate({
    description:
      'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
    jsonSchemaExamples: ['Configured'],
  })
  .annotate({ identifier: 'AutomationActionsRunnerStatusEnum' })

export type AutomationActionsRunnerStatusEnum = Schema.Schema.Type<
  typeof AutomationActionsRunnerStatusEnumSchema
>

export const AutomationActionsUserPermissionsSchema = Schema.Struct({
  permissions: Schema.Array(Schema.Literals(['create', 'update', 'delete', 'invoke'])).annotate({
    jsonSchemaExamples: [['update', 'delete']],
  }),
}).annotate({ identifier: 'AutomationActionsUserPermissions' })

export type AutomationActionsUserPermissions = Schema.Schema.Type<
  typeof AutomationActionsUserPermissionsSchema
>

export const AutomationActionsRunnerSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.StructWithRest(
        Schema.Struct({
          runner_type: AutomationActionsRunnerTypeEnumSchema,
          name: Schema.String.annotate({ jsonSchemaExamples: ['us-west-2 prod runner'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'us-west-2 runner provisioned in the production environment by the SRE team',
              ],
            }),
          ),
          last_seen: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: AutomationActionsRunnerStatusEnumSchema,
          creation_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          runbook_base_uri: Schema.optionalKey(AutomationActionsRunbookBaseURISchema),
          teams: Schema.optionalKey(
            Schema.Array(TeamReferenceSchema).annotate({
              description: 'The list of teams associated with the Runner',
              readOnly: true,
            }),
          ),
          privileges: Schema.optionalKey(AutomationActionsUserPermissionsSchema),
          associated_actions: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({
                actions: Schema.Array(
                  (() => {
                    const M0 = ReferenceSchema
                    const M1 = Schema.Struct({
                      type: Schema.optionalKey(Schema.Literal('action_reference')),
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  })(),
                ),
              }).fields,
              ...Schema.Struct({
                more: Schema.Boolean.annotate({
                  description: 'Indicates whether more actions exist for the Runner.',
                }),
              }).fields,
            }).annotate({
              description:
                'References to at most 3 actions associated with the Runner. Use appropriate endpoints to retrieve the full list of associated actions.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Additional metadata' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['id', 'type'].every((key) => key in input)))
        .annotate({
          description:
            'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
        }),
    )(input),
  ),
).annotate({ identifier: 'AutomationActionsRunner' })

export type AutomationActionsRunner = Schema.Schema.Type<typeof AutomationActionsRunnerSchema>

export const AutomationActionsRunnerRunbookBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['us-west-2 prod runner'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'us-west-2 runner provisioned in the production environment by the SRE team',
      ],
    }),
  ),
  runbook_base_uri: Schema.optionalKey(AutomationActionsRunbookBaseURISchema),
  runbook_api_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
    }),
  ),
}).annotate({ identifier: 'AutomationActionsRunnerRunbookBody' })

export type AutomationActionsRunnerRunbookBody = Schema.Schema.Type<
  typeof AutomationActionsRunnerRunbookBodySchema
>

export const AutomationActionsRunnerRunbookPostBodySchema = Schema.Struct({
  runner_type: AutomationActionsRunnerTypeEnumSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['us-west-2 prod runner'] }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    jsonSchemaExamples: [
      'us-west-2 runner provisioned in the production environment by the SRE team',
    ],
  }),
  runbook_base_uri: AutomationActionsRunbookBaseURISchema,
  runbook_api_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
  }),
  teams: Schema.optionalKey(
    Schema.Array(TeamReferenceSchema).annotate({
      description: 'The list of teams associated with the Runner',
    }),
  ),
}).annotate({ identifier: 'AutomationActionsRunnerRunbookPostBody' })

export type AutomationActionsRunnerRunbookPostBody = Schema.Schema.Type<
  typeof AutomationActionsRunnerRunbookPostBodySchema
>

export const AutomationActionsRunnerSidecarBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['us-west-2 prod runner'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'us-west-2 runner provisioned in the production environment by the SRE team',
      ],
    }),
  ),
}).annotate({ identifier: 'AutomationActionsRunnerSidecarBody' })

export type AutomationActionsRunnerSidecarBody = Schema.Schema.Type<
  typeof AutomationActionsRunnerSidecarBodySchema
>

export const AutomationActionsRunnerSidecarPostBodySchema = Schema.Struct({
  runner_type: AutomationActionsRunnerTypeEnumSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['us-west-2 prod runner'] }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    jsonSchemaExamples: [
      'us-west-2 runner provisioned in the production environment by the SRE team',
    ],
  }),
  teams: Schema.optionalKey(
    Schema.Array(TeamReferenceSchema).annotate({
      description: 'The list of teams associated with the Runner',
    }),
  ),
}).annotate({ identifier: 'AutomationActionsRunnerSidecarPostBody' })

export type AutomationActionsRunnerSidecarPostBody = Schema.Schema.Type<
  typeof AutomationActionsRunnerSidecarPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = Schema.Struct({
  process_automation_job_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['79c199bba1aff6e519f198457f5ec0fc'] }),
  process_automation_job_arguments: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
      jsonSchemaExamples: ['-env production'],
    }),
  ),
  process_automation_node_filter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
      jsonSchemaExamples: ['mynode1 !nodename: mynode2'],
    }),
  ),
}).annotate({ identifier: 'AutomationActionsProcessAutomationJobActionDataReference' })

export type AutomationActionsProcessAutomationJobActionDataReference = Schema.Schema.Type<
  typeof AutomationActionsProcessAutomationJobActionDataReferenceSchema
>

export const AutomationActionsScriptActionDataReferenceSchema = Schema.Struct({
  script: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16777215, {
      expected: 'a string of at most 16777215 characters',
    }),
  ).annotate({
    description:
      'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
    jsonSchemaExamples: ['print("Hello from a Python script!")'],
  }),
  invocation_command: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 65535, {
        expected: 'a string of at most 65535 characters',
      }),
    ).annotate({
      description:
        'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
      jsonSchemaExamples: ['/usr/local/bin/python3'],
    }),
  ),
}).annotate({ identifier: 'AutomationActionsScriptActionDataReference' })

export type AutomationActionsScriptActionDataReference = Schema.Schema.Type<
  typeof AutomationActionsScriptActionDataReferenceSchema
>

export const AutomationActionsInvocationSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.StructWithRest(
        Schema.Struct({
          action_snapshot: Schema.Struct({
            ...Schema.Struct({
              name: Schema.String.annotate({ jsonSchemaExamples: ['Restart apache'] }),
              action_type: AutomationActionsActionTypeSchemaParamsSchema,
            }).fields,
            ...Schema.Struct({
              action_data_reference: Schema.optionalKey(
                Schema.Union([
                  AutomationActionsProcessAutomationJobActionDataReferenceSchema,
                  AutomationActionsScriptActionDataReferenceSchema,
                ]),
              ),
            }).fields,
          }),
          runner_id: Schema.String,
          timing: Schema.Array(
            Schema.Struct({
              timestamp: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The date/time' }),
              state: AutomationActionsInvocationStateSchemaParamsSchema,
            }),
          ).annotate({
            description:
              "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
          }),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "The duration of the invocation's execution time.",
              jsonSchemaExamples: [23],
            }),
          ),
          state: AutomationActionsInvocationStateSchemaParamsSchema,
          action_id: Schema.String,
          metadata: Schema.Struct({
            agent: Schema.Union([
              UserReferenceSchema,
              Schema.Unknown,
              Schema.Unknown,
              Schema.Struct({
                id: Schema.String.annotate({ jsonSchemaExamples: ['PT4KHRS'] }),
                type: Schema.String.annotate({
                  jsonSchemaExamples: ['incident_workflow_reference'],
                }),
              }),
            ]),
            incident: Schema.optionalKey(IncidentReferenceSchema),
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['id', 'type'].every((key) => key in input))),
    )(input),
  ),
).annotate({ identifier: 'AutomationActionsInvocation' })

export type AutomationActionsInvocation = Schema.Schema.Type<
  typeof AutomationActionsInvocationSchema
>

export const AutomationActionsActionClassificationEnumSchema = Schema.NullOr(
  Schema.Literals(['diagnostic', 'remediation']),
).annotate({ identifier: 'AutomationActionsActionClassificationEnum' })

export type AutomationActionsActionClassificationEnum = Schema.Schema.Type<
  typeof AutomationActionsActionClassificationEnumSchema
>

export const AutomationActionsAbstractActionSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({ jsonSchemaExamples: ['Restart apache'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Restarts apache on the us-west-2-shopping-cart host'],
            }),
          ),
          action_type: AutomationActionsActionTypeSchemaParamsSchema,
          action_classification: Schema.optionalKey(
            AutomationActionsActionClassificationEnumSchema,
          ),
          runner: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          runner_type: Schema.optionalKey(AutomationActionsRunnerTypeEnumSchema),
          services: Schema.optionalKey(Schema.Array(ServiceReferenceSchema)),
          privileges: Schema.optionalKey(AutomationActionsUserPermissionsSchema),
          metadata: Schema.optionalKey(Schema.Struct({})),
          creation_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date/time' }),
          modify_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date/time' }),
          last_run: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date/time' }),
          ),
          last_run_by: Schema.optionalKey(
            Schema.Union([
              UserReferenceSchema,
              Schema.Struct({
                id: Schema.String.annotate({
                  jsonSchemaExamples: ['/5471da24-eecd-42e2-ac38-a32b2d907406/service/P000000'],
                }),
                type: Schema.String.annotate({
                  jsonSchemaExamples: ['event_orchestration_reference'],
                }),
              }),
              Schema.Unknown,
            ]),
          ),
          only_invocable_on_unresolved_incidents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If true, the action can only be invoked against an unresolved incident.',
            jsonSchemaExamples: [false],
          }),
          allow_invocation_manually: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'If true, the action can only be invoked manually by a user.',
            jsonSchemaExamples: [true],
          }),
          allow_invocation_from_event_orchestration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, the action can only be invoked automatically by an Event Orchestration.',
            jsonSchemaExamples: [true],
          }),
          map_to_all_services: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If true, the action will be associated with every service.',
            jsonSchemaExamples: [false],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['id', 'type'].every((key) => key in input)))
        .annotate({
          description:
            'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
        }),
    )(input),
  ),
).annotate({ identifier: 'AutomationActionsAbstractAction' })

export type AutomationActionsAbstractAction = Schema.Schema.Type<
  typeof AutomationActionsAbstractActionSchema
>

export const AutomationActionsAbstractActionPostBodySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Restart apache'] }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
  action_classification: Schema.optionalKey(AutomationActionsActionClassificationEnumSchema),
  action_type: AutomationActionsActionTypeSchemaParamsSchema,
  runner: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['1a6763bd-b1ad-458f-a347-6c8a9bea2d70'] }),
  ),
  services: Schema.optionalKey(Schema.Array(ServiceReferenceSchema)),
  teams: Schema.optionalKey(Schema.Array(TeamReferenceSchema)),
  only_invocable_on_unresolved_incidents: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the action can only be invoked against an unresolved incident.',
    jsonSchemaExamples: [false],
  }),
  allow_invocation_manually: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'If true, the action can only be invoked manually by a user.',
    jsonSchemaExamples: [true],
  }),
  allow_invocation_from_event_orchestration: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'If true, the action can only be invoked automatically by an Event Orchestration.',
    jsonSchemaExamples: [true],
  }),
  map_to_all_services: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the action will be associated with every service.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'AutomationActionsAbstractActionPostBody' })

export type AutomationActionsAbstractActionPostBody = Schema.Schema.Type<
  typeof AutomationActionsAbstractActionPostBodySchema
>

export const AutomationActionsAbstractActionPutBodySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Restart apache'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
  ),
  action_classification: Schema.optionalKey(AutomationActionsActionClassificationEnumSchema),
  action_type: Schema.optionalKey(AutomationActionsActionTypeSchemaParamsSchema),
  runner: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ),
  ),
  only_invocable_on_unresolved_incidents: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the action can only be invoked against an unresolved incident.',
    jsonSchemaExamples: [false],
  }),
  allow_invocation_manually: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'If true, the action can only be invoked manually by a user.',
    jsonSchemaExamples: [true],
  }),
  allow_invocation_from_event_orchestration: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'If true, the action can only be invoked automatically by an Event Orchestration.',
    jsonSchemaExamples: [true],
  }),
  map_to_all_services: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'If true, the action will be associated with every service.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'AutomationActionsAbstractActionPutBody' })

export type AutomationActionsAbstractActionPutBody = Schema.Schema.Type<
  typeof AutomationActionsAbstractActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionSchema = (() => {
  const M0 = AutomationActionsAbstractActionSchema
  const M1 = Schema.Struct({
    action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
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
})().annotate({ identifier: 'AutomationActionsProcessAutomationJobAction' })

export type AutomationActionsProcessAutomationJobAction = Schema.Schema.Type<
  typeof AutomationActionsProcessAutomationJobActionSchema
>

export const AutomationActionsProcessAutomationJobActionPostBodySchema = (() => {
  const M0 = AutomationActionsAbstractActionPostBodySchema
  const M1 = Schema.Struct({
    action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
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
})().annotate({ identifier: 'AutomationActionsProcessAutomationJobActionPostBody' })

export type AutomationActionsProcessAutomationJobActionPostBody = Schema.Schema.Type<
  typeof AutomationActionsProcessAutomationJobActionPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionPutBodySchema = (() => {
  const M0 = AutomationActionsAbstractActionPutBodySchema
  const M1 = Schema.Struct({
    action_data_reference: Schema.optionalKey(
      AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    ),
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
})().annotate({ identifier: 'AutomationActionsProcessAutomationJobActionPutBody' })

export type AutomationActionsProcessAutomationJobActionPutBody = Schema.Schema.Type<
  typeof AutomationActionsProcessAutomationJobActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = (() => {
  const M0 = AutomationActionsProcessAutomationJobActionSchema
  const M1 = Schema.Struct({ teams: Schema.optionalKey(Schema.Array(TeamReferenceSchema)) })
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
})().annotate({ identifier: 'AutomationActionsProcessAutomationJobActionWithTeams' })

export type AutomationActionsProcessAutomationJobActionWithTeams = Schema.Schema.Type<
  typeof AutomationActionsProcessAutomationJobActionWithTeamsSchema
>

export const AutomationActionsScriptActionSchema = (() => {
  const M0 = AutomationActionsAbstractActionSchema
  const M1 = Schema.Struct({
    action_data_reference: AutomationActionsScriptActionDataReferenceSchema,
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
})().annotate({ identifier: 'AutomationActionsScriptAction' })

export type AutomationActionsScriptAction = Schema.Schema.Type<
  typeof AutomationActionsScriptActionSchema
>

export const AutomationActionsScriptActionPostBodySchema = (() => {
  const M0 = AutomationActionsAbstractActionPostBodySchema
  const M1 = Schema.Struct({
    action_data_reference: AutomationActionsScriptActionDataReferenceSchema,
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
})().annotate({ identifier: 'AutomationActionsScriptActionPostBody' })

export type AutomationActionsScriptActionPostBody = Schema.Schema.Type<
  typeof AutomationActionsScriptActionPostBodySchema
>

export const AutomationActionsScriptActionPutBodySchema = (() => {
  const M0 = AutomationActionsAbstractActionPutBodySchema
  const M1 = Schema.Struct({
    action_data_reference: Schema.optionalKey(AutomationActionsScriptActionDataReferenceSchema),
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
})().annotate({ identifier: 'AutomationActionsScriptActionPutBody' })

export type AutomationActionsScriptActionPutBody = Schema.Schema.Type<
  typeof AutomationActionsScriptActionPutBodySchema
>

export const AutomationActionsScriptActionWithTeamsSchema = (() => {
  const M0 = AutomationActionsScriptActionSchema
  const M1 = Schema.Struct({ teams: Schema.optionalKey(Schema.Array(TeamReferenceSchema)) })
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
})().annotate({ identifier: 'AutomationActionsScriptActionWithTeams' })

export type AutomationActionsScriptActionWithTeams = Schema.Schema.Type<
  typeof AutomationActionsScriptActionWithTeamsSchema
>

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = Schema.Struct({
  aggregate: Schema.optionalKey(
    Schema.Literal('all, any').annotate({
      description:
        'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
    }),
  ),
  time_window: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(3600),
    ).annotate({
      description:
        'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
    }),
  ),
  recommended_time_window: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The configuration for Content Based Intelligent Alert Grouping' })
  .annotate({ identifier: 'ContentBasedIntelligentAlertGroupingConfiguration' })

export type ContentBasedIntelligentAlertGroupingConfiguration = Schema.Schema.Type<
  typeof ContentBasedIntelligentAlertGroupingConfigurationSchema
>

export const EventRuleActionsCommonSchema = Schema.Struct({
  annotate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({ value: Schema.String.annotate({ description: 'The content of the note.' }) }),
    ).annotate({ description: 'Set a note on the resulting incident.' }),
  ),
  event_action: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ value: Schema.Literals(['trigger', 'resolve']) })).annotate({
      description: 'Set whether the resulting alert status is trigger or resolve.',
    }),
  ),
  extractions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          target: Schema.String.annotate({
            description: 'The PD-CEF field that will be set with the value from the regex.',
          }),
          source: Schema.String.annotate({
            description:
              'The path to the event field where the regex will be applied to extract a value.',
          }),
          regex: Schema.String.annotate({
            description:
              'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
          }),
        }),
        Schema.Struct({
          target: Schema.String.annotate({
            description: 'The PD-CEF field that will be set with the value from the regex.',
          }),
          template: Schema.String.annotate({
            description:
              'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
            jsonSchemaExamples: ['Error number {{count}} on host {{host}}'],
          }),
        }),
      ]),
    ).annotate({
      description: 'Dynamically extract values to set and modify new and existing PD-CEF fields.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({ value: Schema.String.annotate({ description: 'The priority ID.' }) }),
    ).annotate({
      description:
        'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({ value: Schema.Literals(['info', 'warning', 'error', 'critical']) }),
    ).annotate({ description: 'Set the severity of the resulting alert.' }),
  ),
  suppress: Schema.optionalKey(
    Schema.Struct({
      value: Schema.Boolean,
      threshold_value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of occurences needed during the window of time to trigger the theshold.',
        }),
      ),
      threshold_time_unit: Schema.optionalKey(
        Schema.Literals(['seconds', 'minutes', 'hours']).annotate({
          description: 'The time unit for the window of time.',
        }),
      ),
      threshold_time_amount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of time units for the window of time.',
        }),
      ),
    }).annotate({
      description:
        'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
    }),
  ),
  suspend: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        value: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of time to suspend the alert in seconds.',
        }),
      }),
    ).annotate({
      description:
        'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
    }),
  ),
})
  .annotate({
    description:
      'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
  })
  .annotate({ identifier: 'EventRuleActionsCommon' })

export type EventRuleActionsCommon = Schema.Schema.Type<typeof EventRuleActionsCommonSchema>

export const ServiceEventRuleSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        position: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
          }),
        ),
        actions: Schema.optionalKey(EventRuleActionsCommonSchema),
      }),
    )(input),
  ),
).annotate({ identifier: 'ServiceEventRule' })

export type ServiceEventRule = Schema.Schema.Type<typeof ServiceEventRuleSchema>

export const EventEnrichmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Event Enrichment.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Event Enrichment.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "A description of this Event Enrichment's purpose.",
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this Event Enrichment is the account default.',
      readOnly: true,
    }),
  ),
  associated_services: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Services associated with this Event Enrichment.',
      readOnly: true,
    }),
  ),
  associated_event_orchestrations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Event Orchestrations associated with this Event Enrichment.',
      readOnly: true,
    }),
  ),
  team: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the team.' })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          }),
        ),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          }),
        ),
      }),
    ).annotate({ description: 'Reference to the team that owns this Event Enrichment.' }),
  ),
  privileges: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        permissions: Schema.optionalKey(
          Schema.Array(Schema.Literals(['read', 'update', 'delete'])).annotate({
            description: 'The list of permissions the current user has for this Event Enrichment.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the Event Enrichment was created.', readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          }),
        ),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Reference to the user that created the Event Enrichment.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date/time the Event Enrichment was last updated.',
      readOnly: true,
    }),
  ),
  updated_by: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          }),
        ),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Reference to the user that last updated the Event Enrichment.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API show URL at which the object is accessible.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'EventEnrichment' })

export type EventEnrichment = Schema.Schema.Type<typeof EventEnrichmentSchema>

export const EventEnrichmentAssociationSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['service_reference', 'event_orchestration_reference']).annotate({
      description: 'The type of the associated resource.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the associated Service or Event Orchestration.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the associated Service or Event Orchestration.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API show URL at which the associated resource is accessible.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'An association between an Event Enrichment and a Service or Event Orchestration.',
  })
  .annotate({ identifier: 'EventEnrichmentAssociation' })

export type EventEnrichmentAssociation = Schema.Schema.Type<typeof EventEnrichmentAssociationSchema>

export const EventEnrichmentReferenceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Event Enrichment.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('event_enrichment_reference').annotate({
      description: 'A string that determines the schema of the object.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API show URL at which the object is accessible.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A reference to an Event Enrichment object.' })
  .annotate({ identifier: 'EventEnrichmentReference' })

export type EventEnrichmentReference = Schema.Schema.Type<typeof EventEnrichmentReferenceSchema>

export const EventEnrichmentDefaultSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.NullOr(EventEnrichmentReferenceSchema).annotate({
      description: 'The current account default Event Enrichment. Null if no default is set.',
    }),
  ),
  previous_default: Schema.optionalKey(
    Schema.NullOr(EventEnrichmentReferenceSchema).annotate({
      description:
        'The previous account default Event Enrichment, if one was replaced. Only present after a PUT request.',
    }),
  ),
})
  .annotate({
    description:
      'The account default Event Enrichment, along with the previous default if one was replaced.',
  })
  .annotate({ identifier: 'EventEnrichmentDefault' })

export type EventEnrichmentDefault = Schema.Schema.Type<typeof EventEnrichmentDefaultSchema>

export const EventEnrichmentRuleSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this rule.', readOnly: true }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of this rule's purpose." }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        expression: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A PCL condition expression.',
            jsonSchemaExamples: ["event.summary matches part 'my service error'"],
          }),
        ),
      }),
    ).annotate({
      description: "Conditions that must be satisfied for this rule's actions to execute.",
    }),
  ),
  actions: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        extractions: Schema.Array(
          Schema.Struct({
            target: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The PD-CEF field to set with the extracted value.',
              }),
            ),
            template: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
              }),
            ),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The path to the event field where the regex will be applied. Used for regex-based extraction.',
              }),
            ),
            regex: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A RE2 regular expression. If it contains capture groups, their values are extracted and appended. If no capture groups, the whole match is used. Used for regex-based extraction.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Modify the event payload using regex-based extraction or template-based composition. Maximum 25 extractions per rule.',
        }),
      }).annotate({
        description:
          'Modify the event payload using regex-based extraction or template-based composition.',
      }),
      Schema.Struct({
        enrichments: Schema.Array(
          Schema.Struct({
            schema_to_search: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the Enrichment Schema to query.' }),
            ),
            search_values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  path: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                    }),
                  ),
                  template: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                    }),
                  ),
                  query_field_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The name of the Enrichment Schema field to search against. Must be a field of type `query`.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Configurations that specify how to read values from the event to query the Enrichment Schema.',
              }),
            ),
            target: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The PD-CEF field to set with the data retrieved from the Enrichment Schema.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Query a CDP enrichment schema using event values and write results back into the event payload. Maximum 1 enrichment action per rule; maximum 5 enrichment actions applied per event per Event Enrichment.',
        }),
      }).annotate({
        description:
          'Query a CDP enrichment schema using event values and write results back into the event payload.',
      }),
    ]).annotate({
      description:
        'Actions to perform when the rule conditions are met. Must be one of `extractions` or `enrichments`.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the rule is disabled and would therefore not be evaluated.',
    }),
  ),
}).annotate({ identifier: 'EventEnrichmentRule' })

export type EventEnrichmentRule = Schema.Schema.Type<typeof EventEnrichmentRuleSchema>

export const EventEnrichmentOrchestrationPathSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('event_enrichment').annotate({
      description: 'The type of this orchestration path.',
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    EventEnrichmentReferenceSchema.annotate({
      description: 'Reference to the parent Event Enrichment.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API show URL at which the object is accessible.',
      readOnly: true,
    }),
  ),
  sets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of this set. The first set must have id `start`.',
          }),
        ),
        rules: Schema.optionalKey(
          Schema.Array(EventEnrichmentRuleSchema).annotate({
            description: 'The rules in this set.',
          }),
        ),
      }),
    ).annotate({ description: 'An array of sets of rules. Must contain a set with id `start`.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the rules were created.', readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        ),
      }),
    ).annotate({ description: 'Reference to the user that created the rules.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the rules were last updated.', readOnly: true }),
  ),
  updated_by: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        ),
      }),
    ).annotate({
      description: 'Reference to the user that last updated the rules.',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the rules configuration.', readOnly: true }),
  ),
})
  .annotate({
    description:
      'The rules configuration for an Event Enrichment, represented as an orchestration path.',
  })
  .annotate({ identifier: 'EventEnrichmentOrchestrationPath' })

export type EventEnrichmentOrchestrationPath = Schema.Schema.Type<
  typeof EventEnrichmentOrchestrationPathSchema
>

export const EventEnrichmentsSchema = Schema.Struct({
  event_enrichments: Schema.optionalKey(
    Schema.Array(EventEnrichmentSchema).annotate({ description: 'The list of Event Enrichments.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Echoes offset pagination property.',
    }),
  ),
  more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are additional records to return.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The total number of records matching the given query.',
    }),
  ),
}).annotate({ identifier: 'EventEnrichments' })

export type EventEnrichments = Schema.Schema.Type<typeof EventEnrichmentsSchema>

export const EventRuleSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the Event Rule.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'the API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
      }),
    ),
    conditions: Schema.optionalKey(
      Schema.Struct({
        operator: Schema.Literals(['and', 'or']).annotate({
          description: 'Operator to combine sub-conditions.',
        }),
        subconditions: Schema.Array(
          Schema.Struct({
            operator: Schema.Literals([
              'exists',
              'nexists',
              'equals',
              'nequals',
              'contains',
              'ncontains',
              'matches',
              'nmatches',
            ]).annotate({ description: 'The type of operator to apply.' }),
            parameters: Schema.Struct({
              path: Schema.String.annotate({
                description:
                  'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
              }),
              value: Schema.String.annotate({ description: 'Value to apply to the operator.' }),
              options: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Options to configure the operator.' }),
              ),
            }),
          }),
        ).annotate({ description: 'Array of sub-conditions.' }),
      }).annotate({
        description:
          'Conditions evaluated to check if an event matches this Event Rule. Is always empty for the catch_all rule, though.',
      }),
    ),
    time_frame: Schema.optionalKey(
      Schema.Struct({
        active_between: Schema.optionalKey(
          Schema.Struct({
            start_time: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The start time in milliseconds.',
            }),
            end_time: Schema.Number.check(Schema.isInt()).annotate({
              description: 'End time in milliseconds.',
            }),
          }).annotate({ description: 'A fixed window of time during which the rule is active.' }),
        ),
        scheduled_weekly: Schema.optionalKey(
          Schema.Struct({
            start_time: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The amount of milliseconds into the day at which the window starts.',
            }),
            duration: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The duration of the window in milliseconds.',
            }),
            timezone: Schema.String.annotate({ description: 'The timezone.' }),
            weekdays: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
            }),
          }).annotate({
            description:
              'A reccuring window of time based on the day of the week, during which the rule is active.',
          }),
        ),
      }).annotate({ description: 'Time-based conditions for limiting when the rule is active.' }),
    ),
    variables: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.Literal('regex').annotate({
            description: 'The type of operation to populate the variable.',
          }),
          name: Schema.String.annotate({ description: 'The name of the variable.' }),
          parameters: Schema.Struct({
            value: Schema.String.annotate({
              description:
                'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
            }),
            path: Schema.String.annotate({
              description:
                'Path to a field in an event, in dot-notation. For Event Rules on a Service, this will have to be a PD-CEF field.',
            }),
          }).annotate({
            description: 'The parameters for performing the operation to populate the',
          }),
        }),
      ).annotate({
        description:
          '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
      }),
    ),
    catch_all: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
        readOnly: true,
      }),
    ),
    actions: Schema.optionalKey(
      (() => {
        const M0 = EventRuleActionsCommonSchema
        const M1 = Schema.Struct({
          route: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                value: Schema.String.annotate({ description: "The target service's ID." }),
              }),
            ).annotate({
              description:
                'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
            }),
          ),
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
      })().annotate({
        description:
          'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
      }),
    ),
  }).fields,
}).annotate({ identifier: 'EventRule' })

export type EventRule = Schema.Schema.Type<typeof EventRuleSchema>

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = Schema.Struct({
  time_window: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(3600),
    ).annotate({
      description:
        'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
    }),
  ),
  recommended_time_window: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
  })
  .annotate({ identifier: 'FlexibleTimeWindowIntelligentAlertGroupingConfig' })

export type FlexibleTimeWindowIntelligentAlertGroupingConfig = Schema.Schema.Type<
  typeof FlexibleTimeWindowIntelligentAlertGroupingConfigSchema
>

export const RecommendedRuleSchema = Schema.Struct({
  recommendation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this recommendation (rule instance hash).',
      jsonSchemaExamples: ['a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4'],
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('service').annotate({
      description: 'The type of resource this recommendation applies to.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('available').annotate({
      description: 'The availability status of the recommendation.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of what the recommended rule does.',
      jsonSchemaExamples: ["Suppress alerts where event.summary matches 'disk usage'"],
    }),
  ),
  pcl_expr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
      jsonSchemaExamples: ["event.summary matches part 'disk usage'"],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the recommendation was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date/time the recommendation was last updated.',
      readOnly: true,
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Struct({
      num_events_matching_rule: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Total number of events that match the rule's condition.",
        }),
      ),
      num_events_with_action: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of events that had the recommended action applied.',
        }),
      ),
      num_events_with_action_matching_rule: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of events that both match the condition and had the action applied.',
        }),
      ),
      precision_metric: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description:
            'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
        }),
      ),
      recall: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description:
            'Fraction of events with the action applied that also match the rule condition. Value between 0 and 1.',
        }),
      ),
    }).annotate({
      description:
        "Performance metrics describing the recommendation's historical match rate and effectiveness.",
      readOnly: true,
    }),
  ),
  actions: Schema.optionalKey(
    Schema.Struct({
      suppress: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If true, matching events will be suppressed.' }),
      ),
      severity: Schema.optionalKey(
        Schema.Literals(['critical', 'high', 'warning', 'info', 'low']).annotate({
          description: 'Normalize the severity of matching events to this value.',
        }),
      ),
      priority: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the priority to assign to matching incidents.',
        }),
      ),
    }).annotate({
      description:
        'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The obfuscated ID of the service.',
          jsonSchemaExamples: ['P1ABC23'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('service_reference').annotate({
          description: 'The type of the parent resource.',
        }),
      ),
    }).annotate({ description: 'The service this recommendation applies to.', readOnly: true }),
  ),
})
  .annotate({ description: 'An AI-generated recommended rule for a Service Event Orchestration.' })
  .annotate({ identifier: 'RecommendedRule' })

export type RecommendedRule = Schema.Schema.Type<typeof RecommendedRuleSchema>

export const RecommendedRuleDecisionSchema = Schema.Struct({
  decision: Schema.Struct({
    feedback: Schema.Literals(['positive', 'negative']).annotate({
      description:
        'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
    }),
  }),
})
  .annotate({
    description: 'A decision to dismiss a recommended rule, including feedback on its usefulness.',
  })
  .annotate({ identifier: 'RecommendedRuleDecision' })

export type RecommendedRuleDecision = Schema.Schema.Type<typeof RecommendedRuleDecisionSchema>

export const RulesetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Ruleset.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'the API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['global', 'default_global']).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Ruleset.' })),
  routing_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Routing keys routed to this Ruleset.',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the Ruleset was created at.', readOnly: true }),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description: 'Reference to the user that has created the Ruleset.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the Ruleset was last updated.', readOnly: true }),
  ),
  updater: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description: 'Reference to the user that has updated the Ruleset last.',
      readOnly: true,
    }),
  ),
  team: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String,
      type: Schema.String.annotate({
        description: 'A string that determines the schema of the object',
        readOnly: true,
      }),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description:
        'Reference to the team that owns the Ruleset. If none is specified, only admins have access.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: '0e84de00-9511-4380-9f4f-a7b568bb49a0',
        name: 'MySQL Clusters',
        type: 'global',
        routing_keys: ['R0212P1QXGEIQE2NMTQ7L7WXD00DWHIN'],
        self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0',
        created_at: '2019-12-24T21:18:52Z',
        creator: {
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PABO808',
          id: 'PABO808',
        },
        updated_at: '2019-12-25T14:54:23Z',
        updater: {
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PABO808',
          id: 'PABO808',
        },
        team: {
          type: 'team_reference',
          self: 'https://api.pagerduty.com/teams/P3ZQXDF',
          id: 'P3ZQXDF',
        },
      },
    ],
  })
  .annotate({ identifier: 'Ruleset' })

export type Ruleset = Schema.Schema.Type<typeof RulesetSchema>

export const AcknowledgeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    acknowledgement_timeout: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('acknowledgement_log_entry')),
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
})().annotate({ identifier: 'AcknowledgeLogEntry' })

export type AcknowledgeLogEntry = Schema.Schema.Type<typeof AcknowledgeLogEntrySchema>

export const AnnotateLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('annotate_log_entry')) })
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
})().annotate({ identifier: 'AnnotateLogEntry' })

export type AnnotateLogEntry = Schema.Schema.Type<typeof AnnotateLogEntrySchema>

export const AssignLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    assignees: Schema.optionalKey(
      Schema.Array(UserReferenceSchema).annotate({
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('assign_log_entry')),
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
})().annotate({ identifier: 'AssignLogEntry' })

export type AssignLogEntry = Schema.Schema.Type<typeof AssignLogEntrySchema>

export const DelegateLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    assignees: Schema.optionalKey(
      Schema.Array(UserReferenceSchema).annotate({
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('delegate_log_entry')),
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
})().annotate({ identifier: 'DelegateLogEntry' })

export type DelegateLogEntry = Schema.Schema.Type<typeof DelegateLogEntrySchema>

export const EscalateLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    assignees: Schema.optionalKey(
      Schema.Array(UserReferenceSchema).annotate({
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('escalate_log_entry')),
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
})().annotate({ identifier: 'EscalateLogEntry' })

export type EscalateLogEntry = Schema.Schema.Type<typeof EscalateLogEntrySchema>

export const ExhaustEscalationPathLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('exhaust_escalation_path_log_entry')),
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
})().annotate({ identifier: 'ExhaustEscalationPathLogEntry' })

export type ExhaustEscalationPathLogEntry = Schema.Schema.Type<
  typeof ExhaustEscalationPathLogEntrySchema
>

export const LogEntryReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'acknowledge_log_entry_reference',
        'annotate_log_entry_reference',
        'assign_log_entry_reference',
        'escalate_log_entry_reference',
        'exhaust_escalation_path_log_entry_reference',
        'notify_log_entry_reference',
        'reach_trigger_limit_log_entry_reference',
        'repeat_escalation_path_log_entry_reference',
        'resolve_log_entry_reference',
        'snooze_log_entry_reference',
        'trigger_log_entry_reference',
        'unacknowledge_log_entry_reference',
      ]),
    ),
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
})().annotate({ identifier: 'LogEntryReference' })

export type LogEntryReference = Schema.Schema.Type<typeof LogEntryReferenceSchema>

export const NotifyLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Time at which the log entry was created', readOnly: true }),
    ),
    user: Schema.optionalKey(UserReferenceSchema),
    type: Schema.optionalKey(Schema.Literal('notify_log_entry')),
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
})().annotate({ identifier: 'NotifyLogEntry' })

export type NotifyLogEntry = Schema.Schema.Type<typeof NotifyLogEntrySchema>

export const ReachAckLimitLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('reach_ack_limit_log_entry')),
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
})().annotate({ identifier: 'ReachAckLimitLogEntry' })

export type ReachAckLimitLogEntry = Schema.Schema.Type<typeof ReachAckLimitLogEntrySchema>

export const ReachTriggerLimitLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('reach_trigger_limit_log_entry')),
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
})().annotate({ identifier: 'ReachTriggerLimitLogEntry' })

export type ReachTriggerLimitLogEntry = Schema.Schema.Type<typeof ReachTriggerLimitLogEntrySchema>

export const RepeatEscalationPathLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('repeat_escalation_path_log_entry')),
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
})().annotate({ identifier: 'RepeatEscalationPathLogEntry' })

export type RepeatEscalationPathLogEntry = Schema.Schema.Type<
  typeof RepeatEscalationPathLogEntrySchema
>

export const ResolveLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('resolve_log_entry')) })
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
})().annotate({ identifier: 'ResolveLogEntry' })

export type ResolveLogEntry = Schema.Schema.Type<typeof ResolveLogEntrySchema>

export const IncidentActionSchema = Schema.Struct({
  type: Schema.Literals(['unacknowledge', 'escalate', 'resolve', 'urgency_change']),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: Schema.optionalKey(
    Schema.Literal('high').annotate({
      description:
        'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
    }),
  ),
})
  .annotate({
    description:
      'An incident action is a pending change to an incident that will automatically happen at some future time.',
  })
  .annotate({ identifier: 'IncidentAction' })

export type IncidentAction = Schema.Schema.Type<typeof IncidentActionSchema>

export const SnoozeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({
    changed_actions: Schema.optionalKey(Schema.Array(IncidentActionSchema)),
    type: Schema.optionalKey(Schema.Literal('snooze_log_entry')),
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
})().annotate({ identifier: 'SnoozeLogEntry' })

export type SnoozeLogEntry = Schema.Schema.Type<typeof SnoozeLogEntrySchema>

export const TriggerLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('trigger_log_entry')) })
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
})().annotate({ identifier: 'TriggerLogEntry' })

export type TriggerLogEntry = Schema.Schema.Type<typeof TriggerLogEntrySchema>

export const UnacknowledgeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('unacknowledge_log_entry')) })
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
})().annotate({ identifier: 'UnacknowledgeLogEntry' })

export type UnacknowledgeLogEntry = Schema.Schema.Type<typeof UnacknowledgeLogEntrySchema>

export const UrgencyChangeLogEntrySchema = (() => {
  const M0 = LogEntrySchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('urgency_change_log_entry')) })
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
})().annotate({ identifier: 'UrgencyChangeLogEntry' })

export type UrgencyChangeLogEntry = Schema.Schema.Type<typeof UrgencyChangeLogEntrySchema>

export const AddonReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    src: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL source of the Addon',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user entered name of the Addon.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['full_page_addon_reference', 'incident_show_addon_reference']),
    ),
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
})().annotate({ identifier: 'AddonReference' })

export type AddonReference = Schema.Schema.Type<typeof AddonReferenceSchema>

export const AddonSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literals(['full_page_addon', 'incident_show_addon']).annotate({
          description: 'The type of Add-on.',
        }),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The name of the Add-on.' }),
        src: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            type: 'full_page_addon',
            name: 'Internal Status Page',
            src: 'https://intranet.example.com/status',
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Addon' })

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const BusinessServiceSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the business service.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The user-provided description of the business service.',
          }),
        ),
        point_of_contact: Schema.optionalKey(
          Schema.String.annotate({ description: 'The point of contact assigned to this service.' }),
        ),
        team: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.String,
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A string that determines the schema of the object.',
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'The API show URL at which the object is accessible.',
                  readOnly: true,
                }),
              ),
            }),
          ).annotate({ description: 'Reference to the team that owns the business service.' }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'P3X2XX3',
            type: 'business_service',
            name: 'Self-serve mobile checkout',
            description: 'Checkout service for our mobile clients',
            point_of_contact: 'PagerDuty Admin',
            team: {
              type: 'team_reference',
              self: 'https://api.pagerduty.com/teams/P3ZQXDF',
              id: 'P3ZQXDF',
            },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'BusinessService' })

export type BusinessService = Schema.Schema.Type<typeof BusinessServiceSchema>

export const BusinessServiceReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('business_service_reference')),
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
})().annotate({ identifier: 'BusinessServiceReference' })

export type BusinessServiceReference = Schema.Schema.Type<typeof BusinessServiceReferenceSchema>

export const IntegrationReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'aws_cloudwatch_inbound_integration_reference',
        'cloudkick_inbound_integration_reference',
        'event_transformer_api_inbound_integration_reference',
        'generic_email_inbound_integration_reference',
        'generic_events_api_inbound_integration_reference',
        'keynote_inbound_integration_reference',
        'nagios_inbound_integration_reference',
        'pingdom_inbound_integration_reference',
        'sql_monitor_inbound_integration_reference',
        'events_api_v2_inbound_integration_reference',
        'inbound_integration_reference',
      ]),
    ),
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
})().annotate({ identifier: 'IntegrationReference' })

export type IntegrationReference = Schema.Schema.Type<typeof IntegrationReferenceSchema>

export const ChangeEventSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The time at which the emitting tool detected or generated the event.',
            readOnly: true,
          }),
        ),
        type: Schema.Literal('change_event')
          .pipe(Schema.withDecodingDefault(Effect.succeed('change_event')))
          .annotate({ description: 'The type of object being created.', readOnly: true }),
        services: Schema.optionalKey(
          Schema.Array(ServiceReferenceSchema).annotate({
            description:
              'An array containing Service objects that this change event is associated with.',
            readOnly: true,
          }),
        ),
        integration: Schema.optionalKey(
          (() => {
            const M0 = Schema.Unknown.annotate({ readOnly: true })
            const M1 = IntegrationReferenceSchema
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        routing_key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
            readOnly: true,
          }),
        ),
        summary: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
          }),
        ),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique name of the location where the Change Event occurred.',
            readOnly: true,
          }),
        ),
        links: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              href: Schema.optionalKey(Schema.String),
              text: Schema.optionalKey(Schema.String),
            }),
          ).annotate({ description: 'List of links to include.', readOnly: true }),
        ),
        images: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              src: Schema.optionalKey(Schema.String),
              href: Schema.optionalKey(Schema.String),
              alt: Schema.optionalKey(Schema.String),
            }),
          ).annotate({ readOnly: true }),
        ),
        custom_details: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'Additional details about the change event.' }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
            timestamp: '2020-07-17T08:42:58Z',
            type: 'change_event',
            source: 'acme-build-pipeline-tool-default-i-9999',
            integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
            services: [{ id: 'PEYSGRV', type: 'service_reference' }],
            custom_details: { build_state: 'passed', build_number: '2', run_time: '1236s' },
            links: [
              { href: 'https://acme.pagerduty.dev/build/2', text: 'View more details in Acme!' },
            ],
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'ChangeEvent' })

export type ChangeEvent = Schema.Schema.Type<typeof ChangeEventSchema>

export const TagSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description: 'the API show URL at which the object is accessible',
        readOnly: true,
      }),
    ),
    html_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description: 'a URL at which the entity is uniquely displayed in the Web app',
        readOnly: true,
      }),
    ),
  }).fields,
  ...Schema.Struct({
    type: Schema.Literal('tag')
      .pipe(Schema.withDecodingDefault(Effect.succeed('tag')))
      .annotate({ description: 'The type of object being created.' }),
    label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 191, {
        expected: 'a string of at most 191 characters',
      }),
    ).annotate({ description: 'The label of the tag.' }),
  }).annotate({ jsonSchemaExamples: [{ type: 'tag', label: 'Batman' }] }).fields,
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('tag_reference')) })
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
})().annotate({ identifier: 'TagReference' })

export type TagReference = Schema.Schema.Type<typeof TagReferenceSchema>

export const EntityReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['user_reference', 'team_reference', 'escalation_policy_reference']),
    ),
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
})().annotate({ identifier: 'EntityReference' })

export type EntityReference = Schema.Schema.Type<typeof EntityReferenceSchema>

export const IncidentAddonSchema = (() => {
  const M0 = AddonSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      services: Schema.optionalKey(
        Schema.Array(ServiceReferenceSchema).annotate({
          description:
            'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['name', 'src'].every((key) => key in input)))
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
  .annotate({
    jsonSchemaExamples: [
      {
        type: 'incident_show_addon',
        name: 'Service Runbook',
        src: 'https://intranet.example.com/runbook.html',
        services: [
          {
            id: 'PIJ90N7',
            type: 'service',
            summary: 'My Application Service',
            self: 'https://api.pagerduty.com/services/PIJ90N7',
            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'IncidentAddon' })

export type IncidentAddon = Schema.Schema.Type<typeof IncidentAddonSchema>

export const IncidentUrgencyTypeSchema = Schema.Struct({
  type: Schema.Literals(['constant', 'use_support_hours'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('constant')))
    .annotate({
      description:
        "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
    }),
  urgency: Schema.Literals(['low', 'high', 'severity_based'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('high')))
    .annotate({ description: "The incidents' urgency, if type is constant." }),
}).annotate({ identifier: 'IncidentUrgencyType' })

export type IncidentUrgencyType = Schema.Schema.Type<typeof IncidentUrgencyTypeSchema>

export const IncidentUrgencyRuleSchema = (() => {
  const M0 = IncidentUrgencyTypeSchema
  const M1 = Schema.Struct({
    during_support_hours: Schema.optionalKey(IncidentUrgencyTypeSchema),
    outside_support_hours: Schema.optionalKey(IncidentUrgencyTypeSchema),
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
})().annotate({ identifier: 'IncidentUrgencyRule' })

export type IncidentUrgencyRule = Schema.Schema.Type<typeof IncidentUrgencyRuleSchema>

export const LicenseWithCountsSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.String.annotate({ description: 'Uniquely identifies the resource' }),
    description: Schema.String.annotate({
      description:
        'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
    }),
    name: Schema.String.annotate({ description: 'Name of the License.\n' }),
    valid_roles: Schema.Array(Schema.String).annotate({
      description: 'The roles a User with this License can have',
    }),
    role_group: Schema.optionalKey(
      Schema.Literals(['FullUser', 'Stakeholder']).annotate({
        description: 'Indicates whether this License is assignable to full or stakeholder Users',
        jsonSchemaExamples: ['FullUser'],
      }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of object' })),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'API URL to access the License' }),
    ),
    html_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'HTML URL to access the License' }),
    ),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Summary of the License' })),
  }).fields,
  ...Schema.Struct({
    current_value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'How many of these Licenses are currently allocated to Users',
      }),
    ),
    allocations_available: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
      }),
    ),
  }).fields,
}).annotate({ identifier: 'LicenseWithCounts' })

export type LicenseWithCounts = Schema.Schema.Type<typeof LicenseWithCountsSchema>

export const LicenseReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('license_reference')) })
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
})().annotate({ identifier: 'LicenseReference' })

export type LicenseReference = Schema.Schema.Type<typeof LicenseReferenceSchema>

export const SupportHoursSchema = Schema.Struct({
  type: Schema.Literal('fixed_time_per_day')
    .pipe(Schema.withDecodingDefault(Effect.succeed('fixed_time_per_day')))
    .annotate({ description: 'The type of support hours' }),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time zone for the support hours' }),
  ),
  days_of_week: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The days of the week (1 through 7, for Monday through Sunday)',
        readOnly: true,
      }),
    ).annotate({ readOnly: true }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({
      description: "The support hours' starting time of day (date portion is ignored)",
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({ description: "The support hours' ending time of day (date portion is ignored)" }),
  ),
}).annotate({ identifier: 'SupportHours' })

export type SupportHours = Schema.Schema.Type<typeof SupportHoursSchema>

export const IncidentNoteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  user: Schema.optionalKey(
    (() => {
      const M0 = ReferenceSchema
      const M1 = Schema.Struct({
        type: Schema.optionalKey(Schema.Literals(['user_reference', 'bot_user_reference'])),
      }).annotate({
        description:
          'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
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
    })(),
  ),
  channel: Schema.optionalKey(
    Schema.Struct({
      summary: Schema.String.annotate({
        description: 'A string describing the source of the Note.',
        readOnly: true,
      }),
      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
      html_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'a URL at which the entity is uniquely displayed in the Web app',
          readOnly: true,
        }),
      ),
    }).annotate({
      description:
        'The means by which this Note was created. Has different formats depending on type.',
      readOnly: true,
    }),
  ),
  content: Schema.String.annotate({ description: 'The note content' }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the note was submitted', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the note was last updated', readOnly: true }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ content: 'Firefighters are on the scene.' }] })
  .annotate({ identifier: 'IncidentNote' })

export type IncidentNote = Schema.Schema.Type<typeof IncidentNoteSchema>

export const OAuthDelegationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the delegation',
    jsonSchemaExamples: ['e53326c6-a713-409c-8f7e-ps1xczid'],
  }),
  status: Schema.Literals(['issued', 'revoked']).annotate({
    description: 'The current status of the delegation',
    jsonSchemaExamples: ['issued'],
  }),
  client_id: Schema.String.annotate({
    description: 'The OAuth client ID',
    jsonSchemaExamples: ['PagerDutyLogin'],
  }),
  delegation_type: Schema.Literals(['web', 'mobile', 'integration']).annotate({
    description: 'The type of delegation',
    jsonSchemaExamples: ['web'],
  }),
  scope: Schema.String.annotate({
    description: 'The OAuth scopes granted',
    jsonSchemaExamples: ['openid'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the delegation was created (ISO 8601 format)',
    jsonSchemaExamples: ['2025-10-30T15:45:02Z'],
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the delegation expires (ISO 8601 format)',
    jsonSchemaExamples: ['2025-12-29T15:45:02Z'],
  }),
  self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'URL to retrieve this delegation in detail',
    jsonSchemaExamples: [
      'https://api.pagerduty.com/users/PBGVC7B/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
    ],
  }),
}).annotate({ identifier: 'OAuthDelegation' })

export type OAuthDelegation = Schema.Schema.Type<typeof OAuthDelegationSchema>

export const UserOAuthDelegationsSchema = Schema.Struct({
  oauth_delegations: Schema.Array(OAuthDelegationSchema).annotate({
    description: 'Array of OAuth delegation objects',
  }),
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of results per page',
    jsonSchemaExamples: [25],
  }),
  more: Schema.Boolean.annotate({
    description: 'Whether there are more results available',
    jsonSchemaExamples: [true],
  }),
  next_cursor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor for retrieving the next page (only present when more is true)',
      jsonSchemaExamples: [
        'eyJsYXN0RXZhbHVhdGVkS2V5Ijp7ImlkIjoiNzg5MWRkNzktZWIwZi00ZjIzLWE4YzQtcGdmeG0wOSJ9fQ==',
      ],
    }),
  ),
}).annotate({ identifier: 'UserOAuthDelegations' })

export type UserOAuthDelegations = Schema.Schema.Type<typeof UserOAuthDelegationsSchema>

export const ScheduledActionSchema = Schema.Struct({
  type: Schema.Literal('urgency_change').annotate({
    description: 'The type of schedule action. Must be set to urgency_change.',
  }),
  at: Schema.Struct({
    type: Schema.Literal('named_time').annotate({ description: 'Must be set to named_time.' }),
    name: Schema.Literals(['support_hours_start', 'support_hours_end']).annotate({
      description: 'Designates either the start or the end of support hours.',
    }),
  }).annotate({ description: 'Represents when scheduled action will occur.' }),
  to_urgency: Schema.Literal('high').annotate({
    description: 'Urgency level. Must be set to high.',
  }),
}).annotate({ identifier: 'ScheduledAction' })

export type ScheduledAction = Schema.Schema.Type<typeof ScheduledActionSchema>

export const NotificationRuleReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('assignment_notification_rule_reference')),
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
})().annotate({ identifier: 'NotificationRuleReference' })

export type NotificationRuleReference = Schema.Schema.Type<typeof NotificationRuleReferenceSchema>

export const NotificationRuleSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('assignment_notification_rule')
          .pipe(Schema.withDecodingDefault(Effect.succeed('assignment_notification_rule')))
          .annotate({ description: 'The type of object being created.' }),
        start_delay_in_minutes: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
        ).annotate({ description: 'The delay before firing the rule, in minutes.' }),
        contact_method: ContactMethodReferenceSchema,
        urgency: Schema.Literals(['high', 'low']).annotate({
          description:
            'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
        }),
      }).annotate({
        description: 'A rule for contacting the user.',
        jsonSchemaExamples: [
          {
            type: 'assignment_notification_rule',
            start_delay_in_minutes: 0,
            contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
            urgency: 'high',
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'NotificationRule' })

export type NotificationRule = Schema.Schema.Type<typeof NotificationRuleSchema>

export const ContactMethodSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literals([
          'email_contact_method',
          'phone_contact_method',
          'push_notification_contact_method',
          'sms_contact_method',
          'whatsapp_contact_method',
        ]).annotate({ description: 'The type of contact method being created.' }),
        label: Schema.String.annotate({ description: 'The label (e.g., "Work", "Mobile", etc.).' }),
        address: Schema.String.annotate({
          description:
            'The "address" to deliver to: email, phone number, etc., depending on the type.',
        }),
      }).annotate({ description: 'The method to contact a user.' }),
    )(input),
  ),
).annotate({ identifier: 'ContactMethod' })

export type ContactMethod = Schema.Schema.Type<typeof ContactMethodSchema>

export const EmailContactMethodSchema = (() => {
  const M0 = ContactMethodSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('email_contact_method')),
    send_short_email: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
    }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, this email address is capable of receiving email notifications.',
        readOnly: true,
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      {
        type: 'email_contact_method',
        label: 'work',
        address: 'grady.haylie.126@hickle.net',
        send_short_email: false,
        enabled: true,
      },
    ],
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
  .annotate({ description: 'The Email Contact Method of the User.' })
  .annotate({ identifier: 'EmailContactMethod' })

export type EmailContactMethod = Schema.Schema.Type<typeof EmailContactMethodSchema>

export const PhoneContactMethodSchema = (() => {
  const M0 = ContactMethodSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literals(['phone_contact_method', 'sms_contact_method'])),
    country_code: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1999),
    ).annotate({ description: 'The 1-to-3 digit country calling code.' }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, this phone is capable of receiving notifications.',
        readOnly: true,
      }),
    ),
    blacklisted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
        readOnly: true,
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      { type: 'phone_contact_method', label: 'work', country_code: 123, address: '1234567' },
    ],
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
  .annotate({ description: 'The Phone Contact Method of the User, used for Voice or SMS.' })
  .annotate({ identifier: 'PhoneContactMethod' })

export type PhoneContactMethod = Schema.Schema.Type<typeof PhoneContactMethodSchema>

export const WhatsAppContactMethodSchema = (() => {
  const M0 = ContactMethodSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('whatsapp_contact_method')),
    country_code: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1999),
    ).annotate({ description: 'The 1-to-3 digit country calling code.' }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, this phone is capable of receiving WhatsApp messages.',
        readOnly: true,
      }),
    ),
    blacklisted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
        readOnly: true,
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      { type: 'whatsapp_contact_method', label: 'work', country_code: 1, address: '5555555555' },
    ],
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
  .annotate({
    description:
      'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
  })
  .annotate({ identifier: 'WhatsAppContactMethod' })

export type WhatsAppContactMethod = Schema.Schema.Type<typeof WhatsAppContactMethodSchema>

export const PushContactMethodSoundSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['alert_high_urgency', 'alert_low_urgency']).annotate({
      description: 'The type of sound.',
    }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'The sound file name.' })),
}).annotate({ identifier: 'PushContactMethodSound' })

export type PushContactMethodSound = Schema.Schema.Type<typeof PushContactMethodSoundSchema>

export const PushContactMethodSchema = (() => {
  const M0 = ContactMethodSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('push_notification_contact_method')),
    device_type: Schema.Literals(['android', 'ios']).annotate({
      description: 'The type of device.',
      readOnly: true,
    }),
    sounds: Schema.optionalKey(Schema.Array(PushContactMethodSoundSchema)),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Time at which the contact method was created.' }),
    ),
    blacklisted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
        readOnly: true,
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      {
        type: 'push_notification_contact_method',
        label: 'work',
        device_type: 'android',
        address: '12341234',
      },
    ],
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
  .annotate({ description: 'The Push Contact Method of the User.' })
  .annotate({ identifier: 'PushContactMethod' })

export type PushContactMethod = Schema.Schema.Type<typeof PushContactMethodSchema>

export const UserRoleSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.Literals(['observer', 'responder', 'manager']).annotate({
      description: 'The role of the user for a set of resources.',
      jsonSchemaExamples: ['observer'],
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ReferenceSchema)),
})
  .annotate({
    jsonSchemaExamples: [
      {
        role: 'manager',
        resources: [
          {
            id: 'PANZZEQ',
            type: 'escalation_policy',
            summary: 'Engineering Escalation Policy',
            self: 'https://api.pagerduty.com/escalation_policies/PANZZEQ',
            html_url: 'https://subdomain.pagerduty.com/escalation_policies/PANZZEQ',
          },
          {
            id: 'PI7DH85',
            type: 'schedule',
            summary: 'Daily Engineering Rotation',
            self: 'https://api.pagerduty.com/schedules/PI7DH85',
            html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'UserRole' })

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const UserSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ readOnly: true }),
  user_id: Schema.String.annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the user session was first created.', readOnly: true }),
  type: Schema.Literals(['browser', 'oauth']).annotate({
    description: 'The type of the session',
    readOnly: true,
  }),
  summary: Schema.String.annotate({ description: 'The summary of the session', readOnly: true }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: 'PXPGF42',
        user_id: 'PXPGF42',
        created_at: '2018-10-06T21:30:42Z',
        summary:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.131 Safari/537.36',
        type: 'browser',
      },
    ],
  })
  .annotate({ identifier: 'UserSession' })

export type UserSession = Schema.Schema.Type<typeof UserSessionSchema>

export const UserSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The name of the user.' }),
        type: Schema.Literal('user')
          .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
          .annotate({ description: 'The type of object being created.' }),
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          Schema.makeFilter((input) => [...input].length >= 6, {
            expected: 'a string of at least 6 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: "The user's email address." }),
        time_zone: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The preferred time zone name. If null, the account's time zone will be used.",
          }),
        ),
        color: Schema.optionalKey(Schema.String.annotate({ description: 'The schedule color.' })),
        role: Schema.optionalKey(
          Schema.Literals([
            'admin',
            'limited_user',
            'observer',
            'owner',
            'read_only_user',
            'restricted_access',
            'read_only_limited_user',
            'user',
          ]).annotate({
            description:
              'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
          }),
        ),
        avatar_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: "The URL of the user's avatar.",
            readOnly: true,
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: "The user's bio." }),
        ),
        invitation_sent: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If true, the user has an outstanding invitation.',
            readOnly: true,
          }),
        ),
        job_title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: "The user's title." }),
        ),
        created_via_sso: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If true, the user was created via Single Sign-On (SSO).',
            readOnly: true,
          }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(TeamReferenceSchema).annotate({
            description:
              'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
            readOnly: true,
          }),
        ),
        contact_methods: Schema.optionalKey(
          Schema.Array(ContactMethodReferenceSchema).annotate({
            description: 'The list of contact methods for the user.',
            readOnly: true,
          }),
        ),
        notification_rules: Schema.optionalKey(
          Schema.Array(NotificationRuleReferenceSchema).annotate({
            description: 'The list of notification rules for the user.',
            readOnly: true,
          }),
        ),
        http_cal_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          }),
        ),
        web_cal_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            type: 'user',
            name: 'Earline Greenholt',
            email: '125.greenholt.earline@graham.name',
            time_zone: 'America/Lima',
            color: 'green',
            role: 'admin',
            job_title: 'Director of Engineering',
            created_via_sso: false,
            avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
            description: "I'm the boss",
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const TeamSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('team')
          .pipe(Schema.withDecodingDefault(Effect.succeed('team')))
          .annotate({ description: 'The type of object being created.' }),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The name of the team.' }),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The description of the team.' }),
        ),
        default_role: Schema.Literals(['manager', 'none'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('manager')))
          .annotate({
            description:
              'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
          }),
      }).annotate({
        jsonSchemaExamples: [
          { type: 'team', name: 'Engineering', description: 'The engineering team' },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const ImpactSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.optionalKey(
    Schema.Literal('business_service').annotate({
      description: 'The kind of object that has been impacted',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['impacted', 'not_impacted']).annotate({
      description: 'The current impact status of the object',
    }),
  ),
  additional_fields: Schema.optionalKey(
    Schema.Struct({
      highest_impacting_priority: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
            order: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
            ),
          }),
        ).annotate({
          description:
            'Priority information for the highest priority level that is affecting the impacted object.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Impact' })

export type Impact = Schema.Schema.Type<typeof ImpactSchema>

export const ImpactorSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.optionalKey(
    Schema.Literal('incident').annotate({ description: 'The kind of object that is impacting' }),
  ),
}).annotate({ identifier: 'Impactor' })

export type Impactor = Schema.Schema.Type<typeof ImpactorSchema>

export const IncidentReviewSectionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the section.',
      jsonSchemaExamples: ['Summary'],
      readOnly: true,
    }),
  ),
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
      jsonSchemaExamples: ['{"type":"doc","content":[]}'],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The display order of the section within the Post-Incident Review. Lower values sort first.',
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time the section was marked completed, or `null` if it has not been completed.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
  })
  .annotate({ identifier: 'IncidentReviewSection' })

export type IncidentReviewSection = Schema.Schema.Type<typeof IncidentReviewSectionSchema>

export const IncidentReviewSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Post-Incident Review.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  incident_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Incident this Post-Incident Review describes.',
      jsonSchemaExamples: ['P1234ABC'],
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the Post-Incident Review.',
      jsonSchemaExamples: ['Database outage review'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['started', 'in_review', 'completed']).annotate({
      description:
        'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
      jsonSchemaExamples: ['started'],
    }),
  ),
  sections: Schema.optionalKey(
    Schema.Array(IncidentReviewSectionSchema).annotate({
      description: 'The sections of the Post-Incident Review, ordered by `priority`.',
      readOnly: true,
    }),
  ),
  generation_status: Schema.optionalKey(
    Schema.Literals(['idle', 'generating']).annotate({
      description:
        'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
      jsonSchemaExamples: ['idle'],
      readOnly: true,
    }),
  ),
  ai_generated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this Post-Incident Review has been through the AI draft flow.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  has_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Post-Incident Review has at least one event on its timeline.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  action_item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of action items on this Post-Incident Review.',
      jsonSchemaExamples: [5],
      readOnly: true,
    }),
  ),
  completed_action_item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed action items on this Post-Incident Review.',
      jsonSchemaExamples: [3],
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
      jsonSchemaExamples: ['PUSER123'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Post-Incident Review was created.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Post-Incident Review was last modified.',
      jsonSchemaExamples: ['2026-09-01T21:02:00Z'],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
      jsonSchemaExamples: ['2026-09-02T14:30:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
  })
  .annotate({ identifier: 'IncidentReview' })

export type IncidentReview = Schema.Schema.Type<typeof IncidentReviewSchema>

export const IncidentReviewListItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Post-Incident Review.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  incident_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Incident this Post-Incident Review describes.',
      jsonSchemaExamples: ['P1234ABC'],
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the Post-Incident Review.',
      jsonSchemaExamples: ['Database outage review'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['started', 'in_review', 'completed']).annotate({
      description: 'The status of the Post-Incident Review.',
      jsonSchemaExamples: ['started'],
      readOnly: true,
    }),
  ),
  action_item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of action items on this Post-Incident Review.',
      jsonSchemaExamples: [5],
      readOnly: true,
    }),
  ),
  completed_action_item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed action items on this Post-Incident Review.',
      jsonSchemaExamples: [3],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Post-Incident Review was created.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Post-Incident Review was last modified.',
      jsonSchemaExamples: ['2026-09-01T21:02:00Z'],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
      jsonSchemaExamples: ['2026-09-02T14:30:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
  })
  .annotate({ identifier: 'IncidentReviewListItem' })

export type IncidentReviewListItem = Schema.Schema.Type<typeof IncidentReviewListItemSchema>

export const IncidentReviewActionItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the action item.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  incident_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Incident whose Post-Incident Review this action item belongs to.',
      jsonSchemaExamples: ['P1234ABC'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the action item.',
      jsonSchemaExamples: ['Update runbook'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A long-form description of the action item.',
      jsonSchemaExamples: ['Add failover steps to the runbook'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the action item on the Post-Incident Review.',
      jsonSchemaExamples: ['incomplete'],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The priority of the action item.',
      jsonSchemaExamples: ['high'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
      jsonSchemaExamples: ['PABC123'],
    }),
  ),
  due_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time the action item is due, or `null` if no due date is set.',
      jsonSchemaExamples: ['2026-09-15T17:00:00Z'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
      jsonSchemaExamples: ['Jira'],
    }),
  ),
  external_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
      jsonSchemaExamples: ['https://example.atlassian.net/browse/PROJ-123'],
    }),
  ),
  ai_generated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this action item was generated by AI.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
      jsonSchemaExamples: ['PUSER123'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the action item was created.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time the action item was completed, or `null` if it has not been completed.',
      jsonSchemaExamples: ['2026-09-02T14:30:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
  })
  .annotate({ identifier: 'IncidentReviewActionItem' })

export type IncidentReviewActionItem = Schema.Schema.Type<typeof IncidentReviewActionItemSchema>

export const IncidentReviewMarkerEventSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the event.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      jsonSchemaExamples: ['Customer confirmed impact started at 10:42 UTC'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the event was created.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
  })
  .annotate({ identifier: 'IncidentReviewMarkerEvent' })

export type IncidentReviewMarkerEvent = Schema.Schema.Type<typeof IncidentReviewMarkerEventSchema>

export const IncidentReviewMarkerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the marker.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  incident_review_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Post-Incident Review this marker was added to.',
      jsonSchemaExamples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
      jsonSchemaExamples: ['Key Moment'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the marker.',
      jsonSchemaExamples: ['Customer-reported timeline update'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(IncidentReviewMarkerEventSchema).annotate({
      description: 'The note events attached to this marker.',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the marker was created.',
      jsonSchemaExamples: ['2026-09-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
  })
  .annotate({ identifier: 'IncidentReviewMarker' })

export type IncidentReviewMarker = Schema.Schema.Type<typeof IncidentReviewMarkerSchema>

export const IncidentTypeSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'State of this Incident Type object.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Incident Type.' }),
  ),
  parent: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['incident_type_reference'] }),
      ),
    }).annotate({
      description:
        'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A succinct description of the Incident Type.',
      readOnly: false,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Incident Type was created.',
      jsonSchemaExamples: ['2019-12-01T20:00:00Z'],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the Incident Type was last modified.',
      jsonSchemaExamples: ['2019-12-01T21:02:00Z'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
      readOnly: false,
    }),
  ),
}).annotate({ identifier: 'IncidentType' })

export type IncidentType = Schema.Schema.Type<typeof IncidentTypeSchema>

export const CustomFieldsEditableFieldOptionSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        data_type: Schema.Literal('string').annotate({
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
        value: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      }),
    ]),
  ),
  id: Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  type: Schema.Literal('field_option').annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the object was created at.', readOnly: true }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'CustomFieldsEditableFieldOption' })

export type CustomFieldsEditableFieldOption = Schema.Schema.Type<
  typeof CustomFieldsEditableFieldOptionSchema
>

export const IncidentTypeCustomFieldsSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Whether the custom field is enabled.',
    readOnly: true,
  }),
  id: Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  name: Schema.Unknown,
  type: Schema.Literal('field').annotate({ readOnly: true }),
  self: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ description: 'The API show URL at which the object is accessible', readOnly: true }),
  description: Schema.optionalKey(Schema.Unknown),
  field_type: Schema.Unknown,
  data_type: Schema.Unknown,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the custom field was last updated.', readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the custom field was created at.', readOnly: true }),
  display_name: Schema.Unknown,
  default_value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
      ]),
    ),
  ),
  incident_type: Schema.String.annotate({
    description: 'The id of the incident type the custom field is associated with.',
    readOnly: true,
  }),
  summary: Schema.NullOr(Schema.String).annotate({
    description:
      'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
    readOnly: true,
  }),
  field_options: Schema.Array(CustomFieldsEditableFieldOptionSchema).annotate({
    description: 'The options for the custom field.',
  }),
}).annotate({ identifier: 'IncidentTypeCustomFields' })

export type IncidentTypeCustomFields = Schema.Schema.Type<typeof IncidentTypeCustomFieldsSchema>

export const IncidentTypeCustomFieldWithOptionsSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Whether the custom field is enabled.',
    readOnly: true,
  }),
  id: Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  name: Schema.Unknown,
  type: Schema.Literal('field').annotate({ readOnly: true }),
  self: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ description: 'The API show URL at which the object is accessible', readOnly: true }),
  description: Schema.optionalKey(Schema.Unknown),
  field_type: Schema.Unknown,
  data_type: Schema.Unknown,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time the object was created at.', readOnly: true }),
  display_name: Schema.Unknown,
  default_value: Schema.optionalKey(Schema.Unknown),
  incident_type: Schema.String.annotate({
    description: 'The id of the incident type the custom field is associated with.',
    readOnly: true,
  }),
  summary: Schema.NullOr(Schema.String).annotate({
    description:
      'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
    readOnly: true,
  }),
  field_options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Literal('field_option')),
        updated_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date/time the field option was last updated.',
            readOnly: true,
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date/time the field option was created at.',
            readOnly: true,
          }),
        ),
        data: Schema.optionalKey(
          Schema.Struct({
            value: Schema.optionalKey(Schema.String),
            data_type: Schema.optionalKey(Schema.Literal('string')),
          }),
        ),
      }),
    ).annotate({
      description:
        'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
    }),
  ),
}).annotate({ identifier: 'IncidentTypeCustomFieldWithOptions' })

export type IncidentTypeCustomFieldWithOptions = Schema.Schema.Type<
  typeof IncidentTypeCustomFieldWithOptionsSchema
>

export const IncidentTypeReferenceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Incident Type.' }),
  ),
}).annotate({ identifier: 'IncidentTypeReference' })

export type IncidentTypeReference = Schema.Schema.Type<typeof IncidentTypeReferenceSchema>

export const EscalationPolicyReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('escalation_policy_reference')),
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
})().annotate({ identifier: 'EscalationPolicyReference' })

export type EscalationPolicyReference = Schema.Schema.Type<typeof EscalationPolicyReferenceSchema>

export const TimeBasedAlertGroupingConfigurationSchema = Schema.Struct({
  timeout: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1440),
    ).annotate({
      description:
        'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
    }),
  ),
})
  .annotate({ description: 'The configuration for Time Based Alert Grouping' })
  .annotate({ identifier: 'TimeBasedAlertGroupingConfiguration' })

export type TimeBasedAlertGroupingConfiguration = Schema.Schema.Type<
  typeof TimeBasedAlertGroupingConfigurationSchema
>

export const ContentBasedAlertGroupingConfigurationSchema = Schema.Struct({
  aggregate: Schema.optionalKey(
    Schema.Literal('all, any').annotate({
      description:
        'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
    }),
  ),
  time_window: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(86400),
    ).annotate({
      description:
        'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
    }),
  ),
  recommended_time_window: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The configuration for Content Based Alert Grouping' })
  .annotate({ identifier: 'ContentBasedAlertGroupingConfiguration' })

export type ContentBasedAlertGroupingConfiguration = Schema.Schema.Type<
  typeof ContentBasedAlertGroupingConfigurationSchema
>

export const AlertGroupingParametersSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['time', 'intelligent', 'content_based'])),
  ),
  config: Schema.optionalKey(
    Schema.Union([
      FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
      TimeBasedAlertGroupingConfigurationSchema,
      ContentBasedAlertGroupingConfigurationSchema,
    ]),
  ),
})
  .annotate({
    description:
      'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'AlertGroupingParameters' })

export type AlertGroupingParameters = Schema.Schema.Type<typeof AlertGroupingParametersSchema>

export const ServiceSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('service')
          .pipe(Schema.withDecodingDefault(Effect.succeed('service')))
          .annotate({ description: 'The type of object being created.' }),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the service.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The user-provided description of the service.' }),
        ),
        auto_resolve_timeout: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(14400)))
          .annotate({
            description:
              'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          }),
        acknowledgement_timeout: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1800)))
          .annotate({
            description:
              'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          }),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date/time when this service was created',
            readOnly: true,
          }),
        ),
        status: Schema.Literals(['active', 'warning', 'critical', 'maintenance', 'disabled'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
          .annotate({
            description:
              'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
          }),
        last_incident_timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date/time when the most recent incident was created for this service.',
            readOnly: true,
          }),
        ),
        escalation_policy: EscalationPolicyReferenceSchema,
        response_play: Schema.optionalKey(
          Schema.Unknown.annotate({
            description: 'Response plays associated with this service.',
            jsonSchemaDeprecated: true,
          }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(TeamReferenceSchema).annotate({
            description: 'The set of teams associated with this service.',
            readOnly: true,
          }),
        ),
        integrations: Schema.optionalKey(
          Schema.Array(IntegrationReferenceSchema).annotate({
            description:
              'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
            readOnly: true,
          }),
        ),
        incident_urgency_rule: Schema.optionalKey(IncidentUrgencyRuleSchema),
        support_hours: Schema.optionalKey(SupportHoursSchema),
        scheduled_actions: Schema.optionalKey(
          Schema.Array(ScheduledActionSchema).annotate({
            description: 'An array containing scheduled actions for the service.',
          }),
        ),
        addons: Schema.optionalKey(
          Schema.Array(AddonReferenceSchema).annotate({
            description: 'The array of Add-ons associated with this service.',
            readOnly: true,
          }),
        ),
        alert_creation: Schema.Literals(['create_incidents', 'create_alerts_and_incidents'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('create_alerts_and_incidents')))
          .annotate({
            description:
              'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
            jsonSchemaDeprecated: true,
          }),
        alert_grouping_parameters: Schema.optionalKey(
          Schema.Union([
            AlertGroupingParametersSchema,
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'id of the related alert grouping setting',
                  readOnly: true,
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'type of reference eg. alert_grouping_setting_reference',
                  readOnly: true,
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'an explanation of this reference',
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'link to api endpoint for this setting',
                  readOnly: true,
                }),
              ),
              html_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'link to the ui page to edit the setting',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
              jsonSchemaDeprecated: true,
            }),
          ]).annotate({ description: 'Alert Grouping Parameters', jsonSchemaDeprecated: true }),
        ),
        alert_grouping: Schema.optionalKey(
          Schema.Literals(['time', 'intelligent']).annotate({
            description:
              'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            jsonSchemaDeprecated: true,
          }),
        ),
        alert_grouping_timeout: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            jsonSchemaDeprecated: true,
          }),
        ),
        auto_pause_notifications_parameters: Schema.optionalKey(
          AutoPauseNotificationsParametersSchema,
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'PSI2I2O',
            summary: 'string',
            type: 'service',
            self: 'string',
            html_url: 'string',
            name: 'My Web App',
            description: 'My cool web application that does things.',
            auto_resolve_timeout: 14400,
            acknowledgement_timeout: 600,
            status: 'active',
            escalation_policy: { id: 'PWIP6CQ', type: 'escalation_policy_reference' },
            incident_urgency_rule: {
              type: 'use_support_hours',
              during_support_hours: { type: 'constant', urgency: 'high' },
              outside_support_hours: { type: 'constant', urgency: 'low' },
            },
            support_hours: {
              type: 'fixed_time_per_day',
              time_zone: 'America/Lima',
              start_time: '09:00:00',
              end_time: '17:00:00',
              days_of_week: [1, 2, 3, 4, 5],
            },
            scheduled_actions: [
              {
                type: 'urgency_change',
                at: { type: 'named_time', name: 'support_hours_start' },
                to_urgency: 'high',
              },
            ],
            alert_creation: 'create_alerts_and_incidents',
            auto_pause_notifications_parameters: { enabled: true, timeout: 300 },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Service' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const AssignmentSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time at which the assignment was created.' }),
  assignee: Schema.Union([UserReferenceSchema, UserSchema]),
}).annotate({ identifier: 'Assignment' })

export type Assignment = Schema.Schema.Type<typeof AssignmentSchema>

export const AlertCountSchema = Schema.Struct({
  triggered: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of triggered alerts grouped into this incident',
    }),
  ),
  resolved: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of resolved alerts grouped into this incident',
    }),
  ),
  all: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total count of alerts grouped into this incident',
    }),
  ),
}).annotate({ identifier: 'AlertCount' })

export type AlertCount = Schema.Schema.Type<typeof AlertCountSchema>

export const EscalationTargetReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'user',
        'schedule',
        'user_reference',
        'schedule_reference',
        'schedule_v3_reference',
      ]),
    ),
  }).annotate({
    description:
      'The escalation target is the entity that will be assigned an incident upon escalation.',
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
})().annotate({ identifier: 'EscalationTargetReference' })

export type EscalationTargetReference = Schema.Schema.Type<typeof EscalationTargetReferenceSchema>

export const EscalationRuleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  escalation_delay_in_minutes: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of minutes before an unacknowledged incident escalates away from this rule.',
  }),
  targets: Schema.Array(EscalationTargetReferenceSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({
      description: 'The targets an incident should be assigned to upon reaching this rule.',
    }),
  escalation_rule_assignment_strategy: Schema.optionalKey(
    Schema.Literals(['round_robin', 'assign_to_everyone']).annotate({
      description: 'The strategy used to assign the escalation rule to an incident.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        escalation_delay_in_minutes: 30,
        targets: [
          { id: 'PAM4FGS', type: 'user_reference' },
          { id: 'PI7DH85', type: 'schedule_reference' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'EscalationRule' })

export type EscalationRule = Schema.Schema.Type<typeof EscalationRuleSchema>

export const EscalationPolicySchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('escalation_policy')
          .pipe(Schema.withDecodingDefault(Effect.succeed('escalation_policy')))
          .annotate({ description: 'The type of object being created.' }),
        name: Schema.String.annotate({ description: 'The name of the escalation policy.' }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Escalation policy description.' }),
        ),
        num_loops: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description:
              'The number of times the escalation policy will repeat after reaching the end of its escalation.',
          }),
        on_call_handoff_notifications: Schema.optionalKey(
          Schema.Literals(['if_has_services', 'always']).annotate({
            description:
              'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
          }),
        ),
        escalation_rules: Schema.Array(EscalationRuleSchema),
        services: Schema.optionalKey(
          Schema.Array(ServiceReferenceSchema).annotate({ readOnly: true }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(TeamReferenceSchema).annotate({
            description:
              'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'PQIL2IX',
            type: 'escalation_policy',
            name: 'Engineering Escalation Policy',
            escalation_rules: [
              {
                escalation_delay_in_minutes: 30,
                targets: [{ id: 'PEYSGVF', type: 'user_reference' }],
                escalation_rule_assignment_strategy: [{ type: 'round_robin' }],
              },
            ],
            services: [{ id: 'PIJ90N7', type: 'service_reference' }],
            num_loops: 2,
            on_call_handoff_notifications: 'if_has_services',
            teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
            description: 'Here is the ep for the engineering team.',
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'EscalationPolicy' })

export type EscalationPolicy = Schema.Schema.Type<typeof EscalationPolicySchema>

export const AcknowledgerReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literals(['user_reference', 'service_reference'])),
  }).annotate({
    description:
      'The acknowledger represents the entity that made the acknowledgement for an incident.',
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
})().annotate({ identifier: 'AcknowledgerReference' })

export type AcknowledgerReference = Schema.Schema.Type<typeof AcknowledgerReferenceSchema>

export const AcknowledgementSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time at which the acknowledgement was created.' }),
  acknowledger: Schema.Union([AcknowledgerReferenceSchema, UserSchema, ServiceSchema]),
}).annotate({ identifier: 'Acknowledgement' })

export type Acknowledgement = Schema.Schema.Type<typeof AcknowledgementSchema>

export const PrioritySchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The user-provided short name of the priority.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The user-provided description of the priority.' }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'Priority' })

export type Priority = Schema.Schema.Type<typeof PrioritySchema>

export const ResolveReasonSchema = Schema.Struct({
  type: Schema.Literal('merge_resolve_reason')
    .pipe(Schema.withDecodingDefault(Effect.succeed('merge_resolve_reason')))
    .annotate({
      description:
        'The reason the incident was resolved. The only reason currently supported is merge.',
    }),
  incident: Schema.optionalKey(IncidentReferenceSchema),
}).annotate({ identifier: 'ResolveReason' })

export type ResolveReason = Schema.Schema.Type<typeof ResolveReasonSchema>

export const ConferenceBridgeSchema = Schema.Struct({
  conference_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
    }),
  ),
  conference_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
    }),
  ),
}).annotate({ identifier: 'ConferenceBridge' })

export type ConferenceBridge = Schema.Schema.Type<typeof ConferenceBridgeSchema>

export const IncidentsRespondersReferenceSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['pending', 'joined', 'declined', 'user_cancelled']).annotate({
      description: 'The status of the responder being added to the incident',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  user: Schema.optionalKey(UserReferenceSchema),
  incident: Schema.optionalKey(IncidentReferenceSchema),
  updated_at: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message sent with the responder request' }),
  ),
  requester: Schema.optionalKey(UserReferenceSchema),
  requested_at: Schema.optionalKey(Schema.String),
  escalation_policy_requests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Names of escalation policies that this responder was requested through, if applicable',
    }),
  ),
}).annotate({ identifier: 'IncidentsRespondersReference' })

export type IncidentsRespondersReference = Schema.Schema.Type<
  typeof IncidentsRespondersReferenceSchema
>

export const ResponderRequestTargetReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of target (either a user or an escalation policy)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the user or escalation policy' }),
  ),
  summary: Schema.optionalKey(Schema.String),
  incident_responders: Schema.optionalKey(
    Schema.Array(IncidentsRespondersReferenceSchema).annotate({
      description: 'An array of responders associated with the specified incident',
    }),
  ),
}).annotate({ identifier: 'ResponderRequestTargetReference' })

export type ResponderRequestTargetReference = Schema.Schema.Type<
  typeof ResponderRequestTargetReferenceSchema
>

export const ResponderRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the responder request' }),
  ),
  incident: Schema.optionalKey(IncidentReferenceSchema),
  requester: Schema.optionalKey(UserReferenceSchema),
  requested_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the request was made' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message sent with the responder request' }),
  ),
  responder_request_targets: Schema.optionalKey(
    Schema.Array(ResponderRequestTargetReferenceSchema).annotate({
      description: 'The array of targets the responder request is being sent to',
    }),
  ),
}).annotate({ identifier: 'ResponderRequest' })

export type ResponderRequest = Schema.Schema.Type<typeof ResponderRequestSchema>

export const IncidentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    details: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Additional incident details.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
  .annotate({ identifier: 'IncidentBody' })

export type IncidentBody = Schema.Schema.Type<typeof IncidentBodySchema>

export const IncidentSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        incident_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of the incident. This is unique across your account.',
            readOnly: true,
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            readOnly: false,
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The time the incident was first triggered.',
            jsonSchemaExamples: ['2019-12-01T20:00:00Z'],
            readOnly: true,
          }),
        ),
        updated_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The time the incident was last modified.',
            jsonSchemaExamples: ['2019-12-01T21:02:00Z'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['triggered', 'acknowledged', 'resolved']).annotate({
            description: 'The current status of the incident.',
          }),
        ),
        incident_key: Schema.optionalKey(
          Schema.String.annotate({
            description: "The incident's de-duplication key.",
            readOnly: true,
          }),
        ),
        service: Schema.optionalKey(
          Schema.Union([ServiceReferenceSchema, ServiceSchema]).annotate({
            description:
              'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
          }),
        ),
        assignments: Schema.optionalKey(
          Schema.Array(AssignmentSchema).annotate({
            description:
              'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
          }),
        ),
        assigned_via: Schema.optionalKey(
          Schema.Literals(['escalation_policy', 'direct_assignment']).annotate({
            description:
              'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
            readOnly: true,
          }),
        ),
        last_status_change_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
            jsonSchemaExamples: ['2019-12-01T21:01:00Z'],
            readOnly: true,
          }),
        ),
        resolved_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The time the incident became "resolved" or `null` if the incident is not resolved.',
            jsonSchemaExamples: ['2019-12-01T21:01:00Z'],
          }),
        ),
        first_trigger_log_entry: Schema.optionalKey(
          Schema.Union([LogEntryReferenceSchema, TriggerLogEntrySchema]).annotate({
            description:
              'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
          }),
        ),
        alert_counts: Schema.optionalKey(AlertCountSchema),
        is_mergeable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
            readOnly: true,
          }),
        ),
        incident_type: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the Incident Type.' }),
            ),
          }).annotate({ description: 'The incident type of the incident.' }),
        ),
        escalation_policy: Schema.optionalKey(
          Schema.Union([EscalationPolicyReferenceSchema, EscalationPolicySchema]).annotate({
            description:
              'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
          }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(Schema.Union([TeamReferenceSchema, TeamSchema])).annotate({
            description:
              'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
          }),
        ),
        pending_actions: Schema.optionalKey(
          Schema.Array(IncidentActionSchema).annotate({
            description:
              'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
            readOnly: true,
          }),
        ),
        acknowledgements: Schema.optionalKey(
          Schema.Array(AcknowledgementSchema).annotate({
            description:
              'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
          }),
        ),
        alert_grouping: Schema.optionalKey(
          Schema.Struct({
            grouping_type: Schema.optionalKey(Schema.Literals(['basic', 'advanced', 'rules'])),
            started_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            ended_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            alert_grouping_active: Schema.optionalKey(Schema.Boolean),
          }).annotate({
            description:
              'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
          }),
        ),
        last_status_change_by: Schema.optionalKey(
          Schema.Union([AgentReferenceSchema, UserSchema, ServiceSchema]).annotate({
            description:
              'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
          }),
        ),
        priority: Schema.optionalKey(PrioritySchema),
        resolve_reason: Schema.optionalKey(ResolveReasonSchema),
        conference_bridge: Schema.optionalKey(
          ConferenceBridgeSchema.annotate({
            description:
              'The conference bridge information attached to the incident. Only returned if the `include[]=conference_bridge` query parameter is provided.',
          }),
        ),
        incidents_responders: Schema.optionalKey(
          Schema.Array(IncidentsRespondersReferenceSchema).annotate({
            description:
              'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
            readOnly: true,
          }),
        ),
        responder_requests: Schema.optionalKey(
          Schema.Array(ResponderRequestSchema).annotate({
            description:
              'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
            readOnly: true,
          }),
        ),
        urgency: Schema.optionalKey(
          Schema.Literals(['high', 'low']).annotate({
            description: 'The current urgency of the incident.',
          }),
        ),
        body: Schema.optionalKey(
          IncidentBodySchema.annotate({
            description:
              'The additional incident body details. Only returned if the `include[]=body` query parameter is provided.',
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'Incident' })

export type Incident = Schema.Schema.Type<typeof IncidentSchema>

export const ExtensionReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('extension_reference')) })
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
})().annotate({ identifier: 'ExtensionReference' })

export type ExtensionReference = Schema.Schema.Type<typeof ExtensionReferenceSchema>

export const ExtensionSchemaReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('extension_schema_reference')),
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
})().annotate({ identifier: 'ExtensionSchemaReference' })

export type ExtensionSchemaReference = Schema.Schema.Type<typeof ExtensionSchemaReferenceSchema>

export const ExtensionSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name of the extension.' }),
        type: Schema.Literal('extension')
          .pipe(Schema.withDecodingDefault(Effect.succeed('extension')))
          .annotate({ description: 'The type of object being created.' }),
        endpoint_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The url of the extension.',
          }),
        ),
        extension_objects: Schema.Array(ServiceReferenceSchema).annotate({
          description: 'The objects for which the extension applies',
        }),
        extension_schema: ExtensionSchemaReferenceSchema,
        temporarily_disabled: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
          readOnly: true,
        }),
        config: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The object that contains extension configuration values depending on the extension schema specification.',
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'PJU23I3',
            endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
            name: 'My Webhook',
            summary: 'My Webhook',
            type: 'extension',
            extension_schema: { id: 'PJFWPEP', type: 'extension_schema_reference' },
            extension_objects: [{ id: 'PIJ90N7', type: 'service_reference' }],
            config: { anykey: 'anyvalue' },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Extension' })

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const ServiceCustomFieldsFieldOptionReadModelSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.Unknown),
  data: Schema.optionalKey(
    Schema.Struct({
      data_type: Schema.optionalKey(
        Schema.Literal('string').annotate({
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(Schema.Unknown),
  type: Schema.optionalKey(Schema.Literal('field_option')),
  updated_at: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'ServiceCustomFieldsFieldOptionReadModel' })

export type ServiceCustomFieldsFieldOptionReadModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldOptionReadModelSchema
>

export const ServiceCustomFieldsFieldReadModelSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was created at.' }),
  ),
  data_type: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.optionalKey(Schema.Unknown),
  enabled: Schema.optionalKey(Schema.Unknown),
  field_options: Schema.optionalKey(
    Schema.Array(ServiceCustomFieldsFieldOptionReadModelSchema).annotate({
      description:
        'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
    }),
  ),
  field_type: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the resource.' })),
  name: Schema.optionalKey(Schema.Unknown),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(Schema.Literal('field').annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was updated at.' }),
  ),
})
  .annotate({ description: 'Details of the custom field.' })
  .annotate({ identifier: 'ServiceCustomFieldsFieldReadModel' })

export type ServiceCustomFieldsFieldReadModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldReadModelSchema
>

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = Schema.Struct({
  data: Schema.Struct({
    data_type: Schema.Literal('string').annotate({
      description:
        "The kind of data represented by this option. Must match the Field's `data_type`.",
    }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The value of the field option. Must be unique within the field.' }),
  }).annotate({ description: 'The data content of the field option.' }),
})
  .annotate({
    description:
      'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
  })
  .annotate({ identifier: 'ServiceCustomFieldsFieldOptionUpdateModel' })

export type ServiceCustomFieldsFieldOptionUpdateModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldOptionUpdateModelSchema
>

export const ServiceCustomFieldsFieldCreateModelSchema = Schema.Struct({
  data_type: Schema.Unknown,
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.Unknown,
  enabled: Schema.optionalKey(Schema.Unknown),
  field_options: Schema.optionalKey(Schema.Array(ServiceCustomFieldsFieldOptionUpdateModelSchema)),
  field_type: Schema.Unknown,
  name: Schema.Unknown,
})
  .annotate({ description: 'Details of the custom field to be created.' })
  .annotate({ identifier: 'ServiceCustomFieldsFieldCreateModel' })

export type ServiceCustomFieldsFieldCreateModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldCreateModelSchema
>

export const ServiceCustomFieldsFieldUpdateModelSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.optionalKey(Schema.Unknown),
  enabled: Schema.optionalKey(Schema.Unknown),
  field_options: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ServiceCustomFieldsFieldOptionUpdateModelSchema
        const M1 = Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the field option. How this field is used determines the behavior:\n  - When included with a valid `id`: Updates the corresponding existing field option\n  - When omitted or null: Creates a new field option\n',
            }),
          ),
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
      })(),
    ).annotate({
      description:
        "List of field options to update, insert or delete. This field supports several behaviors:\n  - Empty array: Deletes all field options\n  - Omitting the `field_options` array entirely: Preserves all existing options\n  - Not listing an existing option: Deletes that option (unless it's the current default value)\n",
    }),
  ),
})
  .annotate({ description: 'Details of the custom field to be updated.' })
  .annotate({ identifier: 'ServiceCustomFieldsFieldUpdateModel' })

export type ServiceCustomFieldsFieldUpdateModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldUpdateModelSchema
>

export const ServiceCustomFieldsFieldValueReadModelSchema = Schema.Struct({
  data_type: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.optionalKey(Schema.Unknown),
  field_type: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(Schema.Unknown),
  name: Schema.optionalKey(Schema.Unknown),
  type: Schema.optionalKey(
    Schema.Literal('field_value').annotate({
      description: 'Determines the type of the reference.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
    ]),
  ),
}).annotate({ identifier: 'ServiceCustomFieldsFieldValueReadModel' })

export type ServiceCustomFieldsFieldValueReadModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldValueReadModelSchema
>

export const ServiceCustomFieldsFieldValueUpdateModelSchema = Schema.Union([
  Schema.Struct({
    id: Schema.Unknown,
    value: Schema.Union([
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
    ]),
  }),
  Schema.Struct({
    name: Schema.Unknown,
    value: Schema.Union([
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
    ]),
  }),
])
  .annotate({
    description:
      'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
  })
  .annotate({ identifier: 'ServiceCustomFieldsFieldValueUpdateModel' })

export type ServiceCustomFieldsFieldValueUpdateModel = Schema.Schema.Type<
  typeof ServiceCustomFieldsFieldValueUpdateModelSchema
>

export const PriorityReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('priority_reference')) })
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
})().annotate({ identifier: 'PriorityReference' })

export type PriorityReference = Schema.Schema.Type<typeof PriorityReferenceSchema>

export const VendorReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('vendor_reference')) })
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
})().annotate({ identifier: 'VendorReference' })

export type VendorReference = Schema.Schema.Type<typeof VendorReferenceSchema>

type MatchPredicateType = {
  type: 'all' | 'any' | 'not' | 'contains' | 'exactly' | 'regex'
  matcher?: string
  part: 'body' | 'subject' | 'from_addresses'
  children: readonly MatchPredicateType[]
}

export const MatchPredicateSchema: Schema.Codec<MatchPredicateType, unknown> = Schema.Struct({
  type: Schema.Literals(['all', 'any', 'not', 'contains', 'exactly', 'regex']),
  matcher: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Required if the type is `contains`, `exactly` or `regex`.' }),
  ),
  part: Schema.Literals(['body', 'subject', 'from_addresses']).annotate({
    description:
      'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
  }),
  children: Schema.Array(Schema.suspend(() => MatchPredicateSchema)).annotate({
    description:
      'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
  }),
}).annotate({ identifier: 'MatchPredicate' })

export type MatchPredicate = Schema.Schema.Type<typeof MatchPredicateSchema>

export const EmailParserSchema = Schema.Struct({
  action: Schema.Literals(['trigger', 'resolve']),
  match_predicate: MatchPredicateSchema,
  value_extractors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.Literals(['entire', 'regex', 'between']),
        part: Schema.Literals(['body', 'subject', 'from_addresses']),
        value_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
        }),
        regex: Schema.optionalKey(Schema.String),
        starts_after: Schema.optionalKey(Schema.String),
        ends_with: Schema.optionalKey(Schema.String),
      }),
    )
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description:
          'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
      }),
  ),
}).annotate({ identifier: 'EmailParser' })

export type EmailParser = Schema.Schema.Type<typeof EmailParserSchema>

export const IntegrationSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals([
            'aws_cloudwatch_inbound_integration',
            'cloudkick_inbound_integration',
            'event_transformer_api_inbound_integration',
            'generic_email_inbound_integration',
            'generic_events_api_inbound_integration',
            'keynote_inbound_integration',
            'nagios_inbound_integration',
            'pingdom_inbound_integration',
            'sql_monitor_inbound_integration',
            'events_api_v2_inbound_integration',
          ]),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of this integration.' }),
        ),
        service: Schema.optionalKey(ServiceReferenceSchema),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date/time when this integration was created.',
            readOnly: true,
          }),
        ),
        vendor: Schema.optionalKey(VendorReferenceSchema),
        integration_email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
          }),
        ),
        email_incident_creation: Schema.optionalKey(
          Schema.Literals([
            'on_new_email',
            'on_new_email_subject',
            'only_if_no_open_incidents',
            'use_rules',
          ]).annotate({ description: 'Specify for generic_email_inbound_integration' }),
        ),
        email_filter_mode: Schema.optionalKey(
          Schema.Literals(['all-email', 'or-rules-email', 'and-rules-email']).annotate({
            description:
              'Specify for generic_email_inbound_integration. May override email_incident_creation',
          }),
        ),
        email_parsers: Schema.optionalKey(
          Schema.Array(EmailParserSchema)
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'Specify for generic_email_inbound_integration.' }),
        ),
        email_parsing_fallback: Schema.optionalKey(
          Schema.Literals(['open_new_incident', 'discard']).annotate({
            description: 'Specify for generic_email_inbound_integration.',
          }),
        ),
        email_filters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              subject_mode: Schema.Literals(['match', 'no-match', 'always']),
              subject_regex: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Specify if subject_mode is set to match or no-match',
                }),
              ),
              body_mode: Schema.Literals(['match', 'no-match', 'always']),
              body_regex: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Specify if body_mode is set to match or no-match',
                }),
              ),
              from_email_mode: Schema.Literals(['match', 'no-match', 'always']),
              from_email_regex: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Specify if from_email_mode is set to match or no-match',
                }),
              ),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'Specify for generic_email_inbound_integration.' }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'Integration' })

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const MaintenanceWindowReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('maintenance_window_reference')),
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
})().annotate({ identifier: 'MaintenanceWindowReference' })

export type MaintenanceWindowReference = Schema.Schema.Type<typeof MaintenanceWindowReferenceSchema>

export const MaintenanceWindowSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('maintenance_window')
          .pipe(Schema.withDecodingDefault(Effect.succeed('maintenance_window')))
          .annotate({ description: 'The type of object being created.' }),
        sequence_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The order in which the maintenance window was created.',
            readOnly: true,
          }),
        ),
        start_time: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
        }),
        end_time: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description for this maintenance window.' }),
        ),
        created_by: Schema.optionalKey(UserReferenceSchema),
        services: Schema.Array(ServiceReferenceSchema),
        teams: Schema.optionalKey(Schema.Array(TeamReferenceSchema).annotate({ readOnly: true })),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'PIJ89JD',
            type: 'maintenance_window',
            start_time: '2015-11-09T20:00:00-05:00',
            end_time: '2015-11-09T22:00:00-05:00',
            description: 'Immanentizing the eschaton',
            services: [{ id: 'PIJ90N7', type: 'service_reference' }],
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'MaintenanceWindow' })

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const ScheduleReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('schedule_reference')) })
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
})().annotate({ identifier: 'ScheduleReference' })

export type ScheduleReference = Schema.Schema.Type<typeof ScheduleReferenceSchema>

export const ScheduleLayerUserSchema = Schema.Struct({ user: UserReferenceSchema }).annotate({
  identifier: 'ScheduleLayerUser',
})

export type ScheduleLayerUser = Schema.Schema.Type<typeof ScheduleLayerUserSchema>

export const RestrictionSchema = Schema.Struct({
  type: Schema.Literals(['daily_restriction', 'weekly_restriction']).annotate({
    description: 'Specify the types of `restriction`.',
  }),
  duration_seconds: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The duration of the restriction in seconds.',
  }),
  start_time_of_day: Schema.String.annotate({ description: 'The start time in HH:mm:ss format.' }),
  start_day_of_week: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(7),
    ).annotate({
      description:
        'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
    }),
  ),
}).annotate({ identifier: 'Restriction' })

export type Restriction = Schema.Schema.Type<typeof RestrictionSchema>

export const ScheduleLayerEntrySchema = Schema.Struct({
  user: Schema.optionalKey(UserReferenceSchema),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of this entry.', readOnly: true }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end time of this entry. If null, the entry does not end.',
    readOnly: true,
  }),
}).annotate({ identifier: 'ScheduleLayerEntry' })

export type ScheduleLayerEntry = Schema.Schema.Type<typeof ScheduleLayerEntrySchema>

export const ScheduleLayerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of this layer.' }),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end time of this layer. If `null`, the layer does not end.' }),
  ),
  users: Schema.Array(ScheduleLayerUserSchema).annotate({
    description:
      'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
  }),
  restrictions: Schema.optionalKey(
    Schema.Array(RestrictionSchema).annotate({
      description:
        'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
    }),
  ),
  rotation_virtual_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The effective start time of the layer. This can be before the start time of the schedule.',
  }),
  rotation_turn_length_seconds: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The duration of each on-call shift in seconds.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the schedule layer.' }),
  ),
  rendered_schedule_entries: Schema.optionalKey(
    Schema.Array(ScheduleLayerEntrySchema).annotate({
      description:
        'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
      readOnly: true,
    }),
  ),
  rendered_coverage_percentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ScheduleLayer' })

export type ScheduleLayer = Schema.Schema.Type<typeof ScheduleLayerSchema>

export const SubScheduleSchema = Schema.Struct({
  name: Schema.Literals(['Final Schedule', 'Overrides']).annotate({
    description: 'The name of the subschedule',
    readOnly: true,
  }),
  rendered_schedule_entries: Schema.optionalKey(
    Schema.Array(ScheduleLayerEntrySchema).annotate({
      description:
        'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
      readOnly: true,
    }),
  ),
  rendered_coverage_percentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'SubSchedule' })

export type SubSchedule = Schema.Schema.Type<typeof SubScheduleSchema>

export const ScheduleSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.Literal('schedule')
          .pipe(Schema.withDecodingDefault(Effect.succeed('schedule')))
          .annotate({ description: 'The type of object being created.' }),
        schedule_layers: Schema.optionalKey(
          Schema.Array(ScheduleLayerSchema).annotate({ description: 'A list of schedule layers.' }),
        ),
        time_zone: Schema.String.annotate({ description: 'The time zone of the schedule.' }),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the schedule' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The description of the schedule' }),
        ),
        final_schedule: Schema.optionalKey(SubScheduleSchema),
        overrides_subschedule: Schema.optionalKey(SubScheduleSchema),
        escalation_policies: Schema.optionalKey(
          Schema.Array(EscalationPolicyReferenceSchema).annotate({
            description: 'An array of all of the escalation policies that uses this schedule.',
            readOnly: true,
          }),
        ),
        users: Schema.optionalKey(
          Schema.Array(UserReferenceSchema).annotate({
            description: 'An array of all of the users on the schedule.',
            readOnly: true,
          }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(TeamReferenceSchema).annotate({
            description: 'An array of all of the teams on the schedule.',
            readOnly: true,
          }),
        ),
        next_oncall_for_user: Schema.optionalKey(
          Schema.Struct({
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The start date for the User shift',
                readOnly: true,
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The end date for the User shift',
                readOnly: true,
              }),
            ),
            user: Schema.optionalKey(ReferenceSchema),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            name: 'Daily Engineering Rotation',
            type: 'schedule',
            time_zone: 'America/New_York',
            description: 'Rotation schedule for engineering',
            schedule_layers: [
              {
                name: 'Night Shift',
                start: '2015-11-06T20:00:00-05:00',
                end: '2016-11-06T20:00:00-05:00',
                rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                rotation_turn_length_seconds: 86400,
                users: [{ user: { id: 'PXPGF42', type: 'user_reference' } }],
                restrictions: [
                  {
                    type: 'daily_restriction',
                    start_time_of_day: '08:00:00',
                    duration_seconds: 32400,
                  },
                ],
              },
            ],
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Schedule' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const SREMemorySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for this memory.',
        readOnly: true,
      }),
    ),
    content: Schema.String.annotate({ description: 'The content of the SRE memory.' }),
    attributes: Schema.optionalKey(
      Schema.Struct({
        account_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the account this memory is associated with.',
          }),
        ),
        service_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the service this memory is associated with.',
          }),
        ),
        incident_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the incident this memory is associated with.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([
            'runbook',
            'service_profile',
            'incident_playbook',
            'incident_summary',
          ]).annotate({ description: 'The type of memory.' }),
        ),
      }).annotate({ description: 'Additional attributes associated with this memory.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the memory was created.', readOnly: true }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the memory was last updated.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
  .annotate({
    jsonSchemaExamples: [
      {
        attributes: {
          incident_id: 'PX9LMN2',
          service_id: 'PJYY37U',
          memory_type: 'incident_summary',
        },
        content:
          'Restarting the cache service resolved timeout errors on the payment service during the 2026-02-24 incident',
        created_at: '2026-02-24T17:15:42.123Z',
        id: 'PM4QR2T',
        type: 'sre_memory',
        updated_at: '2026-02-24T17:15:42.123Z',
      },
    ],
  })
  .annotate({ identifier: 'SREMemory' })

export type SREMemory = Schema.Schema.Type<typeof SREMemorySchema>

export const StandardInclusionExclusionSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('technical_service_reference')),
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StandardInclusionExclusion' })

export type StandardInclusionExclusion = Schema.Schema.Type<typeof StandardInclusionExclusionSchema>

export const StandardSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.Literal('technical_service')),
  exclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
  inclusions: Schema.optionalKey(Schema.Array(StandardInclusionExclusionSchema)),
}).annotate({ identifier: 'Standard' })

export type Standard = Schema.Schema.Type<typeof StandardSchema>

export const StatusDashboardSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  url_slug: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StatusDashboard' })

export type StatusDashboard = Schema.Schema.Type<typeof StatusDashboardSchema>

export const OverrideSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The start date and time for the override.' }),
        end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The end date and time for the override.' }),
        user: UserReferenceSchema,
      }).annotate({
        jsonSchemaExamples: [
          {
            start: '2012-07-01T00:00:00-04:00',
            end: '2012-07-02T00:00:00-04:00',
            user: { id: 'PEYSGVF', type: 'user_reference' },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Override' })

export type Override = Schema.Schema.Type<typeof OverrideSchema>

export const WeeklyRestrictionSchema = (() => {
  const M0 = RestrictionSchema
  const M1 = Schema.Struct({
    start_day_of_week: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(7),
    ).annotate({
      description:
        'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
    }),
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
})().annotate({ identifier: 'WeeklyRestriction' })

export type WeeklyRestriction = Schema.Schema.Type<typeof WeeklyRestrictionSchema>

export const PaginationSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Echoes offset pagination property.',
      readOnly: true,
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Echoes limit pagination property.',
      readOnly: true,
    }),
  ),
  more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are additional records to return',
      readOnly: true,
    }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The total number of records matching the given query.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const LiveListResponseSchema = Schema.Struct({
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Echoes limit pagination property.',
      readOnly: true,
    }),
  ),
  more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are additional records to return',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'LiveListResponse' })

export type LiveListResponse = Schema.Schema.Type<typeof LiveListResponseSchema>

export const V3ScheduleReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['PL5FQHC'] }),
  type: Schema.Literal('schedule_v3_reference'),
  summary: Schema.String.annotate({
    description: 'Schedule name',
    jsonSchemaExamples: ['Engineering On-Call'],
  }),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://api.pagerduty.com/v3/schedules/PL5FQHC'],
    }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://example.pagerduty.com/schedules/PL5FQHC'],
    }),
  ),
})
  .annotate({
    description:
      'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
  })
  .annotate({ identifier: 'V3ScheduleReference' })

export type V3ScheduleReference = Schema.Schema.Type<typeof V3ScheduleReferenceSchema>

export const OncallSchema = Schema.Struct({
  escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
  user: Schema.optionalKey(UserReferenceSchema),
  schedule: Schema.optionalKey(
    Schema.Union([ScheduleReferenceSchema, V3ScheduleReferenceSchema]).annotate({
      description:
        'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
    }),
  ),
  escalation_level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The escalation level for the on-call.',
      readOnly: true,
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start of the on-call. If `null`, the on-call is a permanent user on-call.',
      readOnly: true,
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end of the on-call. If `null`, the user does not go off-call.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        user: {
          id: 'PT23IWX',
          type: 'user_reference',
          summary: 'Tim Wright',
          self: 'https://api.pagerduty.com/users/PT23IWX',
          html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
        },
        schedule: {
          id: 'PI7DH85',
          type: 'schedule_reference',
          summary: 'Daily Engineering Rotation',
          self: 'https://api.pagerduty.com/schedules/PI7DH85',
          html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
        },
        escalation_policy: {
          id: 'PT20YPA',
          type: 'escalation_policy_reference',
          summary: 'Engineering Escalation Policy',
          self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
          html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
        },
        escalation_level: 2,
        start: '2015-03-06T15:28:51-05:00',
        end: '2015-03-07T15:28:51-05:00',
      },
    ],
  })
  .annotate({ identifier: 'Oncall' })

export type Oncall = Schema.Schema.Type<typeof OncallSchema>

export const VendorSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The short name of the vendor', readOnly: true }),
        ),
        website_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: "URL of the vendor's main website",
            readOnly: true,
          }),
        ),
        logo_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of a logo identifying the vendor',
            readOnly: true,
          }),
        ),
        thumbnail_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of a small thumbnail image identifying the vendor',
            readOnly: true,
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A short description of this vendor, and common use-cases of integrations for this vendor.',
            readOnly: true,
          }),
        ),
        integration_guide_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of an integration guide for this vendor',
            readOnly: true,
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            type: 'vendor',
            name: 'Amazon CloudWatch',
            website_url: 'https://aws.amazon.com/cloudwatch',
            logo_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_large.png',
            thumbnail_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_thumb.png',
            description:
              'Amazon Web Services CloudWatch provides monitoring for AWS cloud resources and customer-run applications. AWS can collect data, gain insight, and alert users to fix problems within applications and organizations. AWS CloudWatch gives system-wide visibility into resource utilization and notifications can be set for when any metrics cross a specified threshold.',
            integration_guide_url:
              'http://www.pagerduty.com/docs/guides/aws-cloudwatch-integration-guide/',
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Vendor' })

export type Vendor = Schema.Schema.Type<typeof VendorSchema>

export const ExtensionSchemaSchema = Schema.Struct({
  icon_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A small logo, 18-by-18 pixels.',
      readOnly: true,
    }),
  ),
  logo_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A large logo, 75 pixels high and no more than 300 pixels wide.',
      readOnly: true,
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human friendly display label', readOnly: true }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Machine friendly display label', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The long description for the Extension' }),
  ),
  guide_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "A link to the extension's support guide",
      readOnly: true,
    }),
  ),
  send_types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'trigger',
        'acknowledge',
        'resolve',
        'delegate',
        'escalate',
        'unacknowledge',
        'assign',
        'custom',
      ]),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'The types of PagerDuty incident events that will activate this Extension',
      }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that the webhook payload will be sent to for this Extension.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: 'PJFWPEP',
        type: 'extension_schema',
        summary: 'Generic Webhook',
        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
        html_url: 'null',
        description: 'Long description here',
        guide_url: 'https://developer.pagerduty.com',
        icon_url: 'https://extension.com/extension.png',
        key: 'generic_webhook',
        label: 'Generic Webhook',
        logo_url: 'https://extension.com/logo.png',
        send_types: [
          'trigger',
          'acknowledge',
          'resolve',
          'delegate',
          'escalate',
          'unacknowledge',
          'assign',
          'custom',
        ],
        url: 'https://developer.pagerduty.com/my_webhook_endpoint',
      },
    ],
  })
  .annotate({ identifier: 'ExtensionSchema' })

export type ExtensionSchema = Schema.Schema.Type<typeof ExtensionSchemaSchema>

export const AlertSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date/time the alert was first triggered.',
            readOnly: true,
          }),
        ),
        type: Schema.Literal('alert')
          .pipe(Schema.withDecodingDefault(Effect.succeed('alert')))
          .annotate({ description: 'The type of object being created.' }),
        status: Schema.optionalKey(
          Schema.Literals(['triggered', 'resolved']).annotate({
            description: 'The current status of the alert.',
          }),
        ),
        alert_key: Schema.optionalKey(
          Schema.String.annotate({
            description: "The alert's de-duplication key.",
            readOnly: true,
          }),
        ),
        service: Schema.optionalKey(ServiceReferenceSchema),
        first_trigger_log_entry: Schema.optionalKey(LogEntryReferenceSchema),
        incident: Schema.optionalKey(IncidentReferenceSchema),
        suppressed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
          {
            description:
              'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
            readOnly: true,
          },
        ),
        severity: Schema.optionalKey(
          Schema.Literals(['info', 'warning', 'error', 'critical']).annotate({
            description: 'The magnitude of the problem as reported by the monitoring tool.',
            readOnly: true,
          }),
        ),
        integration: Schema.optionalKey(IntegrationReferenceSchema),
        body: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('alert_body').annotate({ description: 'The type of the body.' }),
            ),
            contexts: Schema.optionalKey(
              Schema.Array(ContextSchema).annotate({
                description:
                  'Contexts to be included with the body such as links to graphs or images.',
                readOnly: true,
              }),
            ),
            details: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'A JSON object containing data describing the alert.',
            readOnly: true,
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            type: 'alert',
            status: 'resolved',
            incident: { id: 'PEYSGVF', type: 'incident_reference' },
            body: {
              type: 'alert_body',
              contexts: [{ type: 'link' }],
              details: { customKey: 'Server is on fire!', customKey2: 'Other stuff!' },
            },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'Alert' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('alert_reference')) })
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
})().annotate({ identifier: 'AlertReference' })

export type AlertReference = Schema.Schema.Type<typeof AlertReferenceSchema>

export const AlertUpdateIncidentReferenceSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.optionalKey(Schema.Literal('incident_reference')),
}).annotate({ identifier: 'AlertUpdateIncidentReference' })

export type AlertUpdateIncidentReference = Schema.Schema.Type<
  typeof AlertUpdateIncidentReferenceSchema
>

export const AlertUpdateSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['resolved', 'triggered'])),
  incident: Schema.optionalKey(AlertUpdateIncidentReferenceSchema),
}).annotate({ identifier: 'AlertUpdate' })

export type AlertUpdate = Schema.Schema.Type<typeof AlertUpdateSchema>

export const IncidentPrivilegeSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.Literals([
      'admin',
      'manager',
      'observer',
      'owner',
      'read_only',
      'responder',
      'team_responder',
      'read_only_limited_user',
      'none',
    ]),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'create',
        'update',
        'destroy',
        'new',
        'edit',
        'crud',
        'delete',
        'manage',
        'add',
        'index',
        'read',
        'show',
        'manage_incidents',
        'manually_trigger_incident',
      ]),
    ),
  ),
}).annotate({ identifier: 'IncidentPrivilege' })

export type IncidentPrivilege = Schema.Schema.Type<typeof IncidentPrivilegeSchema>

export const IncidentWorkflowSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literal('incident_workflow')),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'A descriptive name for the Incident Workflow' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A description of what the Incident Workflow does',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp this Incident Workflow was created',
            readOnly: true,
          }),
        ),
        team: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('team_reference').annotate({
                description: 'Type of the referenced object',
                readOnly: true,
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Unique identifier for the resource',
                readOnly: true,
              }),
            ),
          }).annotate({
            description:
              'If specified then workflow edit permissions will be scoped to members of this team',
            readOnly: false,
          }),
        ),
        is_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description:
            "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
        }),
        steps: Schema.optionalKey(
          Schema.Array(
            Schema.Unknown.check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.Literal('step')),
                    name: Schema.String.annotate({
                      description: 'A descriptive name for the Step',
                    }),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of the action performed by the Step',
                        readOnly: true,
                      }),
                    ),
                    action_configuration: Schema.Struct({
                      action_id: Schema.String.annotate({
                        description: 'The identifier of the Action to execute',
                      }),
                      description: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Description of the Action',
                          readOnly: true,
                        }),
                      ),
                      inputs: Schema.Array(
                        Schema.Struct({
                          name: Schema.String.annotate({
                            description:
                              'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                          }),
                          parameter_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The data type of this Input',
                              readOnly: true,
                            }),
                          ),
                          value: Schema.String.annotate({
                            description: 'The configured value of the Input',
                          }),
                        }),
                      ).annotate({
                        description:
                          'An unordered list of standard inputs used to configure the Action to execute',
                      }),
                      inline_steps_inputs: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.String.annotate({
                              description:
                                'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                            }),
                            value: Schema.Struct({
                              steps: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Unknown.check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.Literal('step')),
                                          name: Schema.String.annotate({
                                            description: 'A descriptive name for the Step',
                                          }),
                                          action_configuration: Schema.Struct({
                                            action_id: Schema.String.annotate({
                                              description:
                                                'The identifier of the Action to execute',
                                            }),
                                            description: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description: 'Description of the Action',
                                                readOnly: true,
                                              }),
                                            ),
                                            inputs: Schema.Array(
                                              Schema.Struct({
                                                name: Schema.String.annotate({
                                                  description:
                                                    'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                                }),
                                                parameter_type: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description: 'The data type of this Input',
                                                    readOnly: true,
                                                  }),
                                                ),
                                                value: Schema.String.annotate({
                                                  description: 'The configured value of the Input',
                                                }),
                                              }),
                                            ).annotate({
                                              description:
                                                'An unordered list of standard inputs used to configure the Action to execute',
                                            }),
                                            outputs: Schema.optionalKey(
                                              Schema.Array(
                                                Schema.StructWithRest(
                                                  Schema.Struct({
                                                    name: Schema.String.annotate({
                                                      description:
                                                        'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                                      readOnly: true,
                                                    }),
                                                    reference_name: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'The reference name of the Output',
                                                        readOnly: true,
                                                      }),
                                                    ),
                                                    parameter_type: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'The data type produced by this Output',
                                                        readOnly: true,
                                                      }),
                                                    ),
                                                  }),
                                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                                ).check(
                                                  Schema.makeFilter((input) =>
                                                    ['value'].every((key) => key in input),
                                                  ),
                                                ),
                                              ).annotate({
                                                description:
                                                  'An unordered list of outputs this action produces',
                                                readOnly: true,
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'Configuration of automated action executed by this Step',
                                          }),
                                        }),
                                      )(input),
                                    ),
                                  ),
                                ),
                              ),
                            }).annotate({
                              description: 'The configured value of the Inline Steps Input',
                            }),
                          }),
                        ).annotate({
                          description:
                            'An unordered list of specialized inputs used to configure a workflow-within-a-workflow',
                        }),
                      ),
                      outputs: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              name: Schema.String.annotate({
                                description:
                                  'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                readOnly: true,
                              }),
                              reference_name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The reference name of the Output',
                                  readOnly: true,
                                }),
                              ),
                              parameter_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The data type produced by this Output',
                                  readOnly: true,
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) => ['value'].every((key) => key in input)),
                          ),
                        ).annotate({
                          description: 'An unordered list of outputs this action produces',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description: 'Configuration of automated action executed by this Step',
                    }),
                  }),
                )(input),
              ),
            ),
          ).annotate({
            description:
              'The ordered list of steps that execute sequentially as part of the workflow',
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'IncidentWorkflow' })

export type IncidentWorkflow = Schema.Schema.Type<typeof IncidentWorkflowSchema>

export const IncidentWorkflowActionSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literal('action')),
        domain_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The Verified Domain of the account that created the action',
          }),
        ),
        package_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The Package Name corresponding to the broad category of the Action',
          }),
        ),
        function_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The Function Name describing the specific functionality of the Action',
          }),
        ),
        version: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The version of the Action' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The descriptive name of the Action' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of the Action' }),
        ),
        action_type: Schema.optionalKey(
          Schema.Literals(['action', 'trigger']).annotate({ description: 'The type of Action' }),
        ),
        action_tier: Schema.optionalKey(
          Schema.Literals(['basic-action', 'standard-action', 'premium-action']).annotate({
            description: 'The tier of the Action',
          }),
        ),
        trigger_type: Schema.optionalKey(
          Schema.Literals(['polling', 'subscription', 'web']).annotate({
            description: 'The type of Trigger this Action is, if action_type is trigger',
          }),
        ),
        tags: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'A set of tags to apply to this action.',
          }),
        ),
        search_keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'A set of search keywords to apply to this action.',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.String.annotate({
            description: 'JSON-formatted string of metadata pertaining to the Action',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date-time at which this Action was created' }),
        ),
        created_by_user_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The obfuscated Id of the User who created this Action',
          }),
        ),
        inputs: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the Input' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Describes what the purpose of the Input' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals([
                  'text',
                  'password',
                  'integer',
                  'decimal',
                  'date',
                  'dateTime',
                  'boolean',
                  'singleChoice',
                  'multipleChoice',
                  'json',
                  'connection',
                  'trigger',
                ]).annotate({ description: 'The data type of this Input' }),
              ),
              default_value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Serialized form of the default value that the input will take',
                }),
              ),
              is_required: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether a value must be provided for this input',
                }),
              ),
              is_hidden: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true then this input will not be shown to users when configuring this action',
                }),
              ),
              advanced: Schema.optionalKey(Schema.Boolean),
              metadata: Schema.optionalKey(Schema.String),
              connection_type_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The configured value of the Input' }),
              ),
            }),
          ).annotate({ description: 'Inputs whose values used during Action execution' }),
        ),
        outputs: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the Output' }),
              ),
              description: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(
                Schema.Literals([
                  'text',
                  'password',
                  'integer',
                  'decimal',
                  'date',
                  'dateTime',
                  'boolean',
                  'singleChoice',
                  'multipleChoice',
                  'json',
                ]).annotate({ description: 'The data type produced by this Output' }),
              ),
            }),
          ).annotate({
            description: 'Outputs whose values set during Action execution',
            readOnly: true,
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'IncidentWorkflowAction' })

export type IncidentWorkflowAction = Schema.Schema.Type<typeof IncidentWorkflowActionSchema>

export const IncidentWorkflowInstanceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.optionalKey(
    Schema.Literal('incident_workflow_instance').annotate({
      description:
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      readOnly: true,
    }),
  ),
  incident: Schema.optionalKey(ReferenceSchema),
}).annotate({ identifier: 'IncidentWorkflowInstance' })

export type IncidentWorkflowInstance = Schema.Schema.Type<typeof IncidentWorkflowInstanceSchema>

export const IncidentWorkflowTriggerInstanceSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literal('incident_workflow_instance')),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A descriptive name for the Incident Workflow Instance',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A description of what the Incident Workflow does',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['completed', 'running', 'queued']).annotate({
            description: 'The current status of the Incident Workflow Instance',
          }),
        ),
        started_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp this Incident Workflow started',
            readOnly: true,
          }),
        ),
        ended_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The timestamp this Incident Workflow ended', readOnly: true }),
        ),
        workflow: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
            name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
            type: Schema.optionalKey(
              Schema.Literal('workflow_reference').annotate({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description: 'the API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
            html_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description: 'a URL at which the entity is uniquely displayed in the Web app',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'A reference to the Incident Workflow of which this is an instance',
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'IncidentWorkflowTriggerInstance' })

export type IncidentWorkflowTriggerInstance = Schema.Schema.Type<
  typeof IncidentWorkflowTriggerInstanceSchema
>

export const IncidentWorkflowActionInvocationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('action_invocation')),
  action_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reference to the Action that was invoked' }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(
      Schema.Unknown.check(
        Schema.makeFilter((input) =>
          Schema.is(Schema.Struct({ value: Schema.optionalKey(Schema.String) }))(input),
        ),
      ),
    ),
  ),
  outputs: Schema.optionalKey(
    Schema.Array(
      Schema.Unknown.check(
        Schema.makeFilter((input) =>
          Schema.is(Schema.Struct({ value: Schema.optionalKey(Schema.String) }))(input),
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'IncidentWorkflowActionInvocation' })

export type IncidentWorkflowActionInvocation = Schema.Schema.Type<
  typeof IncidentWorkflowActionInvocationSchema
>

export const IncidentWorkflowTriggerSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literal('workflow_trigger')),
        trigger_type_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Human readable name for the trigger type' }),
        ),
        trigger_type: Schema.optionalKey(
          Schema.Literals(['conditional', 'manual', 'incident_type']),
        ),
        condition: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          }),
        ),
        trigger_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        incident_types: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          }),
        ),
        workflow: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(
              Schema.Literal('workflow_reference').annotate({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A descriptive name for the Incident Workflow',
              }),
            ),
            self: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({ description: 'the API show URL at which the object is accessible' }),
            ),
            html_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description: 'a URL at which the entity is uniquely displayed in the Web app',
              }),
            ),
          }).annotate({ description: 'Workflow to start when this trigger is invoked' }),
        ),
        services: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              summary: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('service').annotate({
                  description:
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                }),
              ),
              self: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({ description: 'the API show URL at which the object is accessible' }),
              ),
              html_url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                }),
              ),
            }),
          ).annotate({
            description:
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
          }),
        ),
        is_subscribed_to_all_services: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates that the Trigger should be associated with All Services',
          }),
        ),
        permissions: Schema.optionalKey(
          Schema.Struct({
            restricted: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              }),
            ),
            team_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              }),
            ),
          }).annotate({
            description:
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
          }),
        ),
        is_disabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
            jsonSchemaDeprecated: true,
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'IncidentWorkflowTrigger' })

export type IncidentWorkflowTrigger = Schema.Schema.Type<typeof IncidentWorkflowTriggerSchema>

export const CidrEntrySchema = Schema.Struct({
  cidr: Schema.String.check(
    Schema.isPattern(
      /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\/([1-9]|[12]\d|3[0-2])$/,
    ),
  ).annotate({
    description:
      'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
    jsonSchemaExamples: ['192.168.1.0/24'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description:
        'An optional human-readable description for the entry. Limited to 64 characters.',
      jsonSchemaExamples: ['Office VPN'],
    }),
  ),
})
  .annotate({ description: 'A single CIDR entry within an IP allow list.' })
  .annotate({ identifier: 'CidrEntry' })

export type CidrEntry = Schema.Schema.Type<typeof CidrEntrySchema>

export const IpAllowListTargetSchema = Schema.Struct({
  type: Schema.Literal('surface').annotate({ description: 'The kind of target.' }),
  value: Schema.Literals(['web', 'mobile']).annotate({
    description: 'The surface to enforce the allow list on.',
  }),
})
  .annotate({
    description: 'A surface that the IP allow list is enforced on.',
    jsonSchemaExamples: [{ type: 'surface', value: 'web' }],
  })
  .annotate({ identifier: 'IpAllowListTarget' })

export type IpAllowListTarget = Schema.Schema.Type<typeof IpAllowListTargetSchema>

export const IpAllowListSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
      readOnly: true,
    }),
  ),
  type: Schema.Literal('ip_allow_list')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ip_allow_list')))
    .annotate({
      description: 'A string that determines the schema of the object.',
      readOnly: true,
    }),
  state: Schema.Literals(['enabled', 'disabled']).annotate({
    description:
      'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
  }),
  cidr_entries: Schema.Array(CidrEntrySchema)
    .check(Schema.isMaxLength(100))
    .annotate({
      description:
        'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
    }),
  targets: Schema.Array(IpAllowListTargetSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description:
        'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
    }),
})
  .annotate({
    description:
      "An IP allow list restricts access to a PagerDuty account's subdomain to a set\nof IPv4 CIDR ranges. Enforcement applies to the surfaces listed in\n`targets`.\n",
    jsonSchemaExamples: [
      {
        id: 'AGIS47HYOV6BDODBTMQKMPQPHU',
        type: 'ip_allow_list',
        state: 'enabled',
        cidr_entries: [
          { cidr: '192.168.1.0/24', description: 'Office VPN' },
          { cidr: '10.0.0.0/24', description: 'Data Center' },
        ],
        targets: [
          { type: 'surface', value: 'web' },
          { type: 'surface', value: 'mobile' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'IpAllowList' })

export type IpAllowList = Schema.Schema.Type<typeof IpAllowListSchema>

export const IpAllowListUpdateSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Unknown),
  state: Schema.optionalKey(Schema.Unknown),
  cidr_entries: Schema.optionalKey(Schema.Unknown),
  targets: Schema.optionalKey(Schema.Unknown),
})
  .annotate({
    description:
      'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
  })
  .annotate({ identifier: 'IpAllowListUpdate' })

export type IpAllowListUpdate = Schema.Schema.Type<typeof IpAllowListUpdateSchema>

export const StatusUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message of the status update.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date/time when this status update was created.' }),
  ),
  sender: Schema.optionalKey(UserReferenceSchema),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject of the custom html email status update. Present if included in request body.',
    }),
  ),
  html_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The html content of the custom html email status update. Present if included in request body.',
    }),
  ),
}).annotate({ identifier: 'StatusUpdate' })

export type StatusUpdate = Schema.Schema.Type<typeof StatusUpdateSchema>

export const WebhookObjectSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literals(['service', 'service_reference'])),
  }).annotate({ description: 'The webhook object (service) that the webhook belongs to.' })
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
})().annotate({ identifier: 'WebhookObject' })

export type WebhookObject = Schema.Schema.Type<typeof WebhookObjectSchema>

export const OutboundIntegrationReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('outbound_integration_reference')),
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
})().annotate({ identifier: 'OutboundIntegrationReference' })

export type OutboundIntegrationReference = Schema.Schema.Type<
  typeof OutboundIntegrationReferenceSchema
>

export const WebhookSchema = Schema.Struct({
  endpoint_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url endpoint the webhook payload is sent to.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the webhook.' })),
  webhook_object: Schema.optionalKey(WebhookObjectSchema),
  config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The object that contains webhook configuration values depending on the webhook type specification.',
    }),
  ),
  outbound_integration: Schema.optionalKey(OutboundIntegrationReferenceSchema),
})
  .annotate({
    description: 'Information about the configured webhook.',
    jsonSchemaExamples: [
      {
        id: 'PPGPXHO',
        type: 'webhook',
        summary: 'webhook',
        name: 'My Webhook',
        endpoint_url: 'https://example.com',
        webhook_object: { id: 'PNTDJ30', type: 'service_reference' },
        config: { anykey: 'anyvalue' },
        outbound_integration: { id: 'PJFWPEP', type: 'outbound_integration_reference' },
      },
    ],
    readOnly: true,
  })
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ActionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
      readOnly: true,
    }),
  ),
  triggered_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time when this message was was sent.', readOnly: true }),
  ),
  webhook: Schema.optionalKey(WebhookSchema),
})
  .annotate({
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  })
  .annotate({ identifier: 'Action' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const WebhookIncidentActionSchema = (() => {
  const M0 = ActionSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'incident.trigger',
        'incident.acknowledge',
        'incident.unacknowledge',
        'incident.resolve',
        'incident.assign',
        'incident.escalate',
        'incident.delegate',
        'incident.annotate',
      ]).annotate({
        description:
          'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
      }),
    ),
    incident: Schema.optionalKey(IncidentSchema),
    log_entries: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          AcknowledgeLogEntrySchema,
          AnnotateLogEntrySchema,
          AssignLogEntrySchema,
          DelegateLogEntrySchema,
          EscalateLogEntrySchema,
          ExhaustEscalationPathLogEntrySchema,
          NotifyLogEntrySchema,
          ReachAckLimitLogEntrySchema,
          ReachTriggerLimitLogEntrySchema,
          RepeatEscalationPathLogEntrySchema,
          ResolveLogEntrySchema,
          SnoozeLogEntrySchema,
          TriggerLogEntrySchema,
          UnacknowledgeLogEntrySchema,
          UrgencyChangeLogEntrySchema,
        ]),
      ).annotate({
        description:
          'Log Entries that correspond to the action this Webhook is reporting. Includes the channels.',
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      {
        id: 'bb4fcb00-6324-11e6-b9aa-22000affca53',
        type: 'incident.resolve',
        triggered_at: '2016-08-15T20:13:28Z',
        log_entries: [
          {
            id: 'R0FFIOTKIU30MN7XWR99SI0',
            type: 'resolve_log_entry',
            summary: 'Resolved by Earline Greenholt',
            self: 'https://api.pagerduty.com/log_entries/R0FFIOTKIU30MN7XWR99SI0',
            html_url: null,
            created_at: '2017-09-22T18:37:29+00:00',
            agent: {
              id: 'PLMUP47',
              type: 'user_reference',
              summary: 'Earline Greenholt',
              self: 'https://api.pagerduty.com/users/PXPGF42',
              html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
            },
            channel: {
              type: 'slack',
              user: { id: 'U60DQ6ZXY', name: 'alisdair' },
              team: { id: 'T029K7I8', domain: 'subdomain' },
              channel: { id: 'C6981DRAW', name: 'subdomain-ops' },
            },
            service: {
              id: 'PN49J75',
              type: 'service_reference',
              summary: 'Cool Service',
              self: 'https://api.pagerduty.com/services/PNTDJ30',
              html_url: 'https://subdomain.pagerduty.com/service-directory/PNTDJ30',
            },
            incident: {
              id: 'PVO5OB2',
              type: 'incident_reference',
              summary: 'The server is on fire.',
              self: 'https://api.pagerduty.com/incidents/PT4KHLK',
              html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
            },
            teams: [
              {
                id: 'PQ9K7I8',
                type: 'team_reference',
                summary: 'Engineering',
                self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
              },
            ],
          },
        ],
        webhook: {
          type: 'webhook',
          summary: 'webhook',
          self: 'https://api.pagerduty.com/webhooks/PPGPXHO',
          html_url: 'null',
          name: 'My Webhook',
          endpoint_url: 'https://example.com',
          webhook_object: {
            id: 'PNTDJ30',
            type: 'service_reference',
            summary: 'Cool Service',
            self: 'null',
            html_url: 'null',
          },
          config: { anykey: 'anyvalue' },
          outbound_integration: {
            id: 'PJFWPEP',
            type: 'outbound_integration_reference',
            summary: 'Generic Webhook V2',
            self: 'null',
            html_url: 'null',
          },
        },
        incident: {
          id: 'PT4KHLK',
          type: 'incident',
          summary: 'The server is on fire.',
          self: 'https://api.pagerduty.com/incidents/PT4KHLK',
          html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
          incident_number: 1234,
          created_at: '2015-10-06T21:30:42Z',
          status: 'resolved',
          pending_actions: [
            { type: 'unacknowledge', at: '2015-11-10T01:02:52Z' },
            { type: 'resolve', at: '2015-11-10T04:31:52Z' },
          ],
          incident_key: 'baf7cf21b1da41b4b0221008339ff357',
          service: {
            id: 'PIJ90N7',
            type: 'service_reference',
            summary: 'My Application Service',
            self: 'https://api.pagerduty.com/services/PIJ90N7',
            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
            name: 'My Application Service',
            description: 'null',
            auto_resolve_timeout: 14400,
            acknowledgement_timeout: 600,
            created_at: '2015-11-06T11:12:51-05:00',
            status: 'active',
            last_incident_timestamp: 'null',
            integrations: [
              {
                id: 'PQ12345',
                type: 'generic_email_inbound_integration_reference',
                summary: 'Email Integration',
                self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                html_url: 'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
              },
            ],
            escalation_policy: {
              id: 'PT20YPA',
              type: 'escalation_policy_reference',
              summary: 'Another Escalation Policy',
              self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
              html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
            },
            teams: [
              {
                id: 'PQ9K7I8',
                type: 'team_reference',
                summary: 'Engineering',
                self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
              },
            ],
            incident_urgency_rule: {
              type: 'use_support_hours',
              during_support_hours: { type: 'constant', urgency: 'high' },
              outside_support_hours: { type: 'constant', urgency: 'low' },
            },
            support_hours: {
              type: 'fixed_time_per_day',
              time_zone: 'America/Lima',
              start_time: '09:00:00',
              end_time: '17:00:00',
              days_of_week: [1, 2, 3, 4, 5],
            },
            scheduled_actions: [
              {
                type: 'urgency_change',
                at: { type: 'named_time', name: 'support_hours_start' },
                to_urgency: 'high',
              },
            ],
          },
          assignments: [
            {
              at: '2015-11-10T00:31:52Z',
              assignee: {
                id: 'PXPGF42',
                type: 'user_reference',
                summary: 'Earline Greenholt',
                self: 'https://api.pagerduty.com/users/PXPGF42',
                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
              },
            },
          ],
          acknowledgements: [
            {
              at: '2015-11-10T00:32:52Z',
              acknowledger: {
                id: 'PXPGF42',
                type: 'user_reference',
                summary: 'Earline Greenholt',
                self: 'https://api.pagerduty.com/users/PXPGF42',
                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
              },
            },
          ],
          last_status_change_at: '2015-10-06T21:38:23Z',
          last_status_change_by: {
            id: 'PXPGF42',
            type: 'user_reference',
            summary: 'Earline Greenholt',
            self: 'https://api.pagerduty.com/users/PXPGF42',
            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
          },
          first_trigger_log_entry: {
            id: 'Q02JTSNZWHSEKV',
            type: 'trigger_log_entry_reference',
            summary: 'Triggered through the API',
            self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
            html_url:
              'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
          },
          escalation_policy: {
            id: 'PT20YPA',
            type: 'escalation_policy_reference',
            summary: 'Another Escalation Policy',
            self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
            html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
          },
          teams: [
            {
              id: 'PQ9K7I8',
              type: 'team_reference',
              summary: 'Engineering',
              self: 'https://api.pagerduty.com/teams/PQ9K7I8',
              html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
            },
          ],
          urgency: 'high',
        },
      },
    ],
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
})().annotate({ identifier: 'WebhookIncidentAction' })

export type WebhookIncidentAction = Schema.Schema.Type<typeof WebhookIncidentActionSchema>

export const WebhookReferenceSchema = (() => {
  const M0 = ReferenceSchema
  const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('webhook_reference')) })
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
})().annotate({ identifier: 'WebhookReference' })

export type WebhookReference = Schema.Schema.Type<typeof WebhookReferenceSchema>

export const WebhookSubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Literal('webhook_subscription')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webhook_subscription')))
    .annotate({ description: 'The type indicating the schema of the object.' }),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Determines whether this subscription will produce webhook events.',
  }),
  delivery_method: Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    secret: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The secret used to sign webhook payloads. Only provided on the initial create response.',
        readOnly: true,
      }),
    ),
    temporarily_disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
      }),
    ),
    type: Schema.Literal('http_delivery_method')
      .pipe(Schema.withDecodingDefault(Effect.succeed('http_delivery_method')))
      .annotate({ description: 'Indicates the type of the delivery method.' }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The destination URL for webhook delivery.',
    }),
    custom_headers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The header name' })),
          value: Schema.optionalKey(Schema.String.annotate({ description: 'The header value' })),
        }),
      ).annotate({
        description:
          "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
      }),
    ),
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the webhook subscription.' }),
  ),
  events: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'The set of outbound event types the webhook will receive.' }),
  filter: Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
      }),
    ),
    type: Schema.Literals(['account_reference', 'service_reference', 'team_reference']).annotate({
      description: 'The type of object being used as the filter.',
    }),
  }),
  oauth_client: Schema.Struct({
    id: Schema.String.annotate({
      description: 'The ID of the OAuth client',
      jsonSchemaExamples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
    }),
    type: Schema.Literal('oauth_client_reference')
      .pipe(Schema.withDecodingDefault(Effect.succeed('oauth_client_reference')))
      .annotate({
        description: 'The type of object being referenced',
        jsonSchemaExamples: ['oauth_client_reference'],
      }),
    summary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
        jsonSchemaExamples: ['PagerDuty Webhook Integration'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'OAuth client details. This field is populated in responses when oauth_client_id is set.',
    readOnly: true,
  }),
}).annotate({ identifier: 'WebhookSubscription' })

export type WebhookSubscription = Schema.Schema.Type<typeof WebhookSubscriptionSchema>

export const WebhookSubscriptionUpdateSchema = Schema.Struct({
  webhook_subscription: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A short description of the webhook subscription.' }),
      ),
      events: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMinLength(1), Schema.isUnique())
          .annotate({
            description: 'The set of outbound event types the subscription will receive.',
          }),
      ),
      filter: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['account_reference', 'service_reference', 'team_reference']).annotate({
              description: 'The type of object being used as the filter.',
            }),
          ),
        }),
      ),
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
        }),
      ),
      oauth_client_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'WebhookSubscriptionUpdate' })

export type WebhookSubscriptionUpdate = Schema.Schema.Type<typeof WebhookSubscriptionUpdateSchema>

export const OAuthClientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the OAuth client',
      jsonSchemaExamples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
      readOnly: true,
    }),
  ),
  type: Schema.Literal('oauth_client')
    .pipe(Schema.withDecodingDefault(Effect.succeed('oauth_client')))
    .annotate({
      description: 'The type of object being created',
      jsonSchemaExamples: ['oauth_client'],
    }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'A human-readable name for the OAuth client',
    jsonSchemaExamples: ['PagerDuty Webhook Integration'],
  }),
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The OAuth client ID provided by the OAuth server',
    jsonSchemaExamples: ['oauth-client-id'],
  }),
  scope: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'The OAuth scopes requested for this client',
      jsonSchemaExamples: ['read write'],
    }),
  ),
  token_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The OAuth token endpoint URL',
    jsonSchemaExamples: ['https://foo.oauth-server.com/oauth_token.do'],
  }),
  grant_type: Schema.Literal('client_credentials').annotate({
    description: 'The OAuth grant type (currently only client_credentials is supported)',
    jsonSchemaExamples: ['client_credentials'],
  }),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'error']).annotate({
      description: 'The current status of the OAuth client',
      jsonSchemaExamples: ['active'],
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'OAuthClient' })

export type OAuthClient = Schema.Schema.Type<typeof OAuthClientSchema>

export const CreateOAuthClientRequestSchema = Schema.Struct({
  oauth_client: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'A human-readable name for the OAuth client',
      jsonSchemaExamples: ['PagerDuty Webhook Integration'],
    }),
    client_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The OAuth client ID provided by the OAuth server',
      jsonSchemaExamples: ['oauth-client-id'],
    }),
    client_secret: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The OAuth client secret provided by the OAuth server',
      jsonSchemaExamples: ['oauth-secret-id'],
    }),
    scope: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The OAuth scopes requested for this client',
        jsonSchemaExamples: ['read write'],
      }),
    ),
    token_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The OAuth token endpoint URL',
      jsonSchemaExamples: ['https://foo.oauth-server.com/oauth_token.do'],
    }),
    grant_type: Schema.Literal('client_credentials').annotate({
      description: 'The OAuth grant type (currently only client_credentials is supported)',
      jsonSchemaExamples: ['client_credentials'],
    }),
  }),
}).annotate({ identifier: 'CreateOAuthClientRequest' })

export type CreateOAuthClientRequest = Schema.Schema.Type<typeof CreateOAuthClientRequestSchema>

export const UpdateOAuthClientRequestSchema = Schema.Struct({
  oauth_client: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'A human-readable name for the OAuth client',
        jsonSchemaExamples: ['Updated ServiceNow Integration'],
      }),
    ),
    client_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The OAuth client ID provided by the OAuth server',
        jsonSchemaExamples: ['oauth-client-id'],
      }),
    ),
    client_secret: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The OAuth client secret provided by the OAuth server',
        jsonSchemaExamples: ['oauth-secret-id'],
      }),
    ),
    scope: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The OAuth scopes requested for this client',
        jsonSchemaExamples: ['read write admin'],
      }),
    ),
    token_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The OAuth token endpoint URL',
        jsonSchemaExamples: ['https://foo.oauth-server.com/oauth_token.do'],
      }),
    ),
    grant_type: Schema.optionalKey(
      Schema.Literal('client_credentials').annotate({
        description: 'The OAuth grant type (currently only client_credentials is supported)',
        jsonSchemaExamples: ['client_credentials'],
      }),
    ),
  }),
}).annotate({ identifier: 'UpdateOAuthClientRequest' })

export type UpdateOAuthClientRequest = Schema.Schema.Type<typeof UpdateOAuthClientRequestSchema>

export const WebhooksV1ServiceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the service.', readOnly: true }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date/time the service was deleted, if it has been removed.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the service.', readOnly: true }),
  ),
})
  .annotate({ description: 'The service on which the incident occurred.' })
  .annotate({ identifier: 'WebhooksV1Service' })

export type WebhooksV1Service = Schema.Schema.Type<typeof WebhooksV1ServiceSchema>

export const WebhooksV1AssignedToUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's name.", readOnly: true }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The user's email address.", readOnly: true }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'The user assigned to the incident.', readOnly: true })
  .annotate({ identifier: 'WebhooksV1AssignedToUser' })

export type WebhooksV1AssignedToUser = Schema.Schema.Type<typeof WebhooksV1AssignedToUserSchema>

export const WebhooksV1AssignedToSchema = Schema.Struct({
  at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time at which the assignment was created.' }),
  ),
  object: Schema.optionalKey(
    (() => {
      const M0 = WebhooksV1AssignedToUserSchema
      const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('user')) })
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
    })(),
  ),
})
  .annotate({ readOnly: true })
  .annotate({ identifier: 'WebhooksV1AssignedTo' })

export type WebhooksV1AssignedTo = Schema.Schema.Type<typeof WebhooksV1AssignedToSchema>

export const WebhooksV1IncidentDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  incident_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of the incident. This is unique across the account.',
      readOnly: true,
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the incident was first triggered.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['triggered', 'acknowledged', 'resolved']).annotate({
      description: 'The current status of the incident.',
      readOnly: true,
    }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  incident_key: Schema.optionalKey(
    Schema.String.annotate({ description: "The incident's de-duplication key.", readOnly: true }),
  ),
  service: Schema.optionalKey(WebhooksV1ServiceSchema),
  assigned_to_user: Schema.optionalKey(WebhooksV1AssignedToUserSchema),
  assigned_to: Schema.optionalKey(
    Schema.Array(WebhooksV1AssignedToSchema).annotate({ readOnly: true }),
  ),
  trigger_summary_data: Schema.optionalKey(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    }).annotate({ readOnly: true }),
  ),
  trigger_details_html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  last_status_change_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the status of the incident last changed.',
      readOnly: true,
    }),
  ),
  last_status_change_by: Schema.optionalKey(WebhooksV1AssignedToUserSchema),
  number_of_escalations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Number of times the incident has been escalated.',
      readOnly: true,
    }),
  ),
  urgency: Schema.optionalKey(Schema.Literals(['high', 'low']).annotate({ readOnly: true })),
})
  .annotate({
    description: 'The incident details at the time of the state change.',
    readOnly: true,
  })
  .annotate({ identifier: 'WebhooksV1IncidentData' })

export type WebhooksV1IncidentData = Schema.Schema.Type<typeof WebhooksV1IncidentDataSchema>

export const WebhooksV1MessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'incident.trigger',
      'incident.acknowledge',
      'incident.unacknowledge',
      'incident.resolve',
      'incident.assign',
      'incident.escalate',
      'incident.delegate',
    ]).annotate({
      description: 'The type of action being reported by this message.',
      readOnly: true,
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time when the incident changed state.', readOnly: true }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({ incident: Schema.optionalKey(WebhooksV1IncidentDataSchema) }),
  ),
})
  .annotate({
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  })
  .annotate({ identifier: 'WebhooksV1Message' })

export type WebhooksV1Message = Schema.Schema.Type<typeof WebhooksV1MessageSchema>

export const NotificationSubscriberSchema = Schema.Struct({
  subscriber_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed' }),
  ),
  subscriber_type: Schema.optionalKey(
    Schema.Literals(['user', 'team']).annotate({
      description: 'The type of the entity being subscribed',
    }),
  ),
})
  .annotate({
    description: 'A reference of a subscriber entity.',
    jsonSchemaExamples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  })
  .annotate({ identifier: 'NotificationSubscriber' })

export type NotificationSubscriber = Schema.Schema.Type<typeof NotificationSubscriberSchema>

export const NotificationSubscriberWithContextSchema = Schema.Struct({
  subscriber_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed' }),
  ),
  subscriber_type: Schema.optionalKey(
    Schema.Literals(['user', 'team']).annotate({
      description: 'The type of the entity being subscribed',
    }),
  ),
  has_indirect_subscription: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this subcriber has an indirect subscription to this incident via another object',
    }),
  ),
  subscribed_via: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the object this subscriber is subscribed via',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the object this subscriber is subscribed via',
            }),
          ),
        }),
      ),
    ),
  ),
})
  .annotate({
    description: 'A reference of a subscriber entity with additional subscription context.',
    jsonSchemaExamples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  })
  .annotate({ identifier: 'NotificationSubscriberWithContext' })

export type NotificationSubscriberWithContext = Schema.Schema.Type<
  typeof NotificationSubscriberWithContextSchema
>

export const NotificationSubscribableSchema = Schema.Struct({
  subscribable_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity to subscribe to' }),
  ),
  subscribable_type: Schema.optionalKey(
    Schema.Literals(['incident', 'business_service']).annotate({
      description: 'The type of the entity being subscribed to',
    }),
  ),
})
  .annotate({
    description: 'A reference of a subscribable entity.',
    jsonSchemaExamples: [{ subscribable_id: 'PD1234', subscribable_type: 'incident' }],
  })
  .annotate({ identifier: 'NotificationSubscribable' })

export type NotificationSubscribable = Schema.Schema.Type<typeof NotificationSubscribableSchema>

export const NotificationSubscriptionSchema = Schema.Struct({
  subscriber_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed' }),
  ),
  subscriber_type: Schema.optionalKey(
    Schema.Literals(['user', 'team']).annotate({
      description: 'The type of the entity being subscribed',
    }),
  ),
  subscribable_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed to' }),
  ),
  subscribable_type: Schema.optionalKey(
    Schema.Literals(['incident', 'business_service']).annotate({
      description: 'The type of the entity being subscribed to',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the account belonging to the subscriber entity',
    }),
  ),
})
  .annotate({
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
  })
  .annotate({ identifier: 'NotificationSubscription' })

export type NotificationSubscription = Schema.Schema.Type<typeof NotificationSubscriptionSchema>

export const NotificationSubscriptionWithContextSchema = Schema.Struct({
  subscriber_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed' }),
  ),
  subscriber_type: Schema.optionalKey(
    Schema.Literals(['user', 'team']).annotate({
      description: 'The type of the entity being subscribed',
    }),
  ),
  subscribable_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the entity being subscribed to' }),
  ),
  subscribable_type: Schema.optionalKey(
    Schema.Literals(['incident', 'business_service']).annotate({
      description: 'The type of the entity being subscribed to',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the entity being subscribed to' }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['success', 'duplicate', 'unauthorized']).annotate({
      description: 'The resulting status of the subscription',
    }),
  ),
})
  .annotate({
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
  })
  .annotate({ identifier: 'NotificationSubscriptionWithContext' })

export type NotificationSubscriptionWithContext = Schema.Schema.Type<
  typeof NotificationSubscriptionWithContextSchema
>

export const AlertGroupingSettingSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional description in string that provides more information about an AlertGroupingSetting object.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['content_based', 'content_based_intelligent', 'intelligent', 'time']),
  ),
  config: Schema.Union([
    ContentBasedAlertGroupingConfigurationSchema,
    ContentBasedIntelligentAlertGroupingConfigurationSchema,
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(60),
          Schema.isLessThanOrEqualTo(86400),
        ).annotate({
          description:
            'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
        }),
      ),
    }).annotate({ description: 'The configuration for Time Based Alert Grouping' }),
    Schema.Struct({
      time_window: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(300),
          Schema.isLessThanOrEqualTo(3600),
        ).annotate({
          description:
            'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
        }),
      ),
      recommended_time_window: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
          readOnly: true,
        }),
      ),
      iag_fields: Schema.Array(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(['summary'])))
        .annotate({
          description:
            'An array of strings which represent the iag fields with which to intelligently group against.',
        }),
    }).annotate({ description: 'The configuration for Intelligent Alert Grouping' }),
  ]),
  services: Schema.optionalKey(
    Schema.Array(ServiceReferenceSchema).annotate({
      description:
        'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The ISO8601 date/time an AlertGroupingSetting got created at.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The ISO8601 date/time an AlertGroupingSetting last got updated at.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
  })
  .annotate({ identifier: 'AlertGroupingSetting' })

export type AlertGroupingSetting = Schema.Schema.Type<typeof AlertGroupingSettingSchema>

export const RelatedIncidentServiceDependencyBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Service referenced.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['business_service_reference', 'technical_service_reference']).annotate({
      description: 'The type of the related Service.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The API show URL at which the object is accessible.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RelatedIncidentServiceDependencyBase' })

export type RelatedIncidentServiceDependencyBase = Schema.Schema.Type<
  typeof RelatedIncidentServiceDependencyBaseSchema
>

export const RelatedIncidentMachineLearningRelationshipSchema = Schema.Struct({
  grouping_classification: Schema.optionalKey(
    Schema.Literals(['similar_contents', 'prior_feedback']).annotate({
      description:
        'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
    }),
  ),
  user_feedback: Schema.optionalKey(
    Schema.Struct({
      positive_feedback_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of times Users agreed that the Incidents are related.',
        }),
      ),
      negative_feedback_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of times Users disagreed that the Incidents are related.',
        }),
      ),
    }).annotate({
      description:
        'The feedback provided from Users to influence the machine learning algorithm for future Related Incidents.',
    }),
  ),
})
  .annotate({
    description:
      'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
  })
  .annotate({ identifier: 'RelatedIncidentMachineLearningRelationship' })

export type RelatedIncidentMachineLearningRelationship = Schema.Schema.Type<
  typeof RelatedIncidentMachineLearningRelationshipSchema
>

export const RelatedIncidentServiceDependencyRelationshipSchema = Schema.Struct({
  dependent_services: Schema.optionalKey(Schema.Array(RelatedIncidentServiceDependencyBaseSchema)),
  supporting_services: Schema.optionalKey(Schema.Array(RelatedIncidentServiceDependencyBaseSchema)),
})
  .annotate({
    description:
      'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
  })
  .annotate({ identifier: 'RelatedIncidentServiceDependencyRelationship' })

export type RelatedIncidentServiceDependencyRelationship = Schema.Schema.Type<
  typeof RelatedIncidentServiceDependencyRelationshipSchema
>

export const HandoffNotificationRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ readOnly: true }),
  notify_advance_in_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The delay before firing the rule, in minutes.',
    }),
  ),
  handoff_type: Schema.Literals(['both', 'oncall', 'offcall'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
    .annotate({ description: 'The type of handoff being created.' }),
  contact_method: ContactMethodReferenceSchema,
})
  .annotate({
    description: 'A rule for contacting the user for Handoff Notifications.',
    jsonSchemaExamples: [
      {
        id: 'PXPGF42',
        notify_advance_in_minutes: 180,
        handoff_type: 'both',
        contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
      },
    ],
  })
  .annotate({ identifier: 'HandoffNotificationRule' })

export type HandoffNotificationRule = Schema.Schema.Type<typeof HandoffNotificationRuleSchema>

export const OrchestrationIntegrationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Integration.', readOnly: true }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Integration.' })),
  parameters: Schema.Struct({
    routing_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Routing Key used to send Events to this Orchestration',
        readOnly: true,
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('global'))).annotate({
      readOnly: true,
    }),
  }).annotate({ readOnly: true }),
}).annotate({ identifier: 'OrchestrationIntegration' })

export type OrchestrationIntegration = Schema.Schema.Type<typeof OrchestrationIntegrationSchema>

export const OrchestrationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the Orchestration.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Orchestration.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of this Orchestration's purpose." }),
  ),
  team: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description:
        'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
    }),
  ),
  integrations: Schema.optionalKey(
    Schema.Array(OrchestrationIntegrationSchema).annotate({ readOnly: true }),
  ),
  routes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of different Service Orchestration being routed to',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the Orchestration was created at.', readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description: 'Reference to the user that has created the Orchestration.',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the Orchestration was last updated.', readOnly: true }),
  ),
  updated_by: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object',
          readOnly: true,
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
      ),
    }).annotate({
      description: 'Reference to the user that has updated the Orchestration last.',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the Orchestration.', readOnly: true }),
  ),
}).annotate({ identifier: 'Orchestration' })

export type Orchestration = Schema.Schema.Type<typeof OrchestrationSchema>

export const OrchestrationCacheVariableTriggerEventCountSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        configuration: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('trigger_event_count').annotate({
                description:
                  'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
              }),
            ),
            ttl_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
              }),
            ),
          }),
        ),
        conditions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              expression: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                  jsonSchemaExamples: ["event.summary matches part 'my service error'"],
                }),
              ),
            }),
          ).annotate({
            description:
              'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'OrchestrationCacheVariableTriggerEventCount' })

export type OrchestrationCacheVariableTriggerEventCount = Schema.Schema.Type<
  typeof OrchestrationCacheVariableTriggerEventCountSchema
>

export const OrchestrationCacheVariableRecentValueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    name: Schema.String.annotate({ description: 'The name of the Cache Variable' }),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date/time the object was created.', readOnly: true }),
    ),
    created_by: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            readOnly: true,
          }),
        ),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          }),
        ),
      }).annotate({
        description: 'Reference to the user that created the object.',
        readOnly: true,
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
    ),
    updated_by: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            readOnly: true,
          }),
        ),
        self: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          }),
        ),
      }).annotate({
        description: 'Reference to the user that last updated the object.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['configuration'].every((key) => key in input)))
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          configuration: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('recent_value').annotate({
                  description:
                    'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
                }),
              ),
              source: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path to the event field where the regex will be applied to extract a value.',
                  jsonSchemaExamples: ['event.summary'],
                }),
              ),
              regex: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
                }),
              ),
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                expression: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                    jsonSchemaExamples: ["event.summary matches part 'my service error'"],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
            }),
          ),
        }),
      )(input),
    ),
  )
  .annotate({ identifier: 'OrchestrationCacheVariableRecentValue' })

export type OrchestrationCacheVariableRecentValue = Schema.Schema.Type<
  typeof OrchestrationCacheVariableRecentValueSchema
>

export const OrchestrationCacheVariableExternalDataSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        configuration: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('external_data').annotate({
                description:
                  'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
              }),
            ),
            data_type: Schema.optionalKey(
              Schema.Literals(['string', 'number', 'boolean']).annotate({
                description:
                  'The type of data that will eventually be set for this cache variable via an API request.\n',
              }),
            ),
            ttl_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
              }),
            ),
          }),
        ),
        data_endpoint: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'The endpoint that can be used to manage the data for an `external_data` type cache variable',
            readOnly: true,
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'OrchestrationCacheVariableExternalData' })

export type OrchestrationCacheVariableExternalData = Schema.Schema.Type<
  typeof OrchestrationCacheVariableExternalDataSchema
>

export const OrchestrationGlobalSchema = Schema.Struct({
  ...Schema.Struct({
    orchestration_path: Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('service'))).annotate({
        readOnly: true,
      }),
      parent: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the object these Orchestration Rules belongs to.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string that determines the schema of the parent object',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The API show URL at which the parent object is accessible',
              readOnly: true,
            }),
          ),
        }).annotate({ readOnly: true }),
      ),
      sets: Schema.Array(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('start'))).annotate({
            description:
              'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
          }),
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the rule', readOnly: true }),
                ),
                label: Schema.optionalKey(
                  Schema.String.annotate({ description: "A description of this rule's purpose." }),
                ),
                conditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      expression: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A PCL condition string',
                          jsonSchemaExamples: ["event.summary matches part 'my service error'"],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                  }),
                ),
                actions: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
                  }),
                ),
                disabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Indicates whether the rule is disabled and would therefore not be evaluated.',
                  }),
                ),
              }),
            ),
          ),
        }).annotate({ description: 'A set of rules' }),
      ).annotate({
        description:
          'Must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph of rules.',
      }),
      catch_all: Schema.optionalKey(
        Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'These are the actions that will be taken to change the resulting alert and incident.',
            }),
          ),
        }).annotate({
          description:
            'When none of the Rules in a set match an event, we apply the catch_all actions to the event.',
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date/time the object was created.', readOnly: true }),
      ),
      created_by: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        }).annotate({
          description: 'Reference to the user that created the object.',
          readOnly: true,
        }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
      ),
      updated_by: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        }).annotate({
          description: 'Reference to the user that last updated the object.',
          readOnly: true,
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Version of these Orchestration Rules',
          readOnly: true,
        }),
      ),
    }),
  }).fields,
  ...Schema.Struct({
    orchestration_path: Schema.Struct({
      type: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed('global'))).annotate({
        description: 'Indicates that these are a set of "global" rules.',
      }),
      parent: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'ID of the Global Event Orchestration these Global Rules belongs to.',
            }),
          ),
          type: Schema.optionalKey(Schema.Literal('event_orchestration_reference')),
        }),
      ),
      sets: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
        }),
      ),
      catch_all: Schema.Struct({
        actions: Schema.Struct({
          suppress: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
            }),
          ),
          suspend: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
            }),
          ),
          drop_event: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                priority: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                    jsonSchemaExamples: ['P53ZZH5'],
                  }),
                ),
                escalation_policy: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                    jsonSchemaExamples: ['PQOMK4S'],
                  }),
                ),
                annotate: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                  }),
                ),
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                automation_actions: Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the Webhook.' }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The API endpoint where PagerDuty's servers will send the webhook request.",
                      }),
                    ),
                    auto_send: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                    }),
                    headers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the header value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          "Specify custom key/value pairs that'll be sent with the webhook request as request headers.",
                      }),
                    ),
                    trigger_types: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals(['alert_triggered', 'alert_suppressed', 'alert_suspended']),
                      )
                        .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
                        .annotate({
                          description:
                            'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                        }),
                    ),
                    parameters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the parameter value.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          "Specify custom key/value pairs that'll be included in the webhook request's JSON payload.",
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Create a Webhoook associated with the resulting incident.',
                }),
              }),
            )(input),
          ),
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                incident_type: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                    jsonSchemaExamples: ['PT10C33'],
                  }),
                ),
              }),
            )(input),
          ),
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                incident_custom_field_updates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                          jsonSchemaExamples: ['PEXCK89'],
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                          jsonSchemaExamples: ['High CPU on server'],
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Configure custom field updates for the incident.' }),
                ),
              }),
            )(input),
          ),
        ),
      }).annotate({
        description:
          'When none of the rules match an event, the event will be routed according to the catch_all settings.',
      }),
    }),
  }).annotate({
    jsonSchemaExamples: [
      { $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse/value' },
    ],
  }).fields,
}).annotate({ identifier: 'OrchestrationGlobal' })

export type OrchestrationGlobal = Schema.Schema.Type<typeof OrchestrationGlobalSchema>

export const OrchestrationRouterSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        orchestration_path: Schema.Struct({
          type: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed('router'))).annotate({
            description: 'Indicates that these are a "router" type set of rules.',
          }),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'ID of the Global Event Orchestration this Router belongs to.',
                }),
              ),
              type: Schema.optionalKey(Schema.Literal('event_orchestration_reference')),
            }),
          ),
          sets: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
            }),
          ),
          catch_all: Schema.Struct({
            actions: Schema.Struct({
              route_to: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('unrouted')),
              ).annotate({
                description:
                  "With a value of 'unrouted', all events are sent to the Unrouted Orchestration.",
              }),
            }),
          }).annotate({
            description:
              'When none of the rules match an event, the event will be routed according to the catch_all settings.',
          }),
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            orchestration_path: {
              type: 'router',
              parent: {
                id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                type: 'event_orchestration_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label: 'Events relating to our relational database',
                      id: '1c26698b',
                      conditions: [
                        { expression: "event.summary matches part 'database'" },
                        { expression: "event.source matches regex 'db[0-9]+-server'" },
                      ],
                      actions: { route_to: 'PB31XBA' },
                    },
                    {
                      label: 'Events relating to our www app server',
                      id: 'd9801904',
                      conditions: [{ expression: "event.summary matches part 'www'" }],
                      actions: { route_to: 'PC2D9ML' },
                    },
                  ],
                },
              ],
              catch_all: { actions: { route_to: 'unrouted' } },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              version: '9co0z4b152oICsoV91_PW2.ww8ip_xap',
            },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'OrchestrationRouter' })

export type OrchestrationRouter = Schema.Schema.Type<typeof OrchestrationRouterSchema>

export const OrchestrationUnroutedSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        orchestration_path: Schema.Struct({
          type: Schema.Unknown.pipe(
            Schema.withDecodingDefault(Effect.succeed('unrouted')),
          ).annotate({ description: 'Indicates that these are a "unrouted" type set of rules.' }),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'ID of the Global Event Orchestration this Unrouted Orchestration belongs to.',
                }),
              ),
              type: Schema.optionalKey(Schema.Literal('event_orchestration_reference')),
            }),
          ),
          sets: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
            }),
          ),
          catch_all: Schema.optionalKey(
            Schema.Struct({
              actions: Schema.optionalKey(
                Schema.Struct({
                  severity: Schema.optionalKey(
                    Schema.Literals(['info', 'error', 'warning', 'critical']).annotate({
                      description: 'Set the severity of the resulting alert.',
                    }),
                  ),
                  event_action: Schema.optionalKey(
                    Schema.Literals(['trigger', 'resolve']).annotate({
                      description: 'Set whether the resulting alert status is trigger or resolve.',
                    }),
                  ),
                  variables: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the variable',
                            jsonSchemaExamples: ['server_name'],
                          }),
                        ),
                        path: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Path to a field in an event, in dot-notation.',
                            jsonSchemaExamples: ['event.summary'],
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literal('regex').annotate({
                            description:
                              'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                            jsonSchemaExamples: ['High CPU on (.*) server'],
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Populate variables from event payloads and use those variables in other event actions.',
                    }),
                  ),
                  extractions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Union([
                        Schema.Struct({
                          target: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The PD-CEF field that will be set with the value from the template.',
                              jsonSchemaExamples: ['event.summary'],
                            }),
                          ),
                          template: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                              jsonSchemaExamples: ['High CPU on {{hostname}} server'],
                            }),
                          ),
                        }).annotate({ description: 'Use a template string & variables' }),
                        Schema.Struct({
                          target: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The PD-CEF field that will be set with the value from the regex.',
                              jsonSchemaExamples: ['event.custom_details.server'],
                            }),
                          ),
                          regex: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                              jsonSchemaExamples: ['High CPU on (.*) server'],
                            }),
                          ),
                          source: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to the event field where the regex will be applied to extract a value.',
                              jsonSchemaExamples: ['event.summary'],
                            }),
                          ),
                        }).annotate({ description: 'Use a regex to extract a value' }),
                      ]),
                    ).annotate({
                      description:
                        'Dynamically extract values to set and modify new and existing PD-CEF fields.',
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            orchestration_path: {
              type: 'unrouted',
              parent: {
                id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                type: 'event_orchestration_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label:
                        "Update the summary of un-matched Critical alerts so they're easier to spot",
                      id: '38880ffb',
                      conditions: [{ expression: "event.severity matches 'critical'" }],
                      actions: {
                        extractions: [
                          {
                            target: 'event.summary',
                            template: '[Critical Unrouted] {{event.summary}}',
                          },
                        ],
                      },
                    },
                    {
                      label: 'Reduce the severity of all other unrouted events',
                      id: '3896801e',
                      conditions: [],
                      actions: { severity: 'info' },
                    },
                  ],
                },
              ],
              catch_all: { actions: { suppress: true } },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              version: 'aZO.EEf9zWb9Vg0NYq.Uqad1hOC2Maod',
            },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'OrchestrationUnrouted' })

export type OrchestrationUnrouted = Schema.Schema.Type<typeof OrchestrationUnroutedSchema>

export const ServiceOrchestrationSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        orchestration_path: Schema.Struct({
          ...Schema.Struct({
            migrated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_by: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  }),
                ),
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description:
                  "Reference to the user that converted the service's Event Rules to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_from: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  }),
                ),
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description:
                  'Reference to the Service Event Rules that were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.',
                readOnly: true,
              }),
            ),
            migrated_status: Schema.optionalKey(
              Schema.Literal('completed').annotate({
                description:
                  "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_via: Schema.optionalKey(
              Schema.Literals(['API', 'UI']).annotate({
                description:
                  'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                readOnly: true,
              }),
            ),
          }).fields,
          ...Schema.Struct({
            type: Schema.Unknown.pipe(
              Schema.withDecodingDefault(Effect.succeed('service')),
            ).annotate({
              description: 'Indicates that these are sets of rules belonging to a service.',
            }),
            parent: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'The ID of the Service this Orchestration belongs to.',
                  }),
                ),
                type: Schema.optionalKey(Schema.Literal('service_reference')),
              }),
            ),
            sets: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
              }),
            ),
            catch_all: Schema.optionalKey(
              Schema.Struct({
                actions: Schema.optionalKey(
                  Schema.Struct({
                    suppress: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                      }),
                    ),
                    suspend: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                      }),
                    ),
                  }).check(
                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Struct({
                          pagerduty_automation_actions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action_id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Automation Action ID' }),
                                ),
                                trigger_types: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Literals([
                                      'alert_triggered',
                                      'alert_suppressed',
                                      'alert_suspended',
                                    ]),
                                  )
                                    .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
                                    .annotate({
                                      description:
                                        'The Automation Action will be triggered whenever an alert reaches the specified state',
                                    }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'Configure an Automation Action to be run for certain alert states.',
                            }),
                          ),
                        }),
                      )(input),
                    ),
                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                  ),
                ),
              }),
            ),
          }).fields,
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            orchestration_path: {
              type: 'service',
              parent: {
                id: 'PC2D9ML',
                self: 'https://api.pagerduty.com/service/PC2D9ML',
                type: 'service_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/service/PC2D9ML',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label: 'Always apply some consistent event transformations to all events',
                      id: 'c91f72f3',
                      conditions: [],
                      actions: {
                        variables: [
                          {
                            name: 'hostname',
                            path: 'event.component',
                            value: 'hostname: (.*)',
                            type: 'regex',
                          },
                        ],
                        extractions: [
                          {
                            template: '{{variables.hostname}}',
                            target: 'event.custom_details.hostname',
                          },
                          {
                            source: 'event.source',
                            regex: 'www (.*) service',
                            target: 'event.source',
                          },
                        ],
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#my-team-channel' },
                          { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                        ],
                        route_to: 'step-two',
                      },
                    },
                  ],
                },
                {
                  id: 'step-two',
                  rules: [
                    {
                      label: 'All critical alerts should be treated as P1 incidents',
                      id: '7c54529d',
                      conditions: ["event.severity matches 'critical'"],
                      actions: {
                        annotate: 'Please use our P1 runbook: https://docs.test/p1-runbook',
                        priority: 'P0IN2KQ',
                        suppress: false,
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#p1-incident-response' },
                        ],
                      },
                    },
                    {
                      label:
                        'If the API endpoints return HTTP 502 run an Automation Action that restarts the service',
                      id: '8a874630',
                      conditions: ["event.custom_details.http_status_code equals '502'"],
                      actions: {
                        pagerduty_automation_actions: [
                          {
                            action_id: '01CSB5SMOKCKVRI5GN0LJG7SMB',
                            trigger_types: ['alert_triggered'],
                          },
                        ],
                      },
                    },
                    {
                      label:
                        "If there's something wrong on the canary let the team know about it in our deployments Slack channel",
                      id: '1f6d9a33',
                      conditions: ["event.custom_details.hostname matches part 'canary'"],
                      actions: {
                        automation_actions: [
                          {
                            name: 'Canary Slack Notification',
                            url: 'https://our-slack-listerner.test/send-notification',
                            auto_send: true,
                            headers: [
                              { key: 'X-Notification-Source', value: 'PagerDuty Incident Webhook' },
                            ],
                            parameters: [
                              { key: 'channel', value: '#my-team-channel' },
                              {
                                key: 'message',
                                value: 'Something is wrong with the canary deployment',
                              },
                            ],
                            trigger_types: ['alert_triggered'],
                          },
                        ],
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#my-team-channel' },
                        ],
                      },
                    },
                    {
                      label:
                        'Pause the alert and trigger a reboot action if flaky server receives an error',
                      id: 'c0163dbe',
                      conditions: [
                        { expression: "event.custom_details.hostname matches part 'staging'" },
                      ],
                      actions: {
                        suspend: 300,
                        pagerduty_automation_actions: [
                          {
                            action_id: '01CSBCGJXMG7ABIJZKPD8P9RCL',
                            trigger_types: ['alert_suspended'],
                          },
                        ],
                      },
                    },
                    {
                      label: 'Never bother the on-call for info-level events outside of work hours',
                      id: 'cd770384',
                      conditions: [
                        "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                      ],
                      actions: { suppress: true },
                    },
                  ],
                },
              ],
              catch_all: {
                actions: {
                  suppress: true,
                  incident_custom_field_updates: [
                    { id: 'PEXCK89', value: '#general-incident-notifications' },
                  ],
                },
              },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              migrated_at: '2023-06-14T13:51:31Z',
              migrated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              migrated_from: {
                id: 'PC2D9ML',
                self: 'https://api.pagerduty.com/services/PC2D9ML/rules',
                type: 'service_event_rules_reference',
              },
              migrated_status: 'completed',
              migrated_via: 'UI',
              version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
            },
          },
        ],
      }),
    )(input),
  ),
).annotate({ identifier: 'ServiceOrchestration' })

export type ServiceOrchestration = Schema.Schema.Type<typeof ServiceOrchestrationSchema>

export const OrchestrationWarningIneligibleSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the warning and any potential side effects.',
    }),
  ),
  rule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the rule using the feature.' }),
  ),
  feature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
    }),
  ),
  feature_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
    }),
  ),
  warning_type: Schema.optionalKey(
    Schema.Literals(['forbidden_feature', 'invalid_routing']).annotate({
      description: 'The type of warning that is being returned for the rule.',
    }),
  ),
})
  .annotate({
    description:
      'This rule is using a feature that is currently unavailable on the current account plan.',
  })
  .annotate({ identifier: 'OrchestrationWarningIneligible' })

export type OrchestrationWarningIneligible = Schema.Schema.Type<
  typeof OrchestrationWarningIneligibleSchema
>

export const OrchestrationWarningInvalidDataSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the warning and any potential side effects.',
    }),
  ),
  rule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the rule using the feature.' }),
  ),
  feature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
    }),
  ),
  feature_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
    }),
  ),
  warning_type: Schema.optionalKey(
    Schema.Literal('invalid_data').annotate({
      description: 'The type of warning that is being returned for the rule.',
    }),
  ),
})
  .annotate({ description: 'This rule includes invalid data for a feature item.' })
  .annotate({ identifier: 'OrchestrationWarningInvalidData' })

export type OrchestrationWarningInvalidData = Schema.Schema.Type<
  typeof OrchestrationWarningInvalidDataSchema
>

export const EditableTemplateSchema = Schema.Struct({
  template_type: Schema.optionalKey(
    Schema.Literal('status_update').annotate({
      description:
        'The type of template (`status_update` is the only supported template at this time)',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the template' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description of the template' }),
  ),
  templated_fields: Schema.optionalKey(
    Schema.Struct({
      email_subject: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The subject of the e-mail' }),
      ),
      email_body: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The HTML body of the e-mail message',
        }),
      ),
      message: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The short-message of the template (SMS, Push notification, Slack,\netc)',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'EditableTemplate' })

export type EditableTemplate = Schema.Schema.Type<typeof EditableTemplateSchema>

export const TemplateSchema = (() => {
  const M0 = EditableTemplateSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description: 'the API show URL at which the object is accessible',
        readOnly: true,
      }),
    ),
    html_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description: 'a URL at which the entity is uniquely displayed in the Web app',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(Schema.Literal('template')),
    created_by: Schema.optionalKey(
      Schema.Union([
        UserReferenceSchema,
        (() => {
          const M0 = ReferenceSchema
          const M1 = Schema.Struct({
            type: Schema.optionalKey(Schema.Literal('account_reference')),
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]).annotate({ description: 'User/Account object reference of the creator' }),
    ),
    updated_by: Schema.optionalKey(
      Schema.Union([UserReferenceSchema, Schema.Unknown]).annotate({
        description: 'User/Account object reference of the updator',
      }),
    ),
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
})().annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const RenderedTemplateSchema = Schema.Struct({
  templated_fields: Schema.optionalKey(
    Schema.Struct({
      email_subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'The rendered e-mail subject' }),
      ),
      email_body: Schema.optionalKey(
        Schema.String.annotate({ description: 'The rendered e-mail body' }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The rendered short message (SMS, Push, Slack, etc)',
        }),
      ),
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Struct({
      email_subject: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of warnings for email_subject' }),
      ),
      email_body: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of warnings for email_body' }),
      ),
      message: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of warnings for message field' }),
      ),
    }).annotate({
      description:
        'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of errors' }),
  ),
}).annotate({ identifier: 'RenderedTemplate' })

export type RenderedTemplate = Schema.Schema.Type<typeof RenderedTemplateSchema>

export const StatusUpdateTemplateInputSchema = Schema.Struct({
  incident_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The incident id to render the template for' }),
  ),
  status_update: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional status update message that will be sent to the template',
        }),
      ),
    }),
  ),
  external: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'An optional object collection that can be referenced in the template.',
    }),
  ),
}).annotate({ identifier: 'StatusUpdateTemplateInput' })

export type StatusUpdateTemplateInput = Schema.Schema.Type<typeof StatusUpdateTemplateInputSchema>

export const CustomFieldsFieldSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was created at.', readOnly: true }),
  ),
  data_type: Schema.optionalKey(Schema.Unknown),
  default_value: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.optionalKey(Schema.Unknown),
  field_type: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.Unknown),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(Schema.Literal('field').annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
  ),
}).annotate({ identifier: 'CustomFieldsField' })

export type CustomFieldsField = Schema.Schema.Type<typeof CustomFieldsFieldSchema>

export const CustomFieldsEditableFieldSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.Unknown),
  default_value: Schema.optionalKey(Schema.Unknown),
  enabled: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({ description: 'Whether the field is enabled.' }),
  ),
}).annotate({ identifier: 'CustomFieldsEditableField' })

export type CustomFieldsEditableField = Schema.Schema.Type<typeof CustomFieldsEditableFieldSchema>

export const CustomFieldsFieldOptionSchema = (() => {
  const M0 = CustomFieldsEditableFieldOptionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['id', 'data', 'created_at', 'updated_at'].every((key) => key in input),
    ),
  )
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
})().annotate({ identifier: 'CustomFieldsFieldOption' })

export type CustomFieldsFieldOption = Schema.Schema.Type<typeof CustomFieldsFieldOptionSchema>

export const CustomFieldsFieldWithOptionsSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was created at.', readOnly: true }),
  ),
  data_type: Schema.optionalKey(Schema.Unknown),
  default_value: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.Unknown),
  display_name: Schema.optionalKey(Schema.Unknown),
  field_options: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CustomFieldsFieldOptionSchema)).annotate({
      description: 'The fixed list of value options that may be stored in this field.',
    }),
  ),
  field_type: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.Unknown),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(Schema.Literal('field').annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time the object was last updated.', readOnly: true }),
  ),
}).annotate({ identifier: 'CustomFieldsFieldWithOptions' })

export type CustomFieldsFieldWithOptions = Schema.Schema.Type<
  typeof CustomFieldsFieldWithOptionsSchema
>

export const CustomFieldsFieldValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Id of the field.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
  }),
  type: Schema.Literal('field_value').annotate({
    description: 'Determines the type of the reference.',
  }),
  display_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The human-readable name of the field. This must be unique across an account.',
  }),
  field_type: Schema.Literals([
    'single_value',
    'single_value_fixed',
    'multi_value',
    'multi_value_fixed',
  ]).annotate({
    description: 'The type of data this field contains. In combination with the `data_type` field.',
  }),
  data_type: Schema.Literals(['boolean', 'integer', 'float', 'string', 'datetime', 'url']).annotate(
    { description: 'The kind of data the custom field is allowed to contain.' },
  ),
  description: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ).annotate({ description: 'A description of the data this field contains.' }),
  value: Schema.Union([
    Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.Boolean)) }),
    Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.Number)) }),
    Schema.Struct({
      value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Union([
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          Schema.NullOr(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).check(Schema.isMaxLength(10), Schema.isUnique()),
          ),
        ]),
      ),
    }),
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
        ),
      ),
    }),
  ]),
}).annotate({ identifier: 'CustomFieldsFieldValue' })

export type CustomFieldsFieldValue = Schema.Schema.Type<typeof CustomFieldsFieldValueSchema>

export const CustomFieldsEditableFieldValueSchema = Schema.Union([
  Schema.Struct({
    name: Schema.optionalKey(Schema.Unknown),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
      ]),
    ),
  }),
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the Field.' })),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
        Schema.Unknown,
      ]),
    ),
  }),
]).annotate({ identifier: 'CustomFieldsEditableFieldValue' })

export type CustomFieldsEditableFieldValue = Schema.Schema.Type<
  typeof CustomFieldsEditableFieldValueSchema
>

export const FeatureEnablementSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
      jsonSchemaExamples: ['aiops'],
      readOnly: true,
    }),
  ),
  enabled: Schema.Boolean.annotate({
    description:
      'A boolean value indicating whether the specified product addon is enabled or disabled.',
  }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the feature enablement was last updated.',
      readOnly: true,
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'The warning message.' }),
        ),
      }),
    ).annotate({
      description:
        'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FeatureEnablement' })

export type FeatureEnablement = Schema.Schema.Type<typeof FeatureEnablementSchema>

export const StandardAppliedSchema = Schema.Struct({
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.Literal('technical_service')),
  score: Schema.optionalKey(
    Schema.Struct({
      passing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  standards: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        active: Schema.optionalKey(Schema.Boolean),
        description: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        pass: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
}).annotate({ identifier: 'StandardApplied' })

export type StandardApplied = Schema.Schema.Type<typeof StandardAppliedSchema>

export const StatusPageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An unique identifier within Status Page scope that defines a Status Page entry.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 125, {
        expected: 'a string of at most 125 characters',
      }),
    ).annotate({
      description:
        'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
    }),
  ),
  published_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date time moment when a Status Page was published to be publicly available.',
      readOnly: true,
    }),
  ),
  status_page_type: Schema.optionalKey(
    Schema.Literals(['public', 'private', 'audience_specific']).annotate({
      description:
        'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
    }),
  ),
})
  .annotate({
    description:
      'A Status Page with all the configuration needed to present the system status in a public or private manner.',
  })
  .annotate({ identifier: 'StatusPage' })

export type StatusPage = Schema.Schema.Type<typeof StatusPageSchema>

export const StatusPageImpactSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An unique identifier within Status Page scope that defines a Impact entry.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API resource URL of the Impact.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description is a human-readable text that describes the Impact level.',
    }),
  ),
  post_type: Schema.optionalKey(
    Schema.Literals(['incident', 'maintenance']).annotate({ description: 'The type of the Post.' }),
  ),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Impact.',
    }),
  ),
})
  .annotate({
    description:
      'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
  })
  .annotate({ identifier: 'StatusPageImpact' })

export type StatusPageImpact = Schema.Schema.Type<typeof StatusPageImpactSchema>

export const StatusPagePostUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Post Update.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path to which the Post Update resource is accessible.',
      readOnly: true,
    }),
  ),
  post: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page post unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page Post' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message of the Post Update.' }),
  ),
  reviewed_status: Schema.optionalKey(
    Schema.Literals(['approved', 'not_reviewed']).annotate({
      description: 'The status of the Post Updates to retrieve.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page Status unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page Status' }),
  ),
  severity: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page Severity unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page Severity' }),
  ),
  impacted_services: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        service: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'An unique identifier within Status Page scope that defines a Service entry.',
                readOnly: true,
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of the object returned by the API - in this case, a Status Page Service.',
              }),
            ),
          }).annotate({ description: 'Status Page Service' }),
        ),
        impact: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                readOnly: true,
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of the object returned by the API - in this case, a Status Page Impact.',
              }),
            ),
          }).annotate({ description: 'Status Page Impact' }),
        ),
      }).annotate({ description: 'Status Page Post Update Impact' }),
    )
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Impacted services represent the status page services affected by a post update, and its impact.',
      }),
  ),
  update_frequency_ms: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The frequency of the next Post Update in milliseconds.',
    }),
  ),
  notify_subscribers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the subscribers should be notified of the Post Update.',
    }),
  ),
  reported_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the Post Update was reported.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Post Update.',
    }),
  ),
})
  .annotate({ description: 'An update for a Post.' })
  .annotate({ identifier: 'StatusPagePostUpdate' })

export type StatusPagePostUpdate = Schema.Schema.Type<typeof StatusPagePostUpdateSchema>

export const StatusPagePostSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An unique identifier within Status Page scope that defines a single Post resource.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API resource URL of the Post.', readOnly: true }),
  ),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('status_page_post'))).annotate(
    {
      description: 'The type of the object returned by the API - in this case, a Status Page Post.',
      readOnly: true,
    },
  ),
  post_type: Schema.optionalKey(
    Schema.Literals(['incident', 'maintenance']).annotate({ description: 'The type of the Post.' }),
  ),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  linked_resource: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Linked resource unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Linked resource' }),
  ),
  postmortem: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Postmortem unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Postmortem' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title given to a Post.' })),
  starts_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time the Post intent becomes effective - only for maintenance post type.',
    }),
  ),
  ends_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time the Post intent is concluded - only for maintenance post type.',
    }),
  ),
  updates: Schema.optionalKey(
    Schema.Array(
      Schema.Union([StatusPagePostUpdateSchema]).annotate({
        description: 'Post Update associated to a given Post as a referenced or included resource',
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(50))
      .annotate({
        description: 'List of status_page_post_update references associated to a Post.',
      }),
  ),
})
  .annotate({
    description:
      'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
  })
  .annotate({ identifier: 'StatusPagePost' })

export type StatusPagePost = Schema.Schema.Type<typeof StatusPagePostSchema>

export const StatusPagePostPostRequestSchema = Schema.Struct({
  type: Schema.Literal('status_page_post').annotate({
    description: 'The type of the object returned by the API - in this case, a Status Page Post.',
  }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The title given to a Post.' }),
  post_type: Schema.Literals(['incident', 'maintenance']).annotate({
    description: 'The type of the Post.',
  }),
  starts_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time the Post intent becomes effective - only for maintenance post type.',
  }),
  ends_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The date and time the Post intent is concluded - only for maintenance post type.',
  }),
  updates: Schema.Array(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The path to which the Post Update resource is accessible.',
          readOnly: true,
        }),
      ),
      message: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 7500, {
          expected: 'a string of at most 7500 characters',
        }),
      ).annotate({ description: 'The message of the Post Update.' }),
      status: Schema.Struct({
        id: Schema.String.annotate({ description: 'Status page Status unique identifier' }),
        type: Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      }).annotate({ description: 'Status Page Status' }),
      severity: Schema.Struct({
        id: Schema.String.annotate({ description: 'Status page Severity unique identifier' }),
        type: Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      }).annotate({ description: 'Status Page Severity' }),
      impacted_services: Schema.Array(Schema.Unknown)
        .check(Schema.isMinLength(0))
        .annotate({
          description:
            'Impacted services represent the status page services affected by a post update, and its impact.',
        }),
      update_frequency_ms: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The frequency of the next Post Update in milliseconds.',
      }),
      notify_subscribers: Schema.Boolean.annotate({
        description: 'Determines if the subscribers should be notified of the Post Update.',
      }),
      reported_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'The date and time the Post Update was reported.' }),
      ),
      type: Schema.String.annotate({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
      }),
    }).annotate({
      description:
        'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(50))
    .annotate({ description: 'Post Updates to be associated with a Post' }),
  status_page: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page' }),
})
  .annotate({
    description: 'Request schema for creating/updating a given Status Page Post resource.',
  })
  .annotate({ identifier: 'StatusPagePostPostRequest' })

export type StatusPagePostPostRequest = Schema.Schema.Type<typeof StatusPagePostPostRequestSchema>

export const StatusPagePostPutRequestSchema = Schema.Struct({
  type: Schema.Literal('status_page_post').annotate({
    description: 'The type of the object returned by the API - in this case, a Status Page Post.',
  }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The title given to a Post.' }),
  post_type: Schema.Literals(['incident', 'maintenance']).annotate({
    description: 'The type of the Post.',
  }),
  starts_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time the Post intent becomes effective - only for maintenance post type.',
  }),
  ends_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The date and time the Post intent is concluded - only for maintenance post type.',
  }),
  status_page: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page' }),
})
  .annotate({ description: 'Request schema for creating a given Status Page Post resource.' })
  .annotate({ identifier: 'StatusPagePostPutRequest' })

export type StatusPagePostPutRequest = Schema.Schema.Type<typeof StatusPagePostPutRequestSchema>

export const StatusPagePostUpdateRequestSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path to which the Post Update resource is accessible.',
      readOnly: true,
    }),
  ),
  post: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page post unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page Post' }),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 7500, {
      expected: 'a string of at most 7500 characters',
    }),
  ).annotate({ description: 'The message of the Post Update.' }),
  status: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page Status unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page Status' }),
  severity: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page Severity unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page Severity' }),
  impacted_services: Schema.Array(
    Schema.Struct({
      service: Schema.Struct({
        id: Schema.String.annotate({
          description:
            'An unique identifier within Status Page scope that defines a Service entry.',
        }),
        type: Schema.String.annotate({
          description: 'The type of the object - in this case, a Status Page Service.',
        }),
      }).annotate({ description: 'Status Page Service' }),
      impact: Schema.Struct({
        id: Schema.String.annotate({
          description:
            'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
        }),
        type: Schema.String.annotate({
          description: 'The type of the object - in this case, a Status Page Impact.',
        }),
      }).annotate({ description: 'Status Page Impact' }),
    }).annotate({
      description:
        'A Status Page Service and the Impact it has in a Post Update, as sent in a request.',
    }),
  )
    .check(Schema.isMinLength(0))
    .annotate({
      description:
        'Impacted services represent the status page services affected by a post update, and its impact.',
    }),
  update_frequency_ms: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The frequency of the next Post Update in milliseconds.',
  }),
  notify_subscribers: Schema.Boolean.annotate({
    description: 'Determines if the subscribers should be notified of the Post Update.',
  }),
  reported_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the Post Update was reported.' }),
  ),
  type: Schema.String.annotate({
    description:
      'The type of the object returned by the API - in this case, a Status Page Post Update.',
  }),
})
  .annotate({ description: 'Attributes for Post Update creation/update' })
  .annotate({ identifier: 'StatusPagePostUpdateRequest' })

export type StatusPagePostUpdateRequest = Schema.Schema.Type<
  typeof StatusPagePostUpdateRequestSchema
>

export const StatusPagePostmortemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An unique identifier within Status Page scope that defines a single Postmortem resource.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API resource URL of the Postmortem.',
      readOnly: true,
    }),
  ),
  post: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The id of the status page post.' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page Post' }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({ description: 'The message of the Postmortem (supports Rich-Text).' }),
  ),
  notify_subscribers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
    }),
  ),
  reported_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the Postmortem was reported.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
    }),
  ),
})
  .annotate({
    description:
      'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
  })
  .annotate({ identifier: 'StatusPagePostmortem' })

export type StatusPagePostmortem = Schema.Schema.Type<typeof StatusPagePostmortemSchema>

export const StatusPagePostmortemRequestSchema = Schema.Struct({
  type: Schema.Literal('status_page_post_postmortem')
    .pipe(Schema.withDecodingDefault(Effect.succeed('status_page_post_postmortem')))
    .annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
      readOnly: true,
    }),
  post: Schema.Struct({
    id: Schema.String.annotate({ description: 'Status page post unique identifier' }),
    type: Schema.String.annotate({
      description: 'A string that determines the schema of the object.',
    }),
  }).annotate({ description: 'Status Page Post' }),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({ description: 'The message of the Postmortem (supports Rich-Text).' }),
  notify_subscribers: Schema.Boolean.annotate({
    description:
      'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
  }),
})
  .annotate({ description: 'Request to create/update a given Postmortem resource.' })
  .annotate({ identifier: 'StatusPagePostmortemRequest' })

export type StatusPagePostmortemRequest = Schema.Schema.Type<
  typeof StatusPagePostmortemRequestSchema
>

export const StatusPageServiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An unique identifier within Status Page scope that defines a Service entry.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API resource URL of the Service.', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Service.' })),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  business_service: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Business Service unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Business Service' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string that determines the schema of the object.' }),
  ),
})
  .annotate({
    description: 'A Service represents a PagerDuty service that is linked to a Status Page.',
  })
  .annotate({ identifier: 'StatusPageService' })

export type StatusPageService = Schema.Schema.Type<typeof StatusPageServiceSchema>

export const StatusPageSeveritySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An unique identifier within Status Page scope that defines a Severity entry.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API resource URL of the Severity.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description is a human-readable text that describes the Severity level.',
    }),
  ),
  post_type: Schema.optionalKey(
    Schema.Literals(['incident', 'maintenance']).annotate({ description: 'The type of the Post.' }),
  ),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Severity.',
    }),
  ),
})
  .annotate({
    description: 'A Severity represents a level of impact for a given Status Page post.',
  })
  .annotate({ identifier: 'StatusPageSeverity' })

export type StatusPageSeverity = Schema.Schema.Type<typeof StatusPageSeveritySchema>

export const StatusPageSubscriptionSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literals(['webhook', 'email', 'slack']).annotate({
      description: 'The channel of the subscription.',
    }),
  ),
  contact: Schema.optionalKey(
    Schema.String.annotate({
      description: "The subscriber's contact - email address, webhook URL, etc...",
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the Subscription.' })),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path in which the Subscription resource is accessible.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'pending', 'suspended']).annotate({
      description: 'The status of the Subscription.',
    }),
  ),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  subscribable_object: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the subscribed entity.' }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['status_page', 'status_page_service', 'status_page_post']).annotate({
          description: 'The type of the subscribed entity.',
        }),
      ),
    }).annotate({ description: 'The subscribed entity for a given subscription.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string that determines the schema of the object.' }),
  ),
})
  .annotate({
    description:
      'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
  })
  .annotate({ identifier: 'StatusPageSubscription' })

export type StatusPageSubscription = Schema.Schema.Type<typeof StatusPageSubscriptionSchema>

export const StatusPageStatusSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An unique identifier within Status Page scope that defines a Status entry.',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API resource URL of the Status.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description is a human-readable text that describes the Status level.',
    }),
  ),
  post_type: Schema.optionalKey(
    Schema.Literals(['incident', 'maintenance']).annotate({ description: 'The type of the Post.' }),
  ),
  status_page: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Status page unique identifier' }),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string that determines the schema of the object.',
        }),
      ),
    }).annotate({ description: 'Status Page' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the object returned by the API - in this case, a Status Page Status.',
    }),
  ),
})
  .annotate({
    description:
      'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
  })
  .annotate({ identifier: 'StatusPageStatus' })

export type StatusPageStatus = Schema.Schema.Type<typeof StatusPageStatusSchema>

export const WorkflowIntegrationSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the integration', readOnly: true }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The type of the resource', readOnly: true }),
        ),
        domain_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Will be pagerduty.com' }),
        ),
        package_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The package that the integration is part of' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the integration' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The description of the integration' }),
        ),
        icon_svg: Schema.optionalKey(
          Schema.String.annotate({ description: 'The svg string of the icon for the integration' }),
        ),
        tags: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'A list of tags applied to the integration',
          }),
        ),
        search_keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'A list of keywords that match this integration',
          }),
        ),
        is_deprecated: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether or not the integration is deprecated' }),
        ),
        entitled: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether or not the integration is entitled' }),
        ),
        application: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The application that this integration is associated with',
          }),
        ),
        configuration_schema: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
          }),
        ),
        secrets_schema: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
        ),
        created_by: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('user_reference').annotate({
                  description: 'Type of the referenced object',
                  readOnly: true,
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier of the user',
                  readOnly: true,
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({ description: "The user's name", readOnly: true }),
              ),
              html_url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'the API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            }),
          ).annotate({
            description: 'Reference to the user who created this connection',
            readOnly: true,
          }),
        ),
      }).annotate({ description: 'An Integration that can be used in a Workflow' }),
    )(input),
  ),
).annotate({ identifier: 'WorkflowIntegration' })

export type WorkflowIntegration = Schema.Schema.Type<typeof WorkflowIntegrationSchema>

export const WorkflowIntegrationConnectionSchema = Schema.Unknown.check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
        ),
        integration_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The integration ID that this connection is associated with',
            readOnly: true,
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name given to the connection' }),
        ),
        service_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL of the service that this connection is associated with',
          }),
        ),
        external_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the external system that this connection is used to connect to',
          }),
        ),
        external_id_label: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The label of the external system that this connection is used to connect to',
          }),
        ),
        scopes: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'The scopes that this connection has access to',
            }),
          ),
        ),
        is_default: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether or not this connection is the default connection for this integration',
          }),
        ),
        health: Schema.optionalKey(
          Schema.Struct({
            is_healthy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not the connection is healthy',
                readOnly: true,
              }),
            ),
            health_message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A message describing the health of the connection',
                readOnly: true,
              }),
            ),
            last_checked_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The timestamp of the last health check', readOnly: true }),
            ),
          }).annotate({ readOnly: true }),
        ),
        configuration: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'The configuration for this connection' }),
        ),
        secrets: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
          }),
        ),
        teams: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              team_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the team' }),
              ),
              type: Schema.optionalKey(Schema.Literal('team_reference')),
            }),
          ).annotate({
            description: 'The teams whose managers are allowed to use or edit this connection',
          }),
        ),
        apps: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              app_id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the app' }),
              ),
              type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
            }),
          ).annotate({ description: 'The app IDs for this connection' }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp of when the connection was created',
            readOnly: true,
          }),
        ),
        created_by: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('user_reference').annotate({
                  description: 'Type of the referenced object',
                  readOnly: true,
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier of the user',
                  readOnly: true,
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({ description: "The user's name", readOnly: true }),
              ),
              html_url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'the API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            }),
          ).annotate({
            description: 'Reference to the user who created this connection',
            readOnly: true,
          }),
        ),
      }),
    )(input),
  ),
).annotate({ identifier: 'WorkflowIntegrationConnection' })

export type WorkflowIntegrationConnection = Schema.Schema.Type<
  typeof WorkflowIntegrationConnectionSchema
>

export const V3ErrorResponseSchema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({ jsonSchemaExamples: ['Invalid request'] }),
    code: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2001] }),
    errors: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description:
          'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
        jsonSchemaExamples: [
          { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
        ],
      }),
    ),
  }),
}).annotate({ identifier: 'V3ErrorResponse' })

export type V3ErrorResponse = Schema.Schema.Type<typeof V3ErrorResponseSchema>

export const CreateScheduleRequestSchema = Schema.Struct({
  schedule: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Engineering On-Call'] }),
    time_zone: Schema.String.annotate({
      description: 'IANA timezone identifier',
      jsonSchemaExamples: ['America/New_York'],
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Primary engineering on-call rotation'] }),
    ),
    teams: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ id: Schema.String, type: Schema.Literal('team_reference') }),
      ).annotate({ description: 'Teams to associate with this schedule' }),
    ),
  }),
}).annotate({ identifier: 'CreateScheduleRequest' })

export type CreateScheduleRequest = Schema.Schema.Type<typeof CreateScheduleRequestSchema>

export const UpdateScheduleRequestSchema = Schema.Struct({
  schedule: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Updated Schedule Name'] }),
    ),
    time_zone: Schema.String.annotate({ jsonSchemaExamples: ['America/Los_Angeles'] }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['Updated description'] }),
    ),
    teams: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ id: Schema.String, type: Schema.Literal('team_reference') }),
      ).annotate({ description: 'Teams to associate with this schedule' }),
    ),
  }).annotate({
    description:
      '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
  }),
}).annotate({ identifier: 'UpdateScheduleRequest' })

export type UpdateScheduleRequest = Schema.Schema.Type<typeof UpdateScheduleRequestSchema>

export const ZonedDateTimeSchema = Schema.Struct({
  date_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time', jsonSchemaExamples: ['2025-03-03T09:00:00Z'] }),
  time_zone: Schema.String.annotate({
    description: 'IANA timezone identifier',
    jsonSchemaExamples: ['America/New_York'],
  }),
})
  .annotate({
    description:
      'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
  })
  .annotate({ identifier: 'ZonedDateTime' })

export type ZonedDateTime = Schema.Schema.Type<typeof ZonedDateTimeSchema>

export const ShiftMemberSchema = Schema.Struct({
  type: Schema.Literals(['user_member', 'empty_member']).annotate({
    description:
      '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
  }),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user. Required when type is `user_member`.',
      jsonSchemaExamples: ['PUSER123'],
    }),
  ),
})
  .annotate({ description: 'A member (user) assigned to a shift or rotation slot' })
  .annotate({ identifier: 'ShiftMember' })

export type ShiftMember = Schema.Schema.Type<typeof ShiftMemberSchema>

export const EventAssignmentStrategySchema = Schema.Struct({
  type: Schema.Literals([
    'rotating_member_assignment_strategy',
    'every_member_assignment_strategy',
  ]),
  shifts_per_member: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  members: Schema.Array(ShiftMemberSchema).check(Schema.isMinLength(1), Schema.isMaxLength(60)),
})
  .annotate({
    description:
      "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
  })
  .annotate({ identifier: 'EventAssignmentStrategy' })

export type EventAssignmentStrategy = Schema.Schema.Type<typeof EventAssignmentStrategySchema>

export const EventSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
  type: Schema.Literal('schedule_event'),
  name: Schema.String.annotate({
    description: 'Display name for this event',
    jsonSchemaExamples: ['Weekly On-Call'],
  }),
  start_time: ZonedDateTimeSchema,
  end_time: ZonedDateTimeSchema,
  effective_since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When this event starts producing shifts (UTC)',
    jsonSchemaExamples: ['2025-03-03T00:00:00Z'],
  }),
  effective_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this event stops producing shifts (UTC). Null means indefinite.',
      jsonSchemaExamples: ['2025-09-01T00:00:00Z'],
    }),
  ),
  recurrence: Schema.Array(Schema.String).annotate({
    description:
      'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
    jsonSchemaExamples: [['RRULE:FREQ=WEEKLY']],
  }),
  assignment_strategy: EventAssignmentStrategySchema,
  self: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({
    description:
      'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
  })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const RotationSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
  type: Schema.Literal('schedule_rotation'),
  events: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({ description: 'Events in this rotation' }),
  ),
  self: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({
    description:
      "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
  })
  .annotate({ identifier: 'Rotation' })

export type Rotation = Schema.Schema.Type<typeof RotationSchema>

export const ShiftSourceSchema = Schema.Struct({
  type: Schema.Literals([
    'schedule_rotation',
    'custom_shift',
    'schedule_rotation_override',
    'custom_shift_override',
  ]),
  rotation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Present for schedule_rotation and schedule_rotation_override sources',
      jsonSchemaExamples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
    }),
  ),
  shift_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Present for custom_shift and custom_shift_override sources',
    }),
  ),
  override_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Present for schedule_rotation_override and custom_shift_override sources',
    }),
  ),
})
  .annotate({ description: 'Where a computed shift assignment originated' })
  .annotate({ identifier: 'ShiftSource' })

export type ShiftSource = Schema.Schema.Type<typeof ShiftSourceSchema>

export const ComputedShiftAssignmentSchema = Schema.Struct({
  type: Schema.Literal('computed_shift_assignment'),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-01-06T09:00:00Z'] }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-01-13T09:00:00Z'] }),
  member: ShiftMemberSchema,
  source: ShiftSourceSchema,
})
  .annotate({ description: 'A single computed on-call assignment within the final schedule' })
  .annotate({ identifier: 'ComputedShiftAssignment' })

export type ComputedShiftAssignment = Schema.Schema.Type<typeof ComputedShiftAssignmentSchema>

export const FinalScheduleSchema = Schema.Struct({
  type: Schema.Literal('final_schedule'),
  rendered_coverage_percentage: Schema.Number.annotate({
    description: 'Percentage of the requested time range that has on-call coverage (0–100)',
    jsonSchemaExamples: [100],
  }),
  computed_shift_assignments: Schema.Array(ComputedShiftAssignmentSchema),
})
  .annotate({
    description:
      'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
  })
  .annotate({ identifier: 'FinalSchedule' })

export type FinalSchedule = Schema.Schema.Type<typeof FinalScheduleSchema>

export const ScheduleResponseSchema = Schema.Struct({
  schedule: Schema.Struct({
    id: Schema.String.annotate({ jsonSchemaExamples: ['PL5FQHC'] }),
    type: Schema.Literal('schedule_v3').annotate({
      description:
        'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
    }),
    name: Schema.String.annotate({ jsonSchemaExamples: ['Engineering On-Call'] }),
    time_zone: Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
    description: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Primary engineering on-call rotation'] }),
    ),
    teams: Schema.optionalKey(Schema.Array(TeamReferenceSchema)),
    escalation_policies: Schema.optionalKey(
      Schema.Array(EscalationPolicyReferenceSchema).annotate({
        description: 'Escalation policies that reference this schedule',
      }),
    ),
    users: Schema.optionalKey(
      Schema.Array(UserReferenceSchema).annotate({
        description: 'All users referenced in this schedule (only present when include[]=users)',
      }),
    ),
    rotations: Schema.optionalKey(
      Schema.Array(RotationSchema).annotate({ description: 'Rotations in this schedule' }),
    ),
    final_schedule: Schema.optionalKey(FinalScheduleSchema),
    http_cal_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'iCal HTTP feed URL for this schedule',
      }),
    ),
    web_cal_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'iCal webcal URL for this schedule',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    html_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  }),
}).annotate({ identifier: 'ScheduleResponse' })

export type ScheduleResponse = Schema.Schema.Type<typeof ScheduleResponseSchema>

export const RotationResponseSchema = Schema.Struct({ rotation: RotationSchema }).annotate({
  identifier: 'RotationResponse',
})

export type RotationResponse = Schema.Schema.Type<typeof RotationResponseSchema>

export const CreateEventRequestSchema = Schema.Struct({
  event: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
    }),
    effective_until: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this event stops producing shifts. Omit or null for indefinite.',
      }),
    ),
    recurrence: Schema.Array(Schema.String).annotate({
      description:
        'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
    }),
    assignment_strategy: EventAssignmentStrategySchema,
  }),
}).annotate({ identifier: 'CreateEventRequest' })

export type CreateEventRequest = Schema.Schema.Type<typeof CreateEventRequestSchema>

export const UpdateEventRequestSchema = Schema.Struct({
  event: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Can be at most 12 months in the future.\n' }),
    effective_until: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    recurrence: Schema.Array(Schema.String).annotate({
      description:
        'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
    }),
    assignment_strategy: EventAssignmentStrategySchema,
  }),
})
  .annotate({
    description:
      "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
  })
  .annotate({ identifier: 'UpdateEventRequest' })

export type UpdateEventRequest = Schema.Schema.Type<typeof UpdateEventRequestSchema>

export const EventResponseSchema = Schema.Struct({ event: EventSchema }).annotate({
  identifier: 'EventResponse',
})

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const ShiftAssignmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Assignment ID' }),
  type: Schema.Literal('shift_assignment'),
  member: ShiftMemberSchema,
})
  .annotate({ description: 'Assigns a member to a shift' })
  .annotate({ identifier: 'ShiftAssignment' })

export type ShiftAssignment = Schema.Schema.Type<typeof ShiftAssignmentSchema>

export const CustomShiftSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.Literal('custom_shift'),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-03-15T09:00:00Z'] }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-03-15T17:00:00Z'] }),
  assignments: Schema.Array(ShiftAssignmentSchema)
    .check(Schema.isBetweenLength(1, 1))
    .annotate({ description: 'Exactly one assignment per custom shift' }),
  self: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({ description: 'An ad-hoc one-off shift outside of rotation events' })
  .annotate({ identifier: 'CustomShift' })

export type CustomShift = Schema.Schema.Type<typeof CustomShiftSchema>

export const CreateCustomShiftsRequestSchema = Schema.Struct({
  custom_shifts: Schema.Array(
    Schema.Struct({
      type: Schema.Literal('custom_shift'),
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      assignments: Schema.Array(
        Schema.Struct({ type: Schema.Literal('shift_assignment'), member: ShiftMemberSchema }),
      ).check(Schema.isBetweenLength(1, 1)),
    }),
  ).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'CreateCustomShiftsRequest' })

export type CreateCustomShiftsRequest = Schema.Schema.Type<typeof CreateCustomShiftsRequestSchema>

export const UpdateCustomShiftRequestSchema = Schema.Struct({
  custom_shift: Schema.Struct({
    type: Schema.Literal('custom_shift'),
    start_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    assignments: Schema.Array(
      Schema.Struct({ type: Schema.Literal('shift_assignment'), member: ShiftMemberSchema }),
    ).check(Schema.isBetweenLength(1, 1)),
  }).annotate({
    description:
      'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
  }),
}).annotate({ identifier: 'UpdateCustomShiftRequest' })

export type UpdateCustomShiftRequest = Schema.Schema.Type<typeof UpdateCustomShiftRequestSchema>

export const OverrideShiftSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.Literal('override_shift'),
  rotation_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
      jsonSchemaExamples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
    }),
  ),
  custom_shift_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
    }),
  ),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-03-15T09:00:00Z'] }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-03-15T17:00:00Z'] }),
  overridden_member: ShiftMemberSchema,
  overriding_member: ShiftMemberSchema,
  self: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({
    description:
      'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
  })
  .annotate({ identifier: 'OverrideShift' })

export type OverrideShift = Schema.Schema.Type<typeof OverrideShiftSchema>

export const CreateOverridesRequestSchema = Schema.Struct({
  overrides: Schema.Array(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('override_shift').annotate({ description: 'Optional.' }),
      ),
      rotation_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Mutually exclusive with custom_shift_id' }),
      ),
      custom_shift_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Mutually exclusive with rotation_id' }),
      ),
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Must be within one year from now. A value in the past is set\nto the current time.\n',
      }),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      overridden_member: ShiftMemberSchema,
      overriding_member: ShiftMemberSchema,
    }),
  ).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'CreateOverridesRequest' })

export type CreateOverridesRequest = Schema.Schema.Type<typeof CreateOverridesRequestSchema>

export const UpdateOverrideRequestSchema = Schema.Struct({
  override: Schema.Struct({
    type: Schema.Literal('override_shift'),
    start_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    overridden_member: Schema.optionalKey(ShiftMemberSchema),
    overriding_member: ShiftMemberSchema,
  }),
})
  .annotate({
    description:
      'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
  })
  .annotate({ identifier: 'UpdateOverrideRequest' })

export type UpdateOverrideRequest = Schema.Schema.Type<typeof UpdateOverrideRequestSchema>

export const HeaderAcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefaultType(Effect.succeed('application/vnd.pagerduty+json;version=2')),
    ),
  ),
)
export const HeaderContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literal('application/json').pipe(
      Schema.withDecodingDefaultType(Effect.succeed('application/json')),
    ),
  ),
)
export const HeaderAuthorizationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^Bearer [A-Za-z0-9\-._~+\/]+=*$/)),
  ),
)
export const HeaderMCPAcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('application/json, text/event-stream')),
)
export const AuditSinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AuditUntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AuditRootResourceTypesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'users',
      'teams',
      'schedules',
      'escalation_policies',
      'services',
      'ip_allow_lists',
    ]).annotate({ jsonSchemaExamples: ['users'] }),
  ),
)
export const AuditActorTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['user_reference', 'api_key_reference', 'app_reference']).annotate({
      jsonSchemaExamples: ['user_reference'],
    }),
  ),
)
export const AuditActorIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['P123456'] })),
)
export const AuditMethodTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['browser', 'oauth', 'api_token', 'identity_provider', 'other']).annotate({
      description:
        'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
    }),
  ),
)
export const AuditMethodTruncatedTokenParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['3xyz'] })),
)
export const AuditActionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['create', 'update', 'delete']).annotate({
      description: 'The action executed on the aggregate\n',
    }),
  ),
)
export const OffsetLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt()),
  ),
)
export const OffsetOffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt()),
  ),
)
export const OffsetTotalParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const StatusPageLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const StatusPageOffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const AutomationActionsNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AutomationActionsRunnersIncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.Literal('associated_actions').annotate({
            jsonSchemaExamples: ['associated_actions'],
          }),
        ).check(Schema.isUnique()),
      ),
    ),
  ),
)
export const AutomationActionsRunnerIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AutomationActionsClassificationParamsSchema = resolver(
  Schema.toStandardSchemaV1(AutomationActionsActionClassificationEnumSchema),
)
export const AutomationActionsActionTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['script', 'process_automation']).annotate({
      jsonSchemaExamples: ['process_automation'],
    }),
  ),
)
export const AutomationActionsTeamIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AutomationActionsServiceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AutomationActionsInvocationStateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'prepared',
      'created',
      'sent',
      'queued',
      'running',
      'aborted',
      'completed',
      'error',
      'unknown',
    ]).annotate({
      description:
        'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
      jsonSchemaExamples: ['sent'],
    }),
  ),
)
export const AutomationActionsNotInvocationStateParamsSchema = resolver(
  Schema.toStandardSchemaV1(AutomationActionsInvocationStateSchemaParamsSchema),
)
export const AutomationActionsIncidentIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['Q2LAR4ADCXC8IB'] })),
)
export const AutomationActionsActionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['01DAW70HK24JZORNE0P9C2V1L9'] }),
  ),
)
export const IncidentListLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt()),
  ),
)
export const IncidentTypeIdOrNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncidentTypeIdOrNameDubParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const IncidentTypeListFilterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['enabled', 'disabled', 'all']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('enabled')),
    ),
  ),
)
export const IncidentReviewsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
  ),
)
export const IncidentReviewsCreatedSinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const IncidentReviewsCreatedUntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const IncidentReviewsStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['started', 'in_review', 'completed']))),
    ),
  ),
)
export const IncidentReviewsStatusNotParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['started', 'in_review', 'completed']))),
    ),
  ),
)
export const IncidentReviewsStatusNotEmptyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IncidentReviewsHasOpenActionItemsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IncidentReviewActionItemsAssigneeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IncidentReviewActionItemsAssigneeNotParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IncidentReviewActionItemsStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IncidentReviewActionItemsStatusNotParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PastIncidentsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(999))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
  ),
)
export const PastIncidentsTotalParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const CursorLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt()),
  ),
)
export const CursorCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EarlyAccessAnalyticsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literal('analytics-v2').pipe(
      Schema.withDecodingDefaultType(Effect.succeed('analytics-v2')),
    ),
  ),
)
export const EarlyAccessBisParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefaultType(Effect.succeed('business-impact-early-access')),
    ),
  ),
)
export const EarlyAccessStatusDashboardsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('status-dashboards'))),
  ),
)
export const WebhooksFilterTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['account', 'service', 'team'])),
)
export const WebhooksFilterIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthDelegationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthDelegationStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['issued', 'revoked'])),
)
export const OauthDelegationTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['mobile', 'web'])),
)
export const OauthDelegationFilterTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['mobile', 'web', 'integration'])),
)
export const OauthDelegationUserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthDelegationRequestedAtEndParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const OauthClientIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'] }),
  ),
)
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IdsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ResponderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EntityTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['users', 'teams', 'escalation_policies'])),
)
export const BusinessServiceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamUserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamEscalationPolicyIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EscalationPolicyEscalationRuleIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ImpactsAdditionalFieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['services.highest_impacting_priority', 'total_impacted_count']),
  ),
)
export const IncludeAddonParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('services')),
)
export const IncludeEscalationPolicyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
  ),
)
export const IncludeDeprecatedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const IncludeLogEntryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['incidents', 'services', 'channels', 'teams'])),
)
export const IncludeUserParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
  ),
)
export const IncludeUserDetailParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'contact_methods',
      'notification_rules',
      'teams',
      'subdomains',
      'calendar_urls',
    ]),
  ),
)
export const IncludeMaintenanceWindowParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['teams', 'services', 'users'])),
)
export const IncludeTeamsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('privileges')),
)
export const IncludeTeamsMembersParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('users')),
)
export const IncludeTriggersParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('triggers')),
)
export const SortByEscalationPolicyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['name', 'name:asc', 'name:desc']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('name')),
    ),
  ),
)
export const SortByServiceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['name', 'name:asc', 'name:desc']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('name')),
    ),
  ),
)
export const ScheduleOverflowParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const ScheduleOverrideIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const TimeZoneParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncidentListTimeZoneParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleTimeZoneParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleListTimeZoneParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SessionConfigurationTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['mobile', 'web'])),
)
export const OptionalSessionConfigurationTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['mobile', 'web'])),
)
export const ServiceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ServicesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IntegrationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IntegrationIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const LogEntryIsOverviewParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const SinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UrlSlugParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DateRangeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literal('all')))
export const IncidentKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncidentServicesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const IncidentAssignedToUserParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const IncidentUrgenciesParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['high', 'low'])),
)
export const FromHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
)
export const OptionalFromHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
)
export const UserContactMethodIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserNotificationRuleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserStatusUpdateNotificationRuleIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const OncallHandoffNotificationRuleIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const SessionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AlertKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ResponsePlayIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const QueryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TagQueryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AddonServicesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const AddonFilterParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['full_page_addon', 'incident_show_addon'])),
)
export const ChangeSinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/YYYY-MM-DDThh:mm:ssZ/),
    ),
  ),
)
export const ChangeUntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/YYYY-MM-DDThh:mm:ssZ/),
    ),
  ),
)
export const UserIdsEscalationPoliciesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const ExtensionObjectIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExtensionSchemaIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeExtensionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['extension_objects', 'extension_schemas'])),
)
export const IncludeExtensionsIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
  ),
)
export const IncludeIncidentWorkflowChildrenParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['steps', 'team'])),
)
export const StatusesIncidentsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['triggered', 'acknowledged', 'resolved'])),
)
export const SortByIncidentsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String).check(Schema.isMaxLength(2), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const IncludeIncidentsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'acknowledgers',
      'agents',
      'assignees',
      'conference_bridge',
      'escalation_policies',
      'first_trigger_log_entries',
      'priorities',
      'services',
      'teams',
      'users',
    ]),
  ),
)
export const IncludeIncidentParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'acknowledgers',
      'agents',
      'assignees',
      'conference_bridge',
      'custom_fields',
      'escalation_policies',
      'first_trigger_log_entries',
      'priorities',
      'services',
      'teams',
      'users',
    ]),
  ),
)
export const SinceIncidentsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UntilIncidentsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusesIncidentAlertsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['triggered', 'resolved'])),
)
export const SortByIncidentAlertsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'created_at',
      'resolved_at',
      'created_at:asc',
      'created_at:desc',
      'resolved_at:asc',
      'resolved_at:desc',
    ]),
  ),
)
export const IncludeIncidentAlertsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['services', 'first_trigger_log_entries', 'incidents']),
  ),
)
export const AlertIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusesIncidentCountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['triggered', 'acknowledged', 'resolved', 'any', 'all']),
  ),
)
export const FilterMaintenanceWindowsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['past', 'future', 'ongoing', 'open', 'all'])),
)
export const SinceNotificationsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UntilNotificationsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const FilterNotificationsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'sms_notification',
      'email_notification',
      'phone_notification',
      'push_notification',
    ]),
  ),
)
export const IncludeNotificationsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('users')),
)
export const IncludeOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['escalation_policies', 'users', 'schedules'])),
)
export const UserIdsOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const EscalationPolicyIdsOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const ScheduleIdsOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const SinceOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UntilOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const EarliestOncallsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const FilterForManualRunParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const RuleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SinceSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UntilSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const EditableSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const OverflowSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IncludeServicesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'escalation_policies',
      'teams',
      'integrations',
      'auto_pause_notifications_parameters',
    ]),
  ),
)
export const ServiceNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeServicesIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'escalation_policies',
      'teams',
      'auto_pause_notifications_parameters',
      'integrations',
    ]),
  ),
)
export const IncludeServicesIntegrationsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['services', 'vendors'])),
)
export const ReassignmentTeamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeNotificationRulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('contact_methods')),
)
export const AdditionalDetailsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('incident')),
)
export const IncludeSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['schedule_layers', 'overrides_subschedule', 'final_schedule']),
  ),
)
export const IncludeNextOncallForUserParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const SortByEventOrchestrationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'name:asc',
      'name:desc',
      'routes:asc',
      'routes:desc',
      'created_at:asc',
      'created_at:desc',
    ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name:asc'))),
  ),
)
export const EventOrchestrationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EventOrchestrationIntegrationIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const EventOrchestrationCacheVariableIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const UrgencyParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['high', 'low', 'all'])),
)
export const TemplateQueryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TemplateTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('status_update'))),
  ),
)
export const SortByTemplateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'name',
      'name:asc',
      'name:desc',
      'created_at',
      'created_at:asc',
      'created_at:desc',
    ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at:asc'))),
  ),
)
export const ScheduleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleSinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const ScheduleUntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const PausedIncidentReportsServiceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['P123456'] })),
)
export const PausedIncidentReportsSuspendedByParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['auto_pause', 'rules'])),
)
export const TriggersFilterWorkflowIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['P4RG7YW'] })),
)
export const TriggersFilterWorkflowNameContainsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['High Priority'] })),
)
export const TriggersFilterIncidentIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['Q2LAR4ADCXC8IB'] })),
)
export const TriggersFilterServiceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['P4RG7YW'] })),
)
export const TriggersFilterTriggerTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['manual', 'conditional', 'incident_type'])),
)
export const TriggersFilterIsDisabledParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TriggersPathTriggerIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TriggersPathServiceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TriggersPathTriggerTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['manual', 'conditional'])),
)
export const TriggersSortByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'workflow_id',
      'workflow_id asc',
      'workflow_id desc',
      'workflow_name',
      'workflow_name asc',
      'workflow_name desc',
    ]),
  ),
)
export const ActionsFilterKeywordParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['slack'] })),
)
export const NoteIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnablementFeatureNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('aiops')),
)
export const IncludeCustomfieldsFieldParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('field_options')),
)
export const IncludeCustomfieldsFieldConfigurationParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('fields')),
)
export const FieldIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldOptionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldConfigurationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeRulesetMigratedMetadataParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('migrated_metadata')),
)
export const ActiveStandardParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ResourceIdStandardParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ResourceTypeStandardParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('technical_services')),
)
export const ResourceIdsStandardParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const IdStandardParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const QueryResourceTypeStandardParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('technical_service')),
)
export const OffsetAfterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetBeforeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['public', 'private', 'audience_specific'])),
)
export const StatusPageImpactIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageImpactPostTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['incident', 'maintenance'])),
)
export const StatusPagePostUpdateIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPagePostUpdateReviewedStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['approved', 'not_reviewed'])),
)
export const StatusPagePostIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPagePostTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['incident', 'maintenance'])),
)
export const StatusPagePostReviewedStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['approved', 'not_reviewed'])),
)
export const StatusPagePostStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const StatusPagePostIncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literal('status_page_post_update'))),
    ),
  ),
)
export const StatusPageServiceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageSeverityIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageSeverityPostTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['incident', 'maintenance'])),
)
export const StatusPageStatusIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusPageStatusPostTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['incident', 'maintenance'])),
)
export const StatusPageSubscriptionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const StatusPageSubscriptionStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['active', 'pending', 'suspended'])),
)
export const StatusPageSubscriptionChannelParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['webhook', 'email', 'slack'])),
)
export const ApplicationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['incident_workflows'] })).check(
          Schema.isUnique(),
        ),
      ),
    ),
  ),
)
export const WorkflowIntegrationsIntegrationIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const NameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
)
export const SreMemoriesServiceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SreMemoriesIncidentIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SreMemoriesTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['runbook', 'service_profile', 'incident_playbook'])),
)
export const SreMemoriesLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
  ),
)
export const ScheduleV3IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3RotationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3EventIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3CustomShiftIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ScheduleV3OverrideIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3SinceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const ScheduleV3UntilParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const ScheduleV3TimeZoneParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3OverflowParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const ScheduleV3IncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['final_schedule', 'users']))),
    ),
  ),
)
export const ScheduleV3LimitRotationsEventsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const ScheduleV3LimitSchedulesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
  ),
)
export const ScheduleV3UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScheduleV3OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const ScheduleV3SinceRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const ScheduleV3UntilRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const RecommendationActionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.Literals(['suppress', 'severity', 'priority'])).check(
          Schema.isUnique(),
        ),
      ),
    ),
  ),
)
export const RecommendationLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
  ),
)
export const RecommendationServiceIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const RecommendationServiceIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
    ),
  ),
)
export const RecommendationIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RecommendationRuleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EventEnrichmentIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnrichmentAssociationTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['service', 'event_orchestration'])),
)
export const EnrichmentIncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literal('privileges'))),
    ),
  ),
)
export const EnrichmentSchemaIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const EnrichmentRecordIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnrichmentCsvFilenameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnrichmentRecordsLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const EnrichmentRecordsCursorParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ServicenowIntegrationIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ServicenowTableIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ServicenowCredentialsIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ScribeTranscriptFormatParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['enhanced', 'raw']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('enhanced')),
    ),
  ),
)

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'The API Key with format `Token token=<API_KEY>`',
}

export const OrchestrationCacheVariablePostRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variable: Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          }),
        ),
      ),
      examples: {
        recent_value: {
          summary: 'Request Example: Recent value cache variable',
          value: {
            cache_variable: {
              name: 'example_1',
              conditions: [{ expression: 'not event.custom_details.errors exists' }],
              configuration: { type: 'recent_value', source: 'event.summary', regex: '.*' },
            },
          },
        },
        trigger_event_count: {
          summary: 'Request Example: Trigger event count cache variable',
          value: {
            cache_variable: {
              name: 'example_2',
              configuration: { type: 'trigger_event_count', ttl_seconds: 30 },
            },
          },
        },
        external_data: {
          summary: 'Request Example: External Data cache variable',
          value: {
            cache_variable: {
              name: 'example_3',
              configuration: { type: 'external_data', ttl_seconds: 300, data_type: 'boolean' },
            },
          },
        },
      },
    },
  },
}
export const OrchestrationCacheVariablePutRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variable: Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          }),
        ),
      ),
      examples: {
        update_conditions: {
          summary: 'Request Example: Update conditions (trigger_event_count, recent_value)',
          value: {
            cache_variable: {
              name: 'example_1',
              conditions: [
                { expression: "event.summary matches 'exception'" },
                { expression: "event.summary matches 'error'" },
              ],
            },
          },
        },
        update_configuration: {
          summary: 'Request Example: Update configuration',
          value: {
            cache_variable: {
              name: 'example_1',
              configuration: { type: 'trigger_event_count', ttl_seconds: 2 },
            },
          },
        },
        update_disabled: {
          summary: 'Request Example: Update disabled state',
          value: { cache_variable: { name: 'example_1', disabled: true } },
        },
      },
    },
  },
}
export const OrchestrationCacheVariableDataPutRequestRequestBody = {
  description:
    'The updated data for an `external_data` type Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
            ),
          ]),
        ),
      ),
      examples: {
        'string data': {
          summary: 'Request Example: Updated string',
          value: { cache_variable_data: 'Updated - Hello World!' },
        },
        'number data': {
          summary: 'Request Example: Updated number',
          value: { cache_variable_data: 85.1 },
        },
        'boolean data': {
          summary: 'Request Example: Updated boolean',
          value: { cache_variable_data: false },
        },
      },
    },
  },
}
export const OrchestrationCacheVariableDataPutResponseRequestBody = {
  description: 'The data on an `external_data` type Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
            ),
          ]),
        ),
      ),
      examples: {
        'string data': {
          summary: 'Response Example: String',
          value: {
            cache_variable_data: 'Updated - Hello World!',
            updated_at: '2021-11-18T16:42:01Z',
          },
        },
        'number data': {
          summary: 'Response Example: Number',
          value: { cache_variable_data: 85.1, updated_at: '2021-11-18T16:42:01Z' },
        },
        'boolean data': {
          summary: 'Response Example: Boolean',
          value: { cache_variable_data: false, updated_at: '2021-11-18T16:42:01Z' },
        },
      },
    },
  },
}
export const CreateWorkflowIntegrationConnectionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
            ),
            integration_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The integration ID that this connection is associated with',
                readOnly: true,
              }),
            ),
            name: Schema.String.annotate({ description: 'The name given to the connection' }),
            service_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of the service that this connection is associated with',
              }),
            ),
            external_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the external system that this connection is used to connect to',
              }),
            ),
            external_id_label: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The label of the external system that this connection is used to connect to',
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'The scopes that this connection has access to',
                }),
              ),
            ),
            is_default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this connection is the default connection for this integration',
              }),
            ),
            health: Schema.optionalKey(
              Schema.Struct({
                is_healthy: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether or not the connection is healthy',
                    readOnly: true,
                  }),
                ),
                health_message: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  }),
                ),
                last_checked_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The timestamp of the last health check',
                    readOnly: true,
                  }),
                ),
              }).annotate({ readOnly: true }),
            ),
            configuration: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              }),
            ),
            secrets: Schema.Struct({}).annotate({
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            }),
            teams: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  team_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID of the team' }),
                  ),
                  type: Schema.optionalKey(Schema.Literal('team_reference')),
                }),
              ).annotate({
                description: 'The teams whose managers are allowed to use or edit this connection',
              }),
            ),
            apps: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  app_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID of the app' }),
                  ),
                  type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
                }),
              ).annotate({ description: 'The app IDs for this connection' }),
            ),
          }).annotate({ description: 'Create a new connection for a Workflow Integration' }),
        ),
      ),
      examples: {
        request: { $ref: '#/components/examples/CreateWorkflowIntegrationConnectionExample' },
      },
    },
  },
}
export const UpdateWorkflowIntegrationConnectionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
            ),
            integration_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The integration ID that this connection is associated with',
                readOnly: true,
              }),
            ),
            name: Schema.String.annotate({ description: 'The name given to the connection' }),
            service_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of the service that this connection is associated with',
              }),
            ),
            external_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the external system that this connection is used to connect to',
              }),
            ),
            external_id_label: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The label of the external system that this connection is used to connect to',
              }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'The scopes that this connection has access to',
                }),
              ),
            ),
            is_default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this connection is the default connection for this integration',
              }),
            ),
            health: Schema.optionalKey(
              Schema.Struct({
                is_healthy: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether or not the connection is healthy',
                    readOnly: true,
                  }),
                ),
                health_message: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  }),
                ),
                last_checked_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The timestamp of the last health check',
                    readOnly: true,
                  }),
                ),
              }).annotate({ readOnly: true }),
            ),
            configuration: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              }),
            ),
            secrets: Schema.Struct({}).annotate({
              description:
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
            }),
            teams: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  team_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID of the team' }),
                  ),
                  type: Schema.optionalKey(Schema.Literal('team_reference')),
                }),
              ).annotate({
                description: 'The teams whose managers are allowed to use or edit this connection',
              }),
            ),
            apps: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  app_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID of the app' }),
                  ),
                  type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
                }),
              ).annotate({ description: 'The app IDs for this connection' }),
            ),
          }).annotate({ description: 'Update a connection for a Workflow Integration' }),
        ),
      ),
      examples: {
        request: { $ref: '#/components/examples/CreateWorkflowIntegrationConnectionExample' },
      },
    },
  },
}
export const RecommendationDismissRequestRequestBody = {
  description: 'A request to dismiss a recommended rule with feedback.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RecommendedRuleDecisionSchema)),
      examples: {
        negative_feedback: {
          summary: 'Request Example: Dismiss with negative feedback',
          value: { decision: { feedback: 'negative' } },
        },
        positive_feedback: {
          summary: 'Request Example: Dismiss with positive feedback',
          value: { decision: { feedback: 'positive' } },
        },
      },
    },
  },
}
export const EventEnrichmentPostRequestRequestBody = {
  description: 'The Event Enrichment to create.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ event_enrichment: EventEnrichmentSchema })),
      ),
      examples: {
        basic: {
          summary: 'Create a new Event Enrichment',
          value: {
            event_enrichment: {
              name: '1st Event Enrichment',
              description: 'My very first EE!',
              team: { id: 'PA5JAKW' },
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentPutRequestRequestBody = {
  description: 'The Event Enrichment fields to update.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ event_enrichment: EventEnrichmentSchema })),
      ),
      examples: {
        basic: {
          summary: 'Update an Event Enrichment',
          value: {
            event_enrichment: {
              name: 'Event Enrichment - Updated Name',
              description: 'New Description',
              team: { id: 'PUBG4NJ' },
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentDefaultPutRequestRequestBody = {
  description:
    'The Event Enrichment to set as the account default. Set to `default: null` to clear the current default.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            default: Schema.optionalKey(Schema.NullOr(EventEnrichmentReferenceSchema)),
          }),
        ),
      ),
      examples: {
        set_default: {
          summary: 'Set a new account default',
          value: {
            default: { id: 'AGN4PVDO2F5AZIVWETZ42I6IP4', type: 'event_enrichment_reference' },
          },
        },
        clear_default: { summary: 'Clear the current account default', value: { default: null } },
      },
    },
  },
}
export const EventEnrichmentRulesPutRequestRequestBody = {
  description: 'The updated Event Enrichment rules configuration.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ orchestration_path: EventEnrichmentOrchestrationPathSchema }),
        ),
      ),
      examples: {
        with_extractions: {
          summary: 'Update rules with an extraction action',
          value: {
            orchestration_path: {
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label: 'Extract server name from event source',
                      conditions: [{ expression: "event.summary matches part 'Application:'" }],
                      actions: {
                        extractions: [
                          {
                            target: 'event.custom_details.server_name',
                            template: '[production] {{event.source}}',
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          },
        },
        with_enrichments: {
          summary: 'Update rules with an enrichment action',
          value: {
            orchestration_path: {
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label: 'Enrich events that have an `Application:` in their summary',
                      conditions: [{ expression: "event.summary matches part 'Application:'" }],
                      actions: {
                        enrichments: [
                          {
                            schema_to_search: '9f194d8d-0f58-4c5c-b1d2-a5adf7171821',
                            search_values: [
                              { path: 'event.custom_details.app', query_field_name: 'app_name' },
                            ],
                            target: 'event.custom_details.app_metadata',
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationPostRequestRequestBody = {
  description: 'The associations to add to the Event Enrichment.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ associations: Schema.Array(EventEnrichmentAssociationSchema) }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Associate a Service and an Event Orchestration',
          value: {
            associations: [
              { type: 'service_reference', id: 'PVBHKC1' },
              { type: 'event_orchestration_reference', id: 'af3d4d66-4a34-46c6-9a3c-7d5d8bd8eeeb' },
            ],
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationDeleteRequestRequestBody = {
  description: 'The associations to remove from the Event Enrichment.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ associations: Schema.Array(EventEnrichmentAssociationSchema) }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Remove a Service and an Event Orchestration association',
          value: {
            associations: [
              { type: 'service_reference', id: 'PVBHKC1' },
              { type: 'event_orchestration_reference', id: 'af3d4d66-4a34-46c6-9a3c-7d5d8bd8eeeb' },
            ],
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaPostRequestRequestBody = {
  description:
    'The enrichment schema to create. Provide a JSON body to define the schema explicitly, or upload a CSV file (as `multipart/form-data` or `text/csv`) to auto-generate a schema in which the first column becomes the query field and the remaining columns become enriched fields. CSV uploads are limited to 10 MB.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            integration_type: Schema.optionalKey(
              Schema.Literal('CSV').annotate({
                description:
                  'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
              }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Display name of the enrichment schema.' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ).annotate({ description: 'Description of this set of enrichment data.' }),
            ),
            fields: Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                }),
                type: Schema.Literals(['query', 'enriched']).annotate({
                  description:
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                }),
              }),
            )
              .check(Schema.isMinLength(2), Schema.isMaxLength(25))
              .annotate({
                description:
                  'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
              }),
          }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Create a schema with multiple query fields',
          value: {
            integration_type: 'CSV',
            name: 'Application Environment Enrichment',
            description: 'Maps applications to team and runbook info by environment',
            fields: [
              { name: 'Application', type: 'query' },
              { name: 'Environment', type: 'query' },
              { name: 'Manager', type: 'enriched' },
              { name: 'Team', type: 'enriched' },
              { name: 'Runbook URL', type: 'enriched' },
            ],
          },
        },
      },
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            file: Schema.instanceOf(File).annotate({
              description:
                'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
            }),
          }),
        ),
      ),
    },
    'text/csv': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.annotate({
            description:
              'The raw CSV content (max 10 MB). Provide the filename via the `filename` query parameter.',
          }),
        ),
      ),
    },
  },
}
export const EnrichmentSchemaPutRequestRequestBody = {
  description:
    'The schema fields to update. At least one of `name` or `description` must be provided.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            schema: Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Display name of the enrichment schema.' }),
              ),
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ).annotate({ description: 'Description of this set of enrichment data.' }),
              ),
            }),
          }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Rename a schema',
          value: {
            schema: {
              name: 'Team Leads and Runbooks',
              description: 'Attaches SME and Runbook URLs to incidents',
            },
          },
        },
      },
    },
  },
}
export const EnrichmentRecordsCsvUploadRequestRequestBody = {
  description:
    "The CSV file to upload into the schema, as `multipart/form-data` or `text/csv`. The file is streamed for asynchronous processing and is limited to 10 MB. The CSV columns must align with the schema's fields: missing columns result in empty values and extra columns are ignored. Records are keyed by their query-field values, so uploading a row whose query values match an existing record updates that record.",
  required: true,
  content: {
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            file: Schema.instanceOf(File).annotate({
              description: 'The CSV file to upload (max 10 MB).',
            }),
          }),
        ),
      ),
    },
    'text/csv': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.annotate({
            description:
              'The raw CSV content (max 10 MB). Optionally provide the filename via the `filename` query parameter.',
          }),
        ),
      ),
    },
  },
}
export const EnrichmentQueryPostRequestRequestBody = {
  description: 'The schema and query field values to match enrichment records against.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            schema_id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The ID of the enrichment schema to query.',
            }),
            query: Schema.Array(
              Schema.Struct({
                field: Schema.String.annotate({ description: 'The query field name.' }),
                value: Schema.String.annotate({
                  description: 'The value to match for this field.',
                }),
              }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(3))
              .annotate({
                description:
                  'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
              }),
          }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Query enrichment data',
          value: {
            schema_id: '9f194d8d-0f58-4c5c-b1d2-a5adf7171821',
            query: [
              { field: 'Application', value: 'Authorization' },
              { field: 'Environment', value: 'production' },
            ],
          },
        },
      },
    },
  },
}
export const ServiceNowIntegrationPostRequestRequestBody = {
  description:
    'The ServiceNow enrichment integration to create. Credentials are added separately through the credentials endpoint.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name of the integration.' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ).annotate({ description: 'An optional description of the integration.' }),
            ),
            cmdb_tables: Schema.Array(ServiceNowTableInputSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(8))
              .annotate({
                description:
                  'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
              }),
          }),
        ),
      ),
      examples: {
        basic: {
          summary: 'Create a ServiceNow enrichment integration',
          value: {
            name: 'Production CMDB Integration',
            description: 'Enrichment data from production ServiceNow instance',
            cmdb_tables: [
              {
                display_name: 'Network Switches',
                ci_table_name: 'cmdb_ci_ip_switch',
                query_filter: 'operational_status=1',
                field_mappings: [
                  { servicenow_field: 'name', event_field: 'source' },
                  { servicenow_field: 'operational_status', event_field: 'Operational Status' },
                  { servicenow_field: 'support_group', event_field: 'Support Group' },
                  { servicenow_field: 'sys_class_name', event_field: 'CI Class' },
                ],
              },
            ],
          },
        },
        multipleQueryFields: {
          summary: 'Match on multiple query fields',
          description:
            'Designate more than one mapping as a query field with `type: query`. A CI is matched only when the event contains a value for every query field (here, both `host` and `ci_class`). The remaining mappings provide enrichment data.',
          value: {
            name: 'Production CMDB Integration',
            description: 'Match CIs on both host name and CI class',
            cmdb_tables: [
              {
                display_name: 'Servers',
                ci_table_name: 'cmdb_ci_server',
                query_filter: 'operational_status=1',
                field_mappings: [
                  { servicenow_field: 'name', event_field: 'host', type: 'query' },
                  { servicenow_field: 'sys_class_name', event_field: 'ci_class', type: 'query' },
                  { servicenow_field: 'support_group', event_field: 'Support Group' },
                  { servicenow_field: 'location', event_field: 'Location' },
                ],
              },
            ],
          },
        },
      },
    },
  },
}
export const ServiceNowTablePostRequestRequestBody = {
  description: 'The CMDB table configuration to add to the integration.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ cmdb_table: ServiceNowTableInputSchema })),
      ),
      examples: {
        basic: {
          summary: 'Add a CMDB table',
          value: {
            cmdb_table: {
              display_name: 'Windows Servers',
              ci_table_name: 'cmdb_ci_win_server',
              query_filter: null,
              field_mappings: [
                { servicenow_field: 'name', event_field: 'source' },
                { servicenow_field: 'category', event_field: 'category' },
                { servicenow_field: 'fault_count', event_field: 'fault count' },
                { servicenow_field: 'cost_cc', event_field: 'cost cc' },
              ],
            },
          },
        },
      },
    },
  },
}
export const ServiceNowTablePutRequestRequestBody = {
  description:
    'The replacement CMDB table configuration. This is a full replacement — all fields, including `ci_table_name` and the complete `field_mappings` list, must be provided. A table can only be updated while its sync is disabled and before its initial backfill has started.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ cmdb_table: ServiceNowTableInputSchema })),
      ),
      examples: {
        basic: {
          summary: 'Update a CMDB table configuration',
          value: {
            cmdb_table: {
              display_name: 'Production Network Switches',
              ci_table_name: 'cmdb_ci_ip_switch',
              query_filter: 'operational_status=1^u_environment=production',
              field_mappings: [
                { servicenow_field: 'name', event_field: 'source' },
                { servicenow_field: 'operational_status', event_field: 'Operational Status' },
                { servicenow_field: 'sys_class_name', event_field: 'CI Class' },
                { servicenow_field: 'support_group.name', event_field: 'Support Team' },
              ],
            },
          },
        },
      },
    },
  },
}
export const ServiceNowCredentialsPostRequestRequestBody = {
  description:
    'The ServiceNow credentials to create. Only one credential set is allowed per account.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ credentials: ServiceNowCredentialsInputSchema })),
      ),
      examples: {
        basic: {
          summary: 'Create ServiceNow credentials',
          value: {
            credentials: {
              instance_endpoint: 'https://your-instance.service-now.com',
              user: 'integration_user',
              password: 'YOUR_SERVICENOW_PASSWORD',
            },
          },
        },
      },
    },
  },
}
export const ServiceNowCredentialsPutRequestRequestBody = {
  description:
    'The credential fields to update. Supports partial updates — only the fields provided are changed.',
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ credentials: ServiceNowCredentialsSchema })),
      ),
      examples: {
        basic: {
          summary: 'Update ServiceNow credentials',
          value: {
            credentials: {
              instance_endpoint: 'https://your-instance.service-now.com',
              password: 'YOUR_NEW_SERVICENOW_PASSWORD',
            },
          },
        },
      },
    },
  },
}

export const BadRequestResponse = {
  description: 'Bad Request — The request contains invalid parameters or data',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
      example: {
        error: {
          message: 'Invalid Request',
          code: 2001,
          errors: { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
        },
      },
    },
  },
}
export const ArgumentErrorResponse = {
  description:
    'Caller provided invalid arguments. Please review the response for error details. Retrying with the same arguments will *not* work.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const ConflictResponse = {
  description: 'The request conflicts with the current state of the server.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Error message string', readOnly: true }),
                ),
                errors: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Human-readable error details',
                      readOnly: true,
                    }),
                  ).annotate({ readOnly: true }),
                ),
              }).annotate({ jsonSchemaExamples: [{ message: 'Not Found', code: 2100 }] }),
            ),
          }).annotate({ description: 'Generic error response from the PagerDuty API' }),
        ),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description:
    'Caller is not authorized to view the requested resource.\nWhile your authentication is valid, the authenticated user or token does not have permission to perform this action.\n',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal Server Error the PagerDuty server experienced an error.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const NotAllowedResponse = {
  description:
    'The request was received and recognized by the server, but its HTTP method was rejected for the requested resource.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const NotFoundResponse = {
  description: 'The requested resource was not found.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests have been made, the rate limit has been reached.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const PaymentRequiredResponse = {
  description:
    'Account does not have the abilities to perform the action. Please review the response for the required abilities.\nYou can also use the [Abilities API](#resource_Abilities) to determine what features are available to your account.\n',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Caller did not supply credentials or did not provide the correct credentials.\nIf you are using an API key, it may be invalid or your Authorization header may be malformed.\n',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const UnprocessableEntityResponse = {
  description: 'Unprocessable Entity. Some arguments failed validation checks.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const RequestEntityTooLargeResponse = {
  description: 'Caller provided a request that is too large to process.',
  content: {
    'application/json': {
      schema: { $ref: '#/components/responses/Conflict/content/application~1json/schema' },
    },
  },
}
export const OrchestrationCacheVariableListResponseResponse = {
  description: 'The Cache Variables for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variables: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  OrchestrationCacheVariableRecentValueSchema,
                  OrchestrationCacheVariableTriggerEventCountSchema,
                  OrchestrationCacheVariableExternalDataSchema,
                ]),
              ),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Response Example',
          value: {
            cache_variables: [
              {
                id: '294c3ee9-ae83-4da7-828d-107c71dc9316',
                name: 'cache_var_1',
                conditions: [
                  { expression: 'event.source exists' },
                  { expression: "event.severity matches 'critical'" },
                ],
                configuration: {
                  type: 'recent_value',
                  source: 'event.source',
                  regex: 'www (.*) service',
                },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
              {
                id: '2a6d02d5-6365-4326-aaf1-6a719e990245',
                name: 'cache_var_2',
                conditions: [],
                configuration: { type: 'trigger_event_count', ttl_seconds: 60 },
                disabled: true,
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
              {
                id: 'b910c789-5b47-4635-a23c-20a5578b3e9a',
                name: 'cache_var_3',
                configuration: { type: 'external_data', ttl_seconds: 500 },
                disabled: false,
                data_endpoint:
                  'https://api.pagerduty.com/event_orchestrations/e5b42543-c10d-460d-8581-e89f08e0dcae/cache_variables/b910c789-5b47-4635-a23c-20a5578b3e9a/data',
                created_at: '2024-10-03T16:28:48Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
            total: 3,
          },
        },
      },
    },
  },
}
export const OrchestrationCacheVariableGetResponseResponse = {
  description: 'The fetched Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variable: Schema.optionalKey(
              Schema.Union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Response Example',
          value: {
            cache_variable: [
              {
                id: '64122e97-de81-4554-9d7c-c219cef351cd',
                name: 'cache_var_1',
                conditions: [
                  {
                    expression: "raw_event.class exists and event.summary matches part 'unstable'",
                  },
                ],
                configuration: {
                  type: 'recent_value',
                  source: 'event.custom_details.work_id',
                  regex: '.*',
                },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
      },
    },
  },
}
export const OrchestrationCacheVariableGetDataResponseResponse = {
  description: 'The data on an `external_data` type Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              cache_variable_data: Schema.String.annotate({
                description:
                  'The string value to set on an external data cache variable configured with `data_type: string`.',
                jsonSchemaExamples: ['Hello World!'],
              }),
              updated_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The date/time the cache variable data was last updated.',
                  readOnly: true,
                }),
              ),
            }),
            Schema.Struct({
              cache_variable_data: Schema.Number.annotate({
                description:
                  'The number value to set on an external data cache variable configured with `data_type: number`.',
                jsonSchemaExamples: [45.678],
              }),
              updated_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The date/time the cache variable data was last updated.',
                  readOnly: true,
                }),
              ),
            }),
            Schema.Struct({
              cache_variable_data: Schema.Boolean.annotate({
                description:
                  'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
                jsonSchemaExamples: [true],
              }),
              updated_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The date/time the cache variable data was last updated.',
                  readOnly: true,
                }),
              ),
            }),
          ]),
        ),
      ),
      examples: {
        'string data': {
          summary: 'Response Example: String data',
          value: { cache_variable_data: 'Hello World!', updated_at: '2021-11-18T16:42:01Z' },
        },
        'number data': {
          summary: 'Response Example: Number data',
          value: { cache_variable_data: 45.348, updated_at: '2021-11-18T16:42:01Z' },
        },
        'boolean data': {
          summary: 'Response Example: Boolean data',
          value: { cache_variable_data: true, updated_at: '2021-11-18T16:42:01Z' },
        },
      },
    },
  },
}
export const OrchestrationCacheVariablePostResponseResponse = {
  description: 'The created Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variable: Schema.optionalKey(
              Schema.Union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            ),
          }),
        ),
      ),
      examples: {
        recent_value: {
          summary: 'Response Example: Recent value cache variable',
          value: {
            cache_variable: [
              {
                id: '66bb56c3-2a17-44f3-9193-06b166d759ad',
                name: 'example_1',
                conditions: [{ expression: 'not event.custom_details.errors exists' }],
                configuration: { type: 'recent_value', source: 'event.summary', regex: '.*' },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
        trigger_event_count: {
          summary: 'Response Example: Trigger event count cache variable',
          value: {
            cache_variable: [
              {
                id: 'f08cdd8d-10a5-4c70-b508-82ab5c365a43',
                name: 'example_2',
                conditions: [],
                configuration: { type: 'trigger_event_count', ttl_seconds: 30 },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
        external_data: {
          summary: 'Response Example: External data cache variable',
          value: {
            cache_variable: [
              {
                id: 'd35f6e12-c391-4606-93b8-2b7295670077',
                name: 'example_3',
                configuration: { type: 'external_data', ttl_seconds: 300, data_type: 'boolean' },
                created_at: '2021-11-18T16:43:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:43:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                data_endpoint:
                  'https://api.pagerduty.com/event_orchestrations/e5b42543-c10d-460d-8581-e89f08e0dcae/cache_variables/d35f6e12-c391-4606-93b8-2b7295670077/data',
              },
            ],
          },
        },
      },
    },
  },
}
export const OrchestrationCacheVariablePutResponseResponse = {
  description: 'The updated Cache Variable for this Event Orchestration.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cache_variable: Schema.optionalKey(
              Schema.Union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            ),
          }),
        ),
      ),
      examples: {
        update_conditions: {
          summary: 'Response Example: Recent value cache variable',
          value: {
            cache_variable: [
              {
                id: '66bb56c3-2a17-44f3-9193-06b166d759ad',
                name: 'example_1',
                conditions: [
                  { expression: "event.summary matches 'exception'" },
                  { expression: "event.summary matches 'error'" },
                ],
                configuration: { type: 'recent_value', source: 'event.summary', regex: '.*' },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
        update_configuration: {
          summary: 'Response Example: Trigger event count cache variable',
          value: {
            cache_variable: [
              {
                id: '66bb56c3-2a17-44f3-9193-06b166d759ad',
                name: 'example_1',
                conditions: [{ expression: 'not event.custom_details.errors exists' }],
                configuration: { type: 'trigger_event_count', ttl_seconds: 2 },
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
        update_disabled: {
          summary: 'Response Example: Disabled cache variable',
          value: {
            cache_variable: [
              {
                id: '66bb56c3-2a17-44f3-9193-06b166d759ad',
                name: 'example_1',
                conditions: [{ expression: 'not event.custom_details.errors exists' }],
                configuration: { type: 'recent_value', source: 'event.summary', regex: '.*' },
                disabled: true,
                created_at: '2021-11-18T16:42:01Z',
                created_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
                updated_at: '2021-11-18T16:42:01Z',
                updated_by: {
                  id: 'P8B9WR8',
                  self: 'https://api.pagerduty.com/users/P8B9WR8',
                  type: 'user_reference',
                },
              },
            ],
          },
        },
      },
    },
  },
}
export const OrchestrationPathRouterTypeResponseResponse = {
  description: 'The Orchestration Router object.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrchestrationRouterSchema)),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            orchestration_path: {
              type: 'router',
              parent: {
                id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                type: 'event_orchestration_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label: 'Events relating to our relational database',
                      id: '1c26698b',
                      conditions: [
                        { expression: "event.summary matches part 'database'" },
                        { expression: "event.source matches regex 'db[0-9]+-server'" },
                      ],
                      actions: { route_to: 'PB31XBA' },
                    },
                    {
                      label: 'Events relating to our www app server',
                      id: 'd9801904',
                      conditions: [{ expression: "event.summary matches part 'www'" }],
                      actions: { route_to: 'PC2D9ML' },
                    },
                  ],
                },
              ],
              catch_all: { actions: { route_to: 'unrouted' } },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              version: '9co0z4b152oICsoV91_PW2.ww8ip_xap',
            },
          },
        },
      },
    },
  },
}
export const OrchestrationPathServiceTypeResponseResponse = {
  description: 'The Service Orchestration object.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ServiceOrchestrationSchema)),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            orchestration_path: {
              type: 'service',
              parent: {
                id: 'PC2D9ML',
                self: 'https://api.pagerduty.com/service/PC2D9ML',
                type: 'service_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/service/PC2D9ML',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label:
                        'Always apply some consistent event transformations to every event sent to this Service',
                      id: 'c91f72f3',
                      conditions: [],
                      actions: {
                        variables: [
                          {
                            name: 'hostname',
                            path: 'event.component',
                            value: 'hostname: (.*)',
                            type: 'regex',
                          },
                        ],
                        extractions: [
                          {
                            template: '{{variables.hostname}}',
                            target: 'event.custom_details.hostname',
                          },
                          {
                            source: 'event.source',
                            regex: 'www (.*) service',
                            target: 'event.source',
                          },
                        ],
                        pagerduty_automation_actions: [
                          {
                            action_id: '01CSB5SMOKCKVRI5GN0LJG7SMB',
                            trigger_types: ['alert_triggered'],
                          },
                        ],
                        route_to: 'step-two',
                        incident_type: 'PT10C33',
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#my-team-channel' },
                          { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                        ],
                      },
                    },
                  ],
                },
                {
                  id: 'step-two',
                  rules: [
                    {
                      label: 'All critical alerts should be treated as P1 incidents',
                      id: '7c54529d',
                      conditions: [{ expression: "event.severity matches 'critical'" }],
                      actions: {
                        annotate: 'Please use our P1 runbook: https://docs.test/p1-runbook',
                        priority: 'P0IN2KQ',
                        suppress: false,
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#p1-incident-response' },
                        ],
                      },
                    },
                    {
                      label:
                        "If there's something wrong on the canary let the team know about it in our deployments Slack channel",
                      id: '1f6d9a33',
                      conditions: [
                        { expression: "event.custom_details.hostname matches part 'canary'" },
                      ],
                      actions: {
                        automation_actions: [
                          {
                            name: 'Canary Slack Notification',
                            url: 'https://our-slack-listerner.test/send-notification',
                            auto_send: true,
                            headers: [
                              { key: 'X-Notification-Source', value: 'PagerDuty Incident Webhook' },
                            ],
                            parameters: [
                              { key: 'channel', value: '#my-team-channel' },
                              {
                                key: 'message',
                                value: 'Something is wrong with the canary deployment',
                              },
                            ],
                            trigger_types: ['alert_triggered'],
                          },
                        ],
                        incident_custom_field_updates: [
                          { id: 'PEXCK89', value: '#my-team-channel' },
                        ],
                      },
                    },
                    {
                      label:
                        'Pause the alert and trigger a reboot action if flaky server receives an error',
                      id: 'c0163dbe',
                      conditions: [
                        { expression: "event.custom_details.hostname matches part 'staging'" },
                      ],
                      actions: {
                        suspend: 300,
                        pagerduty_automation_actions: [
                          {
                            action_id: '01CSBCGJXMG7ABIJZKPD8P9RCL',
                            trigger_types: ['alert_suspended'],
                          },
                        ],
                      },
                    },
                    {
                      label: 'Never bother the on-call for info-level events outside of work hours',
                      id: 'cd770384',
                      conditions: [
                        {
                          expression:
                            "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                        },
                      ],
                      actions: { suppress: true },
                    },
                  ],
                },
              ],
              catch_all: {
                actions: {
                  suppress: true,
                  incident_custom_field_updates: [
                    { id: 'PEXCK89', value: '#general-incident-notifications' },
                  ],
                },
              },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              migrated_at: '2023-06-14T13:51:31Z',
              migrated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              migrated_from: {
                id: 'PC2D9ML',
                self: 'https://api.pagerduty.com/services/PC2D9ML/rules',
                type: 'service_event_rules_reference',
              },
              migrated_status: 'completed',
              migrated_via: 'UI',
              version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
            },
          },
        },
      },
    },
  },
}
export const OrchestrationPathServiceActiveResponseResponse = {
  description: 'An object with the active status.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            active: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'The status of the service orchestration.' }),
            ),
          }),
        ),
      ),
      examples: { response: { summary: 'Example Response', value: { active: false } } },
    },
  },
}
export const OrchestrationPathUnroutedTypeResponseResponse = {
  description: 'The Unrouted Orchestration object.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(OrchestrationUnroutedSchema)),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            orchestration_path: {
              type: 'unrouted',
              parent: {
                id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                type: 'event_orchestration_reference',
              },
              self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      label:
                        "Update the summary of un-matched Critical alerts so they're easier to spot",
                      id: '38880ffb',
                      conditions: [{ expression: "event.severity matches 'critical'" }],
                      actions: {
                        extractions: [
                          {
                            target: 'event.summary',
                            template: '[Critical Unrouted] {{event.summary}}',
                          },
                        ],
                      },
                    },
                    {
                      label: 'Reduce the severity of all other unrouted events',
                      id: '3896801e',
                      conditions: [],
                      actions: { severity: 'info' },
                    },
                  ],
                },
              ],
              catch_all: { actions: { suppress: true } },
              created_at: '2021-11-18T16:42:01Z',
              created_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              updated_at: '2021-11-18T16:42:01Z',
              updated_by: {
                id: 'P8B9WR8',
                self: 'https://api.pagerduty.com/users/P8B9WR8',
                type: 'user_reference',
              },
              version: 'aZO.EEf9zWb9Vg0NYq.Uqad1hOC2Maod',
            },
          },
        },
      },
    },
  },
}
export const WebhookBadRequestResponse = {
  description:
    'Caller provided invalid arguments. Please review the response for error\ndetails. Retrying with the same arguments will *not* work.\n',
}
export const WebhookUnauthorizedResponse = {
  description:
    'Caller did not supply credentials or did not provide the correct\ncredentials.\n\nIf you are using an API key, it may be invalid or your Authorization header may be malformed.\n',
}
export const WebhookForbiddenResponse = {
  description:
    'Caller is not authorized to view the requested resource.\n\nWhile your authentication is valid, the authenticated user or token does not have permission to perform this action.\n',
}
export const WebhookNotFoundResponse = { description: 'The requested resource was not found.' }
export const RecommendationListResponseResponse = {
  description: "A list of recommended rules for the account's Service Event Orchestrations.",
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            recommended_rules: Schema.optionalKey(Schema.Array(RecommendedRuleSchema)),
            next_cursor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Cursor to retrieve the next page of results. Null if there are no more results.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Response Example',
          value: {
            recommended_rules: [
              {
                recommendation_id: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
                type: 'service',
                status: 'available',
                description: "Suppress alerts where event.summary matches 'disk usage'",
                pcl_expr: "event.summary matches part 'disk usage'",
                created_at: '2026-01-15T10:30:00Z',
                updated_at: '2026-01-15T10:30:00Z',
                metrics: {
                  num_events_matching_rule: 1200,
                  num_events_with_action: 950,
                  num_events_with_action_matching_rule: 900,
                  precision_metric: 0.75,
                  recall: 0.95,
                },
                actions: { suppress: true },
                parent: { id: 'P1ABC23', type: 'service_reference' },
              },
            ],
            next_cursor: 'eyJ2ZXJzaW9uIjoxLCJwYWdlIjoyLCJuZXh0X3JlY29tbWVuZGF0aW9uIjpudWxsfQ==',
          },
        },
      },
    },
  },
}
export const RecommendationActionResponseResponse = {
  description: 'Successful response confirming the action was applied.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
        ),
      ),
      examples: { response: { summary: 'Response Example', value: { status: 'ok' } } },
    },
  },
}
export const EventEnrichmentListResponseResponse = {
  description: 'A list of Event Enrichments for the account.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EventEnrichmentsSchema)),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            event_enrichments: [
              {
                id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
                name: '1st Event Enrichment',
                description: null,
                is_default: false,
                associated_services: 32,
                associated_event_orchestrations: 23,
                team: {
                  id: 'PA5JAKW',
                  type: 'team_reference',
                  self: 'https://api.pagerduty.com/teams/PA5JAKW',
                },
                created_at: '2023-10-25T22:04:24Z',
                created_by: {
                  id: 'P1TYZRY',
                  type: 'user_reference',
                  self: 'https://api.pagerduty.com/users/P1TYZRY',
                },
                updated_at: '2025-06-16T14:39:11Z',
                updated_by: {
                  id: 'P1TYZRY',
                  type: 'user_reference',
                  self: 'https://api.pagerduty.com/users/P1TYZRY',
                },
                self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
              },
            ],
            limit: 25,
            offset: 0,
            more: false,
            total: 1,
          },
        },
      },
    },
  },
}
export const EventEnrichmentPostResponseResponse = {
  description: 'The Event Enrichment was created successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            event_enrichment: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              name: '1st Event Enrichment',
              description: 'My very first EE!',
              is_default: false,
              associated_services: 0,
              associated_event_orchestrations: 0,
              team: {
                id: 'PA5JAKW',
                type: 'team_reference',
                self: 'https://api.pagerduty.com/teams/PA5JAKW',
              },
              created_at: '2023-10-25T22:04:24Z',
              created_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              updated_at: '2023-10-25T22:04:24Z',
              updated_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentGetResponseResponse = {
  description: 'The Event Enrichment object.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            event_enrichment: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              name: '1st Event Enrichment',
              description: null,
              is_default: false,
              associated_services: 32,
              associated_event_orchestrations: 23,
              team: {
                id: 'PA5JAKW',
                type: 'team_reference',
                self: 'https://api.pagerduty.com/teams/PA5JAKW',
              },
              created_at: '2023-10-25T22:04:24Z',
              created_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              updated_at: '2025-06-16T14:39:11Z',
              updated_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentPutResponseResponse = {
  description: 'The updated Event Enrichment object.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            event_enrichment: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              name: 'Event Enrichment - Updated Name',
              description: 'New Description',
              is_default: false,
              associated_services: 32,
              associated_event_orchestrations: 23,
              team: {
                id: 'PUBG4NJ',
                type: 'team_reference',
                self: 'https://api.pagerduty.com/teams/PUBG4NJ',
              },
              created_at: '2023-10-25T22:04:24Z',
              created_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              updated_at: '2025-06-16T14:39:11Z',
              updated_by: {
                id: 'P1TYZRY',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P1TYZRY',
              },
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentDefaultGetResponseResponse = {
  description: 'The account default Event Enrichment.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EventEnrichmentDefaultSchema)),
      examples: {
        with_default: {
          summary: 'Account has a default set',
          value: {
            default: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              type: 'event_enrichment_reference',
              summary: 'My enrichment name',
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
          },
        },
        no_default: { summary: 'No default set for the account', value: { default: null } },
      },
    },
  },
}
export const EventEnrichmentDefaultPutResponseResponse = {
  description: 'The updated account default Event Enrichment.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(EventEnrichmentDefaultSchema)),
      examples: {
        new_default_no_previous: {
          summary: 'New default set, no previous default existed',
          value: {
            default: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              type: 'event_enrichment_reference',
              summary: 'My enrichment name',
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
            previous_default: null,
          },
        },
        new_default_with_previous: {
          summary: 'New default set, replacing a previous default',
          value: {
            default: {
              id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
              type: 'event_enrichment_reference',
              summary: 'My enrichment name',
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
            },
            previous_default: {
              id: 'AGN6ZO345532XBOFCBX6OVTQ6Y',
              type: 'event_enrichment_reference',
              summary: 'The old enrichment',
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN6ZO345532XBOFCBX6OVTQ6Y',
            },
          },
        },
        cleared_default: {
          summary: 'Default cleared',
          value: {
            default: null,
            previous_default: {
              id: 'AGN6ZO345532XBOFCBX6OVTQ6Y',
              type: 'event_enrichment_reference',
              summary: 'The old enrichment',
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN6ZO345532XBOFCBX6OVTQ6Y',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentRulesGetResponseResponse = {
  description: 'The Event Enrichment rules (orchestration path).',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            orchestration_path: Schema.optionalKey(EventEnrichmentOrchestrationPathSchema),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            orchestration_path: {
              type: 'event_enrichment',
              parent: {
                id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
                type: 'event_enrichment_reference',
                self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
              },
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4/rules',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      id: 'ef760c4b',
                      label: 'Enrich events that have an `Application:` in their summary',
                      conditions: [{ expression: "event.summary matches part 'Application:'" }],
                      actions: {
                        enrichments: [
                          {
                            schema_to_search: '9f194d8d-0f58-4c5c-b1d2-a5adf7171821',
                            search_values: [
                              { path: 'event.custom_details.app', query_field_name: 'app_name' },
                            ],
                            target: 'event.custom_details.app_metadata',
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
              created_at: '2026-02-04T20:02:23Z',
              created_by: {
                id: 'P3HAR9Y',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P3HAR9Y',
              },
              updated_at: '2026-02-10T23:53:48Z',
              updated_by: null,
              version: '1TpoWwY9xTKVAM2qYmiDl0kN.o9PBQDV',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentRulesPutResponseResponse = {
  description: 'The updated Event Enrichment rules (orchestration path).',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            orchestration_path: Schema.optionalKey(EventEnrichmentOrchestrationPathSchema),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            orchestration_path: {
              type: 'event_enrichment',
              parent: {
                id: 'AGN4PVDO2F5AZIVWETZ42I6IP4',
                type: 'event_enrichment_reference',
                self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4',
              },
              self: 'https://api.pagerduty.com/enrichment/event_enrichments/AGN4PVDO2F5AZIVWETZ42I6IP4/rules',
              sets: [
                {
                  id: 'start',
                  rules: [
                    {
                      id: 'ef760c4b',
                      label: 'Extract server name from event source',
                      conditions: [{ expression: "event.summary matches part 'Application:'" }],
                      actions: {
                        extractions: [
                          {
                            target: 'event.custom_details.server_name',
                            template: '[production] {{event.source}}',
                            source: null,
                            regex: null,
                          },
                        ],
                      },
                    },
                  ],
                },
              ],
              created_at: '2026-02-04T20:02:23Z',
              created_by: {
                id: 'P3HAR9Y',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P3HAR9Y',
              },
              updated_at: '2026-02-10T23:53:48Z',
              updated_by: {
                id: 'P3HAR9Y',
                type: 'user_reference',
                self: 'https://api.pagerduty.com/users/P3HAR9Y',
              },
              version: '2UqpXzY0aULBen3DisjGm1lQ.p0QDVE',
            },
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationListResponseResponse = {
  description: 'A list of associations for the Event Enrichment.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            associations: Schema.optionalKey(Schema.Array(EventEnrichmentAssociationSchema)),
            limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            more: Schema.optionalKey(Schema.Boolean),
            total: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            associations: [
              {
                type: 'service_reference',
                id: 'P6NZENL',
                summary: 'Web Database',
                self: 'https://api.pagerduty.com/services/P6NZENL',
              },
              {
                type: 'event_orchestration_reference',
                id: '962dcc99-d338-4fd7-8454-653b2480841d',
                summary: 'NOC Central Ingestion',
                self: 'https://api.pagerduty.com/event_orchestrations/962dcc99-d338-4fd7-8454-653b2480841d',
              },
            ],
            limit: 50,
            offset: 0,
            more: false,
            total: 2,
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationPostResponseResponse = {
  description: 'Associations created successfully, or a multi-status response if some failed.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('created')) }),
        ),
      ),
      examples: {
        created: {
          summary: 'All associations created successfully (201)',
          value: { status: 'created' },
        },
        multi_status: {
          summary: 'Partial success — some associations failed (207)',
          value: {
            associations: [
              {
                status: 201,
                errors: [],
                association: { type: 'service_reference', id: 'PVBHKC1' },
              },
              {
                status: 500,
                errors: ['Internal Server Error'],
                association: {
                  type: 'event_orchestration_reference',
                  id: 'af3d4d66-4a34-46c6-9a3c-7d5d8bd8eeeb',
                },
              },
            ],
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationMultiStatusResponseResponse = {
  description:
    'Multi-status response indicating partial success when adding or deleting associations.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            associations: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The HTTP status code for this individual association attempt.',
                    }),
                  ),
                  errors: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Error messages for this association attempt, if any.',
                    }),
                  ),
                  association: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals(['service_reference', 'event_orchestration_reference']),
                      ),
                      id: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      examples: {
        multi_status: {
          summary: 'Partial success — some associations failed (207)',
          value: {
            associations: [
              {
                status: 201,
                errors: [],
                association: { type: 'service_reference', id: 'PVBHKC1' },
              },
              {
                status: 500,
                errors: ['Internal Server Error'],
                association: {
                  type: 'event_orchestration_reference',
                  id: 'af3d4d66-4a34-46c6-9a3c-7d5d8bd8eeeb',
                },
              },
            ],
          },
        },
      },
    },
  },
}
export const EventEnrichmentAssociationDeleteResponseResponse = {
  description: 'Associations deleted successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
        ),
      ),
      examples: { response: { summary: 'Example Response', value: { status: 'ok' } } },
    },
  },
}
export const EnrichmentSchemaPostResponseResponse = {
  description: 'The enrichment schema was created successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({
                  description: 'Attaches SME and Runbook URLs to Incident',
                }),
              ),
            ),
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaCsvCreateResponseResponse = {
  description:
    'The schema was created from the uploaded CSV and the file was accepted for asynchronous processing. The records become queryable once processing completes.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({ description: 'Auto generated schema from CSV upload' }),
              ),
            ),
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaGetResponseResponse = {
  description: 'The requested enrichment schema.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({
                  description: 'Attaches SME and Runbook URLs to Incident',
                }),
              ),
            ),
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaListResponseResponse = {
  description: 'The list of enrichment schemas for the account.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            schemas: Schema.optionalKey(
              Schema.Array(EnrichmentSchemaSchema).annotate({
                description: 'The list of enrichment schemas.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schemas: [
              {
                id: '9f194d8d-0f58-4c5c-b1d2-a5adf7171821',
                type: 'enrichment_schema',
                integration_type: 'CSV',
                name: 'Team Lead and Runbooks',
                description: 'Attaches SME and Runbook URLs to Incident',
                fields: [
                  { name: 'Application', type: 'query' },
                  { name: 'Manager', type: 'enriched' },
                  { name: 'Runbook URL', type: 'enriched' },
                ],
                created_at: '2026-06-30T15:17:30Z',
                updated_at: '2026-06-30T15:17:30Z',
                deleted_at: null,
              },
            ],
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaPutResponseResponse = {
  description: 'The enrichment schema was updated successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({
                  description: 'Attaches SME and Runbook URLs to incidents',
                }),
              ),
            ),
          },
        },
      },
    },
  },
}
export const EnrichmentSchemaDeleteResponseResponse = {
  description: 'The enrichment schema was deleted successfully. Only `CSV` schemas can be deleted.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Unknown.annotate({
                  description: 'Attaches SME and Runbook URLs to Incident',
                }),
              ),
            ),
          },
        },
      },
    },
  },
}
export const EnrichmentRecordsCsvUploadResponseResponse = {
  description: 'The CSV file was accepted for asynchronous processing.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            upload_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique identifier for the CSV upload operation.',
              }),
            ),
            schema_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'The schema the CSV data is being uploaded to.',
              }),
            ),
            filename: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Original filename of the uploaded CSV file.',
              }),
            ),
            size_bytes: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Size of the uploaded file in bytes.' }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({ description: 'Status of the upload operation.' }),
            ),
            accepted_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp when the upload was accepted.' }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            upload_id: '605d87a2-c67c-441e-a4cb-dbbbd94a340c',
            schema_id: 'b620bbb5-2571-4b7a-b0c6-47c55bd491d0',
            filename: 'users.csv',
            size_bytes: 1024,
            status: 'accepted',
            accepted_at: '2026-06-30T10:30:00Z',
          },
        },
      },
    },
  },
}
export const EnrichmentRecordsListResponseResponse = {
  description: 'A page of enrichment records for the schema.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            schema_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'The schema the records belong to.',
              }),
            ),
            records: Schema.optionalKey(
              Schema.Array(EnrichmentRecordSchema).annotate({
                description: 'The page of enrichment records.',
              }),
            ),
            next_cursor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Cursor for fetching the next page, or `null` if there are no more pages.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema_id: '9f194d8d-0f58-4c5c-b1d2-a5adf7171821',
            records: [
              {
                record_id: 'a3b2c1d4e5f6',
                type: 'enrichment_record',
                created_at: '2026-06-30T15:17:30Z',
                enrichment_data: {
                  Application: 'Auth Service',
                  Manager: 'alice@example.com',
                  'Runbook URL': 'https://runbooks.example.com/auth',
                },
              },
            ],
            next_cursor: 'eyJuZXh0IjoiYTNiMmMxZDRlNWY2In0=',
          },
        },
      },
    },
  },
}
export const EnrichmentRecordDeleteResponseResponse = {
  description: 'The enrichment record was deleted successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ record: Schema.optionalKey(EnrichmentRecordSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            record: {
              record_id: 'a3b2c1d4e5f6',
              type: 'enrichment_record',
              created_at: '2026-06-30T15:17:30Z',
              enrichment_data: {
                Application: 'Auth Service',
                Manager: 'alice@example.com',
                'Runbook URL': 'https://runbooks.example.com/auth',
              },
            },
          },
        },
      },
    },
  },
}
export const EnrichmentQueryPostResponseResponse = {
  description:
    'The enrichment records matching the query. Returns 0-1 records for standard schemas, or 0-N records for schemas that use a discriminator field.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            records: Schema.optionalKey(
              Schema.Array(EnrichmentRecordSchema).annotate({
                description: 'The enrichment records matching the query.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            records: [
              {
                record_id: 'a3b2c1d4e5f6',
                type: 'enrichment_record',
                created_at: '2026-06-30T15:17:30Z',
                enrichment_data: {
                  Application: 'Authorization',
                  Environment: 'production',
                  Manager: 'alice@example.com',
                },
              },
            ],
          },
        },
      },
    },
  },
}
export const ServiceNowIntegrationPostResponseResponse = {
  description: 'The ServiceNow enrichment integration was created successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ integration: Schema.optionalKey(ServiceNowIntegrationSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            integration: {
              id: '01HQXYZ9ABCDEFGHIJKLMNOPQR',
              name: 'Production CMDB Integration',
              description: 'Enrichment data from production ServiceNow instance',
              cmdb_tables: [
                {
                  id: '01HTABC8DEFGHIJKLMNOPQRSTU',
                  display_name: 'Network Switches',
                  ci_table_name: 'cmdb_ci_ip_switch',
                  query_filter: 'operational_status=1',
                  field_mappings: [
                    { servicenow_field: 'name', event_field: 'source', type: 'query' },
                    {
                      servicenow_field: 'operational_status',
                      event_field: 'Operational Status',
                      type: 'enriched',
                    },
                    {
                      servicenow_field: 'support_group',
                      event_field: 'Support Group',
                      type: 'enriched',
                    },
                    {
                      servicenow_field: 'sys_class_name',
                      event_field: 'CI Class',
                      type: 'enriched',
                    },
                  ],
                  status: 'disabled',
                  created_at: '2026-06-30T18:24:00Z',
                  updated_at: '2026-06-30T18:24:00Z',
                  deleted_at: null,
                },
              ],
              credentials: {
                id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
                instance_endpoint: 'https://your-instance.service-now.com',
                user: 'integration_user',
                created_at: '2026-06-30T18:20:00Z',
                updated_at: '2026-06-30T18:20:00Z',
                deleted_at: null,
              },
              created_at: '2026-06-30T18:24:00Z',
              updated_at: '2026-06-30T18:24:00Z',
            },
          },
        },
      },
    },
  },
}
export const ServiceNowIntegrationGetResponseResponse = {
  description:
    'The requested ServiceNow enrichment integration, including its CMDB tables, field mappings, and credentials.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ integration: Schema.optionalKey(ServiceNowIntegrationSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            integration: {
              id: '01HQXYZ9ABCDEFGHIJKLMNOPQR',
              name: 'Production CMDB Integration',
              description: 'Enrichment data from production ServiceNow instance',
              cmdb_tables: [
                {
                  id: '01HTABC8DEFGHIJKLMNOPQRSTU',
                  display_name: 'Network Switches',
                  ci_table_name: 'cmdb_ci_ip_switch',
                  query_filter: 'operational_status=1',
                  field_mappings: [
                    { servicenow_field: 'name', event_field: 'source', type: 'query' },
                    {
                      servicenow_field: 'operational_status',
                      event_field: 'Operational Status',
                      type: 'enriched',
                    },
                    {
                      servicenow_field: 'support_group',
                      event_field: 'Support Group',
                      type: 'enriched',
                    },
                    {
                      servicenow_field: 'sys_class_name',
                      event_field: 'CI Class',
                      type: 'enriched',
                    },
                  ],
                  status: 'active',
                  created_at: '2026-06-30T18:24:00Z',
                  updated_at: '2026-06-30T19:05:00Z',
                  deleted_at: null,
                },
              ],
              credentials: {
                id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
                instance_endpoint: 'https://your-instance.service-now.com',
                user: 'integration_user',
                created_at: '2026-06-30T18:20:00Z',
                updated_at: '2026-06-30T18:20:00Z',
                deleted_at: null,
              },
              created_at: '2026-06-30T18:24:00Z',
              updated_at: '2026-06-30T19:05:00Z',
            },
          },
        },
      },
    },
  },
}
export const ServiceNowIntegrationListResponseResponse = {
  description:
    'The list of ServiceNow enrichment integrations for the account. Returns at most one integration due to product limits.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            integrations: Schema.optionalKey(
              Schema.Array(ServiceNowIntegrationSchema).annotate({
                description: 'The list of ServiceNow enrichment integrations.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            integrations: [
              {
                id: '01HQXYZ9ABCDEFGHIJKLMNOPQR',
                name: 'Production CMDB Integration',
                description: 'Enrichment data from production ServiceNow instance',
                cmdb_tables: [
                  {
                    id: '01HTABC8DEFGHIJKLMNOPQRSTU',
                    display_name: 'Network Switches',
                    ci_table_name: 'cmdb_ci_ip_switch',
                    query_filter: 'operational_status=1',
                    field_mappings: [
                      { servicenow_field: 'name', event_field: 'source', type: 'query' },
                      {
                        servicenow_field: 'support_group',
                        event_field: 'Support Group',
                        type: 'enriched',
                      },
                    ],
                    status: 'active',
                    created_at: '2026-06-30T18:24:00Z',
                    updated_at: '2026-06-30T19:05:00Z',
                    deleted_at: null,
                  },
                ],
                credentials: {
                  id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
                  instance_endpoint: 'https://your-instance.service-now.com',
                  user: 'integration_user',
                  created_at: '2026-06-30T18:20:00Z',
                  updated_at: '2026-06-30T18:20:00Z',
                  deleted_at: null,
                },
                created_at: '2026-06-30T18:24:00Z',
                updated_at: '2026-06-30T19:05:00Z',
              },
            ],
          },
        },
      },
    },
  },
}
export const ServiceNowTablePostResponseResponse = {
  description: 'The CMDB table was added to the integration successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ cmdb_table: Schema.optionalKey(ServiceNowTableSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            cmdb_table: {
              id: '01HV9TBLE2DEFGHIJKLMNOPQRS',
              display_name: 'Windows Servers',
              ci_table_name: 'cmdb_ci_win_server',
              query_filter: null,
              field_mappings: [
                { servicenow_field: 'name', event_field: 'source', type: 'query' },
                { servicenow_field: 'category', event_field: 'category', type: 'enriched' },
                { servicenow_field: 'fault_count', event_field: 'fault count', type: 'enriched' },
                { servicenow_field: 'cost_cc', event_field: 'cost cc', type: 'enriched' },
              ],
              status: 'disabled',
              created_at: '2026-06-30T20:00:00Z',
              updated_at: '2026-06-30T20:00:00Z',
              deleted_at: null,
            },
          },
        },
      },
    },
  },
}
export const ServiceNowTablePutResponseResponse = {
  description: 'The CMDB table configuration was updated successfully.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ cmdb_table: Schema.optionalKey(ServiceNowTableSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            cmdb_table: {
              id: '01HTABC8DEFGHIJKLMNOPQRSTU',
              display_name: 'Production Network Switches',
              ci_table_name: 'cmdb_ci_ip_switch',
              query_filter: 'operational_status=1^u_environment=production',
              field_mappings: [
                { servicenow_field: 'name', event_field: 'source', type: 'query' },
                {
                  servicenow_field: 'operational_status',
                  event_field: 'Operational Status',
                  type: 'enriched',
                },
                { servicenow_field: 'sys_class_name', event_field: 'CI Class', type: 'enriched' },
                {
                  servicenow_field: 'support_group.name',
                  event_field: 'Support Team',
                  type: 'enriched',
                },
              ],
              status: 'disabled',
              created_at: '2026-06-30T18:24:00Z',
              updated_at: '2026-06-30T20:30:00Z',
              deleted_at: null,
            },
          },
        },
      },
    },
  },
}
export const ServiceNowTableEnableResponseResponse = {
  description:
    'Data synchronization was enabled for the CMDB table. This operation is idempotent — enabling an already-enabled table succeeds.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.String.annotate({ description: 'The outcome of the enable operation.' }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A human-readable message describing the result.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: { status: 'enabled', message: 'Data synchronization enabled for table' },
        },
      },
    },
  },
}
export const ServiceNowTableTestResponseResponse = {
  description:
    'Up to 10 sample records returned from a live query against ServiceNow. The records are keyed by ServiceNow field name (not the mapped `event_field` names), so you can verify that the correct ServiceNow fields are configured.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            enrichment_data: Schema.optionalKey(
              Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
                description:
                  'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
              }),
            ),
          }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            enrichment_data: [
              {
                name: 'core-switch-01',
                operational_status: '1',
                support_group: 'Network Operations',
                sys_class_name: 'cmdb_ci_ip_switch',
              },
              {
                name: 'core-switch-02',
                operational_status: '1',
                support_group: 'Network Operations',
                sys_class_name: 'cmdb_ci_ip_switch',
              },
            ],
          },
        },
      },
    },
  },
}
export const ServiceNowCredentialsPostResponseResponse = {
  description:
    'The ServiceNow credentials were created successfully. The password is never returned.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            credentials: {
              id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
              instance_endpoint: 'https://your-instance.service-now.com',
              user: 'integration_user',
              created_at: '2026-06-30T18:20:00Z',
              updated_at: '2026-06-30T18:20:00Z',
              deleted_at: null,
            },
          },
        },
      },
    },
  },
}
export const ServiceNowCredentialsGetResponseResponse = {
  description: 'The requested ServiceNow credentials. The password is never returned.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            credentials: {
              id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
              instance_endpoint: 'https://your-instance.service-now.com',
              user: 'integration_user',
              created_at: '2026-06-30T18:20:00Z',
              updated_at: '2026-06-30T18:20:00Z',
              deleted_at: null,
            },
          },
        },
      },
    },
  },
}
export const ServiceNowCredentialsPutResponseResponse = {
  description:
    'The ServiceNow credentials were updated successfully. The password is never returned.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
        ),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            credentials: {
              id: '01HV2C3D4E5F6G7H8J9K0LMNPQ',
              instance_endpoint: 'https://your-instance.service-now.com',
              user: 'integration_user',
              created_at: '2026-06-30T18:20:00Z',
              updated_at: '2026-06-30T21:00:00Z',
              deleted_at: null,
            },
          },
        },
      },
    },
  },
}

export const AuditRecordResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORDID1_TEAM_CREATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '3usr' },
        root_resource: { id: 'PXASDFE', type: 'team_reference', summary: 'my DevOps team' },
        action: 'create',
        details: {
          resource: { id: 'PXASDFE', type: 'team_reference', summary: 'my DevOps team' },
          fields: [{ name: 'teamName', value: 'DevOps team' }],
        },
      },
      {
        id: 'PDRECORDID2_USER_REMOVED_FROM_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
          references: [
            {
              name: 'members',
              removed: [{ id: 'PRY9M8B', type: 'user_reference', summary: 'John Doe' }],
            },
          ],
        },
      },
      {
        id: 'PDRECORDID5_USERS_TEAM_ROLE_UPDATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
          fields: [{ name: 'team_role', before_value: 'observer', value: 'manager' }],
        },
      },
      {
        id: 'PDRECORDID3_USERS_NAME_AND_EMAIL_UPDATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'identity_provider' },
        root_resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
        action: 'update',
        details: {
          resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
          fields: [
            { name: 'name', before_value: 'Bob Doe', value: 'Jon Snow' },
            { name: 'email', before_value: 'bob.doe@domain.com', value: 'john.snow@domain.com' },
          ],
        },
      },
      {
        id: 'PDRECORDID4_UPDATED_USERS_NOTIFICATION_RULE',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
        action: 'update',
        details: {
          resource: {
            id: 'PXOGWUS',
            type: 'assignment_notification_rule_reference',
            summary: '0 minutes: channel P1IAAPZ',
          },
          fields: [{ name: 'start_delay_in_minutes', before_value: '0', value: '2' }],
          references: [
            {
              name: 'contact_method',
              removed: [
                {
                  id: 'POE6L88',
                  type: 'push_notification_contact_method_reference',
                  summary: 'Pixel 3',
                },
              ],
              added: [{ id: 'P4GTUMK', type: 'sms_contact_method_reference', summary: 'Mobile' }],
            },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
}
export const AuditRecordEscalationPolicyResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ASSIGN_TEAM_TO_ESCALATION_POLICY',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_TEAM123',
                  summary: 'Devops',
                  type: 'team_reference',
                  self: 'https://api.pagerduty.com/teams/PD_TEAM123',
                  html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
                },
              ],
              name: 'teams',
            },
          ],
          resource: {
            id: 'PD_ESCALATION_ID',
            summary: 'DevOps Escalation',
            type: 'escalation_policy_reference',
            self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
            html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          },
        },
        execution_context: { request_id: '0cc413fb-8e7d-4414-b4bc-b7578bf3ba77' },
        execution_time: '2021-01-05T16:33:52.026Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_ESCALATION_ID',
          summary: 'DevOps Escalation',
          type: 'escalation_policy_reference',
          self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
        },
      },
      {
        id: 'PD_CREATE_ESCALATION_POLICY',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'DevOps Escalation' },
            { name: 'description', value: 'Escalation Policy for devops' },
            { name: 'num_loops', value: '1' },
          ],
          resource: {
            id: 'PD_ESCALATION_ID',
            summary: 'DevOps Escalation',
            type: 'escalation_policy_reference',
            self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
            html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          },
        },
        execution_context: { request_id: '0cc413fb-8e7d-4414-b4bc-b7578bf3ba77' },
        execution_time: '2021-01-05T16:33:51.951Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_ESCALATION_ID',
          summary: 'DevOps Escalation',
          type: 'escalation_policy_reference',
          self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
}
export const AuditRecordScheduleResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ASSIGN_TEAM_TO_SCHEDULE',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_TEAM123',
                  summary: 'Devops',
                  type: 'team_reference',
                  self: 'https://api.pagerduty.com/teams/PD_TEAM123',
                  html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
                },
              ],
              name: 'teams',
            },
          ],
          resource: {
            id: 'PD_SCHEDULE_ID',
            summary: 'DevOps Schedule',
            type: 'schedule_reference',
            self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
            html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
          },
        },
        execution_context: { request_id: '13a1c0c3-545c-4ebb-4115-662fff9d8ad' },
        execution_time: '2021-01-05T16:25:41.324Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_SCHEDULE_ID',
          summary: 'DevOps Schedule',
          type: 'schedule_reference',
          self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
          html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
        },
      },
      {
        id: 'PD_CREATE_SCHEDULE',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'DevOps Schedule' },
            { name: 'description', value: 'Our DevOps Team Schedule' },
            { name: 'time_zone', value: 'America/New_York' },
          ],
          resource: {
            id: 'PD_SCHEDULE_ID',
            summary: 'DevOps Schedule',
            type: 'schedule_reference',
            self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
            html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
          },
        },
        execution_context: { request_id: '13a1c0c3-545c-4ebb-4115-662fff9d8ad' },
        execution_time: '2021-01-05T16:25:41.315Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_SCHEDULE_ID',
          summary: 'DevOps Schedule',
          type: 'schedule_reference',
          self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
          html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
}
export const AuditRecordServiceResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORDID1_SERVICE_CREATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '3usr' },
        root_resource: { id: 'PN2YA40', type: 'service_reference', summary: 'Documentation Hub' },
        action: 'create',
        details: {
          resource: {
            id: 'PD_SERVICE_ID',
            type: 'service_reference',
            summary: 'Documentation Hub',
          },
          fields: [
            { name: 'name', value: 'Documentation Hub' },
            { name: 'description', value: 'Centralized documentation' },
            { name: 'incident_severity', value: 'always_high' },
            { name: 'alert_creation', value: 'create_alerts_and_incidents' },
            { name: 'auto_resolve_timeout', value: '' },
            { name: 'acknowledgement_timeout', value: '' },
            { name: 'alert_grouping', value: null },
            { name: 'alert_grouping_timeout', value: '' },
          ],
          references: [
            {
              name: 'escalation_policy',
              added: [
                { id: 'PD_SERVICE_ID', summary: 'Default', type: 'escalation_policy_reference' },
              ],
            },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
}
export const AuditRecordTeamResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORD_USER_ROLE_ON_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_TEAM123',
          type: 'team_reference',
          summary: 'my DevOps team',
          self: 'https://api.pagerduty.com/teams/PD_TEAM123',
          html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
        },
        action: 'update',
        details: {
          resource: {
            id: 'PD_ADMIN_USER123',
            type: 'user_reference',
            summary: 'AA Admin User',
            self: 'https://api.pagerduty.com/users/PD_ADMIN_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_ADMIN_USER123',
          },
          fields: [{ name: 'members.role', value: 'manager' }],
        },
      },
      {
        id: 'PDRECORD_USER_ADDED_TO_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: { id: 'PD_TEAM123', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PD_TEAM123', type: 'team_reference', summary: 'DevOps' },
          references: [
            {
              name: 'members',
              added: [
                {
                  id: 'PD_ADMIN_USER123',
                  type: 'user_reference',
                  summary: 'AA Admin User',
                  self: 'https://api.pagerduty.com/users/PD_ADMIN_USER123',
                  html_url: 'https://mydomain.pagerduty.com/users/PD_ADMIN_USER123',
                },
              ],
            },
          ],
        },
      },
      {
        id: 'PDRECORD_TEAM_CREATED',
        execution_time: '2020-06-04T15:25:04.113Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_TEAM123',
          type: 'team_reference',
          summary: 'DevOps',
          self: 'https://api.pagerduty.com/teams/PD_TEAM123',
          html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
        },
        action: 'create',
        details: {
          resource: {
            id: 'PD_TEAM123',
            type: 'team_reference',
            summary: 'DevOps',
            self: 'https://api.pagerduty.com/teams/PD_TEAM123',
            html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
          },
          fields: [
            { name: 'name', value: 'DevOps' },
            { name: 'description', value: 'MyDevOps Team' },
            { name: 'default_role', value: 'manager' },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
}
export const AuditRecordUserResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ADD_HIGH_URGENCY_NOTIFICATION',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_NOTIFICATION_RULE_HIGH',
                  summary: 'High Urgency (Email: Default)',
                  type: 'assignment_notification_rule_reference',
                },
              ],
              name: 'notification_rules',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.343Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_HIGH_URGENCY_EMAIL_CONTACT',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'start_delay_in_minutes', value: '0' },
            { name: 'urgency', value: 'high' },
          ],
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_method',
            },
          ],
          resource: {
            id: 'PD_NOTIFICATION_RULE_HIGH',
            summary: 'High Urgency (Email: Default)',
            type: 'assignment_notification_rule_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.343Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_LOW_URGENCY_EMAIL_RULE',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'start_delay_in_minutes', value: '0' },
            { name: 'urgency', value: 'low' },
          ],
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_method',
            },
          ],
          resource: {
            id: 'PD_NOTIFICATION_RULE_LOW',
            summary: 'Low Urgency (Email: Default)',
            type: 'assignment_notification_rule_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.335Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_LOW_URGENCY_EMAIL_CONTACT',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_NOTIFICATION_RULE_LOW',
                  summary: 'Low Urgency (Email: Default)',
                  type: 'assignment_notification_rule_reference',
                },
              ],
              name: 'notification_rules',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.335Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_EMAIL_CONTACT_FOR_USER',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'label', value: 'Default' },
            { name: 'type', value: 'email_contact_method' },
            { name: 'address', value: 'testuser@testabc123.com' },
          ],
          resource: {
            id: 'PD_CONTACT_METHOD',
            summary: 'Default',
            type: 'email_contact_method_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.327Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_EMAIL_CONTACT_TO_USER',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_methods',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.327Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_CREATE_USER',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'Test User' },
            { name: 'role', value: 'user' },
            { name: 'email', value: 'testuser@testabc123.com' },
            { name: 'time_zone', value: 'America/New_York' },
            { name: 'description', value: null },
            { name: 'job_title', value: null },
            { name: 'color', value: 'brown' },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:31.708Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
}
export const OrchestrationPathGlobalTypeResponseExample = {
  summary: 'Example Response',
  value: {
    orchestration_path: {
      type: 'global',
      parent: {
        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
        type: 'event_orchestration_reference',
      },
      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/global',
      sets: [
        {
          id: 'start',
          rules: [
            {
              label: 'Always apply some consistent event transformations to all events',
              id: 'c91f72f3',
              conditions: [],
              actions: {
                variables: [
                  {
                    name: 'hostname',
                    path: 'event.component',
                    value: 'hostname: (.*)',
                    type: 'regex',
                  },
                ],
                extractions: [
                  { template: '{{variables.hostname}}', target: 'event.custom_details.hostname' },
                  { source: 'event.source', regex: 'www (.*) service', target: 'event.source' },
                ],
                incident_type: 'PT10C33',
                incident_custom_field_updates: [
                  { id: 'PEXCK89', value: '#my-team-channel' },
                  { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                ],
                route_to: 'step-two',
              },
            },
          ],
        },
        {
          id: 'step-two',
          rules: [
            {
              label: 'All critical alerts should be treated as P1 incidents',
              id: '7c54529d',
              conditions: [{ expression: "event.severity matches 'critical'" }],
              actions: {
                priority: 'P0IN2KQ',
                suppress: false,
                incident_custom_field_updates: [{ id: 'PEXCK89', value: '#p1-incident-response' }],
              },
            },
            {
              label: 'Drop all events from the very-noisy monitoring tool',
              id: '1f6d9a33',
              conditions: [{ expression: "event.source matches part 'very-noisy'" }],
              actions: { drop_event: true },
            },
            {
              label:
                "Assign all database related incidents to the Database Team's escalation policy",
              id: '4314d9ce',
              conditions: [{ expression: "event.source matches 'prod-db'" }],
              actions: { escalation_policy: 'PEYSGVF' },
            },
            {
              label: 'Never bother the on-call for info-level events outside of work hours',
              id: 'cd770384',
              conditions: [
                {
                  expression:
                    "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                },
              ],
              actions: { suppress: true },
            },
          ],
        },
      ],
      catch_all: {
        actions: {
          suppress: true,
          incident_custom_field_updates: [
            { id: 'PEXCK89', value: '#general-incident-notifications' },
          ],
        },
      },
      created_at: '2021-11-18T16:42:01Z',
      created_by: {
        id: 'P8B9WR8',
        self: 'https://api.pagerduty.com/users/P8B9WR8',
        type: 'user_reference',
      },
      updated_at: '2021-11-18T16:42:01Z',
      updated_by: {
        id: 'P8B9WR8',
        self: 'https://api.pagerduty.com/users/P8B9WR8',
        type: 'user_reference',
      },
      version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
    },
  },
}
export const FeatureEnablementListResponseDefaultExample = {
  summary: 'Default Response (No Settings Configured)',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablements: [{ feature: 'aiops', enabled: true, updated_at: null }] },
}
export const FeatureEnablementListResponseSuccessExample = {
  summary: 'Success Response',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablements: [{ feature: 'aiops', enabled: true, updated_at: '2025-04-25T15:00:00Z' }] },
}
export const FeatureEnablementListResponseWarningForServiceExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablements: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          { message: 'Your account is not entitled to use AIOps features for this Service.' },
        ],
      },
    ],
  },
}
export const FeatureEnablementListResponseWarningForOrchestrationExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablements: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          {
            message:
              "You can't use AIOps functionality with this Orchestration because your account hasn't purchased AIOps",
          },
        ],
      },
    ],
  },
}
export const FeatureEnablementPutRequestEnableExample = {
  summary: 'Enable AIOps',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: { enabled: true } },
}
export const FeatureEnablementPutRequestDisableExample = {
  summary: 'Disable AIOps',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: { enabled: false } },
}
export const FeatureEnablementPutResponseSuccessExample = {
  summary: 'Success Response',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: [{ feature: 'aiops', enabled: true, updated_at: '2025-04-25T15:00:00Z' }] },
}
export const FeatureEnablementPutResponseWarningForServiceExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablement: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          { message: 'Your account is not entitled to use AIOps features for this Service.' },
        ],
      },
    ],
  },
}
export const FeatureEnablementPutResponseWarningForOrchestrationExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablement: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          {
            message:
              "You can't use AIOps functionality with this Orchestration because your account hasn't purchased AIOps",
          },
        ],
      },
    ],
  },
}
export const IpAllowListResponseExample = {
  summary: 'Example response',
  value: {
    ip_allow_list: {
      id: 'AGIS47HYOV6BDODBTMQKMPQPHU',
      type: 'ip_allow_list',
      state: 'enabled',
      cidr_entries: [
        { cidr: '192.168.1.0/24', description: 'Office VPN' },
        { cidr: '10.0.0.0/24', description: 'Data Center' },
      ],
      targets: [
        { type: 'surface', value: 'web' },
        { type: 'surface', value: 'mobile' },
      ],
    },
  },
}
export const CreateSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscription: {
      delivery_method: {
        type: 'http_delivery_method',
        url: 'https://example.com/receive_a_pagerduty_webhook',
        custom_headers: [{ name: 'header-name', value: 'header-value' }],
      },
      description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
      filter: { id: 'P393ZNQ', type: 'service_reference' },
      oauth_client_id: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
      type: 'webhook_subscription',
    },
  },
}
export const GetSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscription: {
      delivery_method: {
        id: 'PF9KMXH',
        secret: null,
        temporarily_disabled: false,
        type: 'http_delivery_method',
        url: 'https://example.com/receive_a_pagerduty_webhook',
        custom_headers: [{ name: 'your-header-name', value: '-- redacted --' }],
      },
      description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
      filter: { id: 'P393ZNQ', type: 'service_reference' },
      oauth_client: {
        id: 'AGLRZQ2PGR5B7EQ52DTT4ZJERY',
        type: 'oauth_client_reference',
        summary: 'PagerDuty Webhook Integration',
      },
      id: 'PY1OL64',
      type: 'webhook_subscription',
      active: true,
    },
  },
}
export const ListSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscriptions: [
      {
        delivery_method: {
          id: 'PF9KMXH',
          secret: null,
          type: 'http_delivery_method',
          url: 'https://example.com/receive_a_pagerduty_webhook',
          custom_headers: [{ name: 'your-header-name', value: '-- redacted --' }],
        },
        description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
        events: [
          'incident.acknowledged',
          'incident.annotated',
          'incident.delegated',
          'incident.escalated',
          'incident.priority_updated',
          'incident.reassigned',
          'incident.resolved',
          'incident.responder.added',
          'incident.responder.replied',
          'incident.triggered',
          'incident.unacknowledged',
        ],
        filter: { id: 'P393ZNQ', type: 'service_reference' },
        oauth_client: {
          id: 'AGLRZQ2PGR5B7EQ52DTT4ZJERY',
          type: 'oauth_client_reference',
          summary: 'PagerDuty Webhook Integration',
        },
        id: 'PY1OL64',
        type: 'webhook_subscription',
        active: true,
      },
    ],
    limit: 25,
    offset: 0,
    total: null,
    more: false,
  },
}
export const PutSubscriptionExampleExample = {
  summary: 'Update Subscribed Events',
  value: {
    webhook_subscription: {
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
    },
  },
}
export const GetOAuthClientExampleExample = {
  summary: 'Get OAuth Client',
  value: {
    oauth_client: {
      id: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
      type: 'oauth_client',
      name: 'PagerDuty Webhook Integration',
      client_id: 'oauth-client-id',
      scope: null,
      token_url: 'https://foo.oauth-server.com/oauth_token.do',
      grant_type: 'client_credentials',
      status: 'active',
    },
  },
}
export const ListOAuthClientsExampleExample = {
  summary: 'List OAuth Clients',
  value: {
    oauth_clients: [
      {
        id: 'AGLMVG7ZUZ567GK2HMOWBGNWEU',
        type: 'oauth_client',
        name: 'Test OAuth Client',
        client_id: 'test_client_id',
        scope: 'read write',
        token_url: 'https://example.com/oauth/token',
        grant_type: 'client_credentials',
        status: 'active',
      },
    ],
  },
}
export const CreateOAuthClientExampleExample = {
  summary: 'Create OAuth Client',
  value: {
    oauth_client: {
      name: 'PagerDuty Webhook Integration',
      client_id: 'oauth-client-id',
      client_secret: 'oauth-secret-id',
      token_url: 'https://foo.oauth-server.com/oauth_token.do',
      grant_type: 'client_credentials',
    },
  },
}
export const UpdateOAuthClientExampleExample = {
  summary: 'Update OAuth Client',
  value: { oauth_client: { name: 'Updated ServiceNow Integration', scope: 'read write admin' } },
}
export const WorkflowIntegrationExampleExample = {
  summary: 'Response Example',
  value: {
    integration: [
      {
        id: 'http-api',
        type: 'workflow_integration',
        domain_name: 'pagerduty.com',
        package_name: 'http-api',
        name: 'Web API',
        description: 'Create fast, custom connections to apps without integrations.',
        icon_svg:
          '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M14 18V20H17C17.8333 20 18.5417 19.7083 19.125 19.125C19.7083 18.5417 20 17.8333 20 17V15C20 14.7167 20.0958 14.4792 20.2875 14.2875C20.4792 14.0958 20.7167 14 21 14H22V10H21C20.7167 10 20.4792 9.90417 20.2875 9.7125C20.0958 9.52083 20 9.28333 20 9V7C20 6.16667 19.7083 5.45833 19.125 4.875C18.5417 4.29167 17.8333 4 17 4H14V6H17C17.2833 6 17.5208 6.09583 17.7125 6.2875C17.9042 6.47917 18 6.71667 18 7V9C18 9.63333 18.1833 10.2083 18.55 10.725C18.9167 11.2417 19.4 11.6083 20 11.825V12.175C19.4 12.3917 18.9167 12.7583 18.55 13.275C18.1833 13.7917 18 14.3667 18 15V17C18 17.2833 17.9042 17.5208 17.7125 17.7125C17.5208 17.9042 17.2833 18 17 18H14ZM4.875 19.125C5.45833 19.7083 6.16667 20 7 20H10V18H7C6.71667 18 6.47917 17.9042 6.2875 17.7125C6.09583 17.5208 6 17.2833 6 17V15C6 14.3667 5.81667 13.7917 5.45 13.275C5.08333 12.7583 4.6 12.3917 4 12.175V11.825C4.6 11.6083 5.08333 11.2417 5.45 10.725C5.81667 10.2083 6 9.63333 6 9V7C6 6.71667 6.09583 6.47917 6.2875 6.2875C6.47917 6.09583 6.71667 6 7 6H10V4H7C6.16667 4 5.45833 4.29167 4.875 4.875C4.29167 5.45833 4 6.16667 4 7V9C4 9.28333 3.90417 9.52083 3.7125 9.7125C3.52083 9.90417 3.28333 10 3 10H2V14H3C3.28333 14 3.52083 14.0958 3.7125 14.2875C3.90417 14.4792 4 14.7167 4 15V17C4 17.8333 4.29167 18.5417 4.875 19.125ZM6.9375 13.5625C7.22917 13.8542 7.58333 14 8 14C8.41667 14 8.77083 13.8542 9.0625 13.5625C9.35417 13.2708 9.5 12.9167 9.5 12.5C9.5 12.0833 9.35417 11.7292 9.0625 11.4375C8.77083 11.1458 8.41667 11 8 11C7.58333 11 7.22917 11.1458 6.9375 11.4375C6.64583 11.7292 6.5 12.0833 6.5 12.5C6.5 12.9167 6.64583 13.2708 6.9375 13.5625ZM10.9375 13.5625C11.2292 13.8542 11.5833 14 12 14C12.4167 14 12.7708 13.8542 13.0625 13.5625C13.3542 13.2708 13.5 12.9167 13.5 12.5C13.5 12.0833 13.3542 11.7292 13.0625 11.4375C12.7708 11.1458 12.4167 11 12 11C11.5833 11 11.2292 11.1458 10.9375 11.4375C10.6458 11.7292 10.5 12.0833 10.5 12.5C10.5 12.9167 10.6458 13.2708 10.9375 13.5625ZM16 14C15.5833 14 15.2292 13.8542 14.9375 13.5625C14.6458 13.2708 14.5 12.9167 14.5 12.5C14.5 12.0833 14.6458 11.7292 14.9375 11.4375C15.2292 11.1458 15.5833 11 16 11C16.4167 11 16.7708 11.1458 17.0625 11.4375C17.3542 11.7292 17.5 12.0833 17.5 12.5C17.5 12.9167 17.3542 13.2708 17.0625 13.5625C16.7708 13.8542 16.4167 14 16 14Z" />\n</svg>\n',
        tags: ['integration'],
        search_keywords: ['web', 'api', 'rest', 'http', 'headers'],
        is_deprecated: false,
        entitled: true,
        application: null,
        configuration_schema: {
          $schema: 'https://json-schema.org/draft/2020-12/schema',
          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/configuration.json',
          title: 'Web API Integration Configuration',
          description: 'The configuration of a workflow integration connection to Web API',
          type: 'object',
          properties: {
            'Redacted Authentication Headers': {
              type: 'text',
              description: 'Stores the redacted versions of the sensitive authentication headers',
              is_hidden: true,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 2,
            },
            'Allowed Hostnames': {
              type: 'text',
              description:
                'Enter the hostnames to allow sending these credentials to, one per line. An asterisk (*) may be used for subdomains. Ex: "example.com", "subdomain.example.com" or "*.example.com"',
              is_hidden: false,
              advanced: false,
              metadata: '{"format":"textarea"}',
              default_value: null,
              restrictions: null,
              display_order: 3,
              format: 'TEXTAREA',
            },
            'Health Check URL': {
              type: 'text',
              description: 'Enter a url to monitor the health of this connection.',
              is_hidden: false,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 4,
            },
            'Health Check Method': {
              type: 'singleChoice',
              description: 'Select which HTTP method to use for the health check request.',
              is_hidden: false,
              advanced: false,
              metadata: '',
              default_value: 'HEAD',
              restrictions: { choices: ['HEAD', 'GET'] },
              display_order: 5,
            },
            'Existing Connection': {
              type: 'connection',
              description: 'Existing connection to update, if any',
              is_hidden: true,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 6,
              connection_type_id: 'pagerduty.com:http-api:integration:1',
            },
          },
          required: ['Allowed Hostnames'],
        },
        secrets_schema: {
          $schema: 'https://json-schema.org/draft/2020-12/schema',
          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/secrets.json',
          title: 'Web API Integration Secrets',
          description: 'The secrets of a workflow integration connection to Web API',
          type: 'object',
          properties: {
            'Authentication Headers': {
              type: 'text',
              description:
                'Enter the headers to include in Web API calls made with this connection, one per line. Ex: "Authorization: Bearer XXXX"',
              is_hidden: false,
              advanced: false,
              metadata: '{"format":"textarea"}',
              default_value: null,
              restrictions: null,
              display_order: 1,
              format: 'TEXTAREA',
            },
            required: ['Authentication Headers'],
          },
        },
        html_url: 'https://subdomain.pagerduty.com/workflows/integrations/http-api',
        self: 'https://api.pagerduty.com/workflows/integrations/http-api',
        created_at: '2024-06-18T18:41:27.1+00:00',
        created_by: {
          id: 'P7F68N8',
          type: 'user_reference',
          summary: 'John Smith',
          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
          self: 'https://api.pagerduty.com/users/P7F68N8',
        },
      },
    ],
  },
}
export const WorkflowIntegrationConnectionExampleExample = {
  summary: 'Response Example',
  value: {
    connection: [
      {
        id: '5a8e88bb-2acd-4035-8f02-163c10f917b8',
        type: 'workflow_integration_connection',
        integration_id: 'http-api',
        name: 'My Connection',
        service_url: 'https://webhook.site',
        external_id: 'My Connection',
        external_id_label: 'Connection Name',
        is_default: true,
        health: {
          is_healthy: true,
          last_checked_at: '2024-07-18T21:16:51.511+00:00',
          health_message: 'Healthy',
        },
        configuration: {
          'Health Check URL': 'https://example.com/health',
          'Allowed Hostnames': 'webhook.site',
          'Health Check Method': 'GET',
          'Redacted Authentication Headers': 'x-api-key: ****',
        },
        secrets: null,
        teams: [],
        apps: [],
        html_url:
          'https://subdomain.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
        self: 'https://api.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
        created_at: '2024-06-18T18:41:27.1+00:00',
        created_by: {
          id: 'P7F68N8',
          type: 'user_reference',
          summary: 'John Smith',
          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
          self: 'https://api.pagerduty.com/users/P7F68N8',
        },
      },
    ],
  },
}
export const CreateWorkflowIntegrationConnectionExampleExample = {
  summary: 'Create or update Workflow Integration Connection example.',
  value: {
    connection: {
      name: 'My Connection',
      service_url: 'https://webhook.site',
      external_id: 'My Connection',
      external_id_label: 'Connection Name',
      configuration: {
        'Health Check URL': 'https://example.com/health',
        'Allowed Hostnames': 'webhook.site',
        'Health Check Method': 'GET',
      },
      secrets: { 'Authentication Headers': 'x-api-key: 1234abcd' },
      is_default: true,
      teams: [],
      apps: [],
    },
  },
}
