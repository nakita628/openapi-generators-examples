import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ServiceNowFieldMappingSchema = v.pipe(
  v.object({
    servicenow_field: v.pipe(
      v.string(),
      v.description(
        'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
      ),
    ),
    event_field: v.pipe(
      v.string(),
      v.description('The event field that the ServiceNow value is mapped to.'),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['query', 'enriched', 'discriminator']),
        v.description(
          "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ServiceNowFieldMapping' }),
)

export type ServiceNowFieldMapping = v.InferOutput<typeof ServiceNowFieldMappingSchema>

export const ServiceNowTableSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description(
          'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
        ),
      ),
      ci_table_name: v.pipe(
        v.string(),
        v.description(
          'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
        ),
      ),
      query_filter: v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
        ),
      ),
      field_mappings: v.pipe(
        v.array(ServiceNowFieldMappingSchema),
        v.description(
          'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
        ),
      ),
      status: v.pipe(
        v.picklist(['disabled', 'syncing', 'active', 'error']),
        v.description(
          'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the table configuration was created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the table configuration was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      deleted_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceNowTable' }),
)

export type ServiceNowTable = v.InferOutput<typeof ServiceNowTableSchema>

export const ServiceNowCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
        ),
        v.metadata({ readOnly: true }),
      ),
      instance_endpoint: v.pipe(
        v.string(),
        v.description(
          'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
        ),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
        ),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'The ServiceNow password. Only accepted in requests and never returned in responses.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the credentials were created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the credentials were last updated.'),
        v.metadata({ readOnly: true }),
      ),
      deleted_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date/time the credentials were deleted, or `null` if they have not been deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceNowCredentials' }),
)

export type ServiceNowCredentials = v.InferOutput<typeof ServiceNowCredentialsSchema>

export const ServiceNowIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The name of the integration.')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('An optional description of the integration.'),
      ),
      cmdb_tables: v.pipe(
        v.array(ServiceNowTableSchema),
        v.description(
          'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
        ),
      ),
      credentials: v.pipe(
        v.nullable(ServiceNowCredentialsSchema),
        v.description(
          'The ServiceNow credentials associated with the account, or `null` if no credentials have been configured. Credentials are managed through the credentials endpoints, not through this object.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the integration was created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the integration was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceNowIntegration' }),
)

export type ServiceNowIntegration = v.InferOutput<typeof ServiceNowIntegrationSchema>

export const ServiceNowFieldMappingInputSchema = v.pipe(
  v.object({
    servicenow_field: v.pipe(
      v.string(),
      v.description(
        'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
      ),
    ),
    event_field: v.pipe(
      v.string(),
      v.description('The event field that the ServiceNow value is mapped to.'),
    ),
    type: v.optional(
      v.pipe(
        v.literal('query'),
        v.description(
          'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ServiceNowFieldMappingInput' }),
)

export type ServiceNowFieldMappingInput = v.InferOutput<typeof ServiceNowFieldMappingInputSchema>

export const ServiceNowTableInputSchema = v.pipe(
  v.object({
    display_name: v.pipe(
      v.string(),
      v.description(
        'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
      ),
    ),
    ci_table_name: v.pipe(
      v.string(),
      v.description(
        'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
      ),
    ),
    query_filter: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
        ),
      ),
    ),
    field_mappings: v.pipe(
      v.pipe(v.array(ServiceNowFieldMappingInputSchema), v.minLength(2), v.maxLength(20)),
      v.description(
        'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
      ),
    ),
  }),
  v.metadata({ ref: 'ServiceNowTableInput' }),
)

export type ServiceNowTableInput = v.InferOutput<typeof ServiceNowTableInputSchema>

export const ServiceNowCredentialsInputSchema = v.pipe(
  v.object({
    instance_endpoint: v.pipe(
      v.string(),
      v.description(
        'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'The ServiceNow password. Only accepted in requests and never returned in responses.',
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'ServiceNowCredentialsInput' }),
)

export type ServiceNowCredentialsInput = v.InferOutput<typeof ServiceNowCredentialsInputSchema>

export const EnrichmentFieldSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description('The name of the field. Unique within the schema (case-insensitive).'),
    ),
    type: v.pipe(
      v.picklist(['query', 'enriched', 'discriminator']),
      v.description(
        'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
      ),
    ),
  }),
  v.metadata({ ref: 'EnrichmentField' }),
)

export type EnrichmentField = v.InferOutput<typeof EnrichmentFieldSchema>

export const EnrichmentSchemaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the enrichment schema.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the resource.'),
        v.metadata({ examples: ['enrichment_schema'], readOnly: true }),
      ),
      integration_type: v.pipe(
        v.picklist(['CSV', 'SERVICENOW']),
        v.description(
          'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('Display name of the enrichment schema.'),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2048))),
        v.description('Description of this set of enrichment data.'),
      ),
      fields: v.pipe(
        v.pipe(v.array(EnrichmentFieldSchema), v.minLength(2), v.maxLength(25)),
        v.description(
          'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the schema was created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the schema was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      deleted_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Timestamp when the schema was deleted, or `null` if it has not been deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'EnrichmentSchema' }),
)

export type EnrichmentSchema = v.InferOutput<typeof EnrichmentSchemaSchema>

export const EnrichmentRecordSchema = v.pipe(
  v.partial(
    v.object({
      record_id: v.pipe(
        v.string(),
        v.description('Unique identifier for this enrichment record.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the resource.'),
        v.metadata({ examples: ['enrichment_record'], readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the record was created.'),
        v.metadata({ readOnly: true }),
      ),
      enrichment_data: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The enrichment data for this record, as key-value pairs keyed by field name.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EnrichmentRecord' }),
)

export type EnrichmentRecord = v.InferOutput<typeof EnrichmentRecordSchema>

export const ReferenceSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['type', 'id'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ContactMethodReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(
      v.object({
        type: v.picklist([
          'email_contact_method_reference',
          'phone_contact_method_reference',
          'push_notification_contact_method_reference',
          'sms_contact_method_reference',
          'whatsapp_contact_method_reference',
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'ContactMethodReference' }),
)

export type ContactMethodReference = v.InferOutput<typeof ContactMethodReferenceSchema>

export const StatusUpdateNotificationRuleSchema = v.pipe(
  v.pipe(
    v.object({ contact_method: ContactMethodReferenceSchema }),
    v.description('A rule for contacting the user for Incident Status Updates.'),
    v.metadata({
      examples: [{ contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' } }],
    }),
  ),
  v.metadata({ ref: 'StatusUpdateNotificationRule' }),
)

export type StatusUpdateNotificationRule = v.InferOutput<typeof StatusUpdateNotificationRuleSchema>

export const AnalyticsModelSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.partial(
          v.object({
            created_at_start: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
              ),
              v.metadata({ examples: ['2024-01-01T00:00:00+05:00'] }),
            ),
            created_at_end: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
              ),
              v.metadata({ examples: ['2024-02-01T00:00:00Z'] }),
            ),
            urgency: v.pipe(
              v.picklist(['high', 'low']),
              v.description(
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              ),
              v.metadata({ examples: ['high'] }),
            ),
            major: v.pipe(
              v.boolean(),
              v.description(
                'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
              ),
              v.metadata({ examples: [true] }),
            ),
            min_ackowledgements: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            min_timeout_escalations: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            min_manual_escalations: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            team_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
            ),
            service_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']] }),
            ),
            escalation_policy_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['PDJXDF3', 'PG4EHNS']] }),
            ),
            priority_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
            ),
            priority_names: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['P1', 'P2', 'P3']] }),
            ),
            pd_advance_used: v.pipe(
              v.boolean(),
              v.description(
                'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description(
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
        ),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description(
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        ),
        v.metadata({ examples: ['Etc/UTC'] }),
      ),
      order: v.pipe(
        v.picklist(['asc', 'desc']),
        v.description(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
      ),
      order_by: v.pipe(
        v.string(),
        v.description('The column that was used for ordering the results.'),
        v.metadata({ examples: ['created_at'] }),
      ),
      aggregate_unit: v.pipe(
        v.nullable(v.picklist(['day', 'week', 'month'])),
        v.description(
          'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        ),
        v.metadata({ examples: ['day'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsModel' }),
)

export type AnalyticsModel = v.InferOutput<typeof AnalyticsModelSchema>

export const AnalyticsIncidentMetricsSchema = v.pipe(
  v.partial(
    v.object({
      mean_assignment_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
        ),
      ),
      mean_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
        ),
      ),
      mean_engaged_user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
        ),
      ),
      mean_seconds_to_engage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
        ),
      ),
      mean_seconds_to_first_ack: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean time between the start of an incident, and the first responder to acknowledge.',
        ),
      ),
      mean_seconds_to_mobilize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
        ),
      ),
      mean_seconds_to_resolve: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Mean time from when an incident was triggered until it was resolved.'),
      ),
      mean_user_defined_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
        ),
      ),
      range_start: v.pipe(
        v.string(),
        v.description(
          'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
        ),
      ),
      service_id: v.pipe(
        v.string(),
        v.description(
          'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
        ),
      ),
      service_name: v.pipe(
        v.string(),
        v.description(
          'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
        ),
      ),
      team_id: v.pipe(
        v.string(),
        v.description(
          'ID of the team to which the incident was assigned. Not included when aggregating by all.',
        ),
      ),
      team_name: v.pipe(
        v.string(),
        v.description(
          'Name of the team to which the incident was assigned. Not included when aggregating by all.',
        ),
      ),
      total_business_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
        ),
      ),
      total_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
        ),
      ),
      total_escalation_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
        ),
      ),
      total_incident_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of incidents that were created.'),
      ),
      total_incidents_acknowledged: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
        ),
      ),
      total_incidents_auto_resolved: v.pipe(
        v.any(),
        v.description(
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
        ),
      ),
      total_incidents_manual_escalated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were manually escalated.'),
      ),
      total_incidents_reassigned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were reassigned.'),
      ),
      total_incidents_timeout_escalated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were escalated due to timeouts.'),
      ),
      total_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique interruptions.'),
      ),
      total_notifications: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of incident notifications sent via email, SMS, phone call and push.',
        ),
      ),
      total_off_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
        ),
      ),
      total_sleep_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
        ),
      ),
      total_snoozed_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of seconds incidents were snoozed.'),
      ),
      total_user_defined_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
        ),
      ),
      up_time_pct: v.pipe(
        v.number(),
        v.description(
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsIncidentMetrics' }),
)

export type AnalyticsIncidentMetrics = v.InferOutput<typeof AnalyticsIncidentMetricsSchema>

export const AnalyticsIncidentMetricsEscalationPolicySchema = v.pipe(
  v.partial(
    v.object({
      distinct_responder_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Distinct count of responders who engaged in incidents on the escalation policy',
        ),
      ),
      escalation_policy_id: v.pipe(
        v.string(),
        v.description(
          'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
        ),
      ),
      escalation_policy_name: v.pipe(
        v.string(),
        v.description(
          'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
        ),
      ),
      mean_assignment_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
        ),
      ),
      mean_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
        ),
      ),
      mean_engaged_user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
        ),
      ),
      mean_seconds_to_engage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
        ),
      ),
      mean_seconds_to_first_ack: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean time between the start of an incident, and the first responder to acknowledge.',
        ),
      ),
      mean_seconds_to_mobilize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
        ),
      ),
      mean_seconds_to_resolve: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Mean time from when an incident was triggered until it was resolved.'),
      ),
      mean_user_defined_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
        ),
      ),
      range_start: v.pipe(
        v.string(),
        v.description(
          'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
        ),
      ),
      team_id: v.pipe(
        v.string(),
        v.description(
          'ID of the team the incident was assigned to. Not included when aggregating by all.',
        ),
      ),
      team_name: v.pipe(
        v.string(),
        v.description(
          'Name of the team the incident was assigned to. Not included when aggregating by all.',
        ),
      ),
      total_business_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
        ),
      ),
      total_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
        ),
      ),
      total_escalation_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
        ),
      ),
      total_incident_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of incidents that were created.'),
      ),
      total_incidents_acknowledged: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
        ),
      ),
      total_incidents_auto_resolved: v.pipe(
        v.any(),
        v.description(
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
        ),
      ),
      total_incidents_manual_escalated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were manually escalated.'),
      ),
      total_incidents_reassigned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were reassigned.'),
      ),
      total_incidents_timeout_escalated: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents that were escalated due to timeouts.'),
      ),
      total_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique interruptions.'),
      ),
      total_notifications: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of incident notifications sent via email, SMS, phone call and push.',
        ),
      ),
      total_off_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
        ),
      ),
      total_sleep_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
        ),
      ),
      total_snoozed_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of seconds incidents were snoozed.'),
      ),
      total_user_defined_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
        ),
      ),
      up_time_pct: v.pipe(
        v.number(),
        v.description(
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsIncidentMetricsEscalationPolicy' }),
)

export type AnalyticsIncidentMetricsEscalationPolicy = v.InferOutput<
  typeof AnalyticsIncidentMetricsEscalationPolicySchema
>

export const AnalyticsPdAdvanceUsageFilterSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.partial(
          v.object({
            created_at_start: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
              ),
              v.metadata({ examples: ['2024-01-01T00:00:00+05:00'] }),
            ),
            created_at_end: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
              ),
              v.metadata({ examples: ['2024-02-01T00:00:00Z'] }),
            ),
            incident_created_at_start: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
              ),
              v.metadata({ examples: ['2024-01-01T00:00:00+05:00'] }),
            ),
            incident_created_at_end: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
              ),
              v.metadata({ examples: ['2024-02-01T00:00:00Z'] }),
            ),
            urgency: v.pipe(
              v.picklist(['high', 'low']),
              v.description(
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              ),
              v.metadata({ examples: ['high'] }),
            ),
            major: v.pipe(
              v.boolean(),
              v.description(
                'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
              ),
              v.metadata({ examples: [true] }),
            ),
            min_ackowledgements: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            min_timeout_escalations: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            min_manual_escalations: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
              ),
              v.metadata({ examples: [1] }),
            ),
            team_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
            ),
            service_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']] }),
            ),
            escalation_policy_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['PDJXDF3', 'PG4EHNS']] }),
            ),
            priority_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
            ),
            priority_names: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['P1', 'P2', 'P3']] }),
            ),
          }),
        ),
        v.description(
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
        ),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description(
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        ),
        v.metadata({ examples: ['Etc/UTC'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsPdAdvanceUsageFilter' }),
)

export type AnalyticsPdAdvanceUsageFilter = v.InferOutput<
  typeof AnalyticsPdAdvanceUsageFilterSchema
>

export const AnalyticsResponderFilterSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.partial(
          v.object({
            date_range_start: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
              ),
              v.metadata({ examples: ['2023-10-01T00:00:00+05:00'] }),
            ),
            date_range_end: v.pipe(
              v.string(),
              v.description(
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
              ),
              v.metadata({ examples: ['2023-10-01T00:00:00Z'] }),
            ),
            urgency: v.pipe(
              v.picklist(['high', 'low']),
              v.description(
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              ),
              v.metadata({ examples: ['high'] }),
            ),
            team_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
            ),
            responder_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
              ),
              v.metadata({ examples: [['PDJXDF3', 'PG4EHNS']] }),
            ),
            priority_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
            ),
            priority_names: v.pipe(
              v.array(v.string()),
              v.description(
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              ),
              v.metadata({ examples: [['P1', 'P2', 'P3']] }),
            ),
          }),
        ),
        v.description(
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
        ),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('The time zone to use for the results and grouping.'),
        v.metadata({ examples: ['Etc/UTC'] }),
      ),
      order: v.pipe(
        v.picklist(['asc', 'desc']),
        v.description(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
      ),
      order_by: v.pipe(
        v.string(),
        v.description('The column that was used for ordering the results.'),
        v.metadata({ examples: ['user_id'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsResponderFilter' }),
)

export type AnalyticsResponderFilter = v.InferOutput<typeof AnalyticsResponderFilterSchema>

export const AnalyticsResponderMetricsSchema = v.pipe(
  v.partial(
    v.object({
      mean_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
        ),
      ),
      mean_time_to_acknowledge_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
        ),
      ),
      responder_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the responder (user). Not included when aggregating by all responders.',
        ),
      ),
      responder_name: v.pipe(
        v.string(),
        v.description(
          'Name of the responder (user). Not included when aggregating by all responders.',
        ),
      ),
      team_id: v.pipe(
        v.string(),
        v.description(
          'ID of the team associated with the responder. Not included when aggregating by all responders.',
        ),
      ),
      team_name: v.pipe(
        v.string(),
        v.description(
          'Name of the team associated with the responder. Not included when aggregating by all responders.',
        ),
      ),
      total_business_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
        ),
      ),
      total_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
        ),
      ),
      total_incident_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of incidents that were created.'),
      ),
      total_incidents_acknowledged: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
        ),
      ),
      total_incidents_manual_escalated_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
        ),
      ),
      total_incidents_manual_escalated_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents the user was manually escalated to.'),
      ),
      total_incidents_reassigned_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
        ),
      ),
      total_incidents_reassigned_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents the user was reassigned to.'),
      ),
      total_incidents_timeout_escalated_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of the user’s assigned incidents that were escalated due to timeouts.',
        ),
      ),
      total_incidents_timeout_escalated_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of incidents the user was escalated to due to timeouts.'),
      ),
      total_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique interruptions.'),
      ),
      total_notifications: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total count of incident notifications sent via email, SMS, phone call and push.',
        ),
      ),
      total_off_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
        ),
      ),
      total_seconds_on_call: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total seconds the responder was on call.'),
      ),
      total_seconds_on_call_level_1: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total seconds the responder was on call at level 1 of their escalation policy.',
        ),
      ),
      total_seconds_on_call_level_2_plus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
        ),
      ),
      total_sleep_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsResponderMetrics' }),
)

export type AnalyticsResponderMetrics = v.InferOutput<typeof AnalyticsResponderMetricsSchema>

export const AnalyticsRawIncidentSchema = v.pipe(
  v.partial(
    v.object({
      acknowledged_user_ids: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the users who acknowledged the incident.'),
      ),
      acknowledged_user_names: v.pipe(
        v.array(v.string()),
        v.description('The names of the users who acknowledged the incident.'),
      ),
      acknowledgement_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of acknowledgements in the incident.'),
      ),
      active_user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of responders who either acknowledged the incident or accepted a responder request.',
        ),
      ),
      assigned_user_ids: v.pipe(
        v.array(v.string()),
        v.description('The IDs of the users who were assigned the incident.'),
      ),
      assigned_user_names: v.pipe(
        v.array(v.string()),
        v.description('The names of the users who were assigned the incident.'),
      ),
      assignment_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
        ),
      ),
      auto_resolved: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
        ),
      ),
      business_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
        ),
      ),
      created_at: v.pipe(v.string(), v.description('Timestamp of when the incident was created.')),
      updated_at: v.pipe(
        v.string(),
        v.description(
          'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The incident description')),
      engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
        ),
      ),
      engaged_user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
        ),
      ),
      escalation_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
        ),
      ),
      escalation_policy_id: v.pipe(
        v.string(),
        v.description('ID of the escalation policy the incident was assigned to.'),
      ),
      escalation_policy_name: v.pipe(
        v.string(),
        v.description('Name of the escalation policy the incident was assigned to.'),
      ),
      id: v.pipe(v.string(), v.description('Incident ID')),
      incident_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The PagerDuty incident number.'),
      ),
      incident_type_id: v.pipe(v.string(), v.description('ID of the Incident Type.')),
      incident_type_name: v.pipe(v.string(), v.description('The name of the Incident Type.')),
      joined_user_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of the users who either acknowledged the incident or accepted a responder request.',
        ),
      ),
      joined_user_names: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of the users who either acknowledged the incident or accepted a responder request.',
        ),
      ),
      major: v.pipe(
        v.boolean(),
        v.description(
          'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
        ),
      ),
      manual_escalation_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of manual escalations in the incident.'),
      ),
      off_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
        ),
      ),
      priority_id: v.pipe(
        v.nullable(v.string()),
        v.description("ID of the incident's priority level."),
      ),
      priority_name: v.pipe(
        v.nullable(v.string()),
        v.description('The user-provided short name of the priority.'),
      ),
      priority_order: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The numerical value used to sort priorities. Higher values are higher priority.',
        ),
      ),
      reassignment_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of reassignments in the incident.'),
      ),
      resolved_at: v.pipe(
        v.string(),
        v.description('Timestamp of when the incident was resolved.'),
      ),
      resolved_by_user_id: v.pipe(
        v.string(),
        v.description('ID of the user who resolved the incident.'),
      ),
      resolved_by_user_name: v.pipe(
        v.string(),
        v.description('Name of the user who resolved the incident.'),
      ),
      seconds_to_engage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
        ),
      ),
      seconds_to_first_ack: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time between the start of an incident, and the first responder to acknowledge.',
        ),
      ),
      seconds_to_mobilize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
        ),
      ),
      seconds_to_resolve: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time from when an incident was triggered until it was resolved.'),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('ID of the service that the incident triggered on.'),
      ),
      service_name: v.pipe(
        v.string(),
        v.description('Name of the service that the incident triggered on.'),
      ),
      sleep_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
        ),
      ),
      snoozed_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total seconds the incident has been snoozed for.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
        ),
      ),
      team_id: v.pipe(
        v.nullable(v.string()),
        v.description('ID of the team the incident was assigned to.'),
      ),
      team_name: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the team the incident was assigned to.'),
      ),
      timeout_escalation_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of timeout escalations in the incident.'),
      ),
      total_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of unique interruptions in the incident.'),
      ),
      total_notifications: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of notifications sent for the incident.'),
      ),
      urgency: v.pipe(v.string(), v.description('Notification level')),
      user_defined_effort_seconds: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsRawIncident' }),
)

export type AnalyticsRawIncident = v.InferOutput<typeof AnalyticsRawIncidentSchema>

export const AnalyticsRawIncidentResponsesSchema = v.pipe(
  v.partial(
    v.object({
      responder_name: v.pipe(
        v.string(),
        v.description('Name of the user associated with the Incident Response.'),
      ),
      responder_id: v.pipe(
        v.string(),
        v.description('ID of the user associated with the Incident Response.'),
      ),
      response_status: v.pipe(
        v.picklist(['joined', 'pending', 'declined']),
        v.description("Status of the user's interaction with the Incident notification."),
      ),
      responder_type: v.pipe(
        v.picklist(['assigned', 'reassigned', 'escalated', 'added_responder']),
        v.description(
          'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
        ),
      ),
      requested_at: v.pipe(v.string(), v.description('Timestamp of when the user was requested.')),
      responded_at: v.pipe(
        v.string(),
        v.description('Timestamp of when the user responded to the request.'),
      ),
      time_to_respond_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsRawIncidentResponses' }),
)

export type AnalyticsRawIncidentResponses = v.InferOutput<
  typeof AnalyticsRawIncidentResponsesSchema
>

export const AnalyticsRawResponderIncidentsSchema = v.pipe(
  v.partial(
    v.object({
      incident_created_at: v.pipe(
        v.string(),
        v.description('Timestamp of when the incident was created.'),
      ),
      incident_description: v.pipe(v.string(), v.description('The incident description.')),
      incident_id: v.pipe(v.string(), v.description('Incident ID')),
      incident_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The PagerDuty incident number.'),
      ),
      incident_priority_id: v.pipe(
        v.nullable(v.string()),
        v.description("ID of the incident's priority level."),
      ),
      incident_priority_name: v.pipe(
        v.nullable(v.string()),
        v.description('The user-provided short name of the priority.'),
      ),
      incident_priority_order: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The numerical value used to sort priorities. Higher values are higher priority.',
        ),
      ),
      incident_urgency: v.pipe(v.string(), v.description('Notification level')),
      mean_time_to_acknowledge_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
        ),
      ),
      responder_id: v.pipe(v.string(), v.description('ID of the responder.')),
      responder_name: v.pipe(v.string(), v.description('Name of the responder.')),
      service_id: v.pipe(
        v.string(),
        v.description('ID of the service that the incident triggered on.'),
      ),
      service_name: v.pipe(
        v.string(),
        v.description('Name of the service that the incident triggered on.'),
      ),
      service_team_id: v.pipe(
        v.nullable(v.string()),
        v.description('ID of the team that owns the related service.'),
      ),
      service_team_name: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the team that owns the related service.'),
      ),
      total_acknowledgements: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total acknowledgements from the responder on the incident.'),
      ),
      total_business_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
        ),
      ),
      total_engaged_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
        ),
      ),
      total_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions for the responder during the incident.',
        ),
      ),
      total_manual_escalations_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total times the responder was manually escalated away from the incident.'),
      ),
      total_manual_escalations_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total times the responder was manually escalated to the incident.'),
      ),
      total_off_hour_interruptions: v.pipe(
        v.string(),
        v.description(
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
        ),
      ),
      total_reassignments_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total times the responder was reassigned away from the incident.'),
      ),
      total_reassignments_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total times the responder was reassigned to the incident.'),
      ),
      total_sleep_hour_interruptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
        ),
      ),
      total_timeout_escalations_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total times the responder was escalated away from the incident due to timeout.',
        ),
      ),
      total_timeout_escalations_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total times the responder was escalated to the incident due to timeout.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsRawResponderIncidents' }),
)

export type AnalyticsRawResponderIncidents = v.InferOutput<
  typeof AnalyticsRawResponderIncidentsSchema
>

export const AnalyticsRawUserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Obfuscated ID of the user.')),
      user_name: v.pipe(v.string(), v.description('Name of the user.')),
      email: v.pipe(v.string(), v.description('Email of the user.')),
      account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Account ID the user belongs to.'),
      ),
      description: v.pipe(v.nullable(v.string()), v.description('User description, if available.')),
      time_zone: v.pipe(v.nullable(v.string()), v.description("User's configured time zone.")),
      role: v.pipe(v.string(), v.description("User's role in the account.")),
      team_id: v.pipe(
        v.nullable(v.string()),
        v.description('ID of the team the user belongs to, if any.'),
      ),
      team_name: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the team the user belongs to, if any.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp indicating when the user was created.'),
      ),
      last_sign_in_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description("Timestamp of the user's last sign-in, if available."),
      ),
      default_notification_channel_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of notification channels configured for this user.'),
      ),
      escalation_policies_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of escalation policies this user is part of.'),
      ),
      schedules_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of schedules this user is part of.'),
      ),
      channel_types_configured: v.pipe(
        v.array(v.string()),
        v.description('List of notification channel types configured for this user.'),
      ),
      team_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of teams this user belongs to.'),
      ),
      downloaded_mobile_app: v.pipe(
        v.boolean(),
        v.description('Whether the user has downloaded the mobile app.'),
      ),
      notification_methods: v.pipe(
        v.boolean(),
        v.description('Whether the user has notification methods configured.'),
      ),
      on_escalation_policy: v.pipe(
        v.boolean(),
        v.description('Whether the user is part of any escalation policy.'),
      ),
      on_schedule: v.pipe(v.boolean(), v.description('Whether the user is part of any schedule.')),
      signed_up: v.pipe(
        v.boolean(),
        v.description('Whether the user has signed up (based on last_sign_in_at not being null).'),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsRawUser' }),
)

export type AnalyticsRawUser = v.InferOutput<typeof AnalyticsRawUserSchema>

export const AnalyticsUserFilterConditionsSchema = v.pipe(
  v.partial(
    v.object({
      created_at_start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start of the date range to search'),
      ),
      created_at_end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the date range to search'),
      ),
      team_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of team IDs. Only users belonging to these teams will be included in results.',
        ),
      ),
      user_ids: v.pipe(
        v.array(v.string()),
        v.description('An array of user IDs. Only these users will be included in results.'),
      ),
      role_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of role IDs. Only users with these roles will be included in results.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsUserFilterConditions' }),
)

export type AnalyticsUserFilterConditions = v.InferOutput<
  typeof AnalyticsUserFilterConditionsSchema
>

export const AnalyticsUserFilterSchema = v.pipe(
  v.object({
    filters: v.optional(AnalyticsUserFilterConditionsSchema),
    time_zone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        ),
        v.metadata({ examples: ['Etc/UTC'] }),
      ),
    ),
    order: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description(
        'The order in which the results were sorted; asc for ascending, desc for descending.',
      ),
    ),
    order_by: v.pipe(
      v.optional(v.string(), 'user_id'),
      v.description('The column that was used for ordering the results.'),
      v.metadata({ examples: ['user_id'] }),
    ),
    aggregate_unit: v.optional(
      v.pipe(
        v.nullable(v.picklist(['day', 'week', 'month'])),
        v.description(
          'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
        ),
        v.metadata({ examples: ['day'] }),
      ),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1000),
      v.description(
        'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
      ),
    ),
    starting_after: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
        ),
      ),
    ),
    ending_before: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AnalyticsUserFilter' }),
)

export type AnalyticsUserFilter = v.InferOutput<typeof AnalyticsUserFilterSchema>

export const AnalyticsUserMetricsSchema = v.pipe(
  v.partial(
    v.object({
      total_downloaded_mobile_app_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users who have downloaded the mobile app.'),
      ),
      total_downloaded_mobile_app_percentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The percentage of users who have downloaded the mobile app.'),
      ),
      total_on_escalation_policy_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users who are on at least one escalation policy.'),
      ),
      total_on_escalation_policy_percentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The percentage of users who are on at least one escalation policy.'),
      ),
      total_signed_up_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users who have signed up (completed onboarding).'),
      ),
      total_signed_up_percentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The percentage of users who have signed up.'),
      ),
      total_user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of users in the account that match the filters.'),
      ),
      total_with_notification_methods_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users who have at least one notification method configured.'),
      ),
      total_with_notification_methods_percentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The percentage of users who have at least one notification method configured.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnalyticsUserMetrics' }),
)

export type AnalyticsUserMetrics = v.InferOutput<typeof AnalyticsUserMetricsSchema>

export const UserReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('user_reference') }))]),
  v.metadata({ ref: 'UserReference' }),
)

export type UserReference = v.InferOutput<typeof UserReferenceSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      type: v.pipe(
        v.picklist([
          'sms_notification',
          'email_notification',
          'phone_notification',
          'push_notification',
        ]),
        v.description('The type of notification.'),
        v.metadata({ readOnly: true }),
      ),
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the notification was sent'),
        v.metadata({ readOnly: true }),
      ),
      address: v.pipe(
        v.string(),
        v.description(
          'The address where the notification was sent. This will be null for notification type `push_notification`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      user: UserReferenceSchema,
      conferenceAddress: v.pipe(v.string(), v.description('The address of the conference bridge')),
      status: v.string(),
      '': v.string(),
    }),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.union([
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.description('Will be `nagios`')),
          summary: v.pipe(v.string(), v.description('Same as `host`')),
          host: v.pipe(v.string(), v.description('Nagios host')),
          service: v.pipe(
            v.string(),
            v.description('Nagios service that created the event, if applicable'),
          ),
          state: v.pipe(v.string(), v.description('State that caused the event')),
          details: v.pipe(v.object({}), v.description('Additional details of the incident')),
        }),
      ),
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.description('Will be `api`')),
          summary: v.pipe(v.string(), v.description('Same as `description`')),
          service_key: v.pipe(v.string(), v.description('API service key')),
          description: v.pipe(v.string(), v.description('Description of the event')),
          incident_key: v.pipe(v.string(), v.description('Incident deduping string')),
          details: v.pipe(v.object({}), v.description('Additional details of the incident')),
        }),
      ),
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.description('Will be `email`')),
          summary: v.pipe(v.string(), v.description('Same as `subject`')),
          to: v.pipe(v.string(), v.description('To address of the email')),
          from: v.pipe(v.string(), v.description('From address of the email')),
          subject: v.pipe(v.string(), v.description('Subject of the email')),
          body: v.pipe(v.string(), v.description('Body of the email')),
          body_content_type: v.pipe(
            v.string(),
            v.description('Content type of the email body. Will be `text/plain` or `text/html`'),
          ),
          raw_url: v.pipe(v.string(), v.description('URL for raw text of email')),
          html_url: v.pipe(
            v.string(),
            v.description(
              'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
            ),
          ),
        }),
      ),
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.description('Will be `web_trigger`')),
          summary: v.pipe(v.string(), v.description('Same as `subject`')),
          subject: v.pipe(v.string(), v.description('Subject of the web trigger')),
          details: v.pipe(v.string(), v.description('Details about the web trigger')),
        }),
      ),
      v.object({
        type: v.pipe(v.string(), v.description('Will be `website`')),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
            ),
          ),
        ),
      }),
    ]),
    v.description(
      'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
    ),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const AgentReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.pipe(
      v.partial(
        v.object({
          type: v.picklist(['user_reference', 'service_reference', 'integration_reference']),
        }),
      ),
      v.description(
        'The agent (user, service or integration) that created or modified the Incident Log Entry.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ]),
  v.metadata({ ref: 'AgentReference' }),
)

export type AgentReference = v.InferOutput<typeof AgentReferenceSchema>

export const ContextSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['link', 'image']),
      v.description('The type of context being attached to the incident.'),
    ),
    href: v.optional(v.pipe(v.string(), v.description("The link's target url"))),
    src: v.optional(v.pipe(v.string(), v.description("The image's source url"))),
    text: v.optional(v.pipe(v.string(), v.description('The alternate display for an image'))),
  }),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ServiceReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('service_reference') }))]),
  v.metadata({ ref: 'ServiceReference' }),
)

export type ServiceReference = v.InferOutput<typeof ServiceReferenceSchema>

export const IncidentReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('incident_reference') }))]),
  v.metadata({ ref: 'IncidentReference' }),
)

export type IncidentReference = v.InferOutput<typeof IncidentReferenceSchema>

export const TeamReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('team_reference') }))]),
  v.metadata({ ref: 'TeamReference' }),
)

export type TeamReference = v.InferOutput<typeof TeamReferenceSchema>

export const LogEntrySchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        type: v.picklist([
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
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time at which the log entry was created.'),
          v.metadata({ readOnly: true }),
        ),
        channel: ChannelSchema,
        agent: AgentReferenceSchema,
        note: v.pipe(
          v.string(),
          v.description(
            'Optional field containing a note, if one was included with the log entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        contexts: v.pipe(
          v.array(ContextSchema),
          v.description(
            'Contexts to be included with the trigger such as links to graphs or images.',
          ),
          v.metadata({ readOnly: true }),
        ),
        service: ServiceReferenceSchema,
        incident: IncidentReferenceSchema,
        teams: v.pipe(
          v.array(TeamReferenceSchema),
          v.description('Will consist of references unless included'),
          v.metadata({ readOnly: true }),
        ),
        event_details: v.pipe(
          v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Additional details about the event.')),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
        changeset: v.pipe(
          v.array(v.string()),
          v.description('String record of custom field updates'),
          v.metadata({
            examples: [['Updated serial_number to 123', 'Updated affected_room to ["Queen West"]']],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'LogEntry' }),
)

export type LogEntry = v.InferOutput<typeof LogEntrySchema>

export const FieldValueChangeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('field_value_change_log_entry') })),
  ]),
  v.metadata({ ref: 'FieldValueChangeLogEntry' }),
)

export type FieldValueChangeLogEntry = v.InferOutput<typeof FieldValueChangeLogEntrySchema>

export const CustomFieldValueChangeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('custom_field_value_change_log_entry') })),
  ]),
  v.metadata({ ref: 'CustomFieldValueChangeLogEntry' }),
)

export type CustomFieldValueChangeLogEntry = v.InferOutput<
  typeof CustomFieldValueChangeLogEntrySchema
>

export const AuditRecordSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      self: v.optional(v.pipe(v.nullable(v.string()), v.description('Record URL.'))),
      execution_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date/time the action executed, in ISO8601 format and millisecond precision.',
        ),
      ),
      execution_context: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.object({
                request_id: v.pipe(v.nullable(v.string()), v.description('Request Id')),
                remote_address: v.pipe(v.nullable(v.string()), v.description('remote address')),
              }),
            ),
          ),
          v.description('Action execution context'),
        ),
      ),
      actors: v.optional(v.nullable(v.array(ReferenceSchema))),
      method: v.pipe(
        v.object({
          description: v.optional(v.nullable(v.string())),
          truncated_token: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                "Truncated token containing the last 4 chars of the token's actual value.",
              ),
              v.metadata({ examples: ['3xyz'] }),
            ),
          ),
          type: AuditMethodTypeSchemaParamsSchema,
        }),
        v.description('The method information'),
      ),
      root_resource: ReferenceSchema,
      action: v.pipe(v.string(), v.metadata({ examples: ['create'] })),
      details: v.optional(
        v.pipe(
          v.nullable(
            v.object({
              resource: ReferenceSchema,
              fields: v.optional(
                v.pipe(
                  v.nullable(
                    v.array(
                      v.pipe(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the resource field'),
                            v.metadata({ examples: ['name'] }),
                          ),
                          description: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Human readable description of the resource field'),
                              v.metadata({ examples: ['First and Last name'] }),
                            ),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('new or updated value of the field'),
                              v.metadata({ examples: ['Jonathan'] }),
                            ),
                          ),
                          before_value: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('previous or deleted value of the field'),
                              v.metadata({ examples: ['John'] }),
                            ),
                          ),
                        }),
                        v.description(
                          "Information about the affected field.\nWhen available, field's before and after values are returned:\n  \n#### Resource creation\n- `value` MAY be returned\n\n#### Resource update\n- `value` MAY be returned\n- `before_value` MAY be returned\n\n#### Resource deletion\n- `before_value` MAY be returned\n",
                        ),
                      ),
                    ),
                  ),
                  v.description(
                    'A set of fields that have been affected.\nThe fields that have not been affected MAY be returned.\n',
                  ),
                ),
              ),
              references: v.optional(
                v.pipe(
                  v.nullable(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the reference field'),
                          v.metadata({ examples: ['team_members'] }),
                        ),
                        description: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Human readable description of the references field'),
                            v.metadata({ examples: ['First and Last name'] }),
                          ),
                        ),
                        added: v.optional(v.nullable(v.array(ReferenceSchema))),
                        removed: v.optional(v.nullable(v.array(ReferenceSchema))),
                      }),
                    ),
                  ),
                  v.description('A set of references that have been affected.'),
                ),
              ),
            }),
          ),
          v.description(
            'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
          ),
        ),
      ),
    }),
    v.description('An Audit Trail record'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'AuditRecord' }),
)

export type AuditRecord = v.InferOutput<typeof AuditRecordSchema>

export const AuditMetadataSchema = v.pipe(
  v.partial(
    v.object({
      messages: v.nullable(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Message about the result'] }))),
      ),
    }),
  ),
  v.metadata({ ref: 'AuditMetadata' }),
)

export type AuditMetadata = v.InferOutput<typeof AuditMetadataSchema>

export const CursorPaginationSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
      ),
      v.metadata({ readOnly: true }),
    ),
    next_cursor: v.pipe(
      v.nullable(v.string()),
      v.description(
        'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
      ),
      v.metadata({ examples: ['dXNlcjaVMzc5V0ZYTlo='], readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'CursorPagination' }),
)

export type CursorPagination = v.InferOutput<typeof CursorPaginationSchema>

export const AuditRecordResponseSchemaSchema = v.pipe(
  v.intersect([
    v.object({
      records: v.array(AuditRecordSchema),
      response_metadata: v.optional(v.nullable(v.union([AuditMetadataSchema]))),
    }),
    CursorPaginationSchema,
  ]),
  v.metadata({ ref: 'AuditRecordResponseSchema' }),
)

export type AuditRecordResponseSchema = v.InferOutput<typeof AuditRecordResponseSchemaSchema>

export const AutoPauseNotificationsParametersSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether alerts should be automatically suspended when identified as transient',
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.union([
            v.literal(0),
            v.literal(120),
            v.literal(180),
            v.literal(300),
            v.literal(600),
            v.literal(900),
          ]),
          v.description(
            'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
          ),
        ),
      ),
      recommended_timeout: v.optional(
        v.pipe(
          v.union([v.literal(120), v.literal(180), v.literal(300), v.literal(600), v.literal(900)]),
          v.description(
            'The recommended timeout setting for this service based on prior alert patterns.',
          ),
        ),
      ),
    }),
    v.description(
      'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
    ),
    v.metadata({ examples: [{ enabled: true, timeout: 300 }] }),
  ),
  v.metadata({ ref: 'AutoPauseNotificationsParameters' }),
)

export type AutoPauseNotificationsParameters = v.InferOutput<
  typeof AutoPauseNotificationsParametersSchema
>

export const AutomationActionsRunnerTypeEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['sidecar', 'runbook']),
    v.description(
      'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
    ),
    v.metadata({ examples: ['runbook'] }),
  ),
  v.metadata({ ref: 'AutomationActionsRunnerTypeEnum' }),
)

export type AutomationActionsRunnerTypeEnum = v.InferOutput<
  typeof AutomationActionsRunnerTypeEnumSchema
>

export const AutomationActionsRunbookBaseURISchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
    ),
    v.metadata({ examples: ['subdomain'] }),
  ),
  v.metadata({ ref: 'AutomationActionsRunbookBaseURI' }),
)

export type AutomationActionsRunbookBaseURI = v.InferOutput<
  typeof AutomationActionsRunbookBaseURISchema
>

export const AutomationActionsRunnerStatusEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['Configured', 'NotConfigured']),
    v.description(
      'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
    ),
    v.metadata({ examples: ['Configured'] }),
  ),
  v.metadata({ ref: 'AutomationActionsRunnerStatusEnum' }),
)

export type AutomationActionsRunnerStatusEnum = v.InferOutput<
  typeof AutomationActionsRunnerStatusEnumSchema
>

export const AutomationActionsUserPermissionsSchema = v.pipe(
  v.object({
    permissions: v.pipe(
      v.array(v.picklist(['create', 'update', 'delete', 'invoke'])),
      v.metadata({ examples: [['update', 'delete']] }),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsUserPermissions' }),
)

export type AutomationActionsUserPermissions = v.InferOutput<
  typeof AutomationActionsUserPermissionsSchema
>

export const AutomationActionsRunnerSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.pipe(
        v.looseObject({
          runner_type: AutomationActionsRunnerTypeEnumSchema,
          name: v.pipe(v.string(), v.metadata({ examples: ['us-west-2 prod runner'] })),
          description: v.optional(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'us-west-2 runner provisioned in the production environment by the SRE team',
                ],
              }),
            ),
          ),
          last_seen: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: AutomationActionsRunnerStatusEnumSchema,
          creation_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          runbook_base_uri: v.optional(AutomationActionsRunbookBaseURISchema),
          teams: v.optional(
            v.pipe(
              v.array(TeamReferenceSchema),
              v.description('The list of teams associated with the Runner'),
              v.metadata({ readOnly: true }),
            ),
          ),
          privileges: v.optional(AutomationActionsUserPermissionsSchema),
          associated_actions: v.optional(
            v.pipe(
              v.intersect([
                v.object({
                  actions: v.array(
                    v.intersect([
                      ReferenceSchema,
                      v.partial(v.object({ type: v.literal('action_reference') })),
                    ]),
                  ),
                }),
                v.object({
                  more: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether more actions exist for the Runner.'),
                  ),
                }),
              ]),
              v.description(
                'References to at most 3 actions associated with the Runner. Use appropriate endpoints to retrieve the full list of associated actions.',
              ),
            ),
          ),
          metadata: v.optional(v.pipe(v.object({}), v.description('Additional metadata'))),
        }),
        v.check((input) => ['id', 'type'].every((key) => key in input)),
      ),
      v.description(
        'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
      ),
    ),
  ]),
  v.metadata({ ref: 'AutomationActionsRunner' }),
)

export type AutomationActionsRunner = v.InferOutput<typeof AutomationActionsRunnerSchema>

export const AutomationActionsRunnerRunbookBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['us-west-2 prod runner'] }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.metadata({
          examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
        }),
      ),
      runbook_base_uri: AutomationActionsRunbookBaseURISchema,
      runbook_api_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomationActionsRunnerRunbookBody' }),
)

export type AutomationActionsRunnerRunbookBody = v.InferOutput<
  typeof AutomationActionsRunnerRunbookBodySchema
>

export const AutomationActionsRunnerRunbookPostBodySchema = v.pipe(
  v.object({
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.metadata({ examples: ['us-west-2 prod runner'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.metadata({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    ),
    runbook_base_uri: AutomationActionsRunbookBaseURISchema,
    runbook_api_key: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
      ),
    ),
    teams: v.optional(
      v.pipe(
        v.array(TeamReferenceSchema),
        v.description('The list of teams associated with the Runner'),
      ),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsRunnerRunbookPostBody' }),
)

export type AutomationActionsRunnerRunbookPostBody = v.InferOutput<
  typeof AutomationActionsRunnerRunbookPostBodySchema
>

export const AutomationActionsRunnerSidecarBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['us-west-2 prod runner'] }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.metadata({
          examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'AutomationActionsRunnerSidecarBody' }),
)

export type AutomationActionsRunnerSidecarBody = v.InferOutput<
  typeof AutomationActionsRunnerSidecarBodySchema
>

export const AutomationActionsRunnerSidecarPostBodySchema = v.pipe(
  v.object({
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.metadata({ examples: ['us-west-2 prod runner'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.metadata({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    ),
    teams: v.optional(
      v.pipe(
        v.array(TeamReferenceSchema),
        v.description('The list of teams associated with the Runner'),
      ),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsRunnerSidecarPostBody' }),
)

export type AutomationActionsRunnerSidecarPostBody = v.InferOutput<
  typeof AutomationActionsRunnerSidecarPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = v.pipe(
  v.object({
    process_automation_job_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(36)),
      v.metadata({ examples: ['79c199bba1aff6e519f198457f5ec0fc'] }),
    ),
    process_automation_job_arguments: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
        ),
        v.metadata({ examples: ['-env production'] }),
      ),
    ),
    process_automation_node_filter: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
        ),
        v.metadata({ examples: ['mynode1 !nodename: mynode2'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsProcessAutomationJobActionDataReference' }),
)

export type AutomationActionsProcessAutomationJobActionDataReference = v.InferOutput<
  typeof AutomationActionsProcessAutomationJobActionDataReferenceSchema
>

export const AutomationActionsScriptActionDataReferenceSchema = v.pipe(
  v.object({
    script: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16777215)),
      v.description(
        'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
      ),
      v.metadata({ examples: ['print("Hello from a Python script!")'] }),
    ),
    invocation_command: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(65535)),
        v.description(
          'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
        ),
        v.metadata({ examples: ['/usr/local/bin/python3'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsScriptActionDataReference' }),
)

export type AutomationActionsScriptActionDataReference = v.InferOutput<
  typeof AutomationActionsScriptActionDataReferenceSchema
>

export const AutomationActionsInvocationSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.looseObject({
        action_snapshot: v.intersect([
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Restart apache'] })),
            action_type: AutomationActionsActionTypeSchemaParamsSchema,
          }),
          v.partial(
            v.object({
              action_data_reference: v.union([
                AutomationActionsProcessAutomationJobActionDataReferenceSchema,
                AutomationActionsScriptActionDataReferenceSchema,
              ]),
            }),
          ),
        ]),
        runner_id: v.string(),
        timing: v.pipe(
          v.array(
            v.object({
              timestamp: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time'),
              ),
              state: AutomationActionsInvocationStateSchemaParamsSchema,
            }),
          ),
          v.description(
            "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("The duration of the invocation's execution time."),
            v.metadata({ examples: [23] }),
          ),
        ),
        state: AutomationActionsInvocationStateSchemaParamsSchema,
        action_id: v.string(),
        metadata: v.object({
          agent: v.union([
            UserReferenceSchema,
            v.unknown(),
            v.unknown(),
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['PT4KHRS'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['incident_workflow_reference'] })),
            }),
          ]),
          incident: v.optional(IncidentReferenceSchema),
        }),
      }),
      v.check((input) => ['id', 'type'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'AutomationActionsInvocation' }),
)

export type AutomationActionsInvocation = v.InferOutput<typeof AutomationActionsInvocationSchema>

export const AutomationActionsActionClassificationEnumSchema = v.pipe(
  v.nullable(v.picklist(['diagnostic', 'remediation'])),
  v.metadata({ ref: 'AutomationActionsActionClassificationEnum' }),
)

export type AutomationActionsActionClassificationEnum = v.InferOutput<
  typeof AutomationActionsActionClassificationEnumSchema
>

export const AutomationActionsAbstractActionSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.pipe(
        v.looseObject({
          name: v.pipe(v.string(), v.metadata({ examples: ['Restart apache'] })),
          description: v.optional(
            v.pipe(
              v.string(),
              v.metadata({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
            ),
          ),
          action_type: AutomationActionsActionTypeSchemaParamsSchema,
          action_classification: v.optional(AutomationActionsActionClassificationEnumSchema),
          runner: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
          runner_type: v.optional(AutomationActionsRunnerTypeEnumSchema),
          services: v.optional(v.array(ServiceReferenceSchema)),
          privileges: v.optional(AutomationActionsUserPermissionsSchema),
          metadata: v.optional(v.object({})),
          creation_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time'),
          ),
          modify_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time'),
          ),
          last_run: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time'),
            ),
          ),
          last_run_by: v.optional(
            v.union([
              UserReferenceSchema,
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['/5471da24-eecd-42e2-ac38-a32b2d907406/service/P000000'],
                  }),
                ),
                type: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['event_orchestration_reference'] }),
                ),
              }),
              v.unknown(),
            ]),
          ),
          only_invocable_on_unresolved_incidents: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, the action can only be invoked against an unresolved incident.',
            ),
            v.metadata({ examples: [false] }),
          ),
          allow_invocation_manually: v.pipe(
            v.optional(v.boolean(), true),
            v.description('If true, the action can only be invoked manually by a user.'),
            v.metadata({ examples: [true] }),
          ),
          allow_invocation_from_event_orchestration: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'If true, the action can only be invoked automatically by an Event Orchestration.',
            ),
            v.metadata({ examples: [true] }),
          ),
          map_to_all_services: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If true, the action will be associated with every service.'),
            v.metadata({ examples: [false] }),
          ),
        }),
        v.check((input) => ['id', 'type'].every((key) => key in input)),
      ),
      v.description(
        'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
      ),
    ),
  ]),
  v.metadata({ ref: 'AutomationActionsAbstractAction' }),
)

export type AutomationActionsAbstractAction = v.InferOutput<
  typeof AutomationActionsAbstractActionSchema
>

export const AutomationActionsAbstractActionPostBodySchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.metadata({ examples: ['Restart apache'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.metadata({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
    ),
    action_classification: v.optional(AutomationActionsActionClassificationEnumSchema),
    action_type: AutomationActionsActionTypeSchemaParamsSchema,
    runner: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.metadata({ examples: ['1a6763bd-b1ad-458f-a347-6c8a9bea2d70'] }),
      ),
    ),
    services: v.optional(v.array(ServiceReferenceSchema)),
    teams: v.optional(v.array(TeamReferenceSchema)),
    only_invocable_on_unresolved_incidents: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, the action can only be invoked against an unresolved incident.'),
      v.metadata({ examples: [false] }),
    ),
    allow_invocation_manually: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If true, the action can only be invoked manually by a user.'),
      v.metadata({ examples: [true] }),
    ),
    allow_invocation_from_event_orchestration: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, the action can only be invoked automatically by an Event Orchestration.',
      ),
      v.metadata({ examples: [true] }),
    ),
    map_to_all_services: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, the action will be associated with every service.'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsAbstractActionPostBody' }),
)

export type AutomationActionsAbstractActionPostBody = v.InferOutput<
  typeof AutomationActionsAbstractActionPostBodySchema
>

export const AutomationActionsAbstractActionPutBodySchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['Restart apache'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.metadata({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
      ),
    ),
    action_classification: v.optional(AutomationActionsActionClassificationEnumSchema),
    action_type: v.optional(AutomationActionsActionTypeSchemaParamsSchema),
    runner: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
    only_invocable_on_unresolved_incidents: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, the action can only be invoked against an unresolved incident.'),
      v.metadata({ examples: [false] }),
    ),
    allow_invocation_manually: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If true, the action can only be invoked manually by a user.'),
      v.metadata({ examples: [true] }),
    ),
    allow_invocation_from_event_orchestration: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, the action can only be invoked automatically by an Event Orchestration.',
      ),
      v.metadata({ examples: [true] }),
    ),
    map_to_all_services: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, the action will be associated with every service.'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'AutomationActionsAbstractActionPutBody' }),
)

export type AutomationActionsAbstractActionPutBody = v.InferOutput<
  typeof AutomationActionsAbstractActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionSchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionSchema,
    v.object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  ]),
  v.metadata({ ref: 'AutomationActionsProcessAutomationJobAction' }),
)

export type AutomationActionsProcessAutomationJobAction = v.InferOutput<
  typeof AutomationActionsProcessAutomationJobActionSchema
>

export const AutomationActionsProcessAutomationJobActionPostBodySchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionPostBodySchema,
    v.object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  ]),
  v.metadata({ ref: 'AutomationActionsProcessAutomationJobActionPostBody' }),
)

export type AutomationActionsProcessAutomationJobActionPostBody = v.InferOutput<
  typeof AutomationActionsProcessAutomationJobActionPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionPutBodySchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionPutBodySchema,
    v.partial(
      v.object({
        action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'AutomationActionsProcessAutomationJobActionPutBody' }),
)

export type AutomationActionsProcessAutomationJobActionPutBody = v.InferOutput<
  typeof AutomationActionsProcessAutomationJobActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = v.pipe(
  v.intersect([
    AutomationActionsProcessAutomationJobActionSchema,
    v.partial(v.object({ teams: v.array(TeamReferenceSchema) })),
  ]),
  v.metadata({ ref: 'AutomationActionsProcessAutomationJobActionWithTeams' }),
)

export type AutomationActionsProcessAutomationJobActionWithTeams = v.InferOutput<
  typeof AutomationActionsProcessAutomationJobActionWithTeamsSchema
>

export const AutomationActionsScriptActionSchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionSchema,
    v.object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  ]),
  v.metadata({ ref: 'AutomationActionsScriptAction' }),
)

export type AutomationActionsScriptAction = v.InferOutput<
  typeof AutomationActionsScriptActionSchema
>

export const AutomationActionsScriptActionPostBodySchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionPostBodySchema,
    v.object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  ]),
  v.metadata({ ref: 'AutomationActionsScriptActionPostBody' }),
)

export type AutomationActionsScriptActionPostBody = v.InferOutput<
  typeof AutomationActionsScriptActionPostBodySchema
>

export const AutomationActionsScriptActionPutBodySchema = v.pipe(
  v.intersect([
    AutomationActionsAbstractActionPutBodySchema,
    v.partial(
      v.object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
    ),
  ]),
  v.metadata({ ref: 'AutomationActionsScriptActionPutBody' }),
)

export type AutomationActionsScriptActionPutBody = v.InferOutput<
  typeof AutomationActionsScriptActionPutBodySchema
>

export const AutomationActionsScriptActionWithTeamsSchema = v.pipe(
  v.intersect([
    AutomationActionsScriptActionSchema,
    v.partial(v.object({ teams: v.array(TeamReferenceSchema) })),
  ]),
  v.metadata({ ref: 'AutomationActionsScriptActionWithTeams' }),
)

export type AutomationActionsScriptActionWithTeams = v.InferOutput<
  typeof AutomationActionsScriptActionWithTeamsSchema
>

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aggregate: v.pipe(
          v.literal('all, any'),
          v.description(
            'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
          ),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
          ),
        ),
        time_window: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(3600)),
          v.description(
            'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
          ),
        ),
        recommended_time_window: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The configuration for Content Based Intelligent Alert Grouping'),
  ),
  v.metadata({ ref: 'ContentBasedIntelligentAlertGroupingConfiguration' }),
)

export type ContentBasedIntelligentAlertGroupingConfiguration = v.InferOutput<
  typeof ContentBasedIntelligentAlertGroupingConfigurationSchema
>

export const EventRuleActionsCommonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotate: v.pipe(
          v.nullable(
            v.object({ value: v.pipe(v.string(), v.description('The content of the note.')) }),
          ),
          v.description('Set a note on the resulting incident.'),
        ),
        event_action: v.pipe(
          v.nullable(v.object({ value: v.picklist(['trigger', 'resolve']) })),
          v.description('Set whether the resulting alert status is trigger or resolve.'),
        ),
        extractions: v.pipe(
          v.array(
            v.union([
              v.object({
                target: v.pipe(
                  v.string(),
                  v.description('The PD-CEF field that will be set with the value from the regex.'),
                ),
                source: v.pipe(
                  v.string(),
                  v.description(
                    'The path to the event field where the regex will be applied to extract a value.',
                  ),
                ),
                regex: v.pipe(
                  v.string(),
                  v.description(
                    'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
                  ),
                ),
              }),
              v.object({
                target: v.pipe(
                  v.string(),
                  v.description('The PD-CEF field that will be set with the value from the regex.'),
                ),
                template: v.pipe(
                  v.string(),
                  v.description(
                    'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
                  ),
                  v.metadata({ examples: ['Error number {{count}} on host {{host}}'] }),
                ),
              }),
            ]),
          ),
          v.description(
            'Dynamically extract values to set and modify new and existing PD-CEF fields.',
          ),
        ),
        priority: v.pipe(
          v.nullable(v.object({ value: v.pipe(v.string(), v.description('The priority ID.')) })),
          v.description(
            'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
          ),
        ),
        severity: v.pipe(
          v.nullable(v.object({ value: v.picklist(['info', 'warning', 'error', 'critical']) })),
          v.description('Set the severity of the resulting alert.'),
        ),
        suppress: v.pipe(
          v.object({
            value: v.boolean(),
            threshold_value: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of occurences needed during the window of time to trigger the theshold.',
                ),
              ),
            ),
            threshold_time_unit: v.optional(
              v.pipe(
                v.picklist(['seconds', 'minutes', 'hours']),
                v.description('The time unit for the window of time.'),
              ),
            ),
            threshold_time_amount: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The amount of time units for the window of time.'),
              ),
            ),
          }),
          v.description(
            'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
          ),
        ),
        suspend: v.pipe(
          v.nullable(
            v.object({
              value: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The amount of time to suspend the alert in seconds.'),
              ),
            }),
          ),
          v.description(
            'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
          ),
        ),
      }),
    ),
    v.description(
      'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
    ),
  ),
  v.metadata({ ref: 'EventRuleActionsCommon' }),
)

export type EventRuleActionsCommon = v.InferOutput<typeof EventRuleActionsCommonSchema>

export const ServiceEventRuleSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
          ),
        ),
        actions: EventRuleActionsCommonSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'ServiceEventRule' }),
)

export type ServiceEventRule = v.InferOutput<typeof ServiceEventRuleSchema>

export const EventEnrichmentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the Event Enrichment.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The name of the Event Enrichment.')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description("A description of this Event Enrichment's purpose."),
      ),
      is_default: v.pipe(
        v.boolean(),
        v.description('Indicates whether this Event Enrichment is the account default.'),
        v.metadata({ readOnly: true }),
      ),
      associated_services: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of Services associated with this Event Enrichment.'),
        v.metadata({ readOnly: true }),
      ),
      associated_event_orchestrations: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of Event Orchestrations associated with this Event Enrichment.'),
        v.metadata({ readOnly: true }),
      ),
      team: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the team.')),
              type: v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
        ),
        v.description('Reference to the team that owns this Event Enrichment.'),
      ),
      privileges: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              permissions: v.pipe(
                v.array(v.picklist(['read', 'update', 'delete'])),
                v.description(
                  'The list of permissions the current user has for this Event Enrichment.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the Event Enrichment was created.'),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ readOnly: true })),
              type: v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
        ),
        v.description('Reference to the user that created the Event Enrichment.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the Event Enrichment was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      updated_by: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ readOnly: true })),
              type: v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible.'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
        ),
        v.description('Reference to the user that last updated the Event Enrichment.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The API show URL at which the object is accessible.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventEnrichment' }),
)

export type EventEnrichment = v.InferOutput<typeof EventEnrichmentSchema>

export const EventEnrichmentAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['service_reference', 'event_orchestration_reference']),
          v.description('The type of the associated resource.'),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the associated Service or Event Orchestration.'),
        ),
        summary: v.pipe(
          v.string(),
          v.description('The name of the associated Service or Event Orchestration.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The API show URL at which the associated resource is accessible.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An association between an Event Enrichment and a Service or Event Orchestration.',
    ),
  ),
  v.metadata({ ref: 'EventEnrichmentAssociation' }),
)

export type EventEnrichmentAssociation = v.InferOutput<typeof EventEnrichmentAssociationSchema>

export const EventEnrichmentReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the Event Enrichment.')),
        type: v.pipe(
          v.literal('event_enrichment_reference'),
          v.description('A string that determines the schema of the object.'),
        ),
        summary: v.pipe(
          v.string(),
          v.description(
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The API show URL at which the object is accessible.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A reference to an Event Enrichment object.'),
  ),
  v.metadata({ ref: 'EventEnrichmentReference' }),
)

export type EventEnrichmentReference = v.InferOutput<typeof EventEnrichmentReferenceSchema>

export const EventEnrichmentDefaultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        default: v.pipe(
          v.nullable(EventEnrichmentReferenceSchema),
          v.description('The current account default Event Enrichment. Null if no default is set.'),
        ),
        previous_default: v.pipe(
          v.nullable(EventEnrichmentReferenceSchema),
          v.description(
            'The previous account default Event Enrichment, if one was replaced. Only present after a PUT request.',
          ),
        ),
      }),
    ),
    v.description(
      'The account default Event Enrichment, along with the previous default if one was replaced.',
    ),
  ),
  v.metadata({ ref: 'EventEnrichmentDefault' }),
)

export type EventEnrichmentDefault = v.InferOutput<typeof EventEnrichmentDefaultSchema>

export const EventEnrichmentRuleSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of this rule.'), v.metadata({ readOnly: true })),
      label: v.pipe(v.string(), v.description("A description of this rule's purpose.")),
      conditions: v.pipe(
        v.array(
          v.partial(
            v.object({
              expression: v.pipe(
                v.string(),
                v.description('A PCL condition expression.'),
                v.metadata({ examples: ["event.summary matches part 'my service error'"] }),
              ),
            }),
          ),
        ),
        v.description("Conditions that must be satisfied for this rule's actions to execute."),
      ),
      actions: v.pipe(
        v.union([
          v.pipe(
            v.object({
              extractions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      target: v.pipe(
                        v.string(),
                        v.description('The PD-CEF field to set with the extracted value.'),
                      ),
                      template: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
                        ),
                      ),
                      source: v.pipe(
                        v.string(),
                        v.description(
                          'The path to the event field where the regex will be applied. Used for regex-based extraction.',
                        ),
                      ),
                      regex: v.pipe(
                        v.string(),
                        v.description(
                          'A RE2 regular expression. If it contains capture groups, their values are extracted and appended. If no capture groups, the whole match is used. Used for regex-based extraction.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Modify the event payload using regex-based extraction or template-based composition. Maximum 25 extractions per rule.',
                ),
              ),
            }),
            v.description(
              'Modify the event payload using regex-based extraction or template-based composition.',
            ),
          ),
          v.pipe(
            v.object({
              enrichments: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      schema_to_search: v.pipe(
                        v.string(),
                        v.description('The ID of the Enrichment Schema to query.'),
                      ),
                      search_values: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              path: v.pipe(
                                v.string(),
                                v.description(
                                  'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                                ),
                              ),
                              template: v.pipe(
                                v.string(),
                                v.description(
                                  'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                                ),
                              ),
                              query_field_name: v.pipe(
                                v.string(),
                                v.description(
                                  'The name of the Enrichment Schema field to search against. Must be a field of type `query`.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Configurations that specify how to read values from the event to query the Enrichment Schema.',
                        ),
                      ),
                      target: v.pipe(
                        v.string(),
                        v.description(
                          'The PD-CEF field to set with the data retrieved from the Enrichment Schema.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Query a CDP enrichment schema using event values and write results back into the event payload. Maximum 1 enrichment action per rule; maximum 5 enrichment actions applied per event per Event Enrichment.',
                ),
              ),
            }),
            v.description(
              'Query a CDP enrichment schema using event values and write results back into the event payload.',
            ),
          ),
        ]),
        v.description(
          'Actions to perform when the rule conditions are met. Must be one of `extractions` or `enrichments`.',
        ),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the rule is disabled and would therefore not be evaluated.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EventEnrichmentRule' }),
)

export type EventEnrichmentRule = v.InferOutput<typeof EventEnrichmentRuleSchema>

export const EventEnrichmentOrchestrationPathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('event_enrichment'),
          v.description('The type of this orchestration path.'),
          v.metadata({ readOnly: true }),
        ),
        parent: v.pipe(
          EventEnrichmentReferenceSchema,
          v.description('Reference to the parent Event Enrichment.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The API show URL at which the object is accessible.'),
          v.metadata({ readOnly: true }),
        ),
        sets: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of this set. The first set must have id `start`.'),
                ),
                rules: v.pipe(
                  v.array(EventEnrichmentRuleSchema),
                  v.description('The rules in this set.'),
                ),
              }),
            ),
          ),
          v.description('An array of sets of rules. Must contain a set with id `start`.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the rules were created.'),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(v.string(), v.metadata({ readOnly: true })),
                self: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
              }),
            ),
          ),
          v.description('Reference to the user that created the rules.'),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the rules were last updated.'),
          v.metadata({ readOnly: true }),
        ),
        updated_by: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(v.string(), v.metadata({ readOnly: true })),
                self: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
              }),
            ),
          ),
          v.description('Reference to the user that last updated the rules.'),
          v.metadata({ readOnly: true }),
        ),
        version: v.pipe(
          v.string(),
          v.description('Version of the rules configuration.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The rules configuration for an Event Enrichment, represented as an orchestration path.',
    ),
  ),
  v.metadata({ ref: 'EventEnrichmentOrchestrationPath' }),
)

export type EventEnrichmentOrchestrationPath = v.InferOutput<
  typeof EventEnrichmentOrchestrationPathSchema
>

export const EventEnrichmentsSchema = v.pipe(
  v.partial(
    v.object({
      event_enrichments: v.pipe(
        v.array(EventEnrichmentSchema),
        v.description('The list of Event Enrichments.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Echoes offset pagination property.'),
      ),
      more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are additional records to return.'),
      ),
      total: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The total number of records matching the given query.'),
      ),
    }),
  ),
  v.metadata({ ref: 'EventEnrichments' }),
)

export type EventEnrichments = v.InferOutput<typeof EventEnrichmentsSchema>

export const EventRuleSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the Event Rule.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('the API show URL at which the object is accessible.'),
          v.metadata({ readOnly: true }),
        ),
        disabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
          ),
        ),
        conditions: v.pipe(
          v.object({
            operator: v.pipe(
              v.picklist(['and', 'or']),
              v.description('Operator to combine sub-conditions.'),
            ),
            subconditions: v.pipe(
              v.array(
                v.object({
                  operator: v.pipe(
                    v.picklist([
                      'exists',
                      'nexists',
                      'equals',
                      'nequals',
                      'contains',
                      'ncontains',
                      'matches',
                      'nmatches',
                    ]),
                    v.description('The type of operator to apply.'),
                  ),
                  parameters: v.object({
                    path: v.pipe(
                      v.string(),
                      v.description(
                        'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Value to apply to the operator.')),
                    options: v.optional(
                      v.pipe(v.object({}), v.description('Options to configure the operator.')),
                    ),
                  }),
                }),
              ),
              v.description('Array of sub-conditions.'),
            ),
          }),
          v.description(
            'Conditions evaluated to check if an event matches this Event Rule. Is always empty for the catch_all rule, though.',
          ),
        ),
        time_frame: v.pipe(
          v.partial(
            v.object({
              active_between: v.pipe(
                v.object({
                  start_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The start time in milliseconds.'),
                  ),
                  end_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('End time in milliseconds.'),
                  ),
                }),
                v.description('A fixed window of time during which the rule is active.'),
              ),
              scheduled_weekly: v.pipe(
                v.object({
                  start_time: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The amount of milliseconds into the day at which the window starts.',
                    ),
                  ),
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The duration of the window in milliseconds.'),
                  ),
                  timezone: v.pipe(v.string(), v.description('The timezone.')),
                  weekdays: v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description(
                      'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
                    ),
                  ),
                }),
                v.description(
                  'A reccuring window of time based on the day of the week, during which the rule is active.',
                ),
              ),
            }),
          ),
          v.description('Time-based conditions for limiting when the rule is active.'),
        ),
        variables: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.literal('regex'),
                v.description('The type of operation to populate the variable.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the variable.')),
              parameters: v.pipe(
                v.object({
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
                    ),
                  ),
                  path: v.pipe(
                    v.string(),
                    v.description(
                      'Path to a field in an event, in dot-notation. For Event Rules on a Service, this will have to be a PD-CEF field.',
                    ),
                  ),
                }),
                v.description('The parameters for performing the operation to populate the'),
              ),
            }),
          ),
          v.description(
            '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
          ),
        ),
        catch_all: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
          ),
          v.metadata({ readOnly: true }),
        ),
        actions: v.pipe(
          v.intersect([
            EventRuleActionsCommonSchema,
            v.partial(
              v.object({
                route: v.pipe(
                  v.nullable(
                    v.object({
                      value: v.pipe(v.string(), v.description("The target service's ID.")),
                    }),
                  ),
                  v.description(
                    'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
                  ),
                ),
              }),
            ),
          ]),
          v.description(
            'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'EventRule' }),
)

export type EventRule = v.InferOutput<typeof EventRuleSchema>

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        time_window: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(3600)),
          v.description(
            'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
          ),
        ),
        recommended_time_window: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
    ),
  ),
  v.metadata({ ref: 'FlexibleTimeWindowIntelligentAlertGroupingConfig' }),
)

export type FlexibleTimeWindowIntelligentAlertGroupingConfig = v.InferOutput<
  typeof FlexibleTimeWindowIntelligentAlertGroupingConfigSchema
>

export const RecommendedRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommendation_id: v.pipe(
          v.string(),
          v.description('The unique identifier for this recommendation (rule instance hash).'),
          v.metadata({ examples: ['a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4'], readOnly: true }),
        ),
        type: v.pipe(
          v.literal('service'),
          v.description('The type of resource this recommendation applies to.'),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.literal('available'),
          v.description('The availability status of the recommendation.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('A human-readable description of what the recommended rule does.'),
          v.metadata({ examples: ["Suppress alerts where event.summary matches 'disk usage'"] }),
        ),
        pcl_expr: v.pipe(
          v.string(),
          v.description(
            "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
          ),
          v.metadata({ examples: ["event.summary matches part 'disk usage'"] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the recommendation was created.'),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the recommendation was last updated.'),
          v.metadata({ readOnly: true }),
        ),
        metrics: v.pipe(
          v.partial(
            v.object({
              num_events_matching_rule: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Total number of events that match the rule's condition."),
              ),
              num_events_with_action: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of events that had the recommended action applied.'),
              ),
              num_events_with_action_matching_rule: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of events that both match the condition and had the action applied.',
                ),
              ),
              precision_metric: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                v.description(
                  'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
                ),
              ),
              recall: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                  v.minValue(0),
                  v.maxValue(1),
                ),
                v.description(
                  'Fraction of events with the action applied that also match the rule condition. Value between 0 and 1.',
                ),
              ),
            }),
          ),
          v.description(
            "Performance metrics describing the recommendation's historical match rate and effectiveness.",
          ),
          v.metadata({ readOnly: true }),
        ),
        actions: v.pipe(
          v.partial(
            v.object({
              suppress: v.pipe(
                v.boolean(),
                v.description('If true, matching events will be suppressed.'),
              ),
              severity: v.pipe(
                v.picklist(['critical', 'high', 'warning', 'info', 'low']),
                v.description('Normalize the severity of matching events to this value.'),
              ),
              priority: v.pipe(
                v.string(),
                v.description('The ID of the priority to assign to matching incidents.'),
              ),
            }),
          ),
          v.description(
            'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
          ),
        ),
        parent: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The obfuscated ID of the service.'),
                v.metadata({ examples: ['P1ABC23'] }),
              ),
              type: v.pipe(
                v.literal('service_reference'),
                v.description('The type of the parent resource.'),
              ),
            }),
          ),
          v.description('The service this recommendation applies to.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An AI-generated recommended rule for a Service Event Orchestration.'),
  ),
  v.metadata({ ref: 'RecommendedRule' }),
)

export type RecommendedRule = v.InferOutput<typeof RecommendedRuleSchema>

export const RecommendedRuleDecisionSchema = v.pipe(
  v.pipe(
    v.object({
      decision: v.object({
        feedback: v.pipe(
          v.picklist(['positive', 'negative']),
          v.description(
            'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
          ),
        ),
      }),
    }),
    v.description(
      'A decision to dismiss a recommended rule, including feedback on its usefulness.',
    ),
  ),
  v.metadata({ ref: 'RecommendedRuleDecision' }),
)

export type RecommendedRuleDecision = v.InferOutput<typeof RecommendedRuleDecisionSchema>

export const RulesetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the Ruleset.'), v.metadata({ readOnly: true })),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('the API show URL at which the object is accessible'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(v.picklist(['global', 'default_global']), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.description('Name of the Ruleset.')),
        routing_keys: v.pipe(
          v.array(v.string()),
          v.description('Routing keys routed to this Ruleset.'),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the Ruleset was created at.'),
          v.metadata({ readOnly: true }),
        ),
        creator: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ readOnly: true })),
              type: v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object'),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('Reference to the user that has created the Ruleset.'),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the Ruleset was last updated.'),
          v.metadata({ readOnly: true }),
        ),
        updater: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ readOnly: true })),
              type: v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object'),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('Reference to the user that has updated the Ruleset last.'),
          v.metadata({ readOnly: true }),
        ),
        team: v.pipe(
          v.object({
            id: v.string(),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object'),
              v.metadata({ readOnly: true }),
            ),
            self: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible'),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
          v.description(
            'Reference to the team that owns the Ruleset. If none is specified, only admins have access.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Ruleset' }),
)

export type Ruleset = v.InferOutput<typeof RulesetSchema>

export const AcknowledgeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        acknowledgement_timeout: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
          ),
        ),
        type: v.literal('acknowledgement_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'AcknowledgeLogEntry' }),
)

export type AcknowledgeLogEntry = v.InferOutput<typeof AcknowledgeLogEntrySchema>

export const AnnotateLogEntrySchema = v.pipe(
  v.intersect([LogEntrySchema, v.partial(v.object({ type: v.literal('annotate_log_entry') }))]),
  v.metadata({ ref: 'AnnotateLogEntry' }),
)

export type AnnotateLogEntry = v.InferOutput<typeof AnnotateLogEntrySchema>

export const AssignLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        assignees: v.pipe(
          v.array(UserReferenceSchema),
          v.description('An array of assigned Users for this log entry'),
          v.metadata({ readOnly: true }),
        ),
        type: v.literal('assign_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'AssignLogEntry' }),
)

export type AssignLogEntry = v.InferOutput<typeof AssignLogEntrySchema>

export const DelegateLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        assignees: v.pipe(
          v.array(UserReferenceSchema),
          v.description('An array of assigned Users for this log entry'),
          v.metadata({ readOnly: true }),
        ),
        type: v.literal('delegate_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'DelegateLogEntry' }),
)

export type DelegateLogEntry = v.InferOutput<typeof DelegateLogEntrySchema>

export const EscalateLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        assignees: v.pipe(
          v.array(UserReferenceSchema),
          v.description('An array of assigned Users for this log entry'),
          v.metadata({ readOnly: true }),
        ),
        type: v.literal('escalate_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'EscalateLogEntry' }),
)

export type EscalateLogEntry = v.InferOutput<typeof EscalateLogEntrySchema>

export const ExhaustEscalationPathLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('exhaust_escalation_path_log_entry') })),
  ]),
  v.metadata({ ref: 'ExhaustEscalationPathLogEntry' }),
)

export type ExhaustEscalationPathLogEntry = v.InferOutput<
  typeof ExhaustEscalationPathLogEntrySchema
>

export const LogEntryReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(
      v.object({
        type: v.picklist([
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
      }),
    ),
  ]),
  v.metadata({ ref: 'LogEntryReference' }),
)

export type LogEntryReference = v.InferOutput<typeof LogEntryReferenceSchema>

export const NotifyLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time at which the log entry was created'),
          v.metadata({ readOnly: true }),
        ),
        user: UserReferenceSchema,
        type: v.literal('notify_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'NotifyLogEntry' }),
)

export type NotifyLogEntry = v.InferOutput<typeof NotifyLogEntrySchema>

export const ReachAckLimitLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('reach_ack_limit_log_entry') })),
  ]),
  v.metadata({ ref: 'ReachAckLimitLogEntry' }),
)

export type ReachAckLimitLogEntry = v.InferOutput<typeof ReachAckLimitLogEntrySchema>

export const ReachTriggerLimitLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('reach_trigger_limit_log_entry') })),
  ]),
  v.metadata({ ref: 'ReachTriggerLimitLogEntry' }),
)

export type ReachTriggerLimitLogEntry = v.InferOutput<typeof ReachTriggerLimitLogEntrySchema>

export const RepeatEscalationPathLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('repeat_escalation_path_log_entry') })),
  ]),
  v.metadata({ ref: 'RepeatEscalationPathLogEntry' }),
)

export type RepeatEscalationPathLogEntry = v.InferOutput<typeof RepeatEscalationPathLogEntrySchema>

export const ResolveLogEntrySchema = v.pipe(
  v.intersect([LogEntrySchema, v.partial(v.object({ type: v.literal('resolve_log_entry') }))]),
  v.metadata({ ref: 'ResolveLogEntry' }),
)

export type ResolveLogEntry = v.InferOutput<typeof ResolveLogEntrySchema>

export const IncidentActionSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.picklist(['unacknowledge', 'escalate', 'resolve', 'urgency_change']),
      at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: v.optional(
        v.pipe(
          v.literal('high'),
          v.description(
            'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
          ),
        ),
      ),
    }),
    v.description(
      'An incident action is a pending change to an incident that will automatically happen at some future time.',
    ),
  ),
  v.metadata({ ref: 'IncidentAction' }),
)

export type IncidentAction = v.InferOutput<typeof IncidentActionSchema>

export const SnoozeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(
      v.object({
        changed_actions: v.array(IncidentActionSchema),
        type: v.literal('snooze_log_entry'),
      }),
    ),
  ]),
  v.metadata({ ref: 'SnoozeLogEntry' }),
)

export type SnoozeLogEntry = v.InferOutput<typeof SnoozeLogEntrySchema>

export const TriggerLogEntrySchema = v.pipe(
  v.intersect([LogEntrySchema, v.partial(v.object({ type: v.literal('trigger_log_entry') }))]),
  v.metadata({ ref: 'TriggerLogEntry' }),
)

export type TriggerLogEntry = v.InferOutput<typeof TriggerLogEntrySchema>

export const UnacknowledgeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('unacknowledge_log_entry') })),
  ]),
  v.metadata({ ref: 'UnacknowledgeLogEntry' }),
)

export type UnacknowledgeLogEntry = v.InferOutput<typeof UnacknowledgeLogEntrySchema>

export const UrgencyChangeLogEntrySchema = v.pipe(
  v.intersect([
    LogEntrySchema,
    v.partial(v.object({ type: v.literal('urgency_change_log_entry') })),
  ]),
  v.metadata({ ref: 'UrgencyChangeLogEntry' }),
)

export type UrgencyChangeLogEntry = v.InferOutput<typeof UrgencyChangeLogEntrySchema>

export const AddonReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(
      v.object({
        src: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL source of the Addon')),
        name: v.pipe(v.string(), v.description('The user entered name of the Addon.')),
        type: v.picklist(['full_page_addon_reference', 'incident_show_addon_reference']),
      }),
    ),
  ]),
  v.metadata({ ref: 'AddonReference' }),
)

export type AddonReference = v.InferOutput<typeof AddonReferenceSchema>

export const AddonSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.picklist(['full_page_addon', 'incident_show_addon']),
          v.description('The type of Add-on.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the Add-on.'),
        ),
        src: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
          ),
        ),
      }),
      v.metadata({
        examples: [
          {
            type: 'full_page_addon',
            name: 'Internal Status Page',
            src: 'https://intranet.example.com/status',
          },
        ],
      }),
    ),
  ]),
  v.metadata({ ref: 'Addon' }),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const BusinessServiceSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the business service.')),
          description: v.pipe(
            v.string(),
            v.description('The user-provided description of the business service.'),
          ),
          point_of_contact: v.pipe(
            v.string(),
            v.description('The point of contact assigned to this service.'),
          ),
          team: v.pipe(
            v.nullable(
              v.object({
                id: v.string(),
                type: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('A string that determines the schema of the object.'),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                self: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The API show URL at which the object is accessible.'),
                    v.metadata({ readOnly: true }),
                  ),
                ),
              }),
            ),
            v.description('Reference to the team that owns the business service.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'BusinessService' }),
)

export type BusinessService = v.InferOutput<typeof BusinessServiceSchema>

export const BusinessServiceReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('business_service_reference') })),
  ]),
  v.metadata({ ref: 'BusinessServiceReference' }),
)

export type BusinessServiceReference = v.InferOutput<typeof BusinessServiceReferenceSchema>

export const IntegrationReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(
      v.object({
        type: v.picklist([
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
      }),
    ),
  ]),
  v.metadata({ ref: 'IntegrationReference' }),
)

export type IntegrationReference = v.InferOutput<typeof IntegrationReferenceSchema>

export const ChangeEventSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the emitting tool detected or generated the event.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.pipe(
          v.optional(v.literal('change_event'), 'change_event'),
          v.description('The type of object being created.'),
          v.metadata({ readOnly: true }),
        ),
        services: v.optional(
          v.pipe(
            v.array(ServiceReferenceSchema),
            v.description(
              'An array containing Service objects that this change event is associated with.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        integration: v.optional(
          v.intersect([
            v.pipe(v.any(), v.metadata({ readOnly: true })),
            IntegrationReferenceSchema,
          ]),
        ),
        routing_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique name of the location where the Change Event occurred.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ href: v.string(), text: v.string() }))),
            v.description('List of links to include.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        images: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ src: v.string(), href: v.string(), alt: v.string() }))),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_details: v.optional(
          v.pipe(v.object({}), v.description('Additional details about the change event.')),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'ChangeEvent' }),
)

export type ChangeEvent = v.InferOutput<typeof ChangeEventSchema>

export const TagSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        summary: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          ),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('the API show URL at which the object is accessible'),
          v.metadata({ readOnly: true }),
        ),
        html_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('a URL at which the entity is uniquely displayed in the Web app'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('tag'), 'tag'),
          v.description('The type of object being created.'),
        ),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(191)),
          v.description('The label of the tag.'),
        ),
      }),
      v.metadata({ examples: [{ type: 'tag', label: 'Batman' }] }),
    ),
  ]),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('tag_reference') }))]),
  v.metadata({ ref: 'TagReference' }),
)

export type TagReference = v.InferOutput<typeof TagReferenceSchema>

export const EntityReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(
      v.object({
        type: v.picklist(['user_reference', 'team_reference', 'escalation_policy_reference']),
      }),
    ),
  ]),
  v.metadata({ ref: 'EntityReference' }),
)

export type EntityReference = v.InferOutput<typeof EntityReferenceSchema>

export const IncidentAddonSchema = v.pipe(
  v.pipe(
    v.intersect([
      AddonSchema,
      v.pipe(
        v.looseObject({
          services: v.optional(
            v.pipe(
              v.array(ServiceReferenceSchema),
              v.description(
                'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
              ),
            ),
          ),
        }),
        v.check((input) => ['name', 'src'].every((key) => key in input)),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'IncidentAddon' }),
)

export type IncidentAddon = v.InferOutput<typeof IncidentAddonSchema>

export const IncidentUrgencyTypeSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.picklist(['constant', 'use_support_hours']), 'constant'),
      v.description(
        "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
      ),
    ),
    urgency: v.pipe(
      v.optional(v.picklist(['low', 'high', 'severity_based']), 'high'),
      v.description("The incidents' urgency, if type is constant."),
    ),
  }),
  v.metadata({ ref: 'IncidentUrgencyType' }),
)

export type IncidentUrgencyType = v.InferOutput<typeof IncidentUrgencyTypeSchema>

export const IncidentUrgencyRuleSchema = v.pipe(
  v.intersect([
    IncidentUrgencyTypeSchema,
    v.partial(
      v.object({
        during_support_hours: IncidentUrgencyTypeSchema,
        outside_support_hours: IncidentUrgencyTypeSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'IncidentUrgencyRule' }),
)

export type IncidentUrgencyRule = v.InferOutput<typeof IncidentUrgencyRuleSchema>

export const LicenseWithCountsSchema = v.pipe(
  v.intersect([
    v.object({
      id: v.pipe(v.string(), v.description('Uniquely identifies the resource')),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the License.\n')),
      valid_roles: v.pipe(
        v.array(v.string()),
        v.description('The roles a User with this License can have'),
      ),
      role_group: v.optional(
        v.pipe(
          v.picklist(['FullUser', 'Stakeholder']),
          v.description(
            'Indicates whether this License is assignable to full or stakeholder Users',
          ),
          v.metadata({ examples: ['FullUser'] }),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('Type of object'))),
      self: v.optional(v.pipe(v.string(), v.description('API URL to access the License'))),
      html_url: v.optional(v.pipe(v.string(), v.description('HTML URL to access the License'))),
      summary: v.optional(v.pipe(v.string(), v.description('Summary of the License'))),
    }),
    v.partial(
      v.object({
        current_value: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('How many of these Licenses are currently allocated to Users'),
        ),
        allocations_available: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'LicenseWithCounts' }),
)

export type LicenseWithCounts = v.InferOutput<typeof LicenseWithCountsSchema>

export const LicenseReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('license_reference') }))]),
  v.metadata({ ref: 'LicenseReference' }),
)

export type LicenseReference = v.InferOutput<typeof LicenseReferenceSchema>

export const SupportHoursSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('fixed_time_per_day'), 'fixed_time_per_day'),
      v.description('The type of support hours'),
    ),
    time_zone: v.optional(v.pipe(v.string(), v.description('The time zone for the support hours'))),
    days_of_week: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The days of the week (1 through 7, for Monday through Sunday)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    start_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description("The support hours' starting time of day (date portion is ignored)"),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description("The support hours' ending time of day (date portion is ignored)"),
      ),
    ),
  }),
  v.metadata({ ref: 'SupportHours' }),
)

export type SupportHours = v.InferOutput<typeof SupportHoursSchema>

export const IncidentNoteSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      user: v.optional(
        v.intersect([
          ReferenceSchema,
          v.pipe(
            v.partial(v.object({ type: v.picklist(['user_reference', 'bot_user_reference']) })),
            v.description(
              'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
            ),
          ),
        ]),
      ),
      channel: v.optional(
        v.pipe(
          v.object({
            summary: v.pipe(
              v.string(),
              v.description('A string describing the source of the Note.'),
              v.metadata({ readOnly: true }),
            ),
            id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object'),
                v.metadata({ readOnly: true }),
              ),
            ),
            self: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The API show URL at which the object is accessible'),
                v.metadata({ readOnly: true }),
              ),
            ),
            html_url: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('a URL at which the entity is uniquely displayed in the Web app'),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
          v.description(
            'The means by which this Note was created. Has different formats depending on type.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      content: v.pipe(v.string(), v.description('The note content')),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the note was submitted'),
          v.metadata({ readOnly: true }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the note was last updated'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.metadata({ examples: [{ content: 'Firefighters are on the scene.' }] }),
  ),
  v.metadata({ ref: 'IncidentNote' }),
)

export type IncidentNote = v.InferOutput<typeof IncidentNoteSchema>

export const OAuthDelegationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the delegation'),
      v.metadata({ examples: ['e53326c6-a713-409c-8f7e-ps1xczid'] }),
    ),
    status: v.pipe(
      v.picklist(['issued', 'revoked']),
      v.description('The current status of the delegation'),
      v.metadata({ examples: ['issued'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The OAuth client ID'),
      v.metadata({ examples: ['PagerDutyLogin'] }),
    ),
    delegation_type: v.pipe(
      v.picklist(['web', 'mobile', 'integration']),
      v.description('The type of delegation'),
      v.metadata({ examples: ['web'] }),
    ),
    scope: v.pipe(
      v.string(),
      v.description('The OAuth scopes granted'),
      v.metadata({ examples: ['openid'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the delegation was created (ISO 8601 format)'),
      v.metadata({ examples: ['2025-10-30T15:45:02Z'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the delegation expires (ISO 8601 format)'),
      v.metadata({ examples: ['2025-12-29T15:45:02Z'] }),
    ),
    self: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL to retrieve this delegation in detail'),
      v.metadata({
        examples: [
          'https://api.pagerduty.com/users/PBGVC7B/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'OAuthDelegation' }),
)

export type OAuthDelegation = v.InferOutput<typeof OAuthDelegationSchema>

export const UserOAuthDelegationsSchema = v.pipe(
  v.object({
    oauth_delegations: v.pipe(
      v.array(OAuthDelegationSchema),
      v.description('Array of OAuth delegation objects'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of results per page'),
      v.metadata({ examples: [25] }),
    ),
    more: v.pipe(
      v.boolean(),
      v.description('Whether there are more results available'),
      v.metadata({ examples: [true] }),
    ),
    next_cursor: v.optional(
      v.pipe(
        v.string(),
        v.description('Cursor for retrieving the next page (only present when more is true)'),
        v.metadata({
          examples: [
            'eyJsYXN0RXZhbHVhdGVkS2V5Ijp7ImlkIjoiNzg5MWRkNzktZWIwZi00ZjIzLWE4YzQtcGdmeG0wOSJ9fQ==',
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'UserOAuthDelegations' }),
)

export type UserOAuthDelegations = v.InferOutput<typeof UserOAuthDelegationsSchema>

export const ScheduledActionSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('urgency_change'),
      v.description('The type of schedule action. Must be set to urgency_change.'),
    ),
    at: v.pipe(
      v.object({
        type: v.pipe(v.literal('named_time'), v.description('Must be set to named_time.')),
        name: v.pipe(
          v.picklist(['support_hours_start', 'support_hours_end']),
          v.description('Designates either the start or the end of support hours.'),
        ),
      }),
      v.description('Represents when scheduled action will occur.'),
    ),
    to_urgency: v.pipe(v.literal('high'), v.description('Urgency level. Must be set to high.')),
  }),
  v.metadata({ ref: 'ScheduledAction' }),
)

export type ScheduledAction = v.InferOutput<typeof ScheduledActionSchema>

export const NotificationRuleReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('assignment_notification_rule_reference') })),
  ]),
  v.metadata({ ref: 'NotificationRuleReference' }),
)

export type NotificationRuleReference = v.InferOutput<typeof NotificationRuleReferenceSchema>

export const NotificationRuleSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('assignment_notification_rule'), 'assignment_notification_rule'),
          v.description('The type of object being created.'),
        ),
        start_delay_in_minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The delay before firing the rule, in minutes.'),
        ),
        contact_method: ContactMethodReferenceSchema,
        urgency: v.pipe(
          v.picklist(['high', 'low']),
          v.description(
            'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
          ),
        ),
      }),
      v.description('A rule for contacting the user.'),
      v.metadata({
        examples: [
          {
            type: 'assignment_notification_rule',
            start_delay_in_minutes: 0,
            contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
            urgency: 'high',
          },
        ],
      }),
    ),
  ]),
  v.metadata({ ref: 'NotificationRule' }),
)

export type NotificationRule = v.InferOutput<typeof NotificationRuleSchema>

export const ContactMethodSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.picklist([
            'email_contact_method',
            'phone_contact_method',
            'push_notification_contact_method',
            'sms_contact_method',
            'whatsapp_contact_method',
          ]),
          v.description('The type of contact method being created.'),
        ),
        label: v.pipe(v.string(), v.description('The label (e.g., "Work", "Mobile", etc.).')),
        address: v.pipe(
          v.string(),
          v.description(
            'The "address" to deliver to: email, phone number, etc., depending on the type.',
          ),
        ),
      }),
      v.description('The method to contact a user.'),
    ),
  ]),
  v.metadata({ ref: 'ContactMethod' }),
)

export type ContactMethod = v.InferOutput<typeof ContactMethodSchema>

export const EmailContactMethodSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactMethodSchema,
      v.pipe(
        v.object({
          type: v.optional(v.literal('email_contact_method')),
          send_short_email: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
            ),
          ),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, this email address is capable of receiving email notifications.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              type: 'email_contact_method',
              label: 'work',
              address: 'grady.haylie.126@hickle.net',
              send_short_email: false,
              enabled: true,
            },
          ],
        }),
      ),
    ]),
    v.description('The Email Contact Method of the User.'),
  ),
  v.metadata({ ref: 'EmailContactMethod' }),
)

export type EmailContactMethod = v.InferOutput<typeof EmailContactMethodSchema>

export const PhoneContactMethodSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactMethodSchema,
      v.pipe(
        v.object({
          type: v.optional(v.picklist(['phone_contact_method', 'sms_contact_method'])),
          country_code: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1999)),
            v.description('The 1-to-3 digit country calling code.'),
          ),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('If true, this phone is capable of receiving notifications.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          blacklisted: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.metadata({
          examples: [
            { type: 'phone_contact_method', label: 'work', country_code: 123, address: '1234567' },
          ],
        }),
      ),
    ]),
    v.description('The Phone Contact Method of the User, used for Voice or SMS.'),
  ),
  v.metadata({ ref: 'PhoneContactMethod' }),
)

export type PhoneContactMethod = v.InferOutput<typeof PhoneContactMethodSchema>

export const WhatsAppContactMethodSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactMethodSchema,
      v.pipe(
        v.object({
          type: v.optional(v.literal('whatsapp_contact_method')),
          country_code: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1999)),
            v.description('The 1-to-3 digit country calling code.'),
          ),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('If true, this phone is capable of receiving WhatsApp messages.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          blacklisted: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              type: 'whatsapp_contact_method',
              label: 'work',
              country_code: 1,
              address: '5555555555',
            },
          ],
        }),
      ),
    ]),
    v.description(
      'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
    ),
  ),
  v.metadata({ ref: 'WhatsAppContactMethod' }),
)

export type WhatsAppContactMethod = v.InferOutput<typeof WhatsAppContactMethodSchema>

export const PushContactMethodSoundSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['alert_high_urgency', 'alert_low_urgency']),
        v.description('The type of sound.'),
      ),
      file: v.pipe(v.string(), v.description('The sound file name.')),
    }),
  ),
  v.metadata({ ref: 'PushContactMethodSound' }),
)

export type PushContactMethodSound = v.InferOutput<typeof PushContactMethodSoundSchema>

export const PushContactMethodSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactMethodSchema,
      v.pipe(
        v.object({
          type: v.optional(v.literal('push_notification_contact_method')),
          device_type: v.pipe(
            v.picklist(['android', 'ios']),
            v.description('The type of device.'),
            v.metadata({ readOnly: true }),
          ),
          sounds: v.optional(v.array(PushContactMethodSoundSchema)),
          created_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time at which the contact method was created.'),
            ),
          ),
          blacklisted: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              type: 'push_notification_contact_method',
              label: 'work',
              device_type: 'android',
              address: '12341234',
            },
          ],
        }),
      ),
    ]),
    v.description('The Push Contact Method of the User.'),
  ),
  v.metadata({ ref: 'PushContactMethod' }),
)

export type PushContactMethod = v.InferOutput<typeof PushContactMethodSchema>

export const UserRoleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        role: v.pipe(
          v.picklist(['observer', 'responder', 'manager']),
          v.description('The role of the user for a set of resources.'),
          v.metadata({ examples: ['observer'] }),
        ),
        resources: v.array(ReferenceSchema),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'UserRole' }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const UserSessionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      user_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the user session was first created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['browser', 'oauth']),
        v.description('The type of the session'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.string(),
        v.description('The summary of the session'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.metadata({
      examples: [
        {
          id: 'PXPGF42',
          user_id: 'PXPGF42',
          created_at: '2018-10-06T21:30:42Z',
          summary:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.131 Safari/537.36',
          type: 'browser',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UserSession' }),
)

export type UserSession = v.InferOutput<typeof UserSessionSchema>

export const UserSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the user.'),
        ),
        type: v.pipe(
          v.optional(v.literal('user'), 'user'),
          v.description('The type of object being created.'),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email(), v.minCodePoints(6), v.maxCodePoints(100)),
          v.description("The user's email address."),
        ),
        time_zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The preferred time zone name. If null, the account's time zone will be used.",
            ),
          ),
        ),
        color: v.optional(v.pipe(v.string(), v.description('The schedule color.'))),
        role: v.optional(
          v.pipe(
            v.picklist([
              'admin',
              'limited_user',
              'observer',
              'owner',
              'read_only_user',
              'restricted_access',
              'read_only_limited_user',
              'user',
            ]),
            v.description(
              'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
            ),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("The URL of the user's avatar."),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.nullable(v.string()), v.description("The user's bio."))),
        invitation_sent: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user has an outstanding invitation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        job_title: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description("The user's title.")),
        ),
        created_via_sso: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user was created via Single Sign-On (SSO).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(TeamReferenceSchema),
            v.description(
              'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        contact_methods: v.optional(
          v.pipe(
            v.array(ContactMethodReferenceSchema),
            v.description('The list of contact methods for the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notification_rules: v.optional(
          v.pipe(
            v.array(NotificationRuleReferenceSchema),
            v.description('The list of notification rules for the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        http_cal_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        web_cal_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const TeamSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('team'), 'team'),
          v.description('The type of object being created.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the team.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the team.'),
          ),
        ),
        default_role: v.pipe(
          v.optional(v.picklist(['manager', 'none']), 'manager'),
          v.description(
            'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
          ),
        ),
      }),
      v.metadata({
        examples: [{ type: 'team', name: 'Engineering', description: 'The engineering team' }],
      }),
    ),
  ]),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ImpactSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      type: v.pipe(
        v.literal('business_service'),
        v.description('The kind of object that has been impacted'),
      ),
      status: v.pipe(
        v.picklist(['impacted', 'not_impacted']),
        v.description('The current impact status of the object'),
      ),
      additional_fields: v.partial(
        v.object({
          highest_impacting_priority: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  order: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
                }),
              ),
            ),
            v.description(
              'Priority information for the highest priority level that is affecting the impacted object.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Impact' }),
)

export type Impact = v.InferOutput<typeof ImpactSchema>

export const ImpactorSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      type: v.pipe(v.literal('incident'), v.description('The kind of object that is impacting')),
    }),
  ),
  v.metadata({ ref: 'Impactor' }),
)

export type Impactor = v.InferOutput<typeof ImpactorSchema>

export const IncidentReviewSectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('The title of the section.'),
          v.metadata({ examples: ['Summary'], readOnly: true }),
        ),
        content: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
          ),
          v.metadata({ examples: ['{"type":"doc","content":[]}'] }),
        ),
        priority: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The display order of the section within the Post-Incident Review. Lower values sort first.',
          ),
          v.metadata({ examples: [0], readOnly: true }),
        ),
        required: v.pipe(
          v.boolean(),
          v.description(
            'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time the section was marked completed, or `null` if it has not been completed.',
          ),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
    ),
  ),
  v.metadata({ ref: 'IncidentReviewSection' }),
)

export type IncidentReviewSection = v.InferOutput<typeof IncidentReviewSectionSchema>

export const IncidentReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the Post-Incident Review.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        incident_id: v.pipe(
          v.string(),
          v.description('The ID of the Incident this Post-Incident Review describes.'),
          v.metadata({ examples: ['P1234ABC'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the Post-Incident Review.'),
          v.metadata({ examples: ['Database outage review'] }),
        ),
        status: v.pipe(
          v.picklist(['started', 'in_review', 'completed']),
          v.description(
            'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
          ),
          v.metadata({ examples: ['started'] }),
        ),
        sections: v.pipe(
          v.array(IncidentReviewSectionSchema),
          v.description('The sections of the Post-Incident Review, ordered by `priority`.'),
          v.metadata({ readOnly: true }),
        ),
        generation_status: v.pipe(
          v.picklist(['idle', 'generating']),
          v.description(
            'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
          ),
          v.metadata({ examples: ['idle'], readOnly: true }),
        ),
        ai_generated: v.pipe(
          v.boolean(),
          v.description('Whether this Post-Incident Review has been through the AI draft flow.'),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        template_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
          ),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        has_events: v.pipe(
          v.boolean(),
          v.description('Whether the Post-Incident Review has at least one event on its timeline.'),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        action_item_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of action items on this Post-Incident Review.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        completed_action_item_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of completed action items on this Post-Incident Review.'),
          v.metadata({ examples: [3], readOnly: true }),
        ),
        created_by: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
          ),
          v.metadata({ examples: ['PUSER123'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the Post-Incident Review was created.'),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the Post-Incident Review was last modified.'),
          v.metadata({ examples: ['2026-09-01T21:02:00Z'], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          ),
          v.metadata({ examples: ['2026-09-02T14:30:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
    ),
  ),
  v.metadata({ ref: 'IncidentReview' }),
)

export type IncidentReview = v.InferOutput<typeof IncidentReviewSchema>

export const IncidentReviewListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the Post-Incident Review.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        incident_id: v.pipe(
          v.string(),
          v.description('The ID of the Incident this Post-Incident Review describes.'),
          v.metadata({ examples: ['P1234ABC'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the Post-Incident Review.'),
          v.metadata({ examples: ['Database outage review'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['started', 'in_review', 'completed']),
          v.description('The status of the Post-Incident Review.'),
          v.metadata({ examples: ['started'], readOnly: true }),
        ),
        action_item_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of action items on this Post-Incident Review.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        completed_action_item_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of completed action items on this Post-Incident Review.'),
          v.metadata({ examples: [3], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the Post-Incident Review was created.'),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the Post-Incident Review was last modified.'),
          v.metadata({ examples: ['2026-09-01T21:02:00Z'], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          ),
          v.metadata({ examples: ['2026-09-02T14:30:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
    ),
  ),
  v.metadata({ ref: 'IncidentReviewListItem' }),
)

export type IncidentReviewListItem = v.InferOutput<typeof IncidentReviewListItemSchema>

export const IncidentReviewActionItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the action item.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        incident_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the Incident whose Post-Incident Review this action item belongs to.',
          ),
          v.metadata({ examples: ['P1234ABC'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the action item.'),
          v.metadata({ examples: ['Update runbook'] }),
        ),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('A long-form description of the action item.'),
          v.metadata({ examples: ['Add failover steps to the runbook'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('The status of the action item on the Post-Incident Review.'),
          v.metadata({ examples: ['incomplete'] }),
        ),
        priority: v.pipe(
          v.nullable(v.string()),
          v.description('The priority of the action item.'),
          v.metadata({ examples: ['high'] }),
        ),
        assignee: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
          ),
          v.metadata({ examples: ['PABC123'] }),
        ),
        due_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time the action item is due, or `null` if no due date is set.'),
          v.metadata({ examples: ['2026-09-15T17:00:00Z'] }),
        ),
        type: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
          ),
          v.metadata({ examples: ['Jira'] }),
        ),
        external_url: v.pipe(
          v.string(),
          v.description(
            'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
          ),
          v.metadata({ examples: ['https://example.atlassian.net/browse/PROJ-123'] }),
        ),
        ai_generated: v.pipe(
          v.boolean(),
          v.description('Whether this action item was generated by AI.'),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        created_by: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
          ),
          v.metadata({ examples: ['PUSER123'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the action item was created.'),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time the action item was completed, or `null` if it has not been completed.',
          ),
          v.metadata({ examples: ['2026-09-02T14:30:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
    ),
  ),
  v.metadata({ ref: 'IncidentReviewActionItem' }),
)

export type IncidentReviewActionItem = v.InferOutput<typeof IncidentReviewActionItemSchema>

export const IncidentReviewMarkerEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the event.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        body: v.pipe(
          v.string(),
          v.description('The content of the note.'),
          v.metadata({ examples: ['Customer confirmed impact started at 10:42 UTC'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the event was created.'),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
    ),
  ),
  v.metadata({ ref: 'IncidentReviewMarkerEvent' }),
)

export type IncidentReviewMarkerEvent = v.InferOutput<typeof IncidentReviewMarkerEventSchema>

export const IncidentReviewMarkerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the marker.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        incident_review_id: v.pipe(
          v.string(),
          v.description('The ID of the Post-Incident Review this marker was added to.'),
          v.metadata({ examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'], readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
          ),
          v.metadata({ examples: ['Key Moment'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the marker.'),
          v.metadata({ examples: ['Customer-reported timeline update'] }),
        ),
        events: v.pipe(
          v.array(IncidentReviewMarkerEventSchema),
          v.description('The note events attached to this marker.'),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the marker was created.'),
          v.metadata({ examples: ['2026-09-01T20:00:00Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
    ),
  ),
  v.metadata({ ref: 'IncidentReviewMarker' }),
)

export type IncidentReviewMarker = v.InferOutput<typeof IncidentReviewMarkerSchema>

export const IncidentTypeSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('State of this Incident Type object.')),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.description('The name of the Incident Type.')),
      parent: v.pipe(
        v.partial(
          v.object({
            id: v.string(),
            type: v.pipe(v.string(), v.metadata({ examples: ['incident_type_reference'] })),
          }),
        ),
        v.description(
          'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A succinct description of the Incident Type.'),
        v.metadata({ readOnly: false }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the Incident Type was created.'),
        v.metadata({ examples: ['2019-12-01T20:00:00Z'], readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the Incident Type was last modified.'),
        v.metadata({ examples: ['2019-12-01T21:02:00Z'] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description(
          'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
        ),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'IncidentType' }),
)

export type IncidentType = v.InferOutput<typeof IncidentTypeSchema>

export const CustomFieldsEditableFieldOptionSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.optional(
        v.variant('data_type', [
          v.object({
            data_type: v.pipe(
              v.literal('string'),
              v.description(
                "The kind of data represented by this option. Must match the Field's `data_type`.",
              ),
            ),
            value: v.pipe(v.string(), v.maxCodePoints(100)),
          }),
        ]),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(v.literal('field_option'), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was created at.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'CustomFieldsEditableFieldOption' }),
)

export type CustomFieldsEditableFieldOption = v.InferOutput<
  typeof CustomFieldsEditableFieldOptionSchema
>

export const IncidentTypeCustomFieldsSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the custom field is enabled.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the resource.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.unknown(),
    type: v.pipe(v.literal('field'), v.metadata({ readOnly: true })),
    self: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The API show URL at which the object is accessible'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(v.unknown()),
    field_type: v.unknown(),
    data_type: v.unknown(),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time the custom field was last updated.'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time the custom field was created at.'),
      v.metadata({ readOnly: true }),
    ),
    display_name: v.unknown(),
    default_value: v.optional(
      v.nullable(
        v.union([v.unknown(), v.unknown(), v.unknown(), v.unknown(), v.unknown(), v.unknown()]),
      ),
    ),
    incident_type: v.pipe(
      v.string(),
      v.description('The id of the incident type the custom field is associated with.'),
      v.metadata({ readOnly: true }),
    ),
    summary: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
      ),
      v.metadata({ readOnly: true }),
    ),
    field_options: v.pipe(
      v.array(CustomFieldsEditableFieldOptionSchema),
      v.description('The options for the custom field.'),
    ),
  }),
  v.metadata({ ref: 'IncidentTypeCustomFields' }),
)

export type IncidentTypeCustomFields = v.InferOutput<typeof IncidentTypeCustomFieldsSchema>

export const IncidentTypeCustomFieldWithOptionsSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the custom field is enabled.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The ID of the resource.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.unknown(),
    type: v.pipe(v.literal('field'), v.metadata({ readOnly: true })),
    self: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The API show URL at which the object is accessible'),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(v.unknown()),
    field_type: v.unknown(),
    data_type: v.unknown(),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time the object was last updated.'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time the object was created at.'),
      v.metadata({ readOnly: true }),
    ),
    display_name: v.unknown(),
    default_value: v.optional(v.unknown()),
    incident_type: v.pipe(
      v.string(),
      v.description('The id of the incident type the custom field is associated with.'),
      v.metadata({ readOnly: true }),
    ),
    summary: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
      ),
      v.metadata({ readOnly: true }),
    ),
    field_options: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.string(),
              type: v.literal('field_option'),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time the field option was last updated.'),
                v.metadata({ readOnly: true }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time the field option was created at.'),
                v.metadata({ readOnly: true }),
              ),
              data: v.partial(v.object({ value: v.string(), data_type: v.literal('string') })),
            }),
          ),
        ),
        v.description(
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'IncidentTypeCustomFieldWithOptions' }),
)

export type IncidentTypeCustomFieldWithOptions = v.InferOutput<
  typeof IncidentTypeCustomFieldWithOptionsSchema
>

export const IncidentTypeReferenceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.description('The name of the Incident Type.')),
    }),
  ),
  v.metadata({ ref: 'IncidentTypeReference' }),
)

export type IncidentTypeReference = v.InferOutput<typeof IncidentTypeReferenceSchema>

export const EscalationPolicyReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('escalation_policy_reference') })),
  ]),
  v.metadata({ ref: 'EscalationPolicyReference' }),
)

export type EscalationPolicyReference = v.InferOutput<typeof EscalationPolicyReferenceSchema>

export const TimeBasedAlertGroupingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1440)),
          v.description(
            'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
          ),
        ),
      }),
    ),
    v.description('The configuration for Time Based Alert Grouping'),
  ),
  v.metadata({ ref: 'TimeBasedAlertGroupingConfiguration' }),
)

export type TimeBasedAlertGroupingConfiguration = v.InferOutput<
  typeof TimeBasedAlertGroupingConfigurationSchema
>

export const ContentBasedAlertGroupingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aggregate: v.pipe(
          v.literal('all, any'),
          v.description(
            'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
          ),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
          ),
        ),
        time_window: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(86400)),
          v.description(
            'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
          ),
        ),
        recommended_time_window: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The configuration for Content Based Alert Grouping'),
  ),
  v.metadata({ ref: 'ContentBasedAlertGroupingConfiguration' }),
)

export type ContentBasedAlertGroupingConfiguration = v.InferOutput<
  typeof ContentBasedAlertGroupingConfigurationSchema
>

export const AlertGroupingParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.nullable(v.picklist(['time', 'intelligent', 'content_based'])),
        config: v.union([
          FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
          TimeBasedAlertGroupingConfigurationSchema,
          ContentBasedAlertGroupingConfigurationSchema,
        ]),
      }),
    ),
    v.description(
      'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'AlertGroupingParameters' }),
)

export type AlertGroupingParameters = v.InferOutput<typeof AlertGroupingParametersSchema>

export const ServiceSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('service'), 'service'),
          v.description('The type of object being created.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the service.'))),
        description: v.optional(
          v.pipe(v.string(), v.description('The user-provided description of the service.')),
        ),
        auto_resolve_timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 14400),
          v.description(
            'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          ),
        ),
        acknowledgement_timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1800),
          v.description(
            'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time when this service was created'),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.pipe(
          v.optional(
            v.picklist(['active', 'warning', 'critical', 'maintenance', 'disabled']),
            'active',
          ),
          v.description(
            'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
          ),
        ),
        last_incident_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date/time when the most recent incident was created for this service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        escalation_policy: EscalationPolicyReferenceSchema,
        response_play: v.optional(
          v.pipe(
            v.any(),
            v.description('Response plays associated with this service.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(TeamReferenceSchema),
            v.description('The set of teams associated with this service.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        integrations: v.optional(
          v.pipe(
            v.array(IntegrationReferenceSchema),
            v.description(
              'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        incident_urgency_rule: v.optional(IncidentUrgencyRuleSchema),
        support_hours: v.optional(SupportHoursSchema),
        scheduled_actions: v.optional(
          v.pipe(
            v.array(ScheduledActionSchema),
            v.description('An array containing scheduled actions for the service.'),
          ),
        ),
        addons: v.optional(
          v.pipe(
            v.array(AddonReferenceSchema),
            v.description('The array of Add-ons associated with this service.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        alert_creation: v.pipe(
          v.optional(
            v.picklist(['create_incidents', 'create_alerts_and_incidents']),
            'create_alerts_and_incidents',
          ),
          v.description(
            'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
        alert_grouping_parameters: v.optional(
          v.pipe(
            v.union([
              AlertGroupingParametersSchema,
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('id of the related alert grouping setting'),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('type of reference eg. alert_grouping_setting_reference'),
                      v.metadata({ readOnly: true }),
                    ),
                    summary: v.pipe(
                      v.string(),
                      v.description('an explanation of this reference'),
                      v.metadata({ readOnly: true }),
                    ),
                    self: v.pipe(
                      v.string(),
                      v.description('link to api endpoint for this setting'),
                      v.metadata({ readOnly: true }),
                    ),
                    html_url: v.pipe(
                      v.string(),
                      v.description('link to the ui page to edit the setting'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.description(
                  "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
                ),
                v.metadata({ deprecated: true }),
              ),
            ]),
            v.description('Alert Grouping Parameters'),
            v.metadata({ deprecated: true }),
          ),
        ),
        alert_grouping: v.optional(
          v.pipe(
            v.picklist(['time', 'intelligent']),
            v.description(
              'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        alert_grouping_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        auto_pause_notifications_parameters: v.optional(AutoPauseNotificationsParametersSchema),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const AssignmentSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time at which the assignment was created.'),
    ),
    assignee: v.union([UserReferenceSchema, UserSchema]),
  }),
  v.metadata({ ref: 'Assignment' }),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const AlertCountSchema = v.pipe(
  v.partial(
    v.object({
      triggered: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of triggered alerts grouped into this incident'),
      ),
      resolved: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of resolved alerts grouped into this incident'),
      ),
      all: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total count of alerts grouped into this incident'),
      ),
    }),
  ),
  v.metadata({ ref: 'AlertCount' }),
)

export type AlertCount = v.InferOutput<typeof AlertCountSchema>

export const EscalationTargetReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.pipe(
      v.partial(
        v.object({
          type: v.picklist([
            'user',
            'schedule',
            'user_reference',
            'schedule_reference',
            'schedule_v3_reference',
          ]),
        }),
      ),
      v.description(
        'The escalation target is the entity that will be assigned an incident upon escalation.',
      ),
    ),
  ]),
  v.metadata({ ref: 'EscalationTargetReference' }),
)

export type EscalationTargetReference = v.InferOutput<typeof EscalationTargetReferenceSchema>

export const EscalationRuleSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      escalation_delay_in_minutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of minutes before an unacknowledged incident escalates away from this rule.',
        ),
      ),
      targets: v.pipe(
        v.pipe(v.array(EscalationTargetReferenceSchema), v.minLength(1), v.maxLength(10)),
        v.description('The targets an incident should be assigned to upon reaching this rule.'),
      ),
      escalation_rule_assignment_strategy: v.optional(
        v.pipe(
          v.picklist(['round_robin', 'assign_to_everyone']),
          v.description('The strategy used to assign the escalation rule to an incident.'),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          escalation_delay_in_minutes: 30,
          targets: [
            { id: 'PAM4FGS', type: 'user_reference' },
            { id: 'PI7DH85', type: 'schedule_reference' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'EscalationRule' }),
)

export type EscalationRule = v.InferOutput<typeof EscalationRuleSchema>

export const EscalationPolicySchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('escalation_policy'), 'escalation_policy'),
          v.description('The type of object being created.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the escalation policy.')),
        description: v.optional(
          v.pipe(v.string(), v.description('Escalation policy description.')),
        ),
        num_loops: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description(
            'The number of times the escalation policy will repeat after reaching the end of its escalation.',
          ),
        ),
        on_call_handoff_notifications: v.optional(
          v.pipe(
            v.picklist(['if_has_services', 'always']),
            v.description(
              'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
            ),
          ),
        ),
        escalation_rules: v.array(EscalationRuleSchema),
        services: v.optional(
          v.pipe(v.array(ServiceReferenceSchema), v.metadata({ readOnly: true })),
        ),
        teams: v.optional(
          v.pipe(
            v.array(TeamReferenceSchema),
            v.description(
              'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
            ),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'EscalationPolicy' }),
)

export type EscalationPolicy = v.InferOutput<typeof EscalationPolicySchema>

export const AcknowledgerReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.pipe(
      v.partial(v.object({ type: v.picklist(['user_reference', 'service_reference']) })),
      v.description(
        'The acknowledger represents the entity that made the acknowledgement for an incident.',
      ),
    ),
  ]),
  v.metadata({ ref: 'AcknowledgerReference' }),
)

export type AcknowledgerReference = v.InferOutput<typeof AcknowledgerReferenceSchema>

export const AcknowledgementSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time at which the acknowledgement was created.'),
    ),
    acknowledger: v.union([AcknowledgerReferenceSchema, UserSchema, ServiceSchema]),
  }),
  v.metadata({ ref: 'Acknowledgement' }),
)

export type Acknowledgement = v.InferOutput<typeof AcknowledgementSchema>

export const PrioritySchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The user-provided short name of the priority.')),
        description: v.pipe(
          v.string(),
          v.description('The user-provided description of the priority.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Priority' }),
)

export type Priority = v.InferOutput<typeof PrioritySchema>

export const ResolveReasonSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('merge_resolve_reason'), 'merge_resolve_reason'),
      v.description(
        'The reason the incident was resolved. The only reason currently supported is merge.',
      ),
    ),
    incident: v.optional(IncidentReferenceSchema),
  }),
  v.metadata({ ref: 'ResolveReason' }),
)

export type ResolveReason = v.InferOutput<typeof ResolveReasonSchema>

export const ConferenceBridgeSchema = v.pipe(
  v.partial(
    v.object({
      conference_number: v.pipe(
        v.string(),
        v.description(
          'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
        ),
      ),
      conference_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ConferenceBridge' }),
)

export type ConferenceBridge = v.InferOutput<typeof ConferenceBridgeSchema>

export const IncidentsRespondersReferenceSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['pending', 'joined', 'declined', 'user_cancelled']),
        v.description('The status of the responder being added to the incident'),
        v.metadata({ examples: ['pending'] }),
      ),
      user: UserReferenceSchema,
      incident: IncidentReferenceSchema,
      updated_at: v.string(),
      message: v.pipe(v.string(), v.description('The message sent with the responder request')),
      requester: UserReferenceSchema,
      requested_at: v.string(),
      escalation_policy_requests: v.pipe(
        v.array(v.string()),
        v.description(
          'Names of escalation policies that this responder was requested through, if applicable',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'IncidentsRespondersReference' }),
)

export type IncidentsRespondersReference = v.InferOutput<typeof IncidentsRespondersReferenceSchema>

export const ResponderRequestTargetReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of target (either a user or an escalation policy)'),
      ),
      id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
      summary: v.string(),
      incident_responders: v.pipe(
        v.array(IncidentsRespondersReferenceSchema),
        v.description('An array of responders associated with the specified incident'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponderRequestTargetReference' }),
)

export type ResponderRequestTargetReference = v.InferOutput<
  typeof ResponderRequestTargetReferenceSchema
>

export const ResponderRequestSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the responder request')),
      incident: IncidentReferenceSchema,
      requester: UserReferenceSchema,
      requested_at: v.pipe(v.string(), v.description('The time the request was made')),
      message: v.pipe(v.string(), v.description('The message sent with the responder request')),
      responder_request_targets: v.pipe(
        v.array(ResponderRequestTargetReferenceSchema),
        v.description('The array of targets the responder request is being sent to'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResponderRequest' }),
)

export type ResponderRequest = v.InferOutput<typeof ResponderRequestSchema>

export const IncidentBodySchema = v.pipe(
  v.pipe(
    v.looseObject({
      details: v.optional(v.pipe(v.object({}), v.description('Additional incident details.'))),
    }),
    v.check((input) => ['type'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'IncidentBody' }),
)

export type IncidentBody = v.InferOutput<typeof IncidentBodySchema>

export const IncidentSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        incident_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of the incident. This is unique across your account.'),
          v.metadata({ readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          ),
          v.metadata({ readOnly: false }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the incident was first triggered.'),
          v.metadata({ examples: ['2019-12-01T20:00:00Z'], readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the incident was last modified.'),
          v.metadata({ examples: ['2019-12-01T21:02:00Z'] }),
        ),
        status: v.pipe(
          v.picklist(['triggered', 'acknowledged', 'resolved']),
          v.description('The current status of the incident.'),
        ),
        incident_key: v.pipe(
          v.string(),
          v.description("The incident's de-duplication key."),
          v.metadata({ readOnly: true }),
        ),
        service: v.pipe(
          v.union([ServiceReferenceSchema, ServiceSchema]),
          v.description(
            'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
          ),
        ),
        assignments: v.pipe(
          v.array(AssignmentSchema),
          v.description(
            'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
          ),
        ),
        assigned_via: v.pipe(
          v.picklist(['escalation_policy', 'direct_assignment']),
          v.description(
            'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
          ),
          v.metadata({ readOnly: true }),
        ),
        last_status_change_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
          ),
          v.metadata({ examples: ['2019-12-01T21:01:00Z'], readOnly: true }),
        ),
        resolved_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time the incident became "resolved" or `null` if the incident is not resolved.',
          ),
          v.metadata({ examples: ['2019-12-01T21:01:00Z'] }),
        ),
        first_trigger_log_entry: v.pipe(
          v.union([LogEntryReferenceSchema, TriggerLogEntrySchema]),
          v.description(
            'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
          ),
        ),
        alert_counts: AlertCountSchema,
        is_mergeable: v.pipe(
          v.boolean(),
          v.description(
            'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
          ),
          v.metadata({ readOnly: true }),
        ),
        incident_type: v.pipe(
          v.partial(
            v.object({ name: v.pipe(v.string(), v.description('The name of the Incident Type.')) }),
          ),
          v.description('The incident type of the incident.'),
        ),
        escalation_policy: v.pipe(
          v.union([EscalationPolicyReferenceSchema, EscalationPolicySchema]),
          v.description(
            'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
          ),
        ),
        teams: v.pipe(
          v.array(v.union([TeamReferenceSchema, TeamSchema])),
          v.description(
            'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
          ),
        ),
        pending_actions: v.pipe(
          v.array(IncidentActionSchema),
          v.description(
            'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
          ),
          v.metadata({ readOnly: true }),
        ),
        acknowledgements: v.pipe(
          v.array(AcknowledgementSchema),
          v.description(
            'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
          ),
        ),
        alert_grouping: v.pipe(
          v.partial(
            v.object({
              grouping_type: v.picklist(['basic', 'advanced', 'rules']),
              started_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              ended_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              alert_grouping_active: v.boolean(),
            }),
          ),
          v.description(
            'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
          ),
        ),
        last_status_change_by: v.pipe(
          v.union([AgentReferenceSchema, UserSchema, ServiceSchema]),
          v.description(
            'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
          ),
        ),
        priority: PrioritySchema,
        resolve_reason: ResolveReasonSchema,
        conference_bridge: v.pipe(
          ConferenceBridgeSchema,
          v.description(
            'The conference bridge information attached to the incident. Only returned if the `include[]=conference_bridge` query parameter is provided.',
          ),
        ),
        incidents_responders: v.pipe(
          v.array(IncidentsRespondersReferenceSchema),
          v.description(
            'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          ),
          v.metadata({ readOnly: true }),
        ),
        responder_requests: v.pipe(
          v.array(ResponderRequestSchema),
          v.description(
            'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          ),
          v.metadata({ readOnly: true }),
        ),
        urgency: v.pipe(
          v.picklist(['high', 'low']),
          v.description('The current urgency of the incident.'),
        ),
        body: v.pipe(
          IncidentBodySchema,
          v.description(
            'The additional incident body details. Only returned if the `include[]=body` query parameter is provided.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Incident' }),
)

export type Incident = v.InferOutput<typeof IncidentSchema>

export const ExtensionReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('extension_reference') }))]),
  v.metadata({ ref: 'ExtensionReference' }),
)

export type ExtensionReference = v.InferOutput<typeof ExtensionReferenceSchema>

export const ExtensionSchemaReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('extension_schema_reference') })),
  ]),
  v.metadata({ ref: 'ExtensionSchemaReference' }),
)

export type ExtensionSchemaReference = v.InferOutput<typeof ExtensionSchemaReferenceSchema>

export const ExtensionSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the extension.')),
        type: v.pipe(
          v.optional(v.literal('extension'), 'extension'),
          v.description('The type of object being created.'),
        ),
        endpoint_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The url of the extension.')),
        ),
        extension_objects: v.pipe(
          v.array(ServiceReferenceSchema),
          v.description('The objects for which the extension applies'),
        ),
        extension_schema: ExtensionSchemaReferenceSchema,
        temporarily_disabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
          ),
          v.metadata({ readOnly: true }),
        ),
        config: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The object that contains extension configuration values depending on the extension schema specification.',
            ),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'Extension' }),
)

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const ServiceCustomFieldsFieldOptionReadModelSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.unknown(),
      data: v.partial(
        v.object({
          data_type: v.pipe(
            v.literal('string'),
            v.description(
              "The kind of data represented by this option. Must match the Field's `data_type`.",
            ),
          ),
          value: v.pipe(v.string(), v.maxCodePoints(200)),
        }),
      ),
      id: v.unknown(),
      type: v.literal('field_option'),
      updated_at: v.unknown(),
    }),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldOptionReadModel' }),
)

export type ServiceCustomFieldsFieldOptionReadModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldOptionReadModelSchema
>

export const ServiceCustomFieldsFieldReadModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the object was created at.'),
        ),
        data_type: v.unknown(),
        description: v.unknown(),
        display_name: v.unknown(),
        enabled: v.unknown(),
        field_options: v.pipe(
          v.array(ServiceCustomFieldsFieldOptionReadModelSchema),
          v.description(
            'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
          ),
        ),
        field_type: v.unknown(),
        id: v.pipe(v.string(), v.description('The ID of the resource.')),
        name: v.unknown(),
        self: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('The API show URL at which the object is accessible'),
          v.metadata({ readOnly: true }),
        ),
        summary: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(v.literal('field'), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the object was updated at.'),
        ),
      }),
    ),
    v.description('Details of the custom field.'),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldReadModel' }),
)

export type ServiceCustomFieldsFieldReadModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldReadModelSchema
>

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.object({
          data_type: v.pipe(
            v.literal('string'),
            v.description(
              "The kind of data represented by this option. Must match the Field's `data_type`.",
            ),
          ),
          value: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('The value of the field option. Must be unique within the field.'),
          ),
        }),
        v.description('The data content of the field option.'),
      ),
    }),
    v.description(
      'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
    ),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldOptionUpdateModel' }),
)

export type ServiceCustomFieldsFieldOptionUpdateModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldOptionUpdateModelSchema
>

export const ServiceCustomFieldsFieldCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      data_type: v.unknown(),
      description: v.optional(v.unknown()),
      display_name: v.unknown(),
      enabled: v.optional(v.unknown()),
      field_options: v.optional(v.array(ServiceCustomFieldsFieldOptionUpdateModelSchema)),
      field_type: v.unknown(),
      name: v.unknown(),
    }),
    v.description('Details of the custom field to be created.'),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldCreateModel' }),
)

export type ServiceCustomFieldsFieldCreateModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldCreateModelSchema
>

export const ServiceCustomFieldsFieldUpdateModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.unknown(),
        display_name: v.unknown(),
        enabled: v.unknown(),
        field_options: v.pipe(
          v.array(
            v.intersect([
              ServiceCustomFieldsFieldOptionUpdateModelSchema,
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The unique identifier of the field option. How this field is used determines the behavior:\n  - When included with a valid `id`: Updates the corresponding existing field option\n  - When omitted or null: Creates a new field option\n',
                    ),
                  ),
                }),
              ),
            ]),
          ),
          v.description(
            "List of field options to update, insert or delete. This field supports several behaviors:\n  - Empty array: Deletes all field options\n  - Omitting the `field_options` array entirely: Preserves all existing options\n  - Not listing an existing option: Deletes that option (unless it's the current default value)\n",
          ),
        ),
      }),
    ),
    v.description('Details of the custom field to be updated.'),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldUpdateModel' }),
)

export type ServiceCustomFieldsFieldUpdateModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldUpdateModelSchema
>

export const ServiceCustomFieldsFieldValueReadModelSchema = v.pipe(
  v.partial(
    v.object({
      data_type: v.unknown(),
      description: v.unknown(),
      display_name: v.unknown(),
      field_type: v.unknown(),
      id: v.unknown(),
      name: v.unknown(),
      type: v.pipe(
        v.literal('field_value'),
        v.description('Determines the type of the reference.'),
      ),
      value: v.union([
        v.unknown(),
        v.unknown(),
        v.unknown(),
        v.unknown(),
        v.unknown(),
        v.unknown(),
      ]),
    }),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldValueReadModel' }),
)

export type ServiceCustomFieldsFieldValueReadModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldValueReadModelSchema
>

export const ServiceCustomFieldsFieldValueUpdateModelSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        id: v.unknown(),
        value: v.union([
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
        ]),
      }),
      v.object({
        name: v.unknown(),
        value: v.union([
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
        ]),
      }),
    ]),
    v.description(
      'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
    ),
  ),
  v.metadata({ ref: 'ServiceCustomFieldsFieldValueUpdateModel' }),
)

export type ServiceCustomFieldsFieldValueUpdateModel = v.InferOutput<
  typeof ServiceCustomFieldsFieldValueUpdateModelSchema
>

export const PriorityReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('priority_reference') }))]),
  v.metadata({ ref: 'PriorityReference' }),
)

export type PriorityReference = v.InferOutput<typeof PriorityReferenceSchema>

export const VendorReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('vendor_reference') }))]),
  v.metadata({ ref: 'VendorReference' }),
)

export type VendorReference = v.InferOutput<typeof VendorReferenceSchema>

type MatchPredicateType = {
  type: 'all' | 'any' | 'not' | 'contains' | 'exactly' | 'regex'
  matcher?: string | undefined
  part: 'body' | 'subject' | 'from_addresses'
  children: MatchPredicateType[]
}

export const MatchPredicateSchema: v.GenericSchema<MatchPredicateType> = v.pipe(
  v.object({
    type: v.picklist(['all', 'any', 'not', 'contains', 'exactly', 'regex']),
    matcher: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Required if the type is `contains`, `exactly` or `regex`.'),
      ),
    ),
    part: v.pipe(
      v.picklist(['body', 'subject', 'from_addresses']),
      v.description(
        'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
      ),
    ),
    children: v.pipe(
      v.array(v.lazy(() => MatchPredicateSchema)),
      v.description(
        'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
      ),
    ),
  }),
  v.metadata({ ref: 'MatchPredicate' }),
)

export type MatchPredicate = v.InferOutput<typeof MatchPredicateSchema>

export const EmailParserSchema = v.pipe(
  v.object({
    action: v.picklist(['trigger', 'resolve']),
    match_predicate: MatchPredicateSchema,
    value_extractors: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              type: v.picklist(['entire', 'regex', 'between']),
              part: v.picklist(['body', 'subject', 'from_addresses']),
              value_name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description(
                  'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
                ),
              ),
              regex: v.optional(v.string()),
              starts_after: v.optional(v.string()),
              ends_with: v.optional(v.string()),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'EmailParser' }),
)

export type EmailParser = v.InferOutput<typeof EmailParserSchema>

export const IntegrationSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        type: v.picklist([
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
        name: v.pipe(v.string(), v.description('The name of this integration.')),
        service: ServiceReferenceSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time when this integration was created.'),
          v.metadata({ readOnly: true }),
        ),
        vendor: VendorReferenceSchema,
        integration_email: v.pipe(
          v.string(),
          v.description(
            'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
          ),
        ),
        email_incident_creation: v.pipe(
          v.picklist([
            'on_new_email',
            'on_new_email_subject',
            'only_if_no_open_incidents',
            'use_rules',
          ]),
          v.description('Specify for generic_email_inbound_integration'),
        ),
        email_filter_mode: v.pipe(
          v.picklist(['all-email', 'or-rules-email', 'and-rules-email']),
          v.description(
            'Specify for generic_email_inbound_integration. May override email_incident_creation',
          ),
        ),
        email_parsers: v.pipe(
          v.pipe(
            v.array(EmailParserSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Specify for generic_email_inbound_integration.'),
        ),
        email_parsing_fallback: v.pipe(
          v.picklist(['open_new_incident', 'discard']),
          v.description('Specify for generic_email_inbound_integration.'),
        ),
        email_filters: v.pipe(
          v.pipe(
            v.array(
              v.object({
                subject_mode: v.picklist(['match', 'no-match', 'always']),
                subject_regex: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Specify if subject_mode is set to match or no-match'),
                  ),
                ),
                body_mode: v.picklist(['match', 'no-match', 'always']),
                body_regex: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Specify if body_mode is set to match or no-match'),
                  ),
                ),
                from_email_mode: v.picklist(['match', 'no-match', 'always']),
                from_email_regex: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Specify if from_email_mode is set to match or no-match'),
                  ),
                ),
              }),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Specify for generic_email_inbound_integration.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Integration' }),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const MaintenanceWindowReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('maintenance_window_reference') })),
  ]),
  v.metadata({ ref: 'MaintenanceWindowReference' }),
)

export type MaintenanceWindowReference = v.InferOutput<typeof MaintenanceWindowReferenceSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('maintenance_window'), 'maintenance_window'),
          v.description('The type of object being created.'),
        ),
        sequence_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The order in which the maintenance window was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
          ),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description for this maintenance window.')),
        ),
        created_by: v.optional(UserReferenceSchema),
        services: v.array(ServiceReferenceSchema),
        teams: v.optional(v.pipe(v.array(TeamReferenceSchema), v.metadata({ readOnly: true }))),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'MaintenanceWindow' }),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const ScheduleReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('schedule_reference') }))]),
  v.metadata({ ref: 'ScheduleReference' }),
)

export type ScheduleReference = v.InferOutput<typeof ScheduleReferenceSchema>

export const ScheduleLayerUserSchema = v.pipe(
  v.object({ user: UserReferenceSchema }),
  v.metadata({ ref: 'ScheduleLayerUser' }),
)

export type ScheduleLayerUser = v.InferOutput<typeof ScheduleLayerUserSchema>

export const RestrictionSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['daily_restriction', 'weekly_restriction']),
      v.description('Specify the types of `restriction`.'),
    ),
    duration_seconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The duration of the restriction in seconds.'),
    ),
    start_time_of_day: v.pipe(v.string(), v.description('The start time in HH:mm:ss format.')),
    start_day_of_week: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
        v.description(
          'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Restriction' }),
)

export type Restriction = v.InferOutput<typeof RestrictionSchema>

export const ScheduleLayerEntrySchema = v.pipe(
  v.object({
    user: v.optional(UserReferenceSchema),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of this entry.'),
      v.metadata({ readOnly: true }),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end time of this entry. If null, the entry does not end.'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'ScheduleLayerEntry' }),
)

export type ScheduleLayerEntry = v.InferOutput<typeof ScheduleLayerEntrySchema>

export const ScheduleLayerSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of this layer.'),
    ),
    end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of this layer. If `null`, the layer does not end.'),
      ),
    ),
    users: v.pipe(
      v.array(ScheduleLayerUserSchema),
      v.description(
        'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
      ),
    ),
    restrictions: v.optional(
      v.pipe(
        v.array(RestrictionSchema),
        v.description(
          'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
        ),
      ),
    ),
    rotation_virtual_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The effective start time of the layer. This can be before the start time of the schedule.',
      ),
    ),
    rotation_turn_length_seconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The duration of each on-call shift in seconds.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the schedule layer.'))),
    rendered_schedule_entries: v.optional(
      v.pipe(
        v.array(ScheduleLayerEntrySchema),
        v.description(
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rendered_coverage_percentage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduleLayer' }),
)

export type ScheduleLayer = v.InferOutput<typeof ScheduleLayerSchema>

export const SubScheduleSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.picklist(['Final Schedule', 'Overrides']),
      v.description('The name of the subschedule'),
      v.metadata({ readOnly: true }),
    ),
    rendered_schedule_entries: v.optional(
      v.pipe(
        v.array(ScheduleLayerEntrySchema),
        v.description(
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rendered_coverage_percentage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'SubSchedule' }),
)

export type SubSchedule = v.InferOutput<typeof SubScheduleSchema>

export const ScheduleSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        type: v.pipe(
          v.optional(v.literal('schedule'), 'schedule'),
          v.description('The type of object being created.'),
        ),
        schedule_layers: v.optional(
          v.pipe(v.array(ScheduleLayerSchema), v.description('A list of schedule layers.')),
        ),
        time_zone: v.pipe(v.string(), v.description('The time zone of the schedule.')),
        name: v.optional(v.pipe(v.string(), v.description('The name of the schedule'))),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the schedule')),
        ),
        final_schedule: v.optional(SubScheduleSchema),
        overrides_subschedule: v.optional(SubScheduleSchema),
        escalation_policies: v.optional(
          v.pipe(
            v.array(EscalationPolicyReferenceSchema),
            v.description('An array of all of the escalation policies that uses this schedule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(UserReferenceSchema),
            v.description('An array of all of the users on the schedule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(TeamReferenceSchema),
            v.description('An array of all of the teams on the schedule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_oncall_for_user: v.optional(
          v.partial(
            v.object({
              start: v.pipe(
                v.string(),
                v.description('The start date for the User shift'),
                v.metadata({ readOnly: true }),
              ),
              end: v.pipe(
                v.string(),
                v.description('The end date for the User shift'),
                v.metadata({ readOnly: true }),
              ),
              user: ReferenceSchema,
            }),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const SREMemorySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier for this memory.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        content: v.pipe(v.string(), v.description('The content of the SRE memory.')),
        attributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                account_id: v.pipe(
                  v.string(),
                  v.description('The ID of the account this memory is associated with.'),
                ),
                service_id: v.pipe(
                  v.string(),
                  v.description('The ID of the service this memory is associated with.'),
                ),
                incident_id: v.pipe(
                  v.string(),
                  v.description('The ID of the incident this memory is associated with.'),
                ),
                type: v.pipe(
                  v.picklist([
                    'runbook',
                    'service_profile',
                    'incident_playbook',
                    'incident_summary',
                  ]),
                  v.description('The type of memory.'),
                ),
              }),
            ),
            v.description('Additional attributes associated with this memory.'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the memory was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the memory was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
      v.check((input) => ['type'].every((key) => key in input)),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'SREMemory' }),
)

export type SREMemory = v.InferOutput<typeof SREMemorySchema>

export const StandardInclusionExclusionSchema = v.pipe(
  v.partial(v.object({ type: v.literal('technical_service_reference'), id: v.string() })),
  v.metadata({ ref: 'StandardInclusionExclusion' }),
)

export type StandardInclusionExclusion = v.InferOutput<typeof StandardInclusionExclusionSchema>

export const StandardSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      description: v.string(),
      id: v.string(),
      name: v.string(),
      type: v.string(),
      resource_type: v.literal('technical_service'),
      exclusions: v.array(StandardInclusionExclusionSchema),
      inclusions: v.array(StandardInclusionExclusionSchema),
    }),
  ),
  v.metadata({ ref: 'Standard' }),
)

export type Standard = v.InferOutput<typeof StandardSchema>

export const StatusDashboardSchema = v.pipe(
  v.partial(v.object({ id: v.string(), url_slug: v.string(), name: v.string() })),
  v.metadata({ ref: 'StatusDashboard' }),
)

export type StatusDashboard = v.InferOutput<typeof StatusDashboardSchema>

export const OverrideSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start date and time for the override.'),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end date and time for the override.'),
        ),
        user: UserReferenceSchema,
      }),
      v.metadata({
        examples: [
          {
            start: '2012-07-01T00:00:00-04:00',
            end: '2012-07-02T00:00:00-04:00',
            user: { id: 'PEYSGVF', type: 'user_reference' },
          },
        ],
      }),
    ),
  ]),
  v.metadata({ ref: 'Override' }),
)

export type Override = v.InferOutput<typeof OverrideSchema>

export const WeeklyRestrictionSchema = v.pipe(
  v.intersect([
    RestrictionSchema,
    v.object({
      start_day_of_week: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
        v.description(
          'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'WeeklyRestriction' }),
)

export type WeeklyRestriction = v.InferOutput<typeof WeeklyRestrictionSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Echoes offset pagination property.'),
        v.metadata({ readOnly: true }),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Echoes limit pagination property.'),
        v.metadata({ readOnly: true }),
      ),
      more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are additional records to return'),
        v.metadata({ readOnly: true }),
      ),
      total: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The total number of records matching the given query.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const LiveListResponseSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Echoes limit pagination property.'),
        v.metadata({ readOnly: true }),
      ),
      more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are additional records to return'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'LiveListResponse' }),
)

export type LiveListResponse = v.InferOutput<typeof LiveListResponseSchema>

export const V3ScheduleReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['PL5FQHC'] })),
      type: v.literal('schedule_v3_reference'),
      summary: v.pipe(
        v.string(),
        v.description('Schedule name'),
        v.metadata({ examples: ['Engineering On-Call'] }),
      ),
      self: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://api.pagerduty.com/v3/schedules/PL5FQHC'] }),
        ),
      ),
      html_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://example.pagerduty.com/schedules/PL5FQHC'] }),
        ),
      ),
    }),
    v.description(
      'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
    ),
  ),
  v.metadata({ ref: 'V3ScheduleReference' }),
)

export type V3ScheduleReference = v.InferOutput<typeof V3ScheduleReferenceSchema>

export const OncallSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        escalation_policy: EscalationPolicyReferenceSchema,
        user: UserReferenceSchema,
        schedule: v.pipe(
          v.union([ScheduleReferenceSchema, V3ScheduleReferenceSchema]),
          v.description(
            'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
          ),
        ),
        escalation_level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The escalation level for the on-call.'),
          v.metadata({ readOnly: true }),
        ),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The start of the on-call. If `null`, the on-call is a permanent user on-call.',
          ),
          v.metadata({ readOnly: true }),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the on-call. If `null`, the user does not go off-call.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Oncall' }),
)

export type Oncall = v.InferOutput<typeof OncallSchema>

export const VendorSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The short name of the vendor'),
            v.metadata({ readOnly: true }),
          ),
          website_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the vendor's main website"),
            v.metadata({ readOnly: true }),
          ),
          logo_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of a logo identifying the vendor'),
            v.metadata({ readOnly: true }),
          ),
          thumbnail_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of a small thumbnail image identifying the vendor'),
            v.metadata({ readOnly: true }),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'A short description of this vendor, and common use-cases of integrations for this vendor.',
            ),
            v.metadata({ readOnly: true }),
          ),
          integration_guide_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of an integration guide for this vendor'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'Vendor' }),
)

export type Vendor = v.InferOutput<typeof VendorSchema>

export const ExtensionSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        icon_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('A small logo, 18-by-18 pixels.'),
          v.metadata({ readOnly: true }),
        ),
        logo_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('A large logo, 75 pixels high and no more than 300 pixels wide.'),
          v.metadata({ readOnly: true }),
        ),
        label: v.pipe(
          v.string(),
          v.description('Human friendly display label'),
          v.metadata({ readOnly: true }),
        ),
        key: v.pipe(
          v.string(),
          v.description('Machine friendly display label'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(v.string(), v.description('The long description for the Extension')),
        guide_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description("A link to the extension's support guide"),
          v.metadata({ readOnly: true }),
        ),
        send_types: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'trigger',
                'acknowledge',
                'resolve',
                'delegate',
                'escalate',
                'unacknowledge',
                'assign',
                'custom',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The types of PagerDuty incident events that will activate this Extension'),
        ),
        url: v.pipe(
          v.string(),
          v.description('The url that the webhook payload will be sent to for this Extension.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ExtensionSchema' }),
)

export type ExtensionSchema = v.InferOutput<typeof ExtensionSchemaSchema>

export const AlertSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.object({
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time the alert was first triggered.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.pipe(
          v.optional(v.literal('alert'), 'alert'),
          v.description('The type of object being created.'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['triggered', 'resolved']),
            v.description('The current status of the alert.'),
          ),
        ),
        alert_key: v.optional(
          v.pipe(
            v.string(),
            v.description("The alert's de-duplication key."),
            v.metadata({ readOnly: true }),
          ),
        ),
        service: v.optional(ServiceReferenceSchema),
        first_trigger_log_entry: v.optional(LogEntryReferenceSchema),
        incident: v.optional(IncidentReferenceSchema),
        suppressed: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
          ),
          v.metadata({ readOnly: true }),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist(['info', 'warning', 'error', 'critical']),
            v.description('The magnitude of the problem as reported by the monitoring tool.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        integration: v.optional(IntegrationReferenceSchema),
        body: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(v.literal('alert_body'), v.description('The type of the body.')),
                contexts: v.pipe(
                  v.array(ContextSchema),
                  v.description(
                    'Contexts to be included with the body such as links to graphs or images.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                details: v.pipe(
                  v.object({}),
                  v.description(
                    'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('A JSON object containing data describing the alert.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'Alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('alert_reference') }))]),
  v.metadata({ ref: 'AlertReference' }),
)

export type AlertReference = v.InferOutput<typeof AlertReferenceSchema>

export const AlertUpdateIncidentReferenceSchema = v.pipe(
  v.object({ id: v.string(), type: v.optional(v.literal('incident_reference')) }),
  v.metadata({ ref: 'AlertUpdateIncidentReference' }),
)

export type AlertUpdateIncidentReference = v.InferOutput<typeof AlertUpdateIncidentReferenceSchema>

export const AlertUpdateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.picklist(['resolved', 'triggered']),
      incident: AlertUpdateIncidentReferenceSchema,
    }),
  ),
  v.metadata({ ref: 'AlertUpdate' }),
)

export type AlertUpdate = v.InferOutput<typeof AlertUpdateSchema>

export const IncidentPrivilegeSchema = v.pipe(
  v.partial(
    v.object({
      role: v.picklist([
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
      permissions: v.array(
        v.picklist([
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
    }),
  ),
  v.metadata({ ref: 'IncidentPrivilege' }),
)

export type IncidentPrivilege = v.InferOutput<typeof IncidentPrivilegeSchema>

export const IncidentWorkflowSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.object({
      type: v.optional(v.literal('incident_workflow')),
      name: v.optional(
        v.pipe(v.string(), v.description('A descriptive name for the Incident Workflow')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A description of what the Incident Workflow does')),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp this Incident Workflow was created'),
          v.metadata({ readOnly: true }),
        ),
      ),
      team: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('team_reference'),
                v.description('Type of the referenced object'),
                v.metadata({ readOnly: true }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Unique identifier for the resource'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(
            'If specified then workflow edit permissions will be scoped to members of this team',
          ),
          v.metadata({ readOnly: false }),
        ),
      ),
      is_enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
        ),
      ),
      steps: v.optional(
        v.pipe(
          v.array(
            v.intersect([
              v.unknown(),
              v.object({
                type: v.optional(v.literal('step')),
                name: v.pipe(v.string(), v.description('A descriptive name for the Step')),
                description: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('A description of the action performed by the Step'),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                action_configuration: v.pipe(
                  v.object({
                    action_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Action to execute'),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Description of the Action'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    inputs: v.pipe(
                      v.array(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                            ),
                          ),
                          parameter_type: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The data type of this Input'),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          value: v.pipe(
                            v.string(),
                            v.description('The configured value of the Input'),
                          ),
                        }),
                      ),
                      v.description(
                        'An unordered list of standard inputs used to configure the Action to execute',
                      ),
                    ),
                    inline_steps_inputs: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description(
                                'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                              ),
                            ),
                            value: v.pipe(
                              v.partial(
                                v.object({
                                  steps: v.array(
                                    v.intersect([
                                      v.unknown(),
                                      v.object({
                                        type: v.optional(v.literal('step')),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('A descriptive name for the Step'),
                                        ),
                                        action_configuration: v.pipe(
                                          v.object({
                                            action_id: v.pipe(
                                              v.string(),
                                              v.description(
                                                'The identifier of the Action to execute',
                                              ),
                                            ),
                                            description: v.optional(
                                              v.pipe(
                                                v.string(),
                                                v.description('Description of the Action'),
                                                v.metadata({ readOnly: true }),
                                              ),
                                            ),
                                            inputs: v.pipe(
                                              v.array(
                                                v.object({
                                                  name: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                                    ),
                                                  ),
                                                  parameter_type: v.optional(
                                                    v.pipe(
                                                      v.string(),
                                                      v.description('The data type of this Input'),
                                                      v.metadata({ readOnly: true }),
                                                    ),
                                                  ),
                                                  value: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The configured value of the Input',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'An unordered list of standard inputs used to configure the Action to execute',
                                              ),
                                            ),
                                            outputs: v.optional(
                                              v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.looseObject({
                                                      name: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                                        ),
                                                        v.metadata({ readOnly: true }),
                                                      ),
                                                      reference_name: v.optional(
                                                        v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'The reference name of the Output',
                                                          ),
                                                          v.metadata({ readOnly: true }),
                                                        ),
                                                      ),
                                                      parameter_type: v.optional(
                                                        v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'The data type produced by this Output',
                                                          ),
                                                          v.metadata({ readOnly: true }),
                                                        ),
                                                      ),
                                                    }),
                                                    v.check((input) =>
                                                      ['value'].every((key) => key in input),
                                                    ),
                                                  ),
                                                ),
                                                v.description(
                                                  'An unordered list of outputs this action produces',
                                                ),
                                                v.metadata({ readOnly: true }),
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'Configuration of automated action executed by this Step',
                                          ),
                                        ),
                                      }),
                                    ]),
                                  ),
                                }),
                              ),
                              v.description('The configured value of the Inline Steps Input'),
                            ),
                          }),
                        ),
                        v.description(
                          'An unordered list of specialized inputs used to configure a workflow-within-a-workflow',
                        ),
                      ),
                    ),
                    outputs: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.looseObject({
                              name: v.pipe(
                                v.string(),
                                v.description(
                                  'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              reference_name: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description('The reference name of the Output'),
                                  v.metadata({ readOnly: true }),
                                ),
                              ),
                              parameter_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description('The data type produced by this Output'),
                                  v.metadata({ readOnly: true }),
                                ),
                              ),
                            }),
                            v.check((input) => ['value'].every((key) => key in input)),
                          ),
                        ),
                        v.description('An unordered list of outputs this action produces'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                  }),
                  v.description('Configuration of automated action executed by this Step'),
                ),
              }),
            ]),
          ),
          v.description(
            'The ordered list of steps that execute sequentially as part of the workflow',
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'IncidentWorkflow' }),
)

export type IncidentWorkflow = v.InferOutput<typeof IncidentWorkflowSchema>

export const IncidentWorkflowActionSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        type: v.literal('action'),
        domain_name: v.pipe(
          v.string(),
          v.description('The Verified Domain of the account that created the action'),
        ),
        package_name: v.pipe(
          v.string(),
          v.description('The Package Name corresponding to the broad category of the Action'),
        ),
        function_name: v.pipe(
          v.string(),
          v.description('The Function Name describing the specific functionality of the Action'),
        ),
        version: v.pipe(v.number(), v.description('The version of the Action')),
        name: v.pipe(v.string(), v.description('The descriptive name of the Action')),
        description: v.pipe(v.string(), v.description('A description of the Action')),
        action_type: v.pipe(v.picklist(['action', 'trigger']), v.description('The type of Action')),
        action_tier: v.pipe(
          v.picklist(['basic-action', 'standard-action', 'premium-action']),
          v.description('The tier of the Action'),
        ),
        trigger_type: v.pipe(
          v.picklist(['polling', 'subscription', 'web']),
          v.description('The type of Trigger this Action is, if action_type is trigger'),
        ),
        tags: v.pipe(v.array(v.string()), v.description('A set of tags to apply to this action.')),
        search_keywords: v.pipe(
          v.array(v.string()),
          v.description('A set of search keywords to apply to this action.'),
        ),
        metadata: v.pipe(
          v.string(),
          v.description('JSON-formatted string of metadata pertaining to the Action'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date-time at which this Action was created'),
        ),
        created_by_user_id: v.pipe(
          v.string(),
          v.description('The obfuscated Id of the User who created this Action'),
        ),
        inputs: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Input')),
                description: v.pipe(
                  v.string(),
                  v.description('Describes what the purpose of the Input'),
                ),
                type: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The data type of this Input'),
                ),
                default_value: v.pipe(
                  v.string(),
                  v.description('Serialized form of the default value that the input will take'),
                ),
                is_required: v.pipe(
                  v.boolean(),
                  v.description('Whether a value must be provided for this input'),
                ),
                is_hidden: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true then this input will not be shown to users when configuring this action',
                  ),
                ),
                advanced: v.boolean(),
                metadata: v.string(),
                connection_type_id: v.pipe(
                  v.string(),
                  v.description('The configured value of the Input'),
                ),
              }),
            ),
          ),
          v.description('Inputs whose values used during Action execution'),
        ),
        outputs: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Output')),
                description: v.string(),
                type: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The data type produced by this Output'),
                ),
              }),
            ),
          ),
          v.description('Outputs whose values set during Action execution'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'IncidentWorkflowAction' }),
)

export type IncidentWorkflowAction = v.InferOutput<typeof IncidentWorkflowActionSchema>

export const IncidentWorkflowInstanceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      type: v.pipe(
        v.literal('incident_workflow_instance'),
        v.description(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        v.metadata({ readOnly: true }),
      ),
      incident: ReferenceSchema,
    }),
  ),
  v.metadata({ ref: 'IncidentWorkflowInstance' }),
)

export type IncidentWorkflowInstance = v.InferOutput<typeof IncidentWorkflowInstanceSchema>

export const IncidentWorkflowTriggerInstanceSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        type: v.literal('incident_workflow_instance'),
        name: v.pipe(
          v.string(),
          v.description('A descriptive name for the Incident Workflow Instance'),
        ),
        description: v.pipe(
          v.string(),
          v.description('A description of what the Incident Workflow does'),
        ),
        status: v.pipe(
          v.picklist(['completed', 'running', 'queued']),
          v.description('The current status of the Incident Workflow Instance'),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp this Incident Workflow started'),
          v.metadata({ readOnly: true }),
        ),
        ended_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp this Incident Workflow ended'),
          v.metadata({ readOnly: true }),
        ),
        workflow: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ readOnly: true })),
              name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
              type: v.pipe(
                v.literal('workflow_reference'),
                v.description(
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                ),
                v.metadata({ readOnly: true }),
              ),
              self: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description('the API show URL at which the object is accessible'),
                v.metadata({ readOnly: true }),
              ),
              html_url: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description('a URL at which the entity is uniquely displayed in the Web app'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('A reference to the Incident Workflow of which this is an instance'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'IncidentWorkflowTriggerInstance' }),
)

export type IncidentWorkflowTriggerInstance = v.InferOutput<
  typeof IncidentWorkflowTriggerInstanceSchema
>

export const IncidentWorkflowActionInvocationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      type: v.literal('action_invocation'),
      action_id: v.pipe(v.string(), v.description('Reference to the Action that was invoked')),
      inputs: v.array(v.intersect([v.unknown(), v.partial(v.object({ value: v.string() }))])),
      outputs: v.array(v.intersect([v.unknown(), v.partial(v.object({ value: v.string() }))])),
    }),
  ),
  v.metadata({ ref: 'IncidentWorkflowActionInvocation' }),
)

export type IncidentWorkflowActionInvocation = v.InferOutput<
  typeof IncidentWorkflowActionInvocationSchema
>

export const IncidentWorkflowTriggerSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        type: v.literal('workflow_trigger'),
        trigger_type_name: v.pipe(
          v.string(),
          v.description('Human readable name for the trigger type'),
        ),
        trigger_type: v.picklist(['conditional', 'manual', 'incident_type']),
        condition: v.pipe(
          v.string(),
          v.description(
            'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          ),
        ),
        trigger_url: v.pipe(v.string(), v.url()),
        incident_types: v.pipe(
          v.array(v.string()),
          v.description(
            'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          ),
        ),
        workflow: v.pipe(
          v.partial(
            v.object({
              id: v.string(),
              type: v.pipe(
                v.literal('workflow_reference'),
                v.description(
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('A descriptive name for the Incident Workflow'),
              ),
              self: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description('the API show URL at which the object is accessible'),
              ),
              html_url: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description('a URL at which the entity is uniquely displayed in the Web app'),
              ),
            }),
          ),
          v.description('Workflow to start when this trigger is invoked'),
        ),
        services: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.string(),
                summary: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
                  ),
                ),
                type: v.pipe(
                  v.literal('service'),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
                ),
                self: v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('the API show URL at which the object is accessible'),
                ),
                html_url: v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('a URL at which the entity is uniquely displayed in the Web app'),
                ),
              }),
            ),
          ),
          v.description(
            'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
          ),
        ),
        is_subscribed_to_all_services: v.pipe(
          v.boolean(),
          v.description('Indicates that the Trigger should be associated with All Services'),
        ),
        permissions: v.pipe(
          v.partial(
            v.object({
              restricted: v.pipe(
                v.boolean(),
                v.description(
                  'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                ),
              ),
              team_id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                ),
              ),
            }),
          ),
          v.description(
            'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
          ),
        ),
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'IncidentWorkflowTrigger' }),
)

export type IncidentWorkflowTrigger = v.InferOutput<typeof IncidentWorkflowTriggerSchema>

export const CidrEntrySchema = v.pipe(
  v.pipe(
    v.object({
      cidr: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\/([1-9]|[12]\d|3[0-2])$/,
          ),
        ),
        v.description(
          'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
        ),
        v.metadata({ examples: ['192.168.1.0/24'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
          v.description(
            'An optional human-readable description for the entry. Limited to 64 characters.',
          ),
          v.metadata({ examples: ['Office VPN'] }),
        ),
      ),
    }),
    v.description('A single CIDR entry within an IP allow list.'),
  ),
  v.metadata({ ref: 'CidrEntry' }),
)

export type CidrEntry = v.InferOutput<typeof CidrEntrySchema>

export const IpAllowListTargetSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.literal('surface'), v.description('The kind of target.')),
      value: v.pipe(
        v.picklist(['web', 'mobile']),
        v.description('The surface to enforce the allow list on.'),
      ),
    }),
    v.description('A surface that the IP allow list is enforced on.'),
    v.metadata({ examples: [{ type: 'surface', value: 'web' }] }),
  ),
  v.metadata({ ref: 'IpAllowListTarget' }),
)

export type IpAllowListTarget = v.InferOutput<typeof IpAllowListTargetSchema>

export const IpAllowListSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('ip_allow_list'), 'ip_allow_list'),
        v.description('A string that determines the schema of the object.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
        ),
      ),
      cidr_entries: v.pipe(
        v.pipe(v.array(CidrEntrySchema), v.maxLength(100)),
        v.description(
          'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
        ),
      ),
      targets: v.pipe(
        v.pipe(
          v.array(IpAllowListTargetSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
        ),
      ),
    }),
    v.description(
      "An IP allow list restricts access to a PagerDuty account's subdomain to a set\nof IPv4 CIDR ranges. Enforcement applies to the surfaces listed in\n`targets`.\n",
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'IpAllowList' }),
)

export type IpAllowList = v.InferOutput<typeof IpAllowListSchema>

export const IpAllowListUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.unknown(),
        state: v.unknown(),
        cidr_entries: v.unknown(),
        targets: v.unknown(),
      }),
    ),
    v.description(
      'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
    ),
  ),
  v.metadata({ ref: 'IpAllowListUpdate' }),
)

export type IpAllowListUpdate = v.InferOutput<typeof IpAllowListUpdateSchema>

export const StatusUpdateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      message: v.pipe(v.string(), v.description('The message of the status update.')),
      created_at: v.pipe(
        v.string(),
        v.description('The date/time when this status update was created.'),
      ),
      sender: UserReferenceSchema,
      subject: v.pipe(
        v.string(),
        v.description(
          'The subject of the custom html email status update. Present if included in request body.',
        ),
      ),
      html_message: v.pipe(
        v.string(),
        v.description(
          'The html content of the custom html email status update. Present if included in request body.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'StatusUpdate' }),
)

export type StatusUpdate = v.InferOutput<typeof StatusUpdateSchema>

export const WebhookObjectSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.pipe(
      v.partial(v.object({ type: v.picklist(['service', 'service_reference']) })),
      v.description('The webhook object (service) that the webhook belongs to.'),
    ),
  ]),
  v.metadata({ ref: 'WebhookObject' }),
)

export type WebhookObject = v.InferOutput<typeof WebhookObjectSchema>

export const OutboundIntegrationReferenceSchema = v.pipe(
  v.intersect([
    ReferenceSchema,
    v.partial(v.object({ type: v.literal('outbound_integration_reference') })),
  ]),
  v.metadata({ ref: 'OutboundIntegrationReference' }),
)

export type OutboundIntegrationReference = v.InferOutput<typeof OutboundIntegrationReferenceSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endpoint_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The url endpoint the webhook payload is sent to.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the webhook.')),
        webhook_object: WebhookObjectSchema,
        config: v.pipe(
          v.object({}),
          v.description(
            'The object that contains webhook configuration values depending on the webhook type specification.',
          ),
        ),
        outbound_integration: OutboundIntegrationReferenceSchema,
      }),
    ),
    v.description('Information about the configured webhook.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
          ),
          v.metadata({ readOnly: true }),
        ),
        triggered_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time when this message was was sent.'),
          v.metadata({ readOnly: true }),
        ),
        webhook: WebhookSchema,
      }),
    ),
    v.description('A message containing information about a single PagerDuty action.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const WebhookIncidentActionSchema = v.pipe(
  v.intersect([
    ActionSchema,
    v.pipe(
      v.partial(
        v.object({
          type: v.pipe(
            v.picklist([
              'incident.trigger',
              'incident.acknowledge',
              'incident.unacknowledge',
              'incident.resolve',
              'incident.assign',
              'incident.escalate',
              'incident.delegate',
              'incident.annotate',
            ]),
            v.description(
              'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
            ),
          ),
          incident: IncidentSchema,
          log_entries: v.pipe(
            v.array(
              v.union([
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
            ),
            v.description(
              'Log Entries that correspond to the action this Webhook is reporting. Includes the channels.',
            ),
          ),
        }),
      ),
      v.metadata({
        examples: [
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
                    html_url:
                      'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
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
      }),
    ),
  ]),
  v.metadata({ ref: 'WebhookIncidentAction' }),
)

export type WebhookIncidentAction = v.InferOutput<typeof WebhookIncidentActionSchema>

export const WebhookReferenceSchema = v.pipe(
  v.intersect([ReferenceSchema, v.partial(v.object({ type: v.literal('webhook_reference') }))]),
  v.metadata({ ref: 'WebhookReference' }),
)

export type WebhookReference = v.InferOutput<typeof WebhookReferenceSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    type: v.pipe(
      v.optional(v.literal('webhook_subscription'), 'webhook_subscription'),
      v.description('The type indicating the schema of the object.'),
    ),
    active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Determines whether this subscription will produce webhook events.'),
    ),
    delivery_method: v.object({
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      secret: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The secret used to sign webhook payloads. Only provided on the initial create response.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      temporarily_disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
          ),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('http_delivery_method'), 'http_delivery_method'),
        v.description('Indicates the type of the delivery method.'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The destination URL for webhook delivery.'),
      ),
      custom_headers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The header name')),
                value: v.pipe(v.string(), v.description('The header value')),
              }),
            ),
          ),
          v.description(
            "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
          ),
        ),
      ),
    }),
    description: v.optional(
      v.pipe(v.string(), v.description('A short description of the webhook subscription.')),
    ),
    events: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('The set of outbound event types the webhook will receive.'),
    ),
    filter: v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['account_reference', 'service_reference', 'team_reference']),
        v.description('The type of object being used as the filter.'),
      ),
    }),
    oauth_client: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the OAuth client'),
            v.metadata({ examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'] }),
          ),
          type: v.pipe(
            v.optional(v.literal('oauth_client_reference'), 'oauth_client_reference'),
            v.description('The type of object being referenced'),
            v.metadata({ examples: ['oauth_client_reference'] }),
          ),
          summary: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
              ),
              v.metadata({ examples: ['PagerDuty Webhook Integration'], readOnly: true }),
            ),
          ),
        }),
        v.description(
          'OAuth client details. This field is populated in responses when oauth_client_id is set.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'WebhookSubscription' }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const WebhookSubscriptionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      webhook_subscription: v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A short description of the webhook subscription.'),
          ),
          events: v.pipe(
            v.pipe(
              v.array(v.string()),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The set of outbound event types the subscription will receive.'),
          ),
          filter: v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                ),
              ),
              type: v.pipe(
                v.picklist(['account_reference', 'service_reference', 'team_reference']),
                v.description('The type of object being used as the filter.'),
              ),
            }),
          ),
          active: v.pipe(
            v.boolean(),
            v.description(
              'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
            ),
          ),
          oauth_client_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookSubscriptionUpdate' }),
)

export type WebhookSubscriptionUpdate = v.InferOutput<typeof WebhookSubscriptionUpdateSchema>

export const OAuthClientSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the OAuth client'),
        v.metadata({ examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'], readOnly: true }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('oauth_client'), 'oauth_client'),
      v.description('The type of object being created'),
      v.metadata({ examples: ['oauth_client'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('A human-readable name for the OAuth client'),
      v.metadata({ examples: ['PagerDuty Webhook Integration'] }),
    ),
    client_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The OAuth client ID provided by the OAuth server'),
      v.metadata({ examples: ['oauth-client-id'] }),
    ),
    scope: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The OAuth scopes requested for this client'),
        v.metadata({ examples: ['read write'] }),
      ),
    ),
    token_url: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.description('The OAuth token endpoint URL'),
      v.metadata({ examples: ['https://foo.oauth-server.com/oauth_token.do'] }),
    ),
    grant_type: v.pipe(
      v.literal('client_credentials'),
      v.description('The OAuth grant type (currently only client_credentials is supported)'),
      v.metadata({ examples: ['client_credentials'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'error']),
        v.description('The current status of the OAuth client'),
        v.metadata({ examples: ['active'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'OAuthClient' }),
)

export type OAuthClient = v.InferOutput<typeof OAuthClientSchema>

export const CreateOAuthClientRequestSchema = v.pipe(
  v.object({
    oauth_client: v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A human-readable name for the OAuth client'),
        v.metadata({ examples: ['PagerDuty Webhook Integration'] }),
      ),
      client_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The OAuth client ID provided by the OAuth server'),
        v.metadata({ examples: ['oauth-client-id'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The OAuth client secret provided by the OAuth server'),
        v.metadata({ examples: ['oauth-secret-id'] }),
      ),
      scope: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The OAuth scopes requested for this client'),
          v.metadata({ examples: ['read write'] }),
        ),
      ),
      token_url: v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
        v.description('The OAuth token endpoint URL'),
        v.metadata({ examples: ['https://foo.oauth-server.com/oauth_token.do'] }),
      ),
      grant_type: v.pipe(
        v.literal('client_credentials'),
        v.description('The OAuth grant type (currently only client_credentials is supported)'),
        v.metadata({ examples: ['client_credentials'] }),
      ),
    }),
  }),
  v.metadata({ ref: 'CreateOAuthClientRequest' }),
)

export type CreateOAuthClientRequest = v.InferOutput<typeof CreateOAuthClientRequestSchema>

export const UpdateOAuthClientRequestSchema = v.pipe(
  v.object({
    oauth_client: v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A human-readable name for the OAuth client'),
          v.metadata({ examples: ['Updated ServiceNow Integration'] }),
        ),
        client_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The OAuth client ID provided by the OAuth server'),
          v.metadata({ examples: ['oauth-client-id'] }),
        ),
        client_secret: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The OAuth client secret provided by the OAuth server'),
          v.metadata({ examples: ['oauth-secret-id'] }),
        ),
        scope: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The OAuth scopes requested for this client'),
          v.metadata({ examples: ['read write admin'] }),
        ),
        token_url: v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
          v.description('The OAuth token endpoint URL'),
          v.metadata({ examples: ['https://foo.oauth-server.com/oauth_token.do'] }),
        ),
        grant_type: v.pipe(
          v.literal('client_credentials'),
          v.description('The OAuth grant type (currently only client_credentials is supported)'),
          v.metadata({ examples: ['client_credentials'] }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'UpdateOAuthClientRequest' }),
)

export type UpdateOAuthClientRequest = v.InferOutput<typeof UpdateOAuthClientRequestSchema>

export const WebhooksV1ServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        name: v.pipe(
          v.string(),
          v.description('The name of the service.'),
          v.metadata({ readOnly: true }),
        ),
        html_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the service was deleted, if it has been removed.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the service.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The service on which the incident occurred.'),
  ),
  v.metadata({ ref: 'WebhooksV1Service' }),
)

export type WebhooksV1Service = v.InferOutput<typeof WebhooksV1ServiceSchema>

export const WebhooksV1AssignedToUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.description("The user's name."), v.metadata({ readOnly: true })),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description("The user's email address."),
          v.metadata({ readOnly: true }),
        ),
        html_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('The user assigned to the incident.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'WebhooksV1AssignedToUser' }),
)

export type WebhooksV1AssignedToUser = v.InferOutput<typeof WebhooksV1AssignedToUserSchema>

export const WebhooksV1AssignedToSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time at which the assignment was created.'),
        ),
        object: v.intersect([
          WebhooksV1AssignedToUserSchema,
          v.partial(v.object({ type: v.literal('user') })),
        ]),
      }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'WebhooksV1AssignedTo' }),
)

export type WebhooksV1AssignedTo = v.InferOutput<typeof WebhooksV1AssignedToSchema>

export const WebhooksV1IncidentDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        incident_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of the incident. This is unique across the account.'),
          v.metadata({ readOnly: true }),
        ),
        created_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time the incident was first triggered.'),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['triggered', 'acknowledged', 'resolved']),
          v.description('The current status of the incident.'),
          v.metadata({ readOnly: true }),
        ),
        html_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        incident_key: v.pipe(
          v.string(),
          v.description("The incident's de-duplication key."),
          v.metadata({ readOnly: true }),
        ),
        service: WebhooksV1ServiceSchema,
        assigned_to_user: WebhooksV1AssignedToUserSchema,
        assigned_to: v.pipe(v.array(WebhooksV1AssignedToSchema), v.metadata({ readOnly: true })),
        trigger_summary_data: v.pipe(
          v.partial(v.object({ subject: v.pipe(v.string(), v.metadata({ readOnly: true })) })),
          v.metadata({ readOnly: true }),
        ),
        trigger_details_html_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ readOnly: true }),
        ),
        last_status_change_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the status of the incident last changed.'),
          v.metadata({ readOnly: true }),
        ),
        last_status_change_by: WebhooksV1AssignedToUserSchema,
        number_of_escalations: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Number of times the incident has been escalated.'),
          v.metadata({ readOnly: true }),
        ),
        urgency: v.pipe(v.picklist(['high', 'low']), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('The incident details at the time of the state change.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'WebhooksV1IncidentData' }),
)

export type WebhooksV1IncidentData = v.InferOutput<typeof WebhooksV1IncidentDataSchema>

export const WebhooksV1MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
          ),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.picklist([
            'incident.trigger',
            'incident.acknowledge',
            'incident.unacknowledge',
            'incident.resolve',
            'incident.assign',
            'incident.escalate',
            'incident.delegate',
          ]),
          v.description('The type of action being reported by this message.'),
          v.metadata({ readOnly: true }),
        ),
        created_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date/time when the incident changed state.'),
          v.metadata({ readOnly: true }),
        ),
        data: v.partial(v.object({ incident: WebhooksV1IncidentDataSchema })),
      }),
    ),
    v.description('A message containing information about a single PagerDuty action.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'WebhooksV1Message' }),
)

export type WebhooksV1Message = v.InferOutput<typeof WebhooksV1MessageSchema>

export const NotificationSubscriberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscriber_id: v.pipe(v.string(), v.description('The ID of the entity being subscribed')),
        subscriber_type: v.pipe(
          v.picklist(['user', 'team']),
          v.description('The type of the entity being subscribed'),
        ),
      }),
    ),
    v.description('A reference of a subscriber entity.'),
    v.metadata({ examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }] }),
  ),
  v.metadata({ ref: 'NotificationSubscriber' }),
)

export type NotificationSubscriber = v.InferOutput<typeof NotificationSubscriberSchema>

export const NotificationSubscriberWithContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscriber_id: v.pipe(v.string(), v.description('The ID of the entity being subscribed')),
        subscriber_type: v.pipe(
          v.picklist(['user', 'team']),
          v.description('The type of the entity being subscribed'),
        ),
        has_indirect_subscription: v.pipe(
          v.boolean(),
          v.description(
            'If this subcriber has an indirect subscription to this incident via another object',
          ),
        ),
        subscribed_via: v.nullable(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The id of the object this subscriber is subscribed via'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The type of the object this subscriber is subscribed via'),
                ),
              }),
            ),
          ),
        ),
      }),
    ),
    v.description('A reference of a subscriber entity with additional subscription context.'),
    v.metadata({ examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }] }),
  ),
  v.metadata({ ref: 'NotificationSubscriberWithContext' }),
)

export type NotificationSubscriberWithContext = v.InferOutput<
  typeof NotificationSubscriberWithContextSchema
>

export const NotificationSubscribableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscribable_id: v.pipe(v.string(), v.description('The ID of the entity to subscribe to')),
        subscribable_type: v.pipe(
          v.picklist(['incident', 'business_service']),
          v.description('The type of the entity being subscribed to'),
        ),
      }),
    ),
    v.description('A reference of a subscribable entity.'),
    v.metadata({ examples: [{ subscribable_id: 'PD1234', subscribable_type: 'incident' }] }),
  ),
  v.metadata({ ref: 'NotificationSubscribable' }),
)

export type NotificationSubscribable = v.InferOutput<typeof NotificationSubscribableSchema>

export const NotificationSubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscriber_id: v.pipe(v.string(), v.description('The ID of the entity being subscribed')),
        subscriber_type: v.pipe(
          v.picklist(['user', 'team']),
          v.description('The type of the entity being subscribed'),
        ),
        subscribable_id: v.pipe(
          v.string(),
          v.description('The ID of the entity being subscribed to'),
        ),
        subscribable_type: v.pipe(
          v.picklist(['incident', 'business_service']),
          v.description('The type of the entity being subscribed to'),
        ),
        account_id: v.pipe(
          v.string(),
          v.description('The ID of the account belonging to the subscriber entity'),
        ),
      }),
    ),
    v.description(
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
    ),
  ),
  v.metadata({ ref: 'NotificationSubscription' }),
)

export type NotificationSubscription = v.InferOutput<typeof NotificationSubscriptionSchema>

export const NotificationSubscriptionWithContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscriber_id: v.pipe(v.string(), v.description('The ID of the entity being subscribed')),
        subscriber_type: v.pipe(
          v.picklist(['user', 'team']),
          v.description('The type of the entity being subscribed'),
        ),
        subscribable_id: v.pipe(
          v.string(),
          v.description('The ID of the entity being subscribed to'),
        ),
        subscribable_type: v.pipe(
          v.picklist(['incident', 'business_service']),
          v.description('The type of the entity being subscribed to'),
        ),
        account_id: v.pipe(v.string(), v.description('The type of the entity being subscribed to')),
        result: v.pipe(
          v.picklist(['success', 'duplicate', 'unauthorized']),
          v.description('The resulting status of the subscription'),
        ),
      }),
    ),
    v.description(
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
    ),
  ),
  v.metadata({ ref: 'NotificationSubscriptionWithContext' }),
)

export type NotificationSubscriptionWithContext = v.InferOutput<
  typeof NotificationSubscriptionWithContextSchema
>

export const AlertGroupingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        name: v.pipe(
          v.nullable(v.string()),
          v.description(
            'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
          ),
        ),
        description: v.pipe(
          v.nullable(v.string()),
          v.description(
            'An optional description in string that provides more information about an AlertGroupingSetting object.',
          ),
        ),
        type: v.picklist(['content_based', 'content_based_intelligent', 'intelligent', 'time']),
        config: v.union([
          ContentBasedAlertGroupingConfigurationSchema,
          ContentBasedIntelligentAlertGroupingConfigurationSchema,
          v.pipe(
            v.partial(
              v.object({
                timeout: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
                  v.description(
                    'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
                  ),
                ),
              }),
            ),
            v.description('The configuration for Time Based Alert Grouping'),
          ),
          v.pipe(
            v.object({
              time_window: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(3600)),
                  v.description(
                    'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
                  ),
                ),
              ),
              recommended_time_window: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
                  ),
                  v.metadata({ readOnly: true }),
                ),
              ),
              iag_fields: v.pipe(
                v.optional(v.array(v.string()), ['summary']),
                v.description(
                  'An array of strings which represent the iag fields with which to intelligently group against.',
                ),
              ),
            }),
            v.description('The configuration for Intelligent Alert Grouping'),
          ),
        ]),
        services: v.pipe(
          v.array(ServiceReferenceSchema),
          v.description(
            'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO8601 date/time an AlertGroupingSetting got created at.'),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO8601 date/time an AlertGroupingSetting last got updated at.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
    ),
  ),
  v.metadata({ ref: 'AlertGroupingSetting' }),
)

export type AlertGroupingSetting = v.InferOutput<typeof AlertGroupingSettingSchema>

export const RelatedIncidentServiceDependencyBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the Service referenced.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['business_service_reference', 'technical_service_reference']),
        v.description('The type of the related Service.'),
      ),
      self: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The API show URL at which the object is accessible.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'RelatedIncidentServiceDependencyBase' }),
)

export type RelatedIncidentServiceDependencyBase = v.InferOutput<
  typeof RelatedIncidentServiceDependencyBaseSchema
>

export const RelatedIncidentMachineLearningRelationshipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        grouping_classification: v.pipe(
          v.picklist(['similar_contents', 'prior_feedback']),
          v.description(
            'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
          ),
        ),
        user_feedback: v.pipe(
          v.partial(
            v.object({
              positive_feedback_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The total number of times Users agreed that the Incidents are related.',
                ),
              ),
              negative_feedback_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The total number of times Users disagreed that the Incidents are related.',
                ),
              ),
            }),
          ),
          v.description(
            'The feedback provided from Users to influence the machine learning algorithm for future Related Incidents.',
          ),
        ),
      }),
    ),
    v.description(
      'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
    ),
  ),
  v.metadata({ ref: 'RelatedIncidentMachineLearningRelationship' }),
)

export type RelatedIncidentMachineLearningRelationship = v.InferOutput<
  typeof RelatedIncidentMachineLearningRelationshipSchema
>

export const RelatedIncidentServiceDependencyRelationshipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dependent_services: v.array(RelatedIncidentServiceDependencyBaseSchema),
        supporting_services: v.array(RelatedIncidentServiceDependencyBaseSchema),
      }),
    ),
    v.description(
      'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
    ),
  ),
  v.metadata({ ref: 'RelatedIncidentServiceDependencyRelationship' }),
)

export type RelatedIncidentServiceDependencyRelationship = v.InferOutput<
  typeof RelatedIncidentServiceDependencyRelationshipSchema
>

export const HandoffNotificationRuleSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      notify_advance_in_minutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The delay before firing the rule, in minutes.'),
        ),
      ),
      handoff_type: v.pipe(
        v.optional(v.picklist(['both', 'oncall', 'offcall']), 'both'),
        v.description('The type of handoff being created.'),
      ),
      contact_method: ContactMethodReferenceSchema,
    }),
    v.description('A rule for contacting the user for Handoff Notifications.'),
    v.metadata({
      examples: [
        {
          id: 'PXPGF42',
          notify_advance_in_minutes: 180,
          handoff_type: 'both',
          contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'HandoffNotificationRule' }),
)

export type HandoffNotificationRule = v.InferOutput<typeof HandoffNotificationRuleSchema>

export const OrchestrationIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the Integration.'),
        v.metadata({ readOnly: true }),
      ),
      label: v.pipe(v.string(), v.description('Name of the Integration.')),
      parameters: v.pipe(
        v.object({
          routing_key: v.optional(
            v.pipe(
              v.string(),
              v.description('Routing Key used to send Events to this Orchestration'),
              v.metadata({ readOnly: true }),
            ),
          ),
          type: v.pipe(v.optional(v.string(), 'global'), v.metadata({ readOnly: true })),
        }),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'OrchestrationIntegration' }),
)

export type OrchestrationIntegration = v.InferOutput<typeof OrchestrationIntegrationSchema>

export const OrchestrationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the Orchestration.'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The API show URL at which the object is accessible'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Name of the Orchestration.')),
      description: v.pipe(
        v.string(),
        v.description("A description of this Orchestration's purpose."),
      ),
      team: v.pipe(
        v.partial(
          v.object({
            id: v.string(),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object'),
              v.metadata({ readOnly: true }),
            ),
            self: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The API show URL at which the object is accessible'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
        ),
      ),
      integrations: v.pipe(v.array(OrchestrationIntegrationSchema), v.metadata({ readOnly: true })),
      routes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of different Service Orchestration being routed to'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the Orchestration was created at.'),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ readOnly: true })),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object'),
              v.metadata({ readOnly: true }),
            ),
            self: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The API show URL at which the object is accessible'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Reference to the user that has created the Orchestration.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the Orchestration was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      updated_by: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ readOnly: true })),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object'),
              v.metadata({ readOnly: true }),
            ),
            self: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The API show URL at which the object is accessible'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Reference to the user that has updated the Orchestration last.'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description('Version of the Orchestration.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Orchestration' }),
)

export type Orchestration = v.InferOutput<typeof OrchestrationSchema>

export const OrchestrationCacheVariableTriggerEventCountSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        configuration: v.partial(
          v.object({
            type: v.pipe(
              v.literal('trigger_event_count'),
              v.description(
                'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
              ),
            ),
            ttl_seconds: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
              ),
            ),
          }),
        ),
        conditions: v.pipe(
          v.array(
            v.partial(
              v.object({
                expression: v.pipe(
                  v.string(),
                  v.description(
                    'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                  ),
                  v.metadata({ examples: ["event.summary matches part 'my service error'"] }),
                ),
              }),
            ),
          ),
          v.description(
            'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OrchestrationCacheVariableTriggerEventCount' }),
)

export type OrchestrationCacheVariableTriggerEventCount = v.InferOutput<
  typeof OrchestrationCacheVariableTriggerEventCountSchema
>

export const OrchestrationCacheVariableRecentValueSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.looseObject({
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.pipe(v.string(), v.description('The name of the Cache Variable')),
        disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time the object was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The API show URL at which the object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Reference to the user that created the object.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time the object was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The API show URL at which the object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Reference to the user that last updated the object.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
      v.check((input) => ['configuration'].every((key) => key in input)),
    ),
    v.partial(
      v.object({
        configuration: v.partial(
          v.object({
            type: v.pipe(
              v.literal('recent_value'),
              v.description(
                'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
              ),
            ),
            source: v.pipe(
              v.string(),
              v.description(
                'The path to the event field where the regex will be applied to extract a value.',
              ),
              v.metadata({ examples: ['event.summary'] }),
            ),
            regex: v.pipe(
              v.string(),
              v.description(
                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
              ),
            ),
          }),
        ),
        conditions: v.pipe(
          v.array(
            v.partial(
              v.object({
                expression: v.pipe(
                  v.string(),
                  v.description(
                    'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                  ),
                  v.metadata({ examples: ["event.summary matches part 'my service error'"] }),
                ),
              }),
            ),
          ),
          v.description(
            'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OrchestrationCacheVariableRecentValue' }),
)

export type OrchestrationCacheVariableRecentValue = v.InferOutput<
  typeof OrchestrationCacheVariableRecentValueSchema
>

export const OrchestrationCacheVariableExternalDataSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        configuration: v.partial(
          v.object({
            type: v.pipe(
              v.literal('external_data'),
              v.description(
                'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
              ),
            ),
            data_type: v.pipe(
              v.picklist(['string', 'number', 'boolean']),
              v.description(
                'The type of data that will eventually be set for this cache variable via an API request.\n',
              ),
            ),
            ttl_seconds: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
              ),
            ),
          }),
        ),
        data_endpoint: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The endpoint that can be used to manage the data for an `external_data` type cache variable',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OrchestrationCacheVariableExternalData' }),
)

export type OrchestrationCacheVariableExternalData = v.InferOutput<
  typeof OrchestrationCacheVariableExternalDataSchema
>

export const OrchestrationGlobalSchema = v.pipe(
  v.intersect([
    v.object({
      orchestration_path: v.object({
        type: v.pipe(v.optional(v.string(), 'service'), v.metadata({ readOnly: true })),
        parent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('ID of the object these Orchestration Rules belongs to.'),
                  v.metadata({ readOnly: true }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('A string that determines the schema of the parent object'),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The API show URL at which the parent object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sets: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.optional(v.string(), 'start'),
                    v.description(
                      'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
                    ),
                  ),
                  rules: v.optional(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('ID of the rule'),
                            v.metadata({ readOnly: true }),
                          ),
                          label: v.pipe(
                            v.string(),
                            v.description("A description of this rule's purpose."),
                          ),
                          conditions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  expression: v.pipe(
                                    v.string(),
                                    v.description('A PCL condition string'),
                                    v.metadata({
                                      examples: ["event.summary matches part 'my service error'"],
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                            ),
                          ),
                          actions: v.pipe(
                            v.object({}),
                            v.description(
                              'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
                            ),
                          ),
                          disabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the rule is disabled and would therefore not be evaluated.',
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                }),
                v.description('A set of rules'),
              ),
            ),
            v.description(
              'Must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph of rules.',
            ),
          ),
        ),
        catch_all: v.optional(
          v.pipe(
            v.partial(
              v.object({
                actions: v.pipe(
                  v.object({}),
                  v.description(
                    'These are the actions that will be taken to change the resulting alert and incident.',
                  ),
                ),
              }),
            ),
            v.description(
              'When none of the Rules in a set match an event, we apply the catch_all actions to the event.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time the object was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The API show URL at which the object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Reference to the user that created the object.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date/time the object was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The API show URL at which the object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Reference to the user that last updated the object.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('Version of these Orchestration Rules'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    }),
    v.pipe(
      v.partial(
        v.object({
          orchestration_path: v.object({
            type: v.pipe(
              v.optional(v.any(), 'global'),
              v.description('Indicates that these are a set of "global" rules.'),
            ),
            parent: v.optional(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.any(),
                    v.description(
                      'ID of the Global Event Orchestration these Global Rules belongs to.',
                    ),
                  ),
                  type: v.literal('event_orchestration_reference'),
                }),
              ),
            ),
            sets: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
                ),
              ),
            ),
            catch_all: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    actions: v.intersect([
                      v.partial(
                        v.object({
                          suppress: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                            ),
                          ),
                          suspend: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                            ),
                          ),
                          drop_event: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
                            ),
                          ),
                        }),
                      ),
                      v.partial(
                        v.object({
                          priority: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                            ),
                            v.metadata({ examples: ['P53ZZH5'] }),
                          ),
                          escalation_policy: v.pipe(
                            v.string(),
                            v.description(
                              "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                            ),
                            v.metadata({ examples: ['PQOMK4S'] }),
                          ),
                          annotate: v.pipe(
                            v.string(),
                            v.description(
                              'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                            ),
                          ),
                        }),
                      ),
                      v.unknown(),
                      v.partial(
                        v.object({
                          automation_actions: v.pipe(
                            v.array(
                              v.object({
                                name: v.optional(
                                  v.pipe(v.string(), v.description('The name of the Webhook.')),
                                ),
                                url: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      "The API endpoint where PagerDuty's servers will send the webhook request.",
                                    ),
                                  ),
                                ),
                                auto_send: v.pipe(
                                  v.optional(v.boolean(), false),
                                  v.description(
                                    "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                                  ),
                                ),
                                headers: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          key: v.string(),
                                          value: v.pipe(
                                            v.string(),
                                            v.description(
                                              'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the header value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      "Specify custom key/value pairs that'll be sent with the webhook request as request headers.",
                                    ),
                                  ),
                                ),
                                trigger_types: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.picklist([
                                          'alert_triggered',
                                          'alert_suppressed',
                                          'alert_suspended',
                                        ]),
                                      ),
                                      v.length(1),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                    v.description(
                                      'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                                    ),
                                  ),
                                ),
                                parameters: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          key: v.string(),
                                          value: v.pipe(
                                            v.string(),
                                            v.description(
                                              'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the parameter value.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      "Specify custom key/value pairs that'll be included in the webhook request's JSON payload.",
                                    ),
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Create a Webhoook associated with the resulting incident.',
                            ),
                          ),
                        }),
                      ),
                      v.partial(
                        v.object({
                          incident_type: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                            ),
                            v.metadata({ examples: ['PT10C33'] }),
                          ),
                        }),
                      ),
                      v.partial(
                        v.object({
                          incident_custom_field_updates: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  id: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                                    ),
                                    v.metadata({ examples: ['PEXCK89'] }),
                                  ),
                                  value: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                    ),
                                    v.metadata({ examples: ['High CPU on server'] }),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Configure custom field updates for the incident.'),
                          ),
                        }),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'When none of the rules match an event, the event will be routed according to the catch_all settings.',
                ),
              ),
            ),
          }),
        }),
      ),
      v.metadata({
        examples: [{ $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse/value' }],
      }),
    ),
  ]),
  v.metadata({ ref: 'OrchestrationGlobal' }),
)

export type OrchestrationGlobal = v.InferOutput<typeof OrchestrationGlobalSchema>

export const OrchestrationRouterSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          orchestration_path: v.object({
            type: v.pipe(
              v.optional(v.any(), 'router'),
              v.description('Indicates that these are a "router" type set of rules.'),
            ),
            parent: v.optional(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.any(),
                    v.description('ID of the Global Event Orchestration this Router belongs to.'),
                  ),
                  type: v.literal('event_orchestration_reference'),
                }),
              ),
            ),
            sets: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
                ),
              ),
            ),
            catch_all: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    actions: v.object({
                      route_to: v.pipe(
                        v.optional(v.string(), 'unrouted'),
                        v.description(
                          "With a value of 'unrouted', all events are sent to the Unrouted Orchestration.",
                        ),
                      ),
                    }),
                  }),
                ),
                v.description(
                  'When none of the rules match an event, the event will be routed according to the catch_all settings.',
                ),
              ),
            ),
          }),
        }),
      ),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'OrchestrationRouter' }),
)

export type OrchestrationRouter = v.InferOutput<typeof OrchestrationRouterSchema>

export const OrchestrationUnroutedSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          orchestration_path: v.object({
            type: v.pipe(
              v.optional(v.any(), 'unrouted'),
              v.description('Indicates that these are a "unrouted" type set of rules.'),
            ),
            parent: v.optional(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.any(),
                    v.description(
                      'ID of the Global Event Orchestration this Unrouted Orchestration belongs to.',
                    ),
                  ),
                  type: v.literal('event_orchestration_reference'),
                }),
              ),
            ),
            sets: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
                ),
              ),
            ),
            catch_all: v.optional(
              v.partial(
                v.object({
                  actions: v.partial(
                    v.object({
                      severity: v.pipe(
                        v.picklist(['info', 'error', 'warning', 'critical']),
                        v.description('Set the severity of the resulting alert.'),
                      ),
                      event_action: v.pipe(
                        v.picklist(['trigger', 'resolve']),
                        v.description(
                          'Set whether the resulting alert status is trigger or resolve.',
                        ),
                      ),
                      variables: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.string(),
                                v.description('The name of the variable'),
                                v.metadata({ examples: ['server_name'] }),
                              ),
                              path: v.pipe(
                                v.string(),
                                v.description('Path to a field in an event, in dot-notation.'),
                                v.metadata({ examples: ['event.summary'] }),
                              ),
                              type: v.pipe(
                                v.literal('regex'),
                                v.description(
                                  'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                                ),
                              ),
                              value: v.pipe(
                                v.string(),
                                v.description(
                                  'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                                ),
                                v.metadata({ examples: ['High CPU on (.*) server'] }),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Populate variables from event payloads and use those variables in other event actions.',
                        ),
                      ),
                      extractions: v.pipe(
                        v.array(
                          v.union([
                            v.pipe(
                              v.partial(
                                v.object({
                                  target: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The PD-CEF field that will be set with the value from the template.',
                                    ),
                                    v.metadata({ examples: ['event.summary'] }),
                                  ),
                                  template: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                                    ),
                                    v.metadata({ examples: ['High CPU on {{hostname}} server'] }),
                                  ),
                                }),
                              ),
                              v.description('Use a template string & variables'),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  target: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The PD-CEF field that will be set with the value from the regex.',
                                    ),
                                    v.metadata({ examples: ['event.custom_details.server'] }),
                                  ),
                                  regex: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                                    ),
                                    v.metadata({ examples: ['High CPU on (.*) server'] }),
                                  ),
                                  source: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The path to the event field where the regex will be applied to extract a value.',
                                    ),
                                    v.metadata({ examples: ['event.summary'] }),
                                  ),
                                }),
                              ),
                              v.description('Use a regex to extract a value'),
                            ),
                          ]),
                        ),
                        v.description(
                          'Dynamically extract values to set and modify new and existing PD-CEF fields.',
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          }),
        }),
      ),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'OrchestrationUnrouted' }),
)

export type OrchestrationUnrouted = v.InferOutput<typeof OrchestrationUnroutedSchema>

export const ServiceOrchestrationSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          orchestration_path: v.intersect([
            v.partial(
              v.object({
                migrated_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                migrated_by: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      self: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('The API show URL at which the object is accessible'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                  v.description(
                    "Reference to the user that converted the service's Event Rules to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                migrated_from: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      self: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('The API show URL at which the object is accessible'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                  v.description(
                    'Reference to the Service Event Rules that were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                migrated_status: v.pipe(
                  v.literal('completed'),
                  v.description(
                    "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                migrated_via: v.pipe(
                  v.picklist(['API', 'UI']),
                  v.description(
                    'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.object({
              type: v.pipe(
                v.optional(v.any(), 'service'),
                v.description('Indicates that these are sets of rules belonging to a service.'),
              ),
              parent: v.optional(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.any(),
                      v.description('The ID of the Service this Orchestration belongs to.'),
                    ),
                    type: v.literal('service_reference'),
                  }),
                ),
              ),
              sets: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
                  ),
                ),
              ),
              catch_all: v.optional(
                v.partial(
                  v.object({
                    actions: v.intersect([
                      v.partial(
                        v.object({
                          suppress: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                            ),
                          ),
                          suspend: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                            ),
                          ),
                        }),
                      ),
                      v.unknown(),
                      v.unknown(),
                      v.partial(
                        v.object({
                          pagerduty_automation_actions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  action_id: v.pipe(
                                    v.string(),
                                    v.description('Automation Action ID'),
                                  ),
                                  trigger_types: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.picklist([
                                          'alert_triggered',
                                          'alert_suppressed',
                                          'alert_suspended',
                                        ]),
                                      ),
                                      v.length(1),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                    v.description(
                                      'The Automation Action will be triggered whenever an alert reaches the specified state',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Configure an Automation Action to be run for certain alert states.',
                            ),
                          ),
                        }),
                      ),
                      v.unknown(),
                      v.unknown(),
                      v.unknown(),
                    ]),
                  }),
                ),
              ),
            }),
          ]),
        }),
      ),
      v.metadata({
        examples: [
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
    ),
  ]),
  v.metadata({ ref: 'ServiceOrchestration' }),
)

export type ServiceOrchestration = v.InferOutput<typeof ServiceOrchestrationSchema>

export const OrchestrationWarningIneligibleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('A description of the warning and any potential side effects.'),
        ),
        rule_id: v.pipe(v.string(), v.description('The ID of the rule using the feature.')),
        feature: v.pipe(
          v.string(),
          v.description(
            'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
          ),
        ),
        feature_type: v.pipe(
          v.string(),
          v.description(
            "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
          ),
        ),
        warning_type: v.pipe(
          v.picklist(['forbidden_feature', 'invalid_routing']),
          v.description('The type of warning that is being returned for the rule.'),
        ),
      }),
    ),
    v.description(
      'This rule is using a feature that is currently unavailable on the current account plan.',
    ),
  ),
  v.metadata({ ref: 'OrchestrationWarningIneligible' }),
)

export type OrchestrationWarningIneligible = v.InferOutput<
  typeof OrchestrationWarningIneligibleSchema
>

export const OrchestrationWarningInvalidDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('A description of the warning and any potential side effects.'),
        ),
        rule_id: v.pipe(v.string(), v.description('The ID of the rule using the feature.')),
        feature: v.pipe(
          v.string(),
          v.description(
            'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
          ),
        ),
        feature_type: v.pipe(
          v.string(),
          v.description(
            'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
          ),
        ),
        warning_type: v.pipe(
          v.literal('invalid_data'),
          v.description('The type of warning that is being returned for the rule.'),
        ),
      }),
    ),
    v.description('This rule includes invalid data for a feature item.'),
  ),
  v.metadata({ ref: 'OrchestrationWarningInvalidData' }),
)

export type OrchestrationWarningInvalidData = v.InferOutput<
  typeof OrchestrationWarningInvalidDataSchema
>

export const EditableTemplateSchema = v.pipe(
  v.partial(
    v.object({
      template_type: v.pipe(
        v.literal('status_update'),
        v.description(
          'The type of template (`status_update` is the only supported template at this time)',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the template')),
      description: v.pipe(v.nullable(v.string()), v.description('Description of the template')),
      templated_fields: v.partial(
        v.object({
          email_subject: v.pipe(v.nullable(v.string()), v.description('The subject of the e-mail')),
          email_body: v.pipe(
            v.nullable(v.string()),
            v.description('The HTML body of the e-mail message'),
          ),
          message: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The short-message of the template (SMS, Push notification, Slack,\netc)',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'EditableTemplate' }),
)

export type EditableTemplate = v.InferOutput<typeof EditableTemplateSchema>

export const TemplateSchema = v.pipe(
  v.intersect([
    EditableTemplateSchema,
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        summary: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('the API show URL at which the object is accessible'),
          v.metadata({ readOnly: true }),
        ),
        html_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('a URL at which the entity is uniquely displayed in the Web app'),
          v.metadata({ readOnly: true }),
        ),
        type: v.literal('template'),
        created_by: v.pipe(
          v.union([
            UserReferenceSchema,
            v.intersect([
              ReferenceSchema,
              v.partial(v.object({ type: v.literal('account_reference') })),
            ]),
          ]),
          v.description('User/Account object reference of the creator'),
        ),
        updated_by: v.pipe(
          v.union([UserReferenceSchema, v.unknown()]),
          v.description('User/Account object reference of the updator'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const RenderedTemplateSchema = v.pipe(
  v.partial(
    v.object({
      templated_fields: v.partial(
        v.object({
          email_subject: v.pipe(v.string(), v.description('The rendered e-mail subject')),
          email_body: v.pipe(v.string(), v.description('The rendered e-mail body')),
          message: v.pipe(
            v.string(),
            v.description('The rendered short message (SMS, Push, Slack, etc)'),
          ),
        }),
      ),
      warnings: v.pipe(
        v.partial(
          v.object({
            email_subject: v.pipe(
              v.array(v.string()),
              v.description('List of warnings for email_subject'),
            ),
            email_body: v.pipe(
              v.array(v.string()),
              v.description('List of warnings for email_body'),
            ),
            message: v.pipe(
              v.array(v.string()),
              v.description('List of warnings for message field'),
            ),
          }),
        ),
        v.description(
          'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
        ),
      ),
      errors: v.pipe(v.array(v.string()), v.description('List of errors')),
    }),
  ),
  v.metadata({ ref: 'RenderedTemplate' }),
)

export type RenderedTemplate = v.InferOutput<typeof RenderedTemplateSchema>

export const StatusUpdateTemplateInputSchema = v.pipe(
  v.partial(
    v.object({
      incident_id: v.pipe(v.string(), v.description('The incident id to render the template for')),
      status_update: v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('An optional status update message that will be sent to the template'),
          ),
        }),
      ),
      external: v.pipe(
        v.any(),
        v.description('An optional object collection that can be referenced in the template.'),
      ),
    }),
  ),
  v.metadata({ ref: 'StatusUpdateTemplateInput' }),
)

export type StatusUpdateTemplateInput = v.InferOutput<typeof StatusUpdateTemplateInputSchema>

export const CustomFieldsFieldSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was created at.'),
        v.metadata({ readOnly: true }),
      ),
      data_type: v.unknown(),
      default_value: v.unknown(),
      description: v.unknown(),
      display_name: v.unknown(),
      field_type: v.unknown(),
      id: v.pipe(
        v.string(),
        v.description('The ID of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.unknown(),
      self: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The API show URL at which the object is accessible'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(v.literal('field'), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomFieldsField' }),
)

export type CustomFieldsField = v.InferOutput<typeof CustomFieldsFieldSchema>

export const CustomFieldsEditableFieldSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.unknown(),
      description: v.unknown(),
      default_value: v.unknown(),
      enabled: v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Whether the field is enabled.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomFieldsEditableField' }),
)

export type CustomFieldsEditableField = v.InferOutput<typeof CustomFieldsEditableFieldSchema>

export const CustomFieldsFieldOptionSchema = v.pipe(
  v.intersect([
    CustomFieldsEditableFieldOptionSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['id', 'data', 'created_at', 'updated_at'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldsFieldOption' }),
)

export type CustomFieldsFieldOption = v.InferOutput<typeof CustomFieldsFieldOptionSchema>

export const CustomFieldsFieldWithOptionsSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was created at.'),
        v.metadata({ readOnly: true }),
      ),
      data_type: v.unknown(),
      default_value: v.unknown(),
      description: v.unknown(),
      display_name: v.unknown(),
      field_options: v.pipe(
        v.nullable(v.array(CustomFieldsFieldOptionSchema)),
        v.description('The fixed list of value options that may be stored in this field.'),
      ),
      field_type: v.unknown(),
      id: v.pipe(
        v.string(),
        v.description('The ID of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.unknown(),
      self: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The API show URL at which the object is accessible'),
        v.metadata({ readOnly: true }),
      ),
      summary: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(v.literal('field'), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time the object was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomFieldsFieldWithOptions' }),
)

export type CustomFieldsFieldWithOptions = v.InferOutput<typeof CustomFieldsFieldWithOptionsSchema>

export const CustomFieldsFieldValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Id of the field.')),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
      ),
    ),
    type: v.pipe(v.literal('field_value'), v.description('Determines the type of the reference.')),
    display_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The human-readable name of the field. This must be unique across an account.'),
    ),
    field_type: v.pipe(
      v.picklist(['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed']),
      v.description(
        'The type of data this field contains. In combination with the `data_type` field.',
      ),
    ),
    data_type: v.pipe(
      v.picklist(['boolean', 'integer', 'float', 'string', 'datetime', 'url']),
      v.description('The kind of data the custom field is allowed to contain.'),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      v.description('A description of the data this field contains.'),
    ),
    value: v.union([
      v.partial(v.object({ value: v.nullable(v.boolean()) })),
      v.partial(v.object({ value: v.nullable(v.number()) })),
      v.partial(v.object({ value: v.nullable(v.pipe(v.number(), v.integer())) })),
      v.partial(
        v.object({
          value: v.union([
            v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
            v.nullable(
              v.pipe(
                v.array(v.pipe(v.string(), v.maxCodePoints(200))),
                v.maxLength(10),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
          ]),
        }),
      ),
      v.partial(
        v.object({
          value: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      v.partial(v.object({ value: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))) })),
    ]),
  }),
  v.metadata({ ref: 'CustomFieldsFieldValue' }),
)

export type CustomFieldsFieldValue = v.InferOutput<typeof CustomFieldsFieldValueSchema>

export const CustomFieldsEditableFieldValueSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        name: v.unknown(),
        value: v.union([
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
        ]),
      }),
    ),
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the Field.')),
        value: v.union([
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
          v.unknown(),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldsEditableFieldValue' }),
)

export type CustomFieldsEditableFieldValue = v.InferOutput<
  typeof CustomFieldsEditableFieldValueSchema
>

export const FeatureEnablementSchema = v.pipe(
  v.object({
    feature: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
        ),
        v.metadata({ examples: ['aiops'], readOnly: true }),
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'A boolean value indicating whether the specified product addon is enabled or disabled.',
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the feature enablement was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({ message: v.pipe(v.string(), v.description('The warning message.')) }),
          ),
        ),
        v.description(
          'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureEnablement' }),
)

export type FeatureEnablement = v.InferOutput<typeof FeatureEnablementSchema>

export const StandardAppliedSchema = v.pipe(
  v.partial(
    v.object({
      resource_id: v.string(),
      resource_type: v.literal('technical_service'),
      score: v.partial(
        v.object({
          passing: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
      standards: v.array(
        v.partial(
          v.object({
            active: v.boolean(),
            description: v.string(),
            id: v.string(),
            name: v.string(),
            type: v.string(),
            pass: v.boolean(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'StandardApplied' }),
)

export type StandardApplied = v.InferOutput<typeof StandardAppliedSchema>

export const StatusPageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a Status Page entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(125)),
          v.description(
            'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
          ),
        ),
        published_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date time moment when a Status Page was published to be publicly available.',
          ),
          v.metadata({ readOnly: true }),
        ),
        status_page_type: v.pipe(
          v.picklist(['public', 'private', 'audience_specific']),
          v.description(
            'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
          ),
        ),
      }),
    ),
    v.description(
      'A Status Page with all the configuration needed to present the system status in a public or private manner.',
    ),
  ),
  v.metadata({ ref: 'StatusPage' }),
)

export type StatusPage = v.InferOutput<typeof StatusPageSchema>

export const StatusPageImpactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a Impact entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The API resource URL of the Impact.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'The description is a human-readable text that describes the Impact level.',
          ),
        ),
        post_type: v.pipe(
          v.picklist(['incident', 'maintenance']),
          v.description('The type of the Post.'),
        ),
        status_page: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the object returned by the API - in this case, a Status Page Impact.',
          ),
        ),
      }),
    ),
    v.description(
      'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
    ),
  ),
  v.metadata({ ref: 'StatusPageImpact' }),
)

export type StatusPageImpact = v.InferOutput<typeof StatusPageImpactSchema>

export const StatusPagePostUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the Post Update.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The path to which the Post Update resource is accessible.'),
          v.metadata({ readOnly: true }),
        ),
        post: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page post unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page Post'),
        ),
        message: v.pipe(v.string(), v.description('The message of the Post Update.')),
        reviewed_status: v.pipe(
          v.picklist(['approved', 'not_reviewed']),
          v.description('The status of the Post Updates to retrieve.'),
        ),
        status: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page Status unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page Status'),
        ),
        severity: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page Severity unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page Severity'),
        ),
        impacted_services: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    service: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'An unique identifier within Status Page scope that defines a Service entry.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'The type of the object returned by the API - in this case, a Status Page Service.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Status Page Service'),
                    ),
                    impact: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'The type of the object returned by the API - in this case, a Status Page Impact.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Status Page Impact'),
                    ),
                  }),
                ),
                v.description('Status Page Post Update Impact'),
              ),
            ),
            v.minLength(0),
          ),
          v.description(
            'Impacted services represent the status page services affected by a post update, and its impact.',
          ),
        ),
        update_frequency_ms: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The frequency of the next Post Update in milliseconds.'),
        ),
        notify_subscribers: v.pipe(
          v.boolean(),
          v.description('Determines if the subscribers should be notified of the Post Update.'),
        ),
        reported_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the Post Update was reported.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the object returned by the API - in this case, a Status Page Post Update.',
          ),
        ),
      }),
    ),
    v.description('An update for a Post.'),
  ),
  v.metadata({ ref: 'StatusPagePostUpdate' }),
)

export type StatusPagePostUpdate = v.InferOutput<typeof StatusPagePostUpdateSchema>

export const StatusPagePostSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a single Post resource.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      self: v.optional(
        v.pipe(
          v.string(),
          v.description('The API resource URL of the Post.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), 'status_page_post'),
        v.description(
          'The type of the object returned by the API - in this case, a Status Page Post.',
        ),
        v.metadata({ readOnly: true }),
      ),
      post_type: v.optional(
        v.pipe(v.picklist(['incident', 'maintenance']), v.description('The type of the Post.')),
      ),
      status_page: v.optional(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
      ),
      linked_resource: v.optional(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Linked resource unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Linked resource'),
        ),
      ),
      postmortem: v.optional(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Postmortem unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Postmortem'),
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The title given to a Post.'))),
      starts_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time the Post intent becomes effective - only for maintenance post type.',
          ),
        ),
      ),
      ends_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time the Post intent is concluded - only for maintenance post type.',
          ),
        ),
      ),
      updates: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.union([StatusPagePostUpdateSchema]),
                v.description(
                  'Post Update associated to a given Post as a referenced or included resource',
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(50),
          ),
          v.description('List of status_page_post_update references associated to a Post.'),
        ),
      ),
    }),
    v.description(
      'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
    ),
  ),
  v.metadata({ ref: 'StatusPagePost' }),
)

export type StatusPagePost = v.InferOutput<typeof StatusPagePostSchema>

export const StatusPagePostPostRequestSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('status_page_post'),
        v.description(
          'The type of the object returned by the API - in this case, a Status Page Post.',
        ),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The title given to a Post.'),
      ),
      post_type: v.pipe(
        v.picklist(['incident', 'maintenance']),
        v.description('The type of the Post.'),
      ),
      starts_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the Post intent becomes effective - only for maintenance post type.',
        ),
      ),
      ends_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the Post intent is concluded - only for maintenance post type.',
        ),
      ),
      updates: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                self: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The path to which the Post Update resource is accessible.'),
                    v.metadata({ readOnly: true }),
                  ),
                ),
                message: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(7500)),
                  v.description('The message of the Post Update.'),
                ),
                status: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('Status page Status unique identifier')),
                    type: v.pipe(
                      v.string(),
                      v.description('A string that determines the schema of the object.'),
                    ),
                  }),
                  v.description('Status Page Status'),
                ),
                severity: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('Status page Severity unique identifier')),
                    type: v.pipe(
                      v.string(),
                      v.description('A string that determines the schema of the object.'),
                    ),
                  }),
                  v.description('Status Page Severity'),
                ),
                impacted_services: v.pipe(
                  v.pipe(v.array(v.unknown()), v.minLength(0)),
                  v.description(
                    'Impacted services represent the status page services affected by a post update, and its impact.',
                  ),
                ),
                update_frequency_ms: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('The frequency of the next Post Update in milliseconds.'),
                ),
                notify_subscribers: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the subscribers should be notified of the Post Update.',
                  ),
                ),
                reported_at: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('The date and time the Post Update was reported.'),
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of the object returned by the API - in this case, a Status Page Post Update.',
                  ),
                ),
              }),
              v.description(
                'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(50),
        ),
        v.description('Post Updates to be associated with a Post'),
      ),
      status_page: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page'),
      ),
    }),
    v.description('Request schema for creating/updating a given Status Page Post resource.'),
  ),
  v.metadata({ ref: 'StatusPagePostPostRequest' }),
)

export type StatusPagePostPostRequest = v.InferOutput<typeof StatusPagePostPostRequestSchema>

export const StatusPagePostPutRequestSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('status_page_post'),
        v.description(
          'The type of the object returned by the API - in this case, a Status Page Post.',
        ),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The title given to a Post.'),
      ),
      post_type: v.pipe(
        v.picklist(['incident', 'maintenance']),
        v.description('The type of the Post.'),
      ),
      starts_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the Post intent becomes effective - only for maintenance post type.',
        ),
      ),
      ends_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time the Post intent is concluded - only for maintenance post type.',
        ),
      ),
      status_page: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page'),
      ),
    }),
    v.description('Request schema for creating a given Status Page Post resource.'),
  ),
  v.metadata({ ref: 'StatusPagePostPutRequest' }),
)

export type StatusPagePostPutRequest = v.InferOutput<typeof StatusPagePostPutRequestSchema>

export const StatusPagePostUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      self: v.optional(
        v.pipe(
          v.string(),
          v.description('The path to which the Post Update resource is accessible.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      post: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page post unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page Post'),
      ),
      message: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(7500)),
        v.description('The message of the Post Update.'),
      ),
      status: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page Status unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page Status'),
      ),
      severity: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page Severity unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page Severity'),
      ),
      impacted_services: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                service: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'An unique identifier within Status Page scope that defines a Service entry.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type of the object - in this case, a Status Page Service.',
                      ),
                    ),
                  }),
                  v.description('Status Page Service'),
                ),
                impact: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type of the object - in this case, a Status Page Impact.'),
                    ),
                  }),
                  v.description('Status Page Impact'),
                ),
              }),
              v.description(
                'A Status Page Service and the Impact it has in a Post Update, as sent in a request.',
              ),
            ),
          ),
          v.minLength(0),
        ),
        v.description(
          'Impacted services represent the status page services affected by a post update, and its impact.',
        ),
      ),
      update_frequency_ms: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The frequency of the next Post Update in milliseconds.'),
      ),
      notify_subscribers: v.pipe(
        v.boolean(),
        v.description('Determines if the subscribers should be notified of the Post Update.'),
      ),
      reported_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the Post Update was reported.'),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
        ),
      ),
    }),
    v.description('Attributes for Post Update creation/update'),
  ),
  v.metadata({ ref: 'StatusPagePostUpdateRequest' }),
)

export type StatusPagePostUpdateRequest = v.InferOutput<typeof StatusPagePostUpdateRequestSchema>

export const StatusPagePostmortemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a single Postmortem resource.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The API resource URL of the Postmortem.'),
          v.metadata({ readOnly: true }),
        ),
        post: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The id of the status page post.')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page Post'),
        ),
        message: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('The message of the Postmortem (supports Rich-Text).'),
        ),
        notify_subscribers: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
          ),
        ),
        reported_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the Postmortem was reported.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
          ),
        ),
      }),
    ),
    v.description(
      'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
    ),
  ),
  v.metadata({ ref: 'StatusPagePostmortem' }),
)

export type StatusPagePostmortem = v.InferOutput<typeof StatusPagePostmortemSchema>

export const StatusPagePostmortemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('status_page_post_postmortem'), 'status_page_post_postmortem'),
        v.description(
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
        ),
        v.metadata({ readOnly: true }),
      ),
      post: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Status page post unique identifier')),
          type: v.pipe(
            v.string(),
            v.description('A string that determines the schema of the object.'),
          ),
        }),
        v.description('Status Page Post'),
      ),
      message: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('The message of the Postmortem (supports Rich-Text).'),
      ),
      notify_subscribers: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
        ),
      ),
    }),
    v.description('Request to create/update a given Postmortem resource.'),
  ),
  v.metadata({ ref: 'StatusPagePostmortemRequest' }),
)

export type StatusPagePostmortemRequest = v.InferOutput<typeof StatusPagePostmortemRequestSchema>

export const StatusPageServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a Service entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The API resource URL of the Service.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.description('The name of the Service.')),
        status_page: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
        business_service: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Business Service unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Business Service'),
        ),
        type: v.pipe(
          v.string(),
          v.description('A string that determines the schema of the object.'),
        ),
      }),
    ),
    v.description('A Service represents a PagerDuty service that is linked to a Status Page.'),
  ),
  v.metadata({ ref: 'StatusPageService' }),
)

export type StatusPageService = v.InferOutput<typeof StatusPageServiceSchema>

export const StatusPageSeveritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a Severity entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The API resource URL of the Severity.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'The description is a human-readable text that describes the Severity level.',
          ),
        ),
        post_type: v.pipe(
          v.picklist(['incident', 'maintenance']),
          v.description('The type of the Post.'),
        ),
        status_page: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the object returned by the API - in this case, a Status Page Severity.',
          ),
        ),
      }),
    ),
    v.description('A Severity represents a level of impact for a given Status Page post.'),
  ),
  v.metadata({ ref: 'StatusPageSeverity' }),
)

export type StatusPageSeverity = v.InferOutput<typeof StatusPageSeveritySchema>

export const StatusPageSubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.picklist(['webhook', 'email', 'slack']),
          v.description('The channel of the subscription.'),
        ),
        contact: v.pipe(
          v.string(),
          v.description("The subscriber's contact - email address, webhook URL, etc..."),
        ),
        id: v.pipe(v.string(), v.description('The ID of the Subscription.')),
        self: v.pipe(
          v.string(),
          v.description('The path in which the Subscription resource is accessible.'),
        ),
        status: v.pipe(
          v.picklist(['active', 'pending', 'suspended']),
          v.description('The status of the Subscription.'),
        ),
        status_page: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
        subscribable_object: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the subscribed entity.')),
              type: v.pipe(
                v.picklist(['status_page', 'status_page_service', 'status_page_post']),
                v.description('The type of the subscribed entity.'),
              ),
            }),
          ),
          v.description('The subscribed entity for a given subscription.'),
        ),
        type: v.pipe(
          v.string(),
          v.description('A string that determines the schema of the object.'),
        ),
      }),
    ),
    v.description(
      'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
    ),
  ),
  v.metadata({ ref: 'StatusPageSubscription' }),
)

export type StatusPageSubscription = v.InferOutput<typeof StatusPageSubscriptionSchema>

export const StatusPageStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An unique identifier within Status Page scope that defines a Status entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The API resource URL of the Status.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'The description is a human-readable text that describes the Status level.',
          ),
        ),
        post_type: v.pipe(
          v.picklist(['incident', 'maintenance']),
          v.description('The type of the Post.'),
        ),
        status_page: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Status page unique identifier')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('A string that determines the schema of the object.'),
              ),
            ),
          }),
          v.description('Status Page'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the object returned by the API - in this case, a Status Page Status.',
          ),
        ),
      }),
    ),
    v.description(
      'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
    ),
  ),
  v.metadata({ ref: 'StatusPageStatus' }),
)

export type StatusPageStatus = v.InferOutput<typeof StatusPageStatusSchema>

export const WorkflowIntegrationSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the integration'),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type of the resource'),
            v.metadata({ readOnly: true }),
          ),
          domain_name: v.pipe(v.string(), v.description('Will be pagerduty.com')),
          package_name: v.pipe(
            v.string(),
            v.description('The package that the integration is part of'),
          ),
          name: v.pipe(v.string(), v.description('The name of the integration')),
          description: v.pipe(v.string(), v.description('The description of the integration')),
          icon_svg: v.pipe(
            v.string(),
            v.description('The svg string of the icon for the integration'),
          ),
          tags: v.pipe(
            v.array(v.string()),
            v.description('A list of tags applied to the integration'),
          ),
          search_keywords: v.pipe(
            v.array(v.string()),
            v.description('A list of keywords that match this integration'),
          ),
          is_deprecated: v.pipe(
            v.boolean(),
            v.description('Whether or not the integration is deprecated'),
          ),
          entitled: v.pipe(
            v.boolean(),
            v.description('Whether or not the integration is entitled'),
          ),
          application: v.pipe(
            v.string(),
            v.description('The application that this integration is associated with'),
          ),
          configuration_schema: v.pipe(
            v.object({}),
            v.description(
              'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
            ),
          ),
          secrets_schema: v.pipe(
            v.object({}),
            v.description(
              'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
          created_by: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('user_reference'),
                    v.description('Type of the referenced object'),
                    v.metadata({ readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the user'),
                    v.metadata({ readOnly: true }),
                  ),
                  summary: v.pipe(
                    v.string(),
                    v.description("The user's name"),
                    v.metadata({ readOnly: true }),
                  ),
                  html_url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('a URL at which the entity is uniquely displayed in the Web app'),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('the API show URL at which the object is accessible'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description('Reference to the user who created this connection'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.description('An Integration that can be used in a Workflow'),
    ),
  ]),
  v.metadata({ ref: 'WorkflowIntegration' }),
)

export type WorkflowIntegration = v.InferOutput<typeof WorkflowIntegrationSchema>

export const WorkflowIntegrationConnectionSchema = v.pipe(
  v.intersect([
    v.unknown(),
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the connection'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type of the connection'),
          v.metadata({ readOnly: true }),
        ),
        integration_id: v.pipe(
          v.string(),
          v.description('The integration ID that this connection is associated with'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.description('The name given to the connection')),
        service_url: v.pipe(
          v.string(),
          v.description('The URL of the service that this connection is associated with'),
        ),
        external_id: v.pipe(
          v.string(),
          v.description('The ID of the external system that this connection is used to connect to'),
        ),
        external_id_label: v.pipe(
          v.string(),
          v.description(
            'The label of the external system that this connection is used to connect to',
          ),
        ),
        scopes: v.array(
          v.pipe(v.string(), v.description('The scopes that this connection has access to')),
        ),
        is_default: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this connection is the default connection for this integration',
          ),
        ),
        health: v.pipe(
          v.partial(
            v.object({
              is_healthy: v.pipe(
                v.boolean(),
                v.description('Whether or not the connection is healthy'),
                v.metadata({ readOnly: true }),
              ),
              health_message: v.pipe(
                v.string(),
                v.description('A message describing the health of the connection'),
                v.metadata({ readOnly: true }),
              ),
              last_checked_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The timestamp of the last health check'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
        configuration: v.pipe(v.object({}), v.description('The configuration for this connection')),
        secrets: v.pipe(
          v.object({}),
          v.description(
            'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
          ),
        ),
        teams: v.pipe(
          v.array(
            v.partial(
              v.object({
                team_id: v.pipe(v.string(), v.description('The ID of the team')),
                type: v.literal('team_reference'),
              }),
            ),
          ),
          v.description('The teams whose managers are allowed to use or edit this connection'),
        ),
        apps: v.pipe(
          v.array(
            v.partial(
              v.object({
                app_id: v.pipe(v.string(), v.description('The ID of the app')),
                type: v.literal('pd_app_reference'),
              }),
            ),
          ),
          v.description('The app IDs for this connection'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of when the connection was created'),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.literal('user_reference'),
                  v.description('Type of the referenced object'),
                  v.metadata({ readOnly: true }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the user'),
                  v.metadata({ readOnly: true }),
                ),
                summary: v.pipe(
                  v.string(),
                  v.description("The user's name"),
                  v.metadata({ readOnly: true }),
                ),
                html_url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('a URL at which the entity is uniquely displayed in the Web app'),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('the API show URL at which the object is accessible'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
          ),
          v.description('Reference to the user who created this connection'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'WorkflowIntegrationConnection' }),
)

export type WorkflowIntegrationConnection = v.InferOutput<
  typeof WorkflowIntegrationConnectionSchema
>

export const V3ErrorResponseSchema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['Invalid request'] })),
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2001] })),
      errors: v.optional(
        v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
          ),
          v.metadata({
            examples: [
              { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
            ],
          }),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'V3ErrorResponse' }),
)

export type V3ErrorResponse = v.InferOutput<typeof V3ErrorResponseSchema>

export const CreateScheduleRequestSchema = v.pipe(
  v.object({
    schedule: v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['Engineering On-Call'] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('IANA timezone identifier'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.metadata({ examples: ['Primary engineering on-call rotation'] }),
        ),
      ),
      teams: v.optional(
        v.pipe(
          v.array(v.object({ id: v.string(), type: v.literal('team_reference') })),
          v.description('Teams to associate with this schedule'),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'CreateScheduleRequest' }),
)

export type CreateScheduleRequest = v.InferOutput<typeof CreateScheduleRequestSchema>

export const UpdateScheduleRequestSchema = v.pipe(
  v.object({
    schedule: v.pipe(
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.metadata({ examples: ['Updated Schedule Name'] }),
          ),
        ),
        time_zone: v.pipe(v.string(), v.metadata({ examples: ['America/Los_Angeles'] })),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.metadata({ examples: ['Updated description'] }),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(v.object({ id: v.string(), type: v.literal('team_reference') })),
            v.description('Teams to associate with this schedule'),
          ),
        ),
      }),
      v.description(
        '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateScheduleRequest' }),
)

export type UpdateScheduleRequest = v.InferOutput<typeof UpdateScheduleRequestSchema>

export const ZonedDateTimeSchema = v.pipe(
  v.pipe(
    v.object({
      date_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time'),
        v.metadata({ examples: ['2025-03-03T09:00:00Z'] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('IANA timezone identifier'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description(
      'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
    ),
  ),
  v.metadata({ ref: 'ZonedDateTime' }),
)

export type ZonedDateTime = v.InferOutput<typeof ZonedDateTimeSchema>

export const ShiftMemberSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['user_member', 'empty_member']),
        v.description(
          '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the user. Required when type is `user_member`.'),
          v.metadata({ examples: ['PUSER123'] }),
        ),
      ),
    }),
    v.description('A member (user) assigned to a shift or rotation slot'),
  ),
  v.metadata({ ref: 'ShiftMember' }),
)

export type ShiftMember = v.InferOutput<typeof ShiftMemberSchema>

export const EventAssignmentStrategySchema = v.pipe(
  v.pipe(
    v.object({
      type: v.picklist(['rotating_member_assignment_strategy', 'every_member_assignment_strategy']),
      shifts_per_member: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      members: v.pipe(v.array(ShiftMemberSchema), v.minLength(1), v.maxLength(60)),
    }),
    v.description(
      "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
    ),
  ),
  v.metadata({ ref: 'EventAssignmentStrategy' }),
)

export type EventAssignmentStrategy = v.InferOutput<typeof EventAssignmentStrategySchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] })),
      type: v.literal('schedule_event'),
      name: v.pipe(
        v.string(),
        v.description('Display name for this event'),
        v.metadata({ examples: ['Weekly On-Call'] }),
      ),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this event starts producing shifts (UTC)'),
        v.metadata({ examples: ['2025-03-03T00:00:00Z'] }),
      ),
      effective_until: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this event stops producing shifts (UTC). Null means indefinite.'),
          v.metadata({ examples: ['2025-09-01T00:00:00Z'] }),
        ),
      ),
      recurrence: v.pipe(
        v.array(v.string()),
        v.description(
          'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
        ),
        v.metadata({ examples: [['RRULE:FREQ=WEEKLY']] }),
      ),
      assignment_strategy: EventAssignmentStrategySchema,
      self: v.optional(v.pipe(v.string(), v.url())),
      html_url: v.optional(v.pipe(v.string(), v.url())),
    }),
    v.description(
      'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
    ),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const RotationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] })),
      type: v.literal('schedule_rotation'),
      events: v.optional(v.pipe(v.array(EventSchema), v.description('Events in this rotation'))),
      self: v.optional(v.pipe(v.string(), v.url())),
      html_url: v.optional(v.pipe(v.string(), v.url())),
    }),
    v.description(
      "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
    ),
  ),
  v.metadata({ ref: 'Rotation' }),
)

export type Rotation = v.InferOutput<typeof RotationSchema>

export const ShiftSourceSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.picklist([
        'schedule_rotation',
        'custom_shift',
        'schedule_rotation_override',
        'custom_shift_override',
      ]),
      rotation_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Present for schedule_rotation and schedule_rotation_override sources'),
          v.metadata({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
        ),
      ),
      shift_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Present for custom_shift and custom_shift_override sources'),
        ),
      ),
      override_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Present for schedule_rotation_override and custom_shift_override sources'),
        ),
      ),
    }),
    v.description('Where a computed shift assignment originated'),
  ),
  v.metadata({ ref: 'ShiftSource' }),
)

export type ShiftSource = v.InferOutput<typeof ShiftSourceSchema>

export const ComputedShiftAssignmentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.literal('computed_shift_assignment'),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-01-06T09:00:00Z'] }),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-01-13T09:00:00Z'] }),
      ),
      member: ShiftMemberSchema,
      source: ShiftSourceSchema,
    }),
    v.description('A single computed on-call assignment within the final schedule'),
  ),
  v.metadata({ ref: 'ComputedShiftAssignment' }),
)

export type ComputedShiftAssignment = v.InferOutput<typeof ComputedShiftAssignmentSchema>

export const FinalScheduleSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.literal('final_schedule'),
      rendered_coverage_percentage: v.pipe(
        v.number(),
        v.description('Percentage of the requested time range that has on-call coverage (0–100)'),
        v.metadata({ examples: [100] }),
      ),
      computed_shift_assignments: v.array(ComputedShiftAssignmentSchema),
    }),
    v.description(
      'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
    ),
  ),
  v.metadata({ ref: 'FinalSchedule' }),
)

export type FinalSchedule = v.InferOutput<typeof FinalScheduleSchema>

export const ScheduleResponseSchema = v.pipe(
  v.object({
    schedule: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['PL5FQHC'] })),
      type: v.pipe(
        v.literal('schedule_v3'),
        v.description(
          'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
        ),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Engineering On-Call'] })),
      time_zone: v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
      description: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['Primary engineering on-call rotation'] })),
      ),
      teams: v.optional(v.array(TeamReferenceSchema)),
      escalation_policies: v.optional(
        v.pipe(
          v.array(EscalationPolicyReferenceSchema),
          v.description('Escalation policies that reference this schedule'),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(UserReferenceSchema),
          v.description(
            'All users referenced in this schedule (only present when include[]=users)',
          ),
        ),
      ),
      rotations: v.optional(
        v.pipe(v.array(RotationSchema), v.description('Rotations in this schedule')),
      ),
      final_schedule: v.optional(FinalScheduleSchema),
      http_cal_url: v.optional(
        v.pipe(v.pipe(v.string(), v.url()), v.description('iCal HTTP feed URL for this schedule')),
      ),
      web_cal_url: v.optional(
        v.pipe(v.pipe(v.string(), v.url()), v.description('iCal webcal URL for this schedule')),
      ),
      self: v.optional(v.pipe(v.string(), v.url())),
      html_url: v.optional(v.pipe(v.string(), v.url())),
    }),
  }),
  v.metadata({ ref: 'ScheduleResponse' }),
)

export type ScheduleResponse = v.InferOutput<typeof ScheduleResponseSchema>

export const RotationResponseSchema = v.pipe(
  v.object({ rotation: RotationSchema }),
  v.metadata({ ref: 'RotationResponse' }),
)

export type RotationResponse = v.InferOutput<typeof RotationResponseSchema>

export const CreateEventRequestSchema = v.pipe(
  v.object({
    event: v.object({
      name: v.pipe(v.string(), v.maxCodePoints(255)),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
        ),
      ),
      effective_until: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this event stops producing shifts. Omit or null for indefinite.'),
        ),
      ),
      recurrence: v.pipe(
        v.array(v.string()),
        v.description(
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
        ),
      ),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  }),
  v.metadata({ ref: 'CreateEventRequest' }),
)

export type CreateEventRequest = v.InferOutput<typeof CreateEventRequestSchema>

export const UpdateEventRequestSchema = v.pipe(
  v.pipe(
    v.object({
      event: v.object({
        name: v.pipe(v.string(), v.maxCodePoints(255)),
        start_time: ZonedDateTimeSchema,
        end_time: ZonedDateTimeSchema,
        effective_since: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Can be at most 12 months in the future.\n'),
        ),
        effective_until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        recurrence: v.pipe(
          v.array(v.string()),
          v.description(
            'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
          ),
        ),
        assignment_strategy: EventAssignmentStrategySchema,
      }),
    }),
    v.description(
      "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
    ),
  ),
  v.metadata({ ref: 'UpdateEventRequest' }),
)

export type UpdateEventRequest = v.InferOutput<typeof UpdateEventRequestSchema>

export const EventResponseSchema = v.pipe(
  v.object({ event: EventSchema }),
  v.metadata({ ref: 'EventResponse' }),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const ShiftAssignmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Assignment ID')),
      type: v.literal('shift_assignment'),
      member: ShiftMemberSchema,
    }),
    v.description('Assigns a member to a shift'),
  ),
  v.metadata({ ref: 'ShiftAssignment' }),
)

export type ShiftAssignment = v.InferOutput<typeof ShiftAssignmentSchema>

export const CustomShiftSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      type: v.literal('custom_shift'),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-03-15T09:00:00Z'] }),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-03-15T17:00:00Z'] }),
      ),
      assignments: v.pipe(
        v.pipe(v.array(ShiftAssignmentSchema), v.length(1)),
        v.description('Exactly one assignment per custom shift'),
      ),
      self: v.optional(v.pipe(v.string(), v.url())),
      html_url: v.optional(v.pipe(v.string(), v.url())),
    }),
    v.description('An ad-hoc one-off shift outside of rotation events'),
  ),
  v.metadata({ ref: 'CustomShift' }),
)

export type CustomShift = v.InferOutput<typeof CustomShiftSchema>

export const CreateCustomShiftsRequestSchema = v.pipe(
  v.object({
    custom_shifts: v.pipe(
      v.array(
        v.object({
          type: v.literal('custom_shift'),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          assignments: v.pipe(
            v.array(v.object({ type: v.literal('shift_assignment'), member: ShiftMemberSchema })),
            v.length(1),
          ),
        }),
      ),
      v.minLength(1),
    ),
  }),
  v.metadata({ ref: 'CreateCustomShiftsRequest' }),
)

export type CreateCustomShiftsRequest = v.InferOutput<typeof CreateCustomShiftsRequestSchema>

export const UpdateCustomShiftRequestSchema = v.pipe(
  v.object({
    custom_shift: v.pipe(
      v.object({
        type: v.literal('custom_shift'),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        assignments: v.pipe(
          v.array(v.object({ type: v.literal('shift_assignment'), member: ShiftMemberSchema })),
          v.length(1),
        ),
      }),
      v.description(
        'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateCustomShiftRequest' }),
)

export type UpdateCustomShiftRequest = v.InferOutput<typeof UpdateCustomShiftRequestSchema>

export const OverrideShiftSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      type: v.literal('override_shift'),
      rotation_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
          ),
          v.metadata({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
        ),
      ),
      custom_shift_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
          ),
        ),
      ),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-03-15T09:00:00Z'] }),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-03-15T17:00:00Z'] }),
      ),
      overridden_member: ShiftMemberSchema,
      overriding_member: ShiftMemberSchema,
      self: v.optional(v.pipe(v.string(), v.url())),
      html_url: v.optional(v.pipe(v.string(), v.url())),
    }),
    v.description(
      'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
    ),
  ),
  v.metadata({ ref: 'OverrideShift' }),
)

export type OverrideShift = v.InferOutput<typeof OverrideShiftSchema>

export const CreateOverridesRequestSchema = v.pipe(
  v.object({
    overrides: v.pipe(
      v.array(
        v.object({
          type: v.optional(v.pipe(v.literal('override_shift'), v.description('Optional.'))),
          rotation_id: v.optional(
            v.pipe(v.string(), v.description('Mutually exclusive with custom_shift_id')),
          ),
          custom_shift_id: v.optional(
            v.pipe(v.string(), v.description('Mutually exclusive with rotation_id')),
          ),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Must be within one year from now. A value in the past is set\nto the current time.\n',
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          overridden_member: ShiftMemberSchema,
          overriding_member: ShiftMemberSchema,
        }),
      ),
      v.minLength(1),
    ),
  }),
  v.metadata({ ref: 'CreateOverridesRequest' }),
)

export type CreateOverridesRequest = v.InferOutput<typeof CreateOverridesRequestSchema>

export const UpdateOverrideRequestSchema = v.pipe(
  v.pipe(
    v.object({
      override: v.object({
        type: v.literal('override_shift'),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        overridden_member: v.optional(ShiftMemberSchema),
        overriding_member: ShiftMemberSchema,
      }),
    }),
    v.description(
      'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
    ),
  ),
  v.metadata({ ref: 'UpdateOverrideRequest' }),
)

export type UpdateOverrideRequest = v.InferOutput<typeof UpdateOverrideRequestSchema>

export const HeaderAcceptParamsSchema = resolver(
  v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
)
export const HeaderContentTypeParamsSchema = resolver(
  v.optional(v.literal('application/json'), 'application/json'),
)
export const HeaderAuthorizationParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^Bearer [A-Za-z0-9\-._~+\/]+=*$/)),
)
export const HeaderMCPAcceptParamsSchema = resolver(
  v.literal('application/json, text/event-stream'),
)
export const AuditSinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AuditUntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AuditRootResourceTypesParamsSchema = resolver(
  v.pipe(
    v.picklist([
      'users',
      'teams',
      'schedules',
      'escalation_policies',
      'services',
      'ip_allow_lists',
    ]),
    v.metadata({ examples: ['users'] }),
  ),
)
export const AuditActorTypeParamsSchema = resolver(
  v.pipe(
    v.picklist(['user_reference', 'api_key_reference', 'app_reference']),
    v.metadata({ examples: ['user_reference'] }),
  ),
)
export const AuditActorIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['P123456'] })),
)
export const AuditMethodTypeParamsSchema = resolver(
  v.pipe(
    v.picklist(['browser', 'oauth', 'api_token', 'identity_provider', 'other']),
    v.description(
      'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
    ),
  ),
)
export const AuditMethodTruncatedTokenParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['3xyz'] })),
)
export const AuditActionsParamsSchema = resolver(
  v.pipe(
    v.picklist(['create', 'update', 'delete']),
    v.description('The action executed on the aggregate\n'),
  ),
)
export const OffsetLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const OffsetOffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const OffsetTotalParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const StatusPageLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(100),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const StatusPageOffsetParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const AutomationActionsNameParamsSchema = resolver(v.string())
export const AutomationActionsRunnersIncludeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.pipe(v.literal('associated_actions'), v.metadata({ examples: ['associated_actions'] })),
    ),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const AutomationActionsRunnerIdParamsSchema = resolver(v.string())
export const AutomationActionsClassificationParamsSchema = resolver(
  AutomationActionsActionClassificationEnumSchema,
)
export const AutomationActionsActionTypeParamsSchema = resolver(
  v.pipe(
    v.picklist(['script', 'process_automation']),
    v.metadata({ examples: ['process_automation'] }),
  ),
)
export const AutomationActionsTeamIdParamsSchema = resolver(v.string())
export const AutomationActionsServiceIdParamsSchema = resolver(v.string())
export const AutomationActionsInvocationStateParamsSchema = resolver(
  v.pipe(
    v.picklist([
      'prepared',
      'created',
      'sent',
      'queued',
      'running',
      'aborted',
      'completed',
      'error',
      'unknown',
    ]),
    v.description(
      'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
    ),
    v.metadata({ examples: ['sent'] }),
  ),
)
export const AutomationActionsNotInvocationStateParamsSchema = resolver(
  AutomationActionsInvocationStateSchemaParamsSchema,
)
export const AutomationActionsIncidentIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
)
export const AutomationActionsActionIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
)
export const IncidentListLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const IncidentTypeIdOrNameParamsSchema = resolver(v.string())
export const IncidentTypeIdOrNameDubParamsSchema = resolver(v.string())
export const IncidentTypeListFilterParamsSchema = resolver(
  v.optional(v.picklist(['enabled', 'disabled', 'all']), 'enabled'),
)
export const IncidentReviewsLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      '25',
    ),
    v.metadata({ default: 25 }),
  ),
)
export const IncidentReviewsCreatedSinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const IncidentReviewsCreatedUntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const IncidentReviewsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['started', 'in_review', 'completed'])),
  ),
)
export const IncidentReviewsStatusNotParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['started', 'in_review', 'completed'])),
  ),
)
export const IncidentReviewsStatusNotEmptyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncidentReviewsHasOpenActionItemsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncidentReviewActionItemsAssigneeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IncidentReviewActionItemsAssigneeNotParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncidentReviewActionItemsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IncidentReviewActionItemsStatusNotParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PastIncidentsLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(999),
      ),
      '5',
    ),
    v.metadata({ default: 5 }),
  ),
)
export const PastIncidentsTotalParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const CursorLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const CursorCursorParamsSchema = resolver(v.string())
export const EarlyAccessAnalyticsParamsSchema = resolver(
  v.optional(v.literal('analytics-v2'), 'analytics-v2'),
)
export const EarlyAccessBisParamsSchema = resolver(
  v.optional(v.string(), 'business-impact-early-access'),
)
export const EarlyAccessStatusDashboardsParamsSchema = resolver(
  v.optional(v.string(), 'status-dashboards'),
)
export const WebhooksFilterTypeParamsSchema = resolver(v.picklist(['account', 'service', 'team']))
export const WebhooksFilterIdParamsSchema = resolver(v.string())
export const OauthDelegationIdParamsSchema = resolver(v.string())
export const OauthDelegationStatusParamsSchema = resolver(v.picklist(['issued', 'revoked']))
export const OauthDelegationTypeParamsSchema = resolver(v.picklist(['mobile', 'web']))
export const OauthDelegationFilterTypeParamsSchema = resolver(
  v.picklist(['mobile', 'web', 'integration']),
)
export const OauthDelegationUserIdParamsSchema = resolver(v.string())
export const OauthDelegationRequestedAtEndParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const OauthClientIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'] })),
)
export const IdParamsSchema = resolver(v.string())
export const IdsParamsSchema = resolver(v.string())
export const ResponderIdParamsSchema = resolver(v.string())
export const EntityTypeParamsSchema = resolver(
  v.picklist(['users', 'teams', 'escalation_policies']),
)
export const BusinessServiceIdParamsSchema = resolver(v.string())
export const TeamIdParamsSchema = resolver(v.string())
export const TeamUserIdParamsSchema = resolver(v.string())
export const TeamEscalationPolicyIdParamsSchema = resolver(v.string())
export const EscalationPolicyEscalationRuleIdParamsSchema = resolver(v.string())
export const ImpactsAdditionalFieldsParamsSchema = resolver(
  v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
)
export const IncludeAddonParamsSchema = resolver(v.literal('services'))
export const IncludeEscalationPolicyParamsSchema = resolver(
  v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
)
export const IncludeDeprecatedParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const IncludeLogEntryParamsSchema = resolver(
  v.picklist(['incidents', 'services', 'channels', 'teams']),
)
export const IncludeUserParamsSchema = resolver(
  v.picklist(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
)
export const IncludeUserDetailParamsSchema = resolver(
  v.picklist(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls']),
)
export const IncludeMaintenanceWindowParamsSchema = resolver(
  v.picklist(['teams', 'services', 'users']),
)
export const IncludeTeamsParamsSchema = resolver(v.literal('privileges'))
export const IncludeTeamsMembersParamsSchema = resolver(v.literal('users'))
export const IncludeTriggersParamsSchema = resolver(v.literal('triggers'))
export const SortByEscalationPolicyParamsSchema = resolver(
  v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name'),
)
export const SortByServiceParamsSchema = resolver(
  v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name'),
)
export const ScheduleOverflowParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ScheduleOverrideIdParamsSchema = resolver(v.string())
export const TeamIdsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const TimeZoneParamsSchema = resolver(v.string())
export const IncidentListTimeZoneParamsSchema = resolver(v.string())
export const ScheduleTimeZoneParamsSchema = resolver(v.string())
export const ScheduleListTimeZoneParamsSchema = resolver(v.string())
export const SessionConfigurationTypeParamsSchema = resolver(v.picklist(['mobile', 'web']))
export const OptionalSessionConfigurationTypeParamsSchema = resolver(v.picklist(['mobile', 'web']))
export const ServiceIdParamsSchema = resolver(v.string())
export const ServicesParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IntegrationIdParamsSchema = resolver(v.string())
export const IntegrationIdsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const LogEntryIsOverviewParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const SinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UrlSlugParamsSchema = resolver(v.string())
export const DateRangeParamsSchema = resolver(v.literal('all'))
export const IncidentKeyParamsSchema = resolver(v.string())
export const IncidentServicesParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const IncidentAssignedToUserParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const IncidentUrgenciesParamsSchema = resolver(v.picklist(['high', 'low']))
export const FromHeaderParamsSchema = resolver(v.pipe(v.string(), v.email()))
export const OptionalFromHeaderParamsSchema = resolver(v.pipe(v.string(), v.email()))
export const UserContactMethodIdParamsSchema = resolver(v.string())
export const UserNotificationRuleIdParamsSchema = resolver(v.string())
export const UserStatusUpdateNotificationRuleIdParamsSchema = resolver(v.string())
export const OncallHandoffNotificationRuleIdParamsSchema = resolver(v.string())
export const SessionIdParamsSchema = resolver(v.string())
export const TypeParamsSchema = resolver(v.string())
export const AlertKeyParamsSchema = resolver(v.string())
export const ResponsePlayIdParamsSchema = resolver(v.string())
export const QueryParamsSchema = resolver(v.string())
export const TagQueryParamsSchema = resolver(v.string())
export const AddonServicesParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const AddonFilterParamsSchema = resolver(
  v.picklist(['full_page_addon', 'incident_show_addon']),
)
export const ChangeSinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(/YYYY-MM-DDThh:mm:ssZ/),
  ),
)
export const ChangeUntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(/YYYY-MM-DDThh:mm:ssZ/),
  ),
)
export const UserIdsEscalationPoliciesParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const ExtensionObjectIdParamsSchema = resolver(v.string())
export const ExtensionSchemaIdParamsSchema = resolver(v.string())
export const IncludeExtensionsParamsSchema = resolver(
  v.picklist(['extension_objects', 'extension_schemas']),
)
export const IncludeExtensionsIdParamsSchema = resolver(
  v.picklist(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
)
export const IncludeIncidentWorkflowChildrenParamsSchema = resolver(v.picklist(['steps', 'team']))
export const StatusesIncidentsParamsSchema = resolver(
  v.picklist(['triggered', 'acknowledged', 'resolved']),
)
export const SortByIncidentsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.maxLength(2),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const IncludeIncidentsParamsSchema = resolver(
  v.picklist([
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
)
export const IncludeIncidentParamsSchema = resolver(
  v.picklist([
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
)
export const SinceIncidentsParamsSchema = resolver(v.string())
export const UntilIncidentsParamsSchema = resolver(v.string())
export const StatusesIncidentAlertsParamsSchema = resolver(v.picklist(['triggered', 'resolved']))
export const SortByIncidentAlertsParamsSchema = resolver(
  v.picklist([
    'created_at',
    'resolved_at',
    'created_at:asc',
    'created_at:desc',
    'resolved_at:asc',
    'resolved_at:desc',
  ]),
)
export const IncludeIncidentAlertsParamsSchema = resolver(
  v.picklist(['services', 'first_trigger_log_entries', 'incidents']),
)
export const AlertIdParamsSchema = resolver(v.string())
export const StatusesIncidentCountParamsSchema = resolver(
  v.picklist(['triggered', 'acknowledged', 'resolved', 'any', 'all']),
)
export const FilterMaintenanceWindowsParamsSchema = resolver(
  v.picklist(['past', 'future', 'ongoing', 'open', 'all']),
)
export const SinceNotificationsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UntilNotificationsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const FilterNotificationsParamsSchema = resolver(
  v.picklist(['sms_notification', 'email_notification', 'phone_notification', 'push_notification']),
)
export const IncludeNotificationsParamsSchema = resolver(v.literal('users'))
export const IncludeOncallsParamsSchema = resolver(
  v.picklist(['escalation_policies', 'users', 'schedules']),
)
export const UserIdsOncallsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const EscalationPolicyIdsOncallsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const ScheduleIdsOncallsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const SinceOncallsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UntilOncallsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const EarliestOncallsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const FilterForManualRunParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const RuleIdParamsSchema = resolver(v.string())
export const SinceSchedulesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UntilSchedulesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const EditableSchedulesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const OverflowSchedulesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncludeServicesParamsSchema = resolver(
  v.picklist([
    'escalation_policies',
    'teams',
    'integrations',
    'auto_pause_notifications_parameters',
  ]),
)
export const ServiceNameParamsSchema = resolver(v.string())
export const IncludeServicesIdParamsSchema = resolver(
  v.picklist([
    'escalation_policies',
    'teams',
    'auto_pause_notifications_parameters',
    'integrations',
  ]),
)
export const IncludeServicesIntegrationsParamsSchema = resolver(v.picklist(['services', 'vendors']))
export const ReassignmentTeamParamsSchema = resolver(v.string())
export const IncludeNotificationRulesParamsSchema = resolver(v.literal('contact_methods'))
export const AdditionalDetailsParamsSchema = resolver(v.literal('incident'))
export const IncludeSchedulesParamsSchema = resolver(
  v.picklist(['schedule_layers', 'overrides_subschedule', 'final_schedule']),
)
export const IncludeNextOncallForUserParamsSchema = resolver(v.string())
export const SortByEventOrchestrationParamsSchema = resolver(
  v.optional(
    v.picklist([
      'name:asc',
      'name:desc',
      'routes:asc',
      'routes:desc',
      'created_at:asc',
      'created_at:desc',
    ]),
    'name:asc',
  ),
)
export const EventOrchestrationIdParamsSchema = resolver(v.string())
export const EventOrchestrationIntegrationIdParamsSchema = resolver(v.string())
export const EventOrchestrationCacheVariableIdParamsSchema = resolver(v.string())
export const UrgencyParamsSchema = resolver(v.picklist(['high', 'low', 'all']))
export const TemplateQueryParamsSchema = resolver(v.string())
export const TemplateTypeParamsSchema = resolver(v.optional(v.string(), 'status_update'))
export const SortByTemplateParamsSchema = resolver(
  v.optional(
    v.picklist([
      'name',
      'name:asc',
      'name:desc',
      'created_at',
      'created_at:asc',
      'created_at:desc',
    ]),
    'created_at:asc',
  ),
)
export const ScheduleIdParamsSchema = resolver(v.string())
export const ScheduleSinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const ScheduleUntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const PausedIncidentReportsServiceIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['P123456'] })),
)
export const PausedIncidentReportsSuspendedByParamsSchema = resolver(
  v.picklist(['auto_pause', 'rules']),
)
export const TriggersFilterWorkflowIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
)
export const TriggersFilterWorkflowNameContainsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['High Priority'] })),
)
export const TriggersFilterIncidentIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
)
export const TriggersFilterServiceIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
)
export const TriggersFilterTriggerTypeParamsSchema = resolver(
  v.picklist(['manual', 'conditional', 'incident_type']),
)
export const TriggersFilterIsDisabledParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TriggersPathTriggerIdParamsSchema = resolver(v.string())
export const TriggersPathServiceIdParamsSchema = resolver(v.string())
export const TriggersPathTriggerTypeParamsSchema = resolver(v.picklist(['manual', 'conditional']))
export const TriggersSortByParamsSchema = resolver(
  v.picklist([
    'workflow_id',
    'workflow_id asc',
    'workflow_id desc',
    'workflow_name',
    'workflow_name asc',
    'workflow_name desc',
  ]),
)
export const ActionsFilterKeywordParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
)
export const NoteIdParamsSchema = resolver(v.string())
export const EnablementFeatureNameParamsSchema = resolver(v.literal('aiops'))
export const IncludeCustomfieldsFieldParamsSchema = resolver(v.literal('field_options'))
export const IncludeCustomfieldsFieldConfigurationParamsSchema = resolver(v.literal('fields'))
export const FieldIdParamsSchema = resolver(v.string())
export const FieldOptionIdParamsSchema = resolver(v.string())
export const FieldConfigurationIdParamsSchema = resolver(v.string())
export const IncludeRulesetMigratedMetadataParamsSchema = resolver(v.literal('migrated_metadata'))
export const ActiveStandardParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ResourceIdStandardParamsSchema = resolver(v.string())
export const ResourceTypeStandardParamsSchema = resolver(v.literal('technical_services'))
export const ResourceIdsStandardParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const IdStandardParamsSchema = resolver(v.string())
export const QueryResourceTypeStandardParamsSchema = resolver(v.literal('technical_service'))
export const OffsetAfterParamsSchema = resolver(v.string())
export const OffsetBeforeParamsSchema = resolver(v.string())
export const StatusPageIdParamsSchema = resolver(v.string())
export const StatusPageTypeParamsSchema = resolver(
  v.picklist(['public', 'private', 'audience_specific']),
)
export const StatusPageImpactIdParamsSchema = resolver(v.string())
export const StatusPageImpactPostTypeParamsSchema = resolver(
  v.picklist(['incident', 'maintenance']),
)
export const StatusPagePostUpdateIdParamsSchema = resolver(v.string())
export const StatusPagePostUpdateReviewedStatusParamsSchema = resolver(
  v.picklist(['approved', 'not_reviewed']),
)
export const StatusPagePostIdParamsSchema = resolver(v.string())
export const StatusPagePostTypeParamsSchema = resolver(v.picklist(['incident', 'maintenance']))
export const StatusPagePostReviewedStatusParamsSchema = resolver(
  v.picklist(['approved', 'not_reviewed']),
)
export const StatusPagePostStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const StatusPagePostIncludeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('status_page_post_update')),
  ),
)
export const StatusPageServiceIdParamsSchema = resolver(v.string())
export const StatusPageSeverityIdParamsSchema = resolver(v.string())
export const StatusPageSeverityPostTypeParamsSchema = resolver(
  v.picklist(['incident', 'maintenance']),
)
export const StatusPageStatusIdParamsSchema = resolver(v.string())
export const StatusPageStatusPostTypeParamsSchema = resolver(
  v.picklist(['incident', 'maintenance']),
)
export const StatusPageSubscriptionIdParamsSchema = resolver(v.string())
export const StatusPageSubscriptionStatusParamsSchema = resolver(
  v.picklist(['active', 'pending', 'suspended']),
)
export const StatusPageSubscriptionChannelParamsSchema = resolver(
  v.picklist(['webhook', 'email', 'slack']),
)
export const ApplicationParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.pipe(v.string(), v.metadata({ examples: ['incident_workflows'] }))),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const WorkflowIntegrationsIntegrationIdParamsSchema = resolver(v.string())
export const NameParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] })),
)
export const SreMemoriesServiceIdParamsSchema = resolver(v.string())
export const SreMemoriesIncidentIdParamsSchema = resolver(v.string())
export const SreMemoriesTypeParamsSchema = resolver(
  v.picklist(['runbook', 'service_profile', 'incident_playbook']),
)
export const SreMemoriesLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(100),
  ),
)
export const ScheduleV3IdParamsSchema = resolver(v.string())
export const ScheduleV3RotationIdParamsSchema = resolver(v.string())
export const ScheduleV3EventIdParamsSchema = resolver(v.string())
export const ScheduleV3CustomShiftIdParamsSchema = resolver(v.string())
export const ScheduleV3OverrideIdParamsSchema = resolver(v.string())
export const ScheduleV3SinceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const ScheduleV3UntilParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const ScheduleV3TimeZoneParamsSchema = resolver(v.string())
export const ScheduleV3OverflowParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ScheduleV3IncludeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['final_schedule', 'users'])),
  ),
)
export const ScheduleV3LimitRotationsEventsParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const ScheduleV3LimitSchedulesParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      '25',
    ),
    v.metadata({ default: 25 }),
  ),
)
export const ScheduleV3UserIdParamsSchema = resolver(v.string())
export const ScheduleV3OffsetParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const ScheduleV3SinceRequiredParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const ScheduleV3UntilRequiredParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const RecommendationActionsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['suppress', 'severity', 'priority'])),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const RecommendationLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      '25',
    ),
    v.metadata({ default: 25 }),
  ),
)
export const RecommendationServiceIdQueryParamsSchema = resolver(v.string())
export const RecommendationServiceIdsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const RecommendationIdParamsSchema = resolver(v.string())
export const RecommendationRuleIdParamsSchema = resolver(v.string())
export const EventEnrichmentIdParamsSchema = resolver(v.string())
export const EnrichmentAssociationTypeParamsSchema = resolver(
  v.picklist(['service', 'event_orchestration']),
)
export const EnrichmentIncludeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('privileges')),
  ),
)
export const EnrichmentSchemaIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const EnrichmentRecordIdParamsSchema = resolver(v.string())
export const EnrichmentCsvFilenameParamsSchema = resolver(v.string())
export const EnrichmentRecordsLimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      '100',
    ),
    v.metadata({ default: 100 }),
  ),
)
export const EnrichmentRecordsCursorParamsSchema = resolver(v.string())
export const ServicenowIntegrationIdParamsSchema = resolver(v.string())
export const ServicenowTableIdParamsSchema = resolver(v.string())
export const ServicenowCredentialsIdParamsSchema = resolver(v.string())
export const ScribeTranscriptFormatParamsSchema = resolver(
  v.optional(v.picklist(['enhanced', 'raw']), 'enhanced'),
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
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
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
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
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
        v.union([
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
          ),
        ]),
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
        v.union([
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          v.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
          ),
        ]),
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
        v.pipe(
          v.object({
            id: v.optional(
              v.pipe(
                v.string(),
                v.description('The ID of the connection'),
                v.metadata({ readOnly: true }),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('The type of the connection'),
                v.metadata({ readOnly: true }),
              ),
            ),
            integration_id: v.optional(
              v.pipe(
                v.string(),
                v.description('The integration ID that this connection is associated with'),
                v.metadata({ readOnly: true }),
              ),
            ),
            name: v.pipe(v.string(), v.description('The name given to the connection')),
            service_url: v.optional(
              v.pipe(
                v.string(),
                v.description('The URL of the service that this connection is associated with'),
              ),
            ),
            external_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ID of the external system that this connection is used to connect to',
                ),
              ),
            ),
            external_id_label: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The label of the external system that this connection is used to connect to',
                ),
              ),
            ),
            scopes: v.optional(
              v.array(
                v.pipe(v.string(), v.description('The scopes that this connection has access to')),
              ),
            ),
            is_default: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not this connection is the default connection for this integration',
                ),
              ),
            ),
            health: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    is_healthy: v.pipe(
                      v.boolean(),
                      v.description('Whether or not the connection is healthy'),
                      v.metadata({ readOnly: true }),
                    ),
                    health_message: v.pipe(
                      v.string(),
                      v.description('A message describing the health of the connection'),
                      v.metadata({ readOnly: true }),
                    ),
                    last_checked_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The timestamp of the last health check'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            configuration: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
                ),
              ),
            ),
            secrets: v.pipe(
              v.object({}),
              v.description(
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
              ),
            ),
            teams: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      team_id: v.pipe(v.string(), v.description('The ID of the team')),
                      type: v.literal('team_reference'),
                    }),
                  ),
                ),
                v.description(
                  'The teams whose managers are allowed to use or edit this connection',
                ),
              ),
            ),
            apps: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      app_id: v.pipe(v.string(), v.description('The ID of the app')),
                      type: v.literal('pd_app_reference'),
                    }),
                  ),
                ),
                v.description('The app IDs for this connection'),
              ),
            ),
          }),
          v.description('Create a new connection for a Workflow Integration'),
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
        v.pipe(
          v.object({
            id: v.optional(
              v.pipe(
                v.string(),
                v.description('The ID of the connection'),
                v.metadata({ readOnly: true }),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description('The type of the connection'),
                v.metadata({ readOnly: true }),
              ),
            ),
            integration_id: v.optional(
              v.pipe(
                v.string(),
                v.description('The integration ID that this connection is associated with'),
                v.metadata({ readOnly: true }),
              ),
            ),
            name: v.pipe(v.string(), v.description('The name given to the connection')),
            service_url: v.optional(
              v.pipe(
                v.string(),
                v.description('The URL of the service that this connection is associated with'),
              ),
            ),
            external_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ID of the external system that this connection is used to connect to',
                ),
              ),
            ),
            external_id_label: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The label of the external system that this connection is used to connect to',
                ),
              ),
            ),
            scopes: v.optional(
              v.array(
                v.pipe(v.string(), v.description('The scopes that this connection has access to')),
              ),
            ),
            is_default: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not this connection is the default connection for this integration',
                ),
              ),
            ),
            health: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    is_healthy: v.pipe(
                      v.boolean(),
                      v.description('Whether or not the connection is healthy'),
                      v.metadata({ readOnly: true }),
                    ),
                    health_message: v.pipe(
                      v.string(),
                      v.description('A message describing the health of the connection'),
                      v.metadata({ readOnly: true }),
                    ),
                    last_checked_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The timestamp of the last health check'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.metadata({ readOnly: true }),
              ),
            ),
            configuration: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
                ),
              ),
            ),
            secrets: v.pipe(
              v.object({}),
              v.description(
                "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
              ),
            ),
            teams: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      team_id: v.pipe(v.string(), v.description('The ID of the team')),
                      type: v.literal('team_reference'),
                    }),
                  ),
                ),
                v.description(
                  'The teams whose managers are allowed to use or edit this connection',
                ),
              ),
            ),
            apps: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      app_id: v.pipe(v.string(), v.description('The ID of the app')),
                      type: v.literal('pd_app_reference'),
                    }),
                  ),
                ),
                v.description('The app IDs for this connection'),
              ),
            ),
          }),
          v.description('Update a connection for a Workflow Integration'),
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
      schema: resolver(RecommendedRuleDecisionSchema),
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
      schema: resolver(v.object({ event_enrichment: EventEnrichmentSchema })),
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
      schema: resolver(v.object({ event_enrichment: EventEnrichmentSchema })),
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
        v.partial(v.object({ default: v.nullable(EventEnrichmentReferenceSchema) })),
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
      schema: resolver(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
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
      schema: resolver(v.object({ associations: v.array(EventEnrichmentAssociationSchema) })),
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
      schema: resolver(v.object({ associations: v.array(EventEnrichmentAssociationSchema) })),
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
        v.object({
          integration_type: v.optional(
            v.pipe(
              v.literal('CSV'),
              v.description(
                'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
              ),
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Display name of the enrichment schema.'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description('Description of this set of enrichment data.'),
            ),
          ),
          fields: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'The name of the field. Must be unique within the schema (case-insensitive).',
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['query', 'enriched']),
                    v.description(
                      'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                    ),
                  ),
                }),
              ),
              v.minLength(2),
              v.maxLength(25),
            ),
            v.description(
              'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
            ),
          ),
        }),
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
        v.object({
          file: v.pipe(
            v.file(),
            v.description(
              'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
            ),
          ),
        }),
      ),
    },
    'text/csv': {
      schema: resolver(
        v.pipe(
          v.string(),
          v.description(
            'The raw CSV content (max 10 MB). Provide the filename via the `filename` query parameter.',
          ),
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
        v.object({
          schema: v.partial(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Display name of the enrichment schema.'),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(2048)),
                v.description('Description of this set of enrichment data.'),
              ),
            }),
          ),
        }),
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
        v.object({ file: v.pipe(v.file(), v.description('The CSV file to upload (max 10 MB).')) }),
      ),
    },
    'text/csv': {
      schema: resolver(
        v.pipe(
          v.string(),
          v.description(
            'The raw CSV content (max 10 MB). Optionally provide the filename via the `filename` query parameter.',
          ),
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
        v.object({
          schema_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The ID of the enrichment schema to query.'),
          ),
          query: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  field: v.pipe(v.string(), v.description('The query field name.')),
                  value: v.pipe(v.string(), v.description('The value to match for this field.')),
                }),
              ),
              v.minLength(1),
              v.maxLength(3),
            ),
            v.description(
              'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
            ),
          ),
        }),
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
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the integration.'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(500)),
              v.description('An optional description of the integration.'),
            ),
          ),
          cmdb_tables: v.pipe(
            v.pipe(v.array(ServiceNowTableInputSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
            ),
          ),
        }),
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
      schema: resolver(v.object({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(v.object({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(v.object({ credentials: ServiceNowCredentialsInputSchema })),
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
      schema: resolver(v.object({ credentials: ServiceNowCredentialsSchema })),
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
      schema: resolver(V3ErrorResponseSchema),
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
        v.pipe(
          v.partial(
            v.object({
              error: v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
                    message: v.pipe(
                      v.string(),
                      v.description('Error message string'),
                      v.metadata({ readOnly: true }),
                    ),
                    errors: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Human-readable error details'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
                v.metadata({ examples: [{ message: 'Not Found', code: 2100 }] }),
              ),
            }),
          ),
          v.description('Generic error response from the PagerDuty API'),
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
        v.partial(
          v.object({
            cache_variables: v.array(
              v.union([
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
        v.partial(
          v.object({
            cache_variable: v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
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
        v.union([
          v.object({
            cache_variable_data: v.pipe(
              v.string(),
              v.description(
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              ),
              v.metadata({ examples: ['Hello World!'] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time the cache variable data was last updated.'),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
          v.object({
            cache_variable_data: v.pipe(
              v.number(),
              v.description(
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              ),
              v.metadata({ examples: [45.678] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time the cache variable data was last updated.'),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
          v.object({
            cache_variable_data: v.pipe(
              v.boolean(),
              v.description(
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              ),
              v.metadata({ examples: [true] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date/time the cache variable data was last updated.'),
                v.metadata({ readOnly: true }),
              ),
            ),
          }),
        ]),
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
        v.partial(
          v.object({
            cache_variable: v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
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
        v.partial(
          v.object({
            cache_variable: v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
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
      schema: resolver(OrchestrationRouterSchema),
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
      schema: resolver(ServiceOrchestrationSchema),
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
        v.partial(
          v.object({
            active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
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
      schema: resolver(OrchestrationUnroutedSchema),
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
        v.partial(
          v.object({
            recommended_rules: v.array(RecommendedRuleSchema),
            next_cursor: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Cursor to retrieve the next page of results. Null if there are no more results.',
              ),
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
      schema: resolver(v.partial(v.object({ status: v.literal('ok') }))),
      examples: { response: { summary: 'Response Example', value: { status: 'ok' } } },
    },
  },
}
export const EventEnrichmentListResponseResponse = {
  description: 'A list of Event Enrichments for the account.',
  content: {
    'application/json': {
      schema: resolver(EventEnrichmentsSchema),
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
      schema: resolver(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
      schema: resolver(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
      schema: resolver(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
      schema: resolver(EventEnrichmentDefaultSchema),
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
      schema: resolver(EventEnrichmentDefaultSchema),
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
        v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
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
        v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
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
        v.partial(
          v.object({
            associations: v.array(EventEnrichmentAssociationSchema),
            limit: v.pipe(v.number(), v.integer()),
            offset: v.pipe(v.number(), v.integer()),
            more: v.boolean(),
            total: v.nullable(v.pipe(v.number(), v.integer())),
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
      schema: resolver(v.partial(v.object({ status: v.literal('created') }))),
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
        v.partial(
          v.object({
            associations: v.array(
              v.partial(
                v.object({
                  status: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The HTTP status code for this individual association attempt.'),
                  ),
                  errors: v.pipe(
                    v.array(v.string()),
                    v.description('Error messages for this association attempt, if any.'),
                  ),
                  association: v.partial(
                    v.object({
                      type: v.picklist(['service_reference', 'event_orchestration_reference']),
                      id: v.string(),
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
      schema: resolver(v.partial(v.object({ status: v.literal('ok') }))),
      examples: { response: { summary: 'Example Response', value: { status: 'ok' } } },
    },
  },
}
export const EnrichmentSchemaPostResponseResponse = {
  description: 'The enrichment schema was created successfully.',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              v.pipe(v.any(), v.description('Attaches SME and Runbook URLs to Incident')),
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
      schema: resolver(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              v.pipe(v.any(), v.description('Auto generated schema from CSV upload')),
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
      schema: resolver(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              v.pipe(v.any(), v.description('Attaches SME and Runbook URLs to Incident')),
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
        v.partial(
          v.object({
            schemas: v.pipe(
              v.array(EnrichmentSchemaSchema),
              v.description('The list of enrichment schemas.'),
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
      schema: resolver(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              v.pipe(v.any(), v.description('Attaches SME and Runbook URLs to incidents')),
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
      schema: resolver(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              v.pipe(v.any(), v.description('Attaches SME and Runbook URLs to Incident')),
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
        v.partial(
          v.object({
            upload_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier for the CSV upload operation.'),
            ),
            schema_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The schema the CSV data is being uploaded to.'),
            ),
            filename: v.pipe(
              v.nullable(v.string()),
              v.description('Original filename of the uploaded CSV file.'),
            ),
            size_bytes: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Size of the uploaded file in bytes.'),
            ),
            status: v.pipe(v.string(), v.description('Status of the upload operation.')),
            accepted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when the upload was accepted.'),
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
        v.partial(
          v.object({
            schema_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The schema the records belong to.'),
            ),
            records: v.pipe(
              v.array(EnrichmentRecordSchema),
              v.description('The page of enrichment records.'),
            ),
            next_cursor: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Cursor for fetching the next page, or `null` if there are no more pages.',
              ),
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
      schema: resolver(v.partial(v.object({ record: EnrichmentRecordSchema }))),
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
        v.partial(
          v.object({
            records: v.pipe(
              v.array(EnrichmentRecordSchema),
              v.description('The enrichment records matching the query.'),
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
      schema: resolver(v.partial(v.object({ integration: ServiceNowIntegrationSchema }))),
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
      schema: resolver(v.partial(v.object({ integration: ServiceNowIntegrationSchema }))),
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
        v.partial(
          v.object({
            integrations: v.pipe(
              v.array(ServiceNowIntegrationSchema),
              v.description('The list of ServiceNow enrichment integrations.'),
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
      schema: resolver(v.partial(v.object({ cmdb_table: ServiceNowTableSchema }))),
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
      schema: resolver(v.partial(v.object({ cmdb_table: ServiceNowTableSchema }))),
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
        v.partial(
          v.object({
            status: v.pipe(v.string(), v.description('The outcome of the enable operation.')),
            message: v.pipe(
              v.string(),
              v.description('A human-readable message describing the result.'),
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
        v.partial(
          v.object({
            enrichment_data: v.pipe(
              v.array(v.record(v.string(), v.string())),
              v.description(
                'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
              ),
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
      schema: resolver(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
      schema: resolver(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
      schema: resolver(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
