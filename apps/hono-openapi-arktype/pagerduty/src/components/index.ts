import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ServiceNowFieldMappingSchema = type({
  servicenow_field: type('string').describe(
    'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  ),
  event_field: type('string').describe('The event field that the ServiceNow value is mapped to.'),
  'type?': type("'query' | 'enriched' | 'discriminator'").describe(
    "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
  ),
}).configure({ ref: 'ServiceNowFieldMapping' })

export type ServiceNowFieldMapping = typeof ServiceNowFieldMappingSchema.infer

export const ServiceNowTableSchema = type({
  'id?': type('string').describe(
    'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
  ),
  'display_name?': type('string').describe(
    'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
  ),
  'ci_table_name?': type('string').describe(
    'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
  ),
  'query_filter?': type('string | null').describe(
    'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
  ),
  'field_mappings?': type(ServiceNowFieldMappingSchema)
    .array()
    .describe(
      'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
    ),
  'status?': type("'disabled' | 'syncing' | 'active' | 'error'").describe(
    'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the table configuration was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the table configuration was last updated.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
    ),
}).configure({ ref: 'ServiceNowTable' })

export type ServiceNowTable = typeof ServiceNowTableSchema.infer

export const ServiceNowCredentialsSchema = type({
  'id?': type('string').describe(
    'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
  ),
  'instance_endpoint?': type('string').describe(
    'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
  ),
  'user?': type('string').describe(
    'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
  ),
  'password?': type('string').describe(
    'The ServiceNow password. Only accepted in requests and never returned in responses.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the credentials were created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the credentials were last updated.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date/time the credentials were deleted, or `null` if they have not been deleted.',
    ),
}).configure({ ref: 'ServiceNowCredentials' })

export type ServiceNowCredentials = typeof ServiceNowCredentialsSchema.infer

export const ServiceNowIntegrationSchema = type({
  'id?': type('string').describe(
    'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
  ),
  'name?': type('string').describe('The name of the integration.'),
  'description?': type('string | null').describe('An optional description of the integration.'),
  'cmdb_tables?': type(ServiceNowTableSchema)
    .array()
    .describe(
      'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
    ),
  'credentials?': type(ServiceNowCredentialsSchema)
    .or('null')
    .describe(
      'The ServiceNow credentials associated with the account, or `null` if no credentials have been configured. Credentials are managed through the credentials endpoints, not through this object.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the integration was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the integration was last updated.'),
}).configure({ ref: 'ServiceNowIntegration' })

export type ServiceNowIntegration = typeof ServiceNowIntegrationSchema.infer

export const ServiceNowFieldMappingInputSchema = type({
  servicenow_field: type('string').describe(
    'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  ),
  event_field: type('string').describe('The event field that the ServiceNow value is mapped to.'),
  'type?': type("'query'").describe(
    'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
  ),
}).configure({ ref: 'ServiceNowFieldMappingInput' })

export type ServiceNowFieldMappingInput = typeof ServiceNowFieldMappingInputSchema.infer

export const ServiceNowTableInputSchema = type({
  display_name: type('string').describe(
    'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
  ),
  ci_table_name: type('string').describe(
    'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
  ),
  'query_filter?': type('string | null').describe(
    'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
  ),
  field_mappings: type(type(ServiceNowFieldMappingInputSchema).array())
    .and(type('2 <= unknown[] <= 20'))
    .describe(
      'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
    ),
}).configure({ ref: 'ServiceNowTableInput' })

export type ServiceNowTableInput = typeof ServiceNowTableInputSchema.infer

export const ServiceNowCredentialsInputSchema = type({
  instance_endpoint: type('string').describe(
    'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
  ),
  user: type('string').describe(
    'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
  ),
  password: type('string').describe(
    'The ServiceNow password. Only accepted in requests and never returned in responses.',
  ),
}).configure({ ref: 'ServiceNowCredentialsInput' })

export type ServiceNowCredentialsInput = typeof ServiceNowCredentialsInputSchema.infer

export const EnrichmentFieldSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The name of the field. Unique within the schema (case-insensitive).'),
  type: type("'query' | 'enriched' | 'discriminator'").describe(
    'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
  ),
}).configure({ ref: 'EnrichmentField' })

export type EnrichmentField = typeof EnrichmentFieldSchema.infer

export const EnrichmentSchemaSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for the enrichment schema.'),
  'type?': type('string').describe('The type of the resource.'),
  'integration_type?': type("'CSV' | 'SERVICENOW'").describe(
    'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Display name of the enrichment schema.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
  )
    .or('null')
    .describe('Description of this set of enrichment data.'),
  'fields?': type(type(EnrichmentFieldSchema).array())
    .and(type('2 <= unknown[] <= 25'))
    .describe(
      'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the schema was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the schema was last updated.'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the schema was deleted, or `null` if it has not been deleted.'),
}).configure({ ref: 'EnrichmentSchema' })

export type EnrichmentSchema = typeof EnrichmentSchemaSchema.infer

export const EnrichmentRecordSchema = type({
  'record_id?': type('string').describe('Unique identifier for this enrichment record.'),
  'type?': type('string').describe('The type of the resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the record was created.'),
  'enrichment_data?': type({ '[string]': 'string' }).describe(
    'The enrichment data for this record, as key-value pairs keyed by field name.',
  ),
}).configure({ ref: 'EnrichmentRecord' })

export type EnrichmentRecord = typeof EnrichmentRecordSchema.infer

export const ReferenceSchema = type('unknown')
  .and(type({ type: 'unknown', id: 'unknown' }))
  .configure({ ref: 'Reference' })

export type Reference = typeof ReferenceSchema.infer

export const ContactMethodReferenceSchema = type(ReferenceSchema)
  .and(
    type({
      'type?':
        "'email_contact_method_reference' | 'phone_contact_method_reference' | 'push_notification_contact_method_reference' | 'sms_contact_method_reference' | 'whatsapp_contact_method_reference'",
    }),
  )
  .configure({ ref: 'ContactMethodReference' })

export type ContactMethodReference = typeof ContactMethodReferenceSchema.infer

export const StatusUpdateNotificationRuleSchema = type({
  contact_method: ContactMethodReferenceSchema,
})
  .describe('A rule for contacting the user for Incident Status Updates.')
  .configure({ ref: 'StatusUpdateNotificationRule' })

export type StatusUpdateNotificationRule = typeof StatusUpdateNotificationRuleSchema.infer

export const AnalyticsModelSchema = type({
  'filters?': type({
    'created_at_start?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
    ),
    'created_at_end?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
    ),
    'urgency?': type("'high' | 'low'").describe(
      'Any incidents whose urgency does not match the provided string will be omitted from the results.',
    ),
    'major?': type('boolean').describe(
      'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
    ),
    'min_ackowledgements?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
    ),
    'min_timeout_escalations?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
    ),
    'min_manual_escalations?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
    ),
    'team_ids?': type('string[]').describe(
      'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
    ),
    'service_ids?': type('string[]').describe(
      'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
    ),
    'escalation_policy_ids?': type('string[]').describe(
      'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
    ),
    'priority_ids?': type('string[]').describe(
      'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
    'priority_names?': type('string[]').describe(
      'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
    'pd_advance_used?': type('boolean').describe(
      'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
    ),
  }).describe(
    'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
  ),
  'time_zone?': type('string').describe(
    'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  'order?': type("'asc' | 'desc'").describe(
    'The order in which the results were sorted; asc for ascending, desc for descending.',
  ),
  'order_by?': type('string').describe('The column that was used for ordering the results.'),
  'aggregate_unit?': type("'day' | 'week' | 'month' | null").describe(
    'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
  ),
}).configure({ ref: 'AnalyticsModel' })

export type AnalyticsModel = typeof AnalyticsModelSchema.infer

export const AnalyticsIncidentMetricsSchema = type({
  'mean_assignment_count?': type('number.integer').describe(
    'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
  ),
  'mean_engaged_seconds?': type('number.integer').describe(
    'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
  ),
  'mean_engaged_user_count?': type('number.integer').describe(
    'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
  ),
  'mean_seconds_to_engage?': type('number.integer').describe(
    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
  ),
  'mean_seconds_to_first_ack?': type('number.integer').describe(
    'Mean time between the start of an incident, and the first responder to acknowledge.',
  ),
  'mean_seconds_to_mobilize?': type('number.integer').describe(
    'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
  ),
  'mean_seconds_to_resolve?': type('number.integer').describe(
    'Mean time from when an incident was triggered until it was resolved.',
  ),
  'mean_user_defined_engaged_seconds?': type('number.integer').describe(
    'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
  ),
  'range_start?': type('string').describe(
    'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
  ),
  'service_id?': type('string').describe(
    'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
  ),
  'service_name?': type('string').describe(
    'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
  ),
  'team_id?': type('string').describe(
    'ID of the team to which the incident was assigned. Not included when aggregating by all.',
  ),
  'team_name?': type('string').describe(
    'Name of the team to which the incident was assigned. Not included when aggregating by all.',
  ),
  'total_business_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
  ),
  'total_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
  ),
  'total_escalation_count?': type('number.integer').describe(
    'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
  ),
  'total_incident_count?': type('number.integer').describe(
    'The total number of incidents that were created.',
  ),
  'total_incidents_acknowledged?': type('number.integer').describe(
    'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
  ),
  'total_incidents_auto_resolved?': type('unknown').describe(
    'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
  ),
  'total_incidents_manual_escalated?': type('number.integer').describe(
    'The total count of incidents that were manually escalated.',
  ),
  'total_incidents_reassigned?': type('number.integer').describe(
    'The total count of incidents that were reassigned.',
  ),
  'total_incidents_timeout_escalated?': type('number.integer').describe(
    'The total count of incidents that were escalated due to timeouts.',
  ),
  'total_interruptions?': type('number.integer').describe('Total number of unique interruptions.'),
  'total_notifications?': type('number.integer').describe(
    'The total count of incident notifications sent via email, SMS, phone call and push.',
  ),
  'total_off_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
  ),
  'total_sleep_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
  ),
  'total_snoozed_seconds?': type('number.integer').describe(
    'Total number of seconds incidents were snoozed.',
  ),
  'total_user_defined_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
  ),
  'up_time_pct?': type('number').describe(
    'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
  ),
}).configure({ ref: 'AnalyticsIncidentMetrics' })

export type AnalyticsIncidentMetrics = typeof AnalyticsIncidentMetricsSchema.infer

export const AnalyticsIncidentMetricsEscalationPolicySchema = type({
  'distinct_responder_count?': type('number.integer').describe(
    'Distinct count of responders who engaged in incidents on the escalation policy',
  ),
  'escalation_policy_id?': type('string').describe(
    'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
  ),
  'escalation_policy_name?': type('string').describe(
    'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
  ),
  'mean_assignment_count?': type('number.integer').describe(
    'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
  ),
  'mean_engaged_seconds?': type('number.integer').describe(
    'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
  ),
  'mean_engaged_user_count?': type('number.integer').describe(
    'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
  ),
  'mean_seconds_to_engage?': type('number.integer').describe(
    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
  ),
  'mean_seconds_to_first_ack?': type('number.integer').describe(
    'Mean time between the start of an incident, and the first responder to acknowledge.',
  ),
  'mean_seconds_to_mobilize?': type('number.integer').describe(
    'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
  ),
  'mean_seconds_to_resolve?': type('number.integer').describe(
    'Mean time from when an incident was triggered until it was resolved.',
  ),
  'mean_user_defined_engaged_seconds?': type('number.integer').describe(
    'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
  ),
  'range_start?': type('string').describe(
    'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
  ),
  'team_id?': type('string').describe(
    'ID of the team the incident was assigned to. Not included when aggregating by all.',
  ),
  'team_name?': type('string').describe(
    'Name of the team the incident was assigned to. Not included when aggregating by all.',
  ),
  'total_business_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
  ),
  'total_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
  ),
  'total_escalation_count?': type('number.integer').describe(
    'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
  ),
  'total_incident_count?': type('number.integer').describe(
    'The total number of incidents that were created.',
  ),
  'total_incidents_acknowledged?': type('number.integer').describe(
    'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
  ),
  'total_incidents_auto_resolved?': type('unknown').describe(
    'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
  ),
  'total_incidents_manual_escalated?': type('number.integer').describe(
    'The total count of incidents that were manually escalated.',
  ),
  'total_incidents_reassigned?': type('number.integer').describe(
    'The total count of incidents that were reassigned.',
  ),
  'total_incidents_timeout_escalated?': type('number.integer').describe(
    'The total count of incidents that were escalated due to timeouts.',
  ),
  'total_interruptions?': type('number.integer').describe('Total number of unique interruptions.'),
  'total_notifications?': type('number.integer').describe(
    'The total count of incident notifications sent via email, SMS, phone call and push.',
  ),
  'total_off_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
  ),
  'total_sleep_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
  ),
  'total_snoozed_seconds?': type('number.integer').describe(
    'Total number of seconds incidents were snoozed.',
  ),
  'total_user_defined_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
  ),
  'up_time_pct?': type('number').describe(
    'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
  ),
}).configure({ ref: 'AnalyticsIncidentMetricsEscalationPolicy' })

export type AnalyticsIncidentMetricsEscalationPolicy =
  typeof AnalyticsIncidentMetricsEscalationPolicySchema.infer

export const AnalyticsPdAdvanceUsageFilterSchema = type({
  'filters?': type({
    'created_at_start?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
    ),
    'created_at_end?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
    ),
    'incident_created_at_start?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
    ),
    'incident_created_at_end?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
    ),
    'urgency?': type("'high' | 'low'").describe(
      'Any incidents whose urgency does not match the provided string will be omitted from the results.',
    ),
    'major?': type('boolean').describe(
      'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
    ),
    'min_ackowledgements?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
    ),
    'min_timeout_escalations?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
    ),
    'min_manual_escalations?': type('number.integer').describe(
      'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
    ),
    'team_ids?': type('string[]').describe(
      'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
    ),
    'service_ids?': type('string[]').describe(
      'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
    ),
    'escalation_policy_ids?': type('string[]').describe(
      'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
    ),
    'priority_ids?': type('string[]').describe(
      'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
    'priority_names?': type('string[]').describe(
      'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
  }).describe(
    'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
  ),
  'time_zone?': type('string').describe(
    'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
}).configure({ ref: 'AnalyticsPdAdvanceUsageFilter' })

export type AnalyticsPdAdvanceUsageFilter = typeof AnalyticsPdAdvanceUsageFilterSchema.infer

export const AnalyticsResponderFilterSchema = type({
  'filters?': type({
    'date_range_start?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
    ),
    'date_range_end?': type('string').describe(
      'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
    ),
    'urgency?': type("'high' | 'low'").describe(
      'Any incidents whose urgency does not match the provided string will be omitted from the results.',
    ),
    'team_ids?': type('string[]').describe(
      'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
    ),
    'responder_ids?': type('string[]').describe(
      'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
    ),
    'priority_ids?': type('string[]').describe(
      'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
    'priority_names?': type('string[]').describe(
      'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
    ),
  }).describe(
    'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
  ),
  'time_zone?': type('string').describe('The time zone to use for the results and grouping.'),
  'order?': type("'asc' | 'desc'").describe(
    'The order in which the results were sorted; asc for ascending, desc for descending.',
  ),
  'order_by?': type('string').describe('The column that was used for ordering the results.'),
}).configure({ ref: 'AnalyticsResponderFilter' })

export type AnalyticsResponderFilter = typeof AnalyticsResponderFilterSchema.infer

export const AnalyticsResponderMetricsSchema = type({
  'mean_engaged_seconds?': type('number.integer').describe(
    'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
  ),
  'mean_time_to_acknowledge_seconds?': type('number.integer').describe(
    'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
  ),
  'responder_id?': type('number.integer').describe(
    'ID of the responder (user). Not included when aggregating by all responders.',
  ),
  'responder_name?': type('string').describe(
    'Name of the responder (user). Not included when aggregating by all responders.',
  ),
  'team_id?': type('string').describe(
    'ID of the team associated with the responder. Not included when aggregating by all responders.',
  ),
  'team_name?': type('string').describe(
    'Name of the team associated with the responder. Not included when aggregating by all responders.',
  ),
  'total_business_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
  ),
  'total_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
  ),
  'total_incident_count?': type('number.integer').describe(
    'The total number of incidents that were created.',
  ),
  'total_incidents_acknowledged?': type('number.integer').describe(
    'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
  ),
  'total_incidents_manual_escalated_from?': type('number.integer').describe(
    'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
  ),
  'total_incidents_manual_escalated_to?': type('number.integer').describe(
    'The total count of incidents the user was manually escalated to.',
  ),
  'total_incidents_reassigned_from?': type('number.integer').describe(
    "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
  ),
  'total_incidents_reassigned_to?': type('number.integer').describe(
    'The total count of incidents the user was reassigned to.',
  ),
  'total_incidents_timeout_escalated_from?': type('number.integer').describe(
    'The total count of the user’s assigned incidents that were escalated due to timeouts.',
  ),
  'total_incidents_timeout_escalated_to?': type('number.integer').describe(
    'The total count of incidents the user was escalated to due to timeouts.',
  ),
  'total_interruptions?': type('number.integer').describe('Total number of unique interruptions.'),
  'total_notifications?': type('number.integer').describe(
    'The total count of incident notifications sent via email, SMS, phone call and push.',
  ),
  'total_off_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
  ),
  'total_seconds_on_call?': type('number.integer').describe(
    'Total seconds the responder was on call.',
  ),
  'total_seconds_on_call_level_1?': type('number.integer').describe(
    'Total seconds the responder was on call at level 1 of their escalation policy.',
  ),
  'total_seconds_on_call_level_2_plus?': type('number.integer').describe(
    'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
  ),
  'total_sleep_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
  ),
}).configure({ ref: 'AnalyticsResponderMetrics' })

export type AnalyticsResponderMetrics = typeof AnalyticsResponderMetricsSchema.infer

export const AnalyticsRawIncidentSchema = type({
  'acknowledged_user_ids?': type('string[]').describe(
    'The IDs of the users who acknowledged the incident.',
  ),
  'acknowledged_user_names?': type('string[]').describe(
    'The names of the users who acknowledged the incident.',
  ),
  'acknowledgement_count?': type('number.integer').describe(
    'Total count of acknowledgements in the incident.',
  ),
  'active_user_count?': type('number.integer').describe(
    'Total number of responders who either acknowledged the incident or accepted a responder request.',
  ),
  'assigned_user_ids?': type('string[]').describe(
    'The IDs of the users who were assigned the incident.',
  ),
  'assigned_user_names?': type('string[]').describe(
    'The names of the users who were assigned the incident.',
  ),
  'assignment_count?': type('number.integer').describe(
    'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
  ),
  'auto_resolved?': type('boolean').describe(
    'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
  ),
  'business_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
  ),
  'created_at?': type('string').describe('Timestamp of when the incident was created.'),
  'updated_at?': type('string').describe(
    'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
  ),
  'description?': type('string').describe('The incident description'),
  'engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
  ),
  'engaged_user_count?': type('number.integer').describe(
    'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
  ),
  'escalation_count?': type('number.integer').describe(
    'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
  ),
  'escalation_policy_id?': type('string').describe(
    'ID of the escalation policy the incident was assigned to.',
  ),
  'escalation_policy_name?': type('string').describe(
    'Name of the escalation policy the incident was assigned to.',
  ),
  'id?': type('string').describe('Incident ID'),
  'incident_number?': type('number.integer').describe('The PagerDuty incident number.'),
  'incident_type_id?': type('string').describe('ID of the Incident Type.'),
  'incident_type_name?': type('string').describe('The name of the Incident Type.'),
  'joined_user_ids?': type('string[]').describe(
    'The IDs of the users who either acknowledged the incident or accepted a responder request.',
  ),
  'joined_user_names?': type('string[]').describe(
    'The names of the users who either acknowledged the incident or accepted a responder request.',
  ),
  'major?': type('boolean').describe(
    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
  ),
  'manual_escalation_count?': type('number.integer').describe(
    'Total count of manual escalations in the incident.',
  ),
  'off_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
  ),
  'priority_id?': type('string | null').describe("ID of the incident's priority level."),
  'priority_name?': type('string | null').describe('The user-provided short name of the priority.'),
  'priority_order?': type('number.integer | null').describe(
    'The numerical value used to sort priorities. Higher values are higher priority.',
  ),
  'reassignment_count?': type('number.integer').describe(
    'Total count of reassignments in the incident.',
  ),
  'resolved_at?': type('string').describe('Timestamp of when the incident was resolved.'),
  'resolved_by_user_id?': type('string').describe('ID of the user who resolved the incident.'),
  'resolved_by_user_name?': type('string').describe('Name of the user who resolved the incident.'),
  'seconds_to_engage?': type('number.integer').describe(
    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
  ),
  'seconds_to_first_ack?': type('number.integer').describe(
    'Time between the start of an incident, and the first responder to acknowledge.',
  ),
  'seconds_to_mobilize?': type('number.integer').describe(
    'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
  ),
  'seconds_to_resolve?': type('number.integer').describe(
    'Time from when an incident was triggered until it was resolved.',
  ),
  'service_id?': type('string').describe('ID of the service that the incident triggered on.'),
  'service_name?': type('string').describe('Name of the service that the incident triggered on.'),
  'sleep_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
  ),
  'snoozed_seconds?': type('number.integer').describe(
    'Total seconds the incident has been snoozed for.',
  ),
  'status?': type('string').describe(
    'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
  ),
  'team_id?': type('string | null').describe('ID of the team the incident was assigned to.'),
  'team_name?': type('string | null').describe('Name of the team the incident was assigned to.'),
  'timeout_escalation_count?': type('number.integer').describe(
    'Total count of timeout escalations in the incident.',
  ),
  'total_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions in the incident.',
  ),
  'total_notifications?': type('number.integer').describe(
    'Total number of notifications sent for the incident.',
  ),
  'urgency?': type('string').describe('Notification level'),
  'user_defined_effort_seconds?': type('number.integer | null').describe(
    'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
  ),
}).configure({ ref: 'AnalyticsRawIncident' })

export type AnalyticsRawIncident = typeof AnalyticsRawIncidentSchema.infer

export const AnalyticsRawIncidentResponsesSchema = type({
  'responder_name?': type('string').describe(
    'Name of the user associated with the Incident Response.',
  ),
  'responder_id?': type('string').describe('ID of the user associated with the Incident Response.'),
  'response_status?': type("'joined' | 'pending' | 'declined'").describe(
    "Status of the user's interaction with the Incident notification.",
  ),
  'responder_type?': type("'assigned' | 'reassigned' | 'escalated' | 'added_responder'").describe(
    'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
  ),
  'requested_at?': type('string').describe('Timestamp of when the user was requested.'),
  'responded_at?': type('string').describe('Timestamp of when the user responded to the request.'),
  'time_to_respond_seconds?': type('number.integer').describe(
    'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
  ),
}).configure({ ref: 'AnalyticsRawIncidentResponses' })

export type AnalyticsRawIncidentResponses = typeof AnalyticsRawIncidentResponsesSchema.infer

export const AnalyticsRawResponderIncidentsSchema = type({
  'incident_created_at?': type('string').describe('Timestamp of when the incident was created.'),
  'incident_description?': type('string').describe('The incident description.'),
  'incident_id?': type('string').describe('Incident ID'),
  'incident_number?': type('number.integer').describe('The PagerDuty incident number.'),
  'incident_priority_id?': type('string | null').describe("ID of the incident's priority level."),
  'incident_priority_name?': type('string | null').describe(
    'The user-provided short name of the priority.',
  ),
  'incident_priority_order?': type('number.integer | null').describe(
    'The numerical value used to sort priorities. Higher values are higher priority.',
  ),
  'incident_urgency?': type('string').describe('Notification level'),
  'mean_time_to_acknowledge_seconds?': type('number.integer').describe(
    'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
  ),
  'responder_id?': type('string').describe('ID of the responder.'),
  'responder_name?': type('string').describe('Name of the responder.'),
  'service_id?': type('string').describe('ID of the service that the incident triggered on.'),
  'service_name?': type('string').describe('Name of the service that the incident triggered on.'),
  'service_team_id?': type('string | null').describe(
    'ID of the team that owns the related service.',
  ),
  'service_team_name?': type('string | null').describe(
    'Name of the team that owns the related service.',
  ),
  'total_acknowledgements?': type('number.integer').describe(
    'Total acknowledgements from the responder on the incident.',
  ),
  'total_business_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
  ),
  'total_engaged_seconds?': type('number.integer').describe(
    'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
  ),
  'total_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions for the responder during the incident.',
  ),
  'total_manual_escalations_from?': type('number.integer').describe(
    'Total times the responder was manually escalated away from the incident.',
  ),
  'total_manual_escalations_to?': type('number.integer').describe(
    'Total times the responder was manually escalated to the incident.',
  ),
  'total_off_hour_interruptions?': type('string').describe(
    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
  ),
  'total_reassignments_from?': type('number.integer').describe(
    'Total times the responder was reassigned away from the incident.',
  ),
  'total_reassignments_to?': type('number.integer').describe(
    'Total times the responder was reassigned to the incident.',
  ),
  'total_sleep_hour_interruptions?': type('number.integer').describe(
    'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
  ),
  'total_timeout_escalations_from?': type('number.integer').describe(
    'Total times the responder was escalated away from the incident due to timeout.',
  ),
  'total_timeout_escalations_to?': type('number.integer').describe(
    'Total times the responder was escalated to the incident due to timeout.',
  ),
}).configure({ ref: 'AnalyticsRawResponderIncidents' })

export type AnalyticsRawResponderIncidents = typeof AnalyticsRawResponderIncidentsSchema.infer

export const AnalyticsRawUserSchema = type({
  'id?': type('string').describe('Obfuscated ID of the user.'),
  'user_name?': type('string').describe('Name of the user.'),
  'email?': type('string').describe('Email of the user.'),
  'account_id?': type('number.integer').describe('Account ID the user belongs to.'),
  'description?': type('string | null').describe('User description, if available.'),
  'time_zone?': type('string | null').describe("User's configured time zone."),
  'role?': type('string').describe("User's role in the account."),
  'team_id?': type('string | null').describe('ID of the team the user belongs to, if any.'),
  'team_name?': type('string | null').describe('Name of the team the user belongs to, if any.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the user was created.'),
  'last_sign_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("Timestamp of the user's last sign-in, if available."),
  'default_notification_channel_count?': type('number.integer').describe(
    'Number of notification channels configured for this user.',
  ),
  'escalation_policies_count?': type('number.integer').describe(
    'Number of escalation policies this user is part of.',
  ),
  'schedules_count?': type('number.integer').describe('Number of schedules this user is part of.'),
  'channel_types_configured?': type('string[]').describe(
    'List of notification channel types configured for this user.',
  ),
  'team_count?': type('number.integer').describe('Number of teams this user belongs to.'),
  'downloaded_mobile_app?': type('boolean').describe(
    'Whether the user has downloaded the mobile app.',
  ),
  'notification_methods?': type('boolean').describe(
    'Whether the user has notification methods configured.',
  ),
  'on_escalation_policy?': type('boolean').describe(
    'Whether the user is part of any escalation policy.',
  ),
  'on_schedule?': type('boolean').describe('Whether the user is part of any schedule.'),
  'signed_up?': type('boolean').describe(
    'Whether the user has signed up (based on last_sign_in_at not being null).',
  ),
}).configure({ ref: 'AnalyticsRawUser' })

export type AnalyticsRawUser = typeof AnalyticsRawUserSchema.infer

export const AnalyticsUserFilterConditionsSchema = type({
  'created_at_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the date range to search'),
  'created_at_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the date range to search'),
  'team_ids?': type('string[]').describe(
    'An array of team IDs. Only users belonging to these teams will be included in results.',
  ),
  'user_ids?': type('string[]').describe(
    'An array of user IDs. Only these users will be included in results.',
  ),
  'role_ids?': type('string[]').describe(
    'An array of role IDs. Only users with these roles will be included in results.',
  ),
}).configure({ ref: 'AnalyticsUserFilterConditions' })

export type AnalyticsUserFilterConditions = typeof AnalyticsUserFilterConditionsSchema.infer

export const AnalyticsUserFilterSchema = type({
  'filters?': AnalyticsUserFilterConditionsSchema,
  'time_zone?': type('string').describe(
    'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  'order?': type("'asc' | 'desc'").describe(
    'The order in which the results were sorted; asc for ascending, desc for descending.',
  ),
  'order_by?': type('string').describe('The column that was used for ordering the results.'),
  'aggregate_unit?': type("'day' | 'week' | 'month' | null").describe(
    'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
  ),
  'limit?': type('number.integer').describe(
    'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
  ),
  'starting_after?': type('string | null').describe(
    'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
  ),
  'ending_before?': type('string | null').describe(
    'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
  ),
}).configure({ ref: 'AnalyticsUserFilter' })

export type AnalyticsUserFilter = typeof AnalyticsUserFilterSchema.infer

export const AnalyticsUserMetricsSchema = type({
  'total_downloaded_mobile_app_count?': type('number.integer').describe(
    'The number of users who have downloaded the mobile app.',
  ),
  'total_downloaded_mobile_app_percentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percentage of users who have downloaded the mobile app.'),
  'total_on_escalation_policy_count?': type('number.integer').describe(
    'The number of users who are on at least one escalation policy.',
  ),
  'total_on_escalation_policy_percentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percentage of users who are on at least one escalation policy.'),
  'total_signed_up_count?': type('number.integer').describe(
    'The number of users who have signed up (completed onboarding).',
  ),
  'total_signed_up_percentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percentage of users who have signed up.'),
  'total_user_count?': type('number.integer').describe(
    'The total number of users in the account that match the filters.',
  ),
  'total_with_notification_methods_count?': type('number.integer').describe(
    'The number of users who have at least one notification method configured.',
  ),
  'total_with_notification_methods_percentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The percentage of users who have at least one notification method configured.'),
}).configure({ ref: 'AnalyticsUserMetrics' })

export type AnalyticsUserMetrics = typeof AnalyticsUserMetricsSchema.infer

export const UserReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'user_reference'" }))
  .configure({ ref: 'UserReference' })

export type UserReference = typeof UserReferenceSchema.infer

export const NotificationSchema = type({
  'id?': 'string',
  'type?': type(
    "'sms_notification' | 'email_notification' | 'phone_notification' | 'push_notification'",
  ).describe('The type of notification.'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the notification was sent'),
  'address?': type('string').describe(
    'The address where the notification was sent. This will be null for notification type `push_notification`.',
  ),
  'user?': UserReferenceSchema,
  'conferenceAddress?': type('string').describe('The address of the conference bridge'),
  'status?': 'string',
  '?': 'string',
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const ChannelSchema = type(
  type(
    type(
      type(
        type({
          'type?': type('string').describe('Will be `nagios`'),
          'summary?': type('string').describe('Same as `host`'),
          'host?': type('string').describe('Nagios host'),
          'service?': type('string').describe(
            'Nagios service that created the event, if applicable',
          ),
          'state?': type('string').describe('State that caused the event'),
          'details?': type({}).describe('Additional details of the incident'),
        }),
      ).or(
        type({
          'type?': type('string').describe('Will be `api`'),
          'summary?': type('string').describe('Same as `description`'),
          'service_key?': type('string').describe('API service key'),
          'description?': type('string').describe('Description of the event'),
          'incident_key?': type('string').describe('Incident deduping string'),
          'details?': type({}).describe('Additional details of the incident'),
        }),
      ),
    ).or(
      type({
        'type?': type('string').describe('Will be `email`'),
        'summary?': type('string').describe('Same as `subject`'),
        'to?': type('string').describe('To address of the email'),
        'from?': type('string').describe('From address of the email'),
        'subject?': type('string').describe('Subject of the email'),
        'body?': type('string').describe('Body of the email'),
        'body_content_type?': type('string').describe(
          'Content type of the email body. Will be `text/plain` or `text/html`',
        ),
        'raw_url?': type('string').describe('URL for raw text of email'),
        'html_url?': type('string').describe(
          'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
        ),
      }),
    ),
  ).or(
    type({
      'type?': type('string').describe('Will be `web_trigger`'),
      'summary?': type('string').describe('Same as `subject`'),
      'subject?': type('string').describe('Subject of the web trigger'),
      'details?': type('string').describe('Details about the web trigger'),
    }),
  ),
)
  .or(
    type({
      type: type('string').describe('Will be `website`'),
      'duration?': type('number.integer').describe(
        'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
      ),
    }),
  )
  .describe(
    'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
  )
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const AgentReferenceSchema = type(ReferenceSchema)
  .and(
    type({ 'type?': "'user_reference' | 'service_reference' | 'integration_reference'" }).describe(
      'The agent (user, service or integration) that created or modified the Incident Log Entry.',
    ),
  )
  .configure({ ref: 'AgentReference' })

export type AgentReference = typeof AgentReferenceSchema.infer

export const ContextSchema = type({
  type: type("'link' | 'image'").describe('The type of context being attached to the incident.'),
  'href?': type('string').describe("The link's target url"),
  'src?': type('string').describe("The image's source url"),
  'text?': type('string').describe('The alternate display for an image'),
}).configure({ ref: 'Context' })

export type Context = typeof ContextSchema.infer

export const ServiceReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'service_reference'" }))
  .configure({ ref: 'ServiceReference' })

export type ServiceReference = typeof ServiceReferenceSchema.infer

export const IncidentReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'incident_reference'" }))
  .configure({ ref: 'IncidentReference' })

export type IncidentReference = typeof IncidentReferenceSchema.infer

export const TeamReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'team_reference'" }))
  .configure({ ref: 'TeamReference' })

export type TeamReference = typeof TeamReferenceSchema.infer

export const LogEntrySchema = type('unknown')
  .and(
    type({
      'type?': type.enumerated(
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
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time at which the log entry was created.'),
      'channel?': ChannelSchema,
      'agent?': AgentReferenceSchema,
      'note?': type('string').describe(
        'Optional field containing a note, if one was included with the log entry.',
      ),
      'contexts?': type(ContextSchema)
        .array()
        .describe('Contexts to be included with the trigger such as links to graphs or images.'),
      'service?': ServiceReferenceSchema,
      'incident?': IncidentReferenceSchema,
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe('Will consist of references unless included'),
      'event_details?': type({
        'description?': type('string').describe('Additional details about the event.'),
      }),
      'changeset?': type('string[]').describe('String record of custom field updates'),
    }),
  )
  .configure({ ref: 'LogEntry' })

export type LogEntry = typeof LogEntrySchema.infer

export const FieldValueChangeLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'field_value_change_log_entry'" }))
  .configure({ ref: 'FieldValueChangeLogEntry' })

export type FieldValueChangeLogEntry = typeof FieldValueChangeLogEntrySchema.infer

export const CustomFieldValueChangeLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'custom_field_value_change_log_entry'" }))
  .configure({ ref: 'CustomFieldValueChangeLogEntry' })

export type CustomFieldValueChangeLogEntry = typeof CustomFieldValueChangeLogEntrySchema.infer

export const AuditRecordSchema = type({
  id: 'string',
  'self?': type('string | null').describe('Record URL.'),
  execution_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the action executed, in ISO8601 format and millisecond precision.'),
  'execution_context?': type(
    type({
      'request_id?': type('string | null').describe('Request Id'),
      'remote_address?': type('string | null').describe('remote address'),
    }),
  )
    .or('null')
    .describe('Action execution context'),
  'actors?': type(type(ReferenceSchema).array()).or('null'),
  method: type({
    'description?': 'string | null',
    'truncated_token?': type('string | null').describe(
      "Truncated token containing the last 4 chars of the token's actual value.",
    ),
    type: AuditMethodTypeSchemaParamsSchema,
  }).describe('The method information'),
  root_resource: ReferenceSchema,
  action: 'string',
  'details?': type(
    type({
      resource: ReferenceSchema,
      'fields?': type(
        type(
          type({
            name: type('string').describe('Name of the resource field'),
            'description?': type('string | null').describe(
              'Human readable description of the resource field',
            ),
            'value?': type('string | null').describe('new or updated value of the field'),
            'before_value?': type('string | null').describe(
              'previous or deleted value of the field',
            ),
          }).describe(
            "Information about the affected field.\nWhen available, field's before and after values are returned:\n  \n#### Resource creation\n- `value` MAY be returned\n\n#### Resource update\n- `value` MAY be returned\n- `before_value` MAY be returned\n\n#### Resource deletion\n- `before_value` MAY be returned\n",
          ),
        ).array(),
      )
        .or('null')
        .describe(
          'A set of fields that have been affected.\nThe fields that have not been affected MAY be returned.\n',
        ),
      'references?': type(
        type(
          type({
            name: type('string').describe('Name of the reference field'),
            'description?': type('string | null').describe(
              'Human readable description of the references field',
            ),
            'added?': type(type(ReferenceSchema).array()).or('null'),
            'removed?': type(type(ReferenceSchema).array()).or('null'),
          }),
        ).array(),
      )
        .or('null')
        .describe('A set of references that have been affected.'),
    }),
  )
    .or('null')
    .describe(
      'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
    ),
})
  .describe('An Audit Trail record')
  .configure({ ref: 'AuditRecord' })

export type AuditRecord = typeof AuditRecordSchema.infer

export const AuditMetadataSchema = type({ 'messages?': 'string[] | null' }).configure({
  ref: 'AuditMetadata',
})

export type AuditMetadata = typeof AuditMetadataSchema.infer

export const CursorPaginationSchema = type({
  limit: type('number.integer').describe(
    'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
  ),
  next_cursor: type('string | null').describe(
    'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
  ),
}).configure({ ref: 'CursorPagination' })

export type CursorPagination = typeof CursorPaginationSchema.infer

export const AuditRecordResponseSchemaSchema = type(
  type({
    records: type(AuditRecordSchema).array(),
    'response_metadata?': type(AuditMetadataSchema).or('null'),
  }),
)
  .and(CursorPaginationSchema)
  .configure({ ref: 'AuditRecordResponseSchema' })

export type AuditRecordResponseSchema = typeof AuditRecordResponseSchemaSchema.infer

export const AutoPauseNotificationsParametersSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates whether alerts should be automatically suspended when identified as transient',
  ),
  'timeout?': type('0 | 120 | 180 | 300 | 600 | 900').describe(
    'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
  ),
  'recommended_timeout?': type('120 | 180 | 300 | 600 | 900').describe(
    'The recommended timeout setting for this service based on prior alert patterns.',
  ),
})
  .describe(
    'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
  )
  .configure({ ref: 'AutoPauseNotificationsParameters' })

export type AutoPauseNotificationsParameters = typeof AutoPauseNotificationsParametersSchema.infer

export const AutomationActionsRunnerTypeEnumSchema = type("'sidecar' | 'runbook'")
  .describe(
    'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
  )
  .configure({ ref: 'AutomationActionsRunnerTypeEnum' })

export type AutomationActionsRunnerTypeEnum = typeof AutomationActionsRunnerTypeEnumSchema.infer

export const AutomationActionsRunbookBaseURISchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
  )
  .configure({ ref: 'AutomationActionsRunbookBaseURI' })

export type AutomationActionsRunbookBaseURI = typeof AutomationActionsRunbookBaseURISchema.infer

export const AutomationActionsRunnerStatusEnumSchema = type("'Configured' | 'NotConfigured'")
  .describe(
    'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
  )
  .configure({ ref: 'AutomationActionsRunnerStatusEnum' })

export type AutomationActionsRunnerStatusEnum = typeof AutomationActionsRunnerStatusEnumSchema.infer

export const AutomationActionsUserPermissionsSchema = type({
  permissions: type("'create' | 'update' | 'delete' | 'invoke'").array(),
}).configure({ ref: 'AutomationActionsUserPermissions' })

export type AutomationActionsUserPermissions = typeof AutomationActionsUserPermissionsSchema.infer

export const AutomationActionsRunnerSchema = type('unknown')
  .and(
    type({
      runner_type: AutomationActionsRunnerTypeEnumSchema,
      name: 'string',
      'description?': 'string',
      'last_seen?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      status: AutomationActionsRunnerStatusEnumSchema,
      creation_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'runbook_base_uri?': AutomationActionsRunbookBaseURISchema,
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe('The list of teams associated with the Runner'),
      'privileges?': AutomationActionsUserPermissionsSchema,
      'associated_actions?': type(
        type({
          actions: type(type(ReferenceSchema).and(type({ 'type?': "'action_reference'" }))).array(),
        }),
      )
        .and(
          type({
            more: type('boolean').describe('Indicates whether more actions exist for the Runner.'),
          }),
        )
        .describe(
          'References to at most 3 actions associated with the Runner. Use appropriate endpoints to retrieve the full list of associated actions.',
        ),
      'metadata?': type({}).describe('Additional metadata'),
      id: 'unknown',
      type: 'unknown',
    }).describe(
      'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
    ),
  )
  .configure({ ref: 'AutomationActionsRunner' })

export type AutomationActionsRunner = typeof AutomationActionsRunnerSchema.infer

export const AutomationActionsRunnerRunbookBodySchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'runbook_base_uri?': AutomationActionsRunbookBaseURISchema,
  'runbook_api_key?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
    ),
}).configure({ ref: 'AutomationActionsRunnerRunbookBody' })

export type AutomationActionsRunnerRunbookBody =
  typeof AutomationActionsRunnerRunbookBodySchema.infer

export const AutomationActionsRunnerRunbookPostBodySchema = type({
  runner_type: AutomationActionsRunnerTypeEnumSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  runbook_base_uri: AutomationActionsRunbookBaseURISchema,
  runbook_api_key: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
    ),
  'teams?': type(TeamReferenceSchema)
    .array()
    .describe('The list of teams associated with the Runner'),
}).configure({ ref: 'AutomationActionsRunnerRunbookPostBody' })

export type AutomationActionsRunnerRunbookPostBody =
  typeof AutomationActionsRunnerRunbookPostBodySchema.infer

export const AutomationActionsRunnerSidecarBodySchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
}).configure({ ref: 'AutomationActionsRunnerSidecarBody' })

export type AutomationActionsRunnerSidecarBody =
  typeof AutomationActionsRunnerSidecarBodySchema.infer

export const AutomationActionsRunnerSidecarPostBodySchema = type({
  runner_type: AutomationActionsRunnerTypeEnumSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'teams?': type(TeamReferenceSchema)
    .array()
    .describe('The list of teams associated with the Runner'),
}).configure({ ref: 'AutomationActionsRunnerSidecarPostBody' })

export type AutomationActionsRunnerSidecarPostBody =
  typeof AutomationActionsRunnerSidecarPostBodySchema.infer

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = type({
  process_automation_job_id: type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
  'process_automation_job_arguments?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
    ),
  'process_automation_node_filter?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
    ),
}).configure({ ref: 'AutomationActionsProcessAutomationJobActionDataReference' })

export type AutomationActionsProcessAutomationJobActionDataReference =
  typeof AutomationActionsProcessAutomationJobActionDataReferenceSchema.infer

export const AutomationActionsScriptActionDataReferenceSchema = type({
  script: type('string')
    .narrow(
      (data, ctx) => [...data].length <= 16777215 || ctx.mustBe('at most 16777215 characters'),
    )
    .describe(
      'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
    ),
  'invocation_command?': type('string')
    .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
    .describe(
      'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
    ),
}).configure({ ref: 'AutomationActionsScriptActionDataReference' })

export type AutomationActionsScriptActionDataReference =
  typeof AutomationActionsScriptActionDataReferenceSchema.infer

export const AutomationActionsInvocationSchema = type('unknown')
  .and(
    type({
      action_snapshot: type(
        type({ name: 'string', action_type: AutomationActionsActionTypeSchemaParamsSchema }),
      ).and(
        type({
          'action_data_reference?': type(
            AutomationActionsProcessAutomationJobActionDataReferenceSchema,
          ).or(AutomationActionsScriptActionDataReferenceSchema),
        }),
      ),
      runner_id: 'string',
      timing: type(
        type({
          timestamp: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date/time'),
          state: AutomationActionsInvocationStateSchemaParamsSchema,
        }),
      )
        .array()
        .describe(
          "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
        ),
      'duration?': type('number.integer').describe(
        "The duration of the invocation's execution time.",
      ),
      state: AutomationActionsInvocationStateSchemaParamsSchema,
      action_id: 'string',
      metadata: type({
        agent: type(type(type(UserReferenceSchema).or('unknown')).or('unknown')).or(
          type({ id: 'string', type: 'string' }),
        ),
        'incident?': IncidentReferenceSchema,
      }),
      id: 'unknown',
      type: 'unknown',
    }),
  )
  .configure({ ref: 'AutomationActionsInvocation' })

export type AutomationActionsInvocation = typeof AutomationActionsInvocationSchema.infer

export const AutomationActionsActionClassificationEnumSchema = type(
  "'diagnostic' | 'remediation' | null",
).configure({ ref: 'AutomationActionsActionClassificationEnum' })

export type AutomationActionsActionClassificationEnum =
  typeof AutomationActionsActionClassificationEnumSchema.infer

export const AutomationActionsAbstractActionSchema = type('unknown')
  .and(
    type({
      name: 'string',
      'description?': 'string',
      action_type: AutomationActionsActionTypeSchemaParamsSchema,
      'action_classification?': AutomationActionsActionClassificationEnumSchema,
      'runner?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
      'runner_type?': AutomationActionsRunnerTypeEnumSchema,
      'services?': type(ServiceReferenceSchema).array(),
      'privileges?': AutomationActionsUserPermissionsSchema,
      'metadata?': type({}),
      creation_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time'),
      modify_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time'),
      'last_run?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time'),
      'last_run_by?': type(type(UserReferenceSchema).or(type({ id: 'string', type: 'string' }))).or(
        'unknown',
      ),
      'only_invocable_on_unresolved_incidents?': type('boolean').describe(
        'If true, the action can only be invoked against an unresolved incident.',
      ),
      'allow_invocation_manually?': type('boolean').describe(
        'If true, the action can only be invoked manually by a user.',
      ),
      'allow_invocation_from_event_orchestration?': type('boolean').describe(
        'If true, the action can only be invoked automatically by an Event Orchestration.',
      ),
      'map_to_all_services?': type('boolean').describe(
        'If true, the action will be associated with every service.',
      ),
      id: 'unknown',
      type: 'unknown',
    }).describe(
      'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
    ),
  )
  .configure({ ref: 'AutomationActionsAbstractAction' })

export type AutomationActionsAbstractAction = typeof AutomationActionsAbstractActionSchema.infer

export const AutomationActionsAbstractActionPostBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'action_classification?': AutomationActionsActionClassificationEnumSchema,
  action_type: AutomationActionsActionTypeSchemaParamsSchema,
  'runner?': type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
  'services?': type(ServiceReferenceSchema).array(),
  'teams?': type(TeamReferenceSchema).array(),
  'only_invocable_on_unresolved_incidents?': type('boolean').describe(
    'If true, the action can only be invoked against an unresolved incident.',
  ),
  'allow_invocation_manually?': type('boolean').describe(
    'If true, the action can only be invoked manually by a user.',
  ),
  'allow_invocation_from_event_orchestration?': type('boolean').describe(
    'If true, the action can only be invoked automatically by an Event Orchestration.',
  ),
  'map_to_all_services?': type('boolean').describe(
    'If true, the action will be associated with every service.',
  ),
}).configure({ ref: 'AutomationActionsAbstractActionPostBody' })

export type AutomationActionsAbstractActionPostBody =
  typeof AutomationActionsAbstractActionPostBodySchema.infer

export const AutomationActionsAbstractActionPutBodySchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'action_classification?': AutomationActionsActionClassificationEnumSchema,
  'action_type?': AutomationActionsActionTypeSchemaParamsSchema,
  'runner?': type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
  'only_invocable_on_unresolved_incidents?': type('boolean').describe(
    'If true, the action can only be invoked against an unresolved incident.',
  ),
  'allow_invocation_manually?': type('boolean').describe(
    'If true, the action can only be invoked manually by a user.',
  ),
  'allow_invocation_from_event_orchestration?': type('boolean').describe(
    'If true, the action can only be invoked automatically by an Event Orchestration.',
  ),
  'map_to_all_services?': type('boolean').describe(
    'If true, the action will be associated with every service.',
  ),
}).configure({ ref: 'AutomationActionsAbstractActionPutBody' })

export type AutomationActionsAbstractActionPutBody =
  typeof AutomationActionsAbstractActionPutBodySchema.infer

export const AutomationActionsProcessAutomationJobActionSchema = type(
  AutomationActionsAbstractActionSchema,
)
  .and(
    type({ action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema }),
  )
  .configure({ ref: 'AutomationActionsProcessAutomationJobAction' })

export type AutomationActionsProcessAutomationJobAction =
  typeof AutomationActionsProcessAutomationJobActionSchema.infer

export const AutomationActionsProcessAutomationJobActionPostBodySchema = type(
  AutomationActionsAbstractActionPostBodySchema,
)
  .and(
    type({ action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema }),
  )
  .configure({ ref: 'AutomationActionsProcessAutomationJobActionPostBody' })

export type AutomationActionsProcessAutomationJobActionPostBody =
  typeof AutomationActionsProcessAutomationJobActionPostBodySchema.infer

export const AutomationActionsProcessAutomationJobActionPutBodySchema = type(
  AutomationActionsAbstractActionPutBodySchema,
)
  .and(
    type({
      'action_data_reference?': AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  )
  .configure({ ref: 'AutomationActionsProcessAutomationJobActionPutBody' })

export type AutomationActionsProcessAutomationJobActionPutBody =
  typeof AutomationActionsProcessAutomationJobActionPutBodySchema.infer

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = type(
  AutomationActionsProcessAutomationJobActionSchema,
)
  .and(type({ 'teams?': type(TeamReferenceSchema).array() }))
  .configure({ ref: 'AutomationActionsProcessAutomationJobActionWithTeams' })

export type AutomationActionsProcessAutomationJobActionWithTeams =
  typeof AutomationActionsProcessAutomationJobActionWithTeamsSchema.infer

export const AutomationActionsScriptActionSchema = type(AutomationActionsAbstractActionSchema)
  .and(type({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }))
  .configure({ ref: 'AutomationActionsScriptAction' })

export type AutomationActionsScriptAction = typeof AutomationActionsScriptActionSchema.infer

export const AutomationActionsScriptActionPostBodySchema = type(
  AutomationActionsAbstractActionPostBodySchema,
)
  .and(type({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }))
  .configure({ ref: 'AutomationActionsScriptActionPostBody' })

export type AutomationActionsScriptActionPostBody =
  typeof AutomationActionsScriptActionPostBodySchema.infer

export const AutomationActionsScriptActionPutBodySchema = type(
  AutomationActionsAbstractActionPutBodySchema,
)
  .and(type({ 'action_data_reference?': AutomationActionsScriptActionDataReferenceSchema }))
  .configure({ ref: 'AutomationActionsScriptActionPutBody' })

export type AutomationActionsScriptActionPutBody =
  typeof AutomationActionsScriptActionPutBodySchema.infer

export const AutomationActionsScriptActionWithTeamsSchema = type(
  AutomationActionsScriptActionSchema,
)
  .and(type({ 'teams?': type(TeamReferenceSchema).array() }))
  .configure({ ref: 'AutomationActionsScriptActionWithTeams' })

export type AutomationActionsScriptActionWithTeams =
  typeof AutomationActionsScriptActionWithTeamsSchema.infer

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = type({
  'aggregate?': type("'all, any'").describe(
    'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
  ),
  'fields?': type('string[]').describe(
    'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
  ),
  'time_window?': type('number.integer >= 300 & number.integer <= 3600').describe(
    'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
  ),
  'recommended_time_window?': type('number.integer').describe(
    "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
  ),
})
  .describe('The configuration for Content Based Intelligent Alert Grouping')
  .configure({ ref: 'ContentBasedIntelligentAlertGroupingConfiguration' })

export type ContentBasedIntelligentAlertGroupingConfiguration =
  typeof ContentBasedIntelligentAlertGroupingConfigurationSchema.infer

export const EventRuleActionsCommonSchema = type({
  'annotate?': type(type({ value: type('string').describe('The content of the note.') }))
    .or('null')
    .describe('Set a note on the resulting incident.'),
  'event_action?': type(type({ value: "'trigger' | 'resolve'" }))
    .or('null')
    .describe('Set whether the resulting alert status is trigger or resolve.'),
  'extractions?': type(
    type(
      type({
        target: type('string').describe(
          'The PD-CEF field that will be set with the value from the regex.',
        ),
        source: type('string').describe(
          'The path to the event field where the regex will be applied to extract a value.',
        ),
        regex: type('string').describe(
          'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
        ),
      }),
    ).or(
      type({
        target: type('string').describe(
          'The PD-CEF field that will be set with the value from the regex.',
        ),
        template: type('string').describe(
          'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
        ),
      }),
    ),
  )
    .array()
    .describe('Dynamically extract values to set and modify new and existing PD-CEF fields.'),
  'priority?': type(type({ value: type('string').describe('The priority ID.') }))
    .or('null')
    .describe(
      'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
    ),
  'severity?': type(type({ value: "'info' | 'warning' | 'error' | 'critical'" }))
    .or('null')
    .describe('Set the severity of the resulting alert.'),
  'suppress?': type({
    value: 'boolean',
    'threshold_value?': type('number.integer').describe(
      'The number of occurences needed during the window of time to trigger the theshold.',
    ),
    'threshold_time_unit?': type("'seconds' | 'minutes' | 'hours'").describe(
      'The time unit for the window of time.',
    ),
    'threshold_time_amount?': type('number.integer').describe(
      'The amount of time units for the window of time.',
    ),
  }).describe(
    'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
  ),
  'suspend?': type(
    type({
      value: type('number.integer').describe('The amount of time to suspend the alert in seconds.'),
    }),
  )
    .or('null')
    .describe(
      'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
    ),
})
  .describe(
    'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
  )
  .configure({ ref: 'EventRuleActionsCommon' })

export type EventRuleActionsCommon = typeof EventRuleActionsCommonSchema.infer

export const ServiceEventRuleSchema = type('unknown')
  .and(
    type({
      'position?': type('number.integer').describe(
        'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
      ),
      'actions?': EventRuleActionsCommonSchema,
    }),
  )
  .configure({ ref: 'ServiceEventRule' })

export type ServiceEventRule = typeof ServiceEventRuleSchema.infer

export const EventEnrichmentSchema = type({
  'id?': type('string').describe('ID of the Event Enrichment.'),
  'name?': type('string').describe('The name of the Event Enrichment.'),
  'description?': type('string | null').describe(
    "A description of this Event Enrichment's purpose.",
  ),
  'is_default?': type('boolean').describe(
    'Indicates whether this Event Enrichment is the account default.',
  ),
  'associated_services?': type('number.integer').describe(
    'The number of Services associated with this Event Enrichment.',
  ),
  'associated_event_orchestrations?': type('number.integer').describe(
    'The number of Event Orchestrations associated with this Event Enrichment.',
  ),
  'team?': type(
    type({
      'id?': type('string').describe('The ID of the team.'),
      'type?': type('string').describe('A string that determines the schema of the object.'),
      'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
    }),
  )
    .or('null')
    .describe('Reference to the team that owns this Event Enrichment.'),
  'privileges?': type(
    type({
      'permissions?': type("'read' | 'update' | 'delete'")
        .array()
        .describe('The list of permissions the current user has for this Event Enrichment.'),
    }),
  )
    .or('null')
    .describe(
      'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the Event Enrichment was created.'),
  'created_by?': type(
    type({
      'id?': 'string',
      'type?': type('string').describe('A string that determines the schema of the object.'),
      'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
    }),
  )
    .or('null')
    .describe('Reference to the user that created the Event Enrichment.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the Event Enrichment was last updated.'),
  'updated_by?': type(
    type({
      'id?': 'string',
      'type?': type('string').describe('A string that determines the schema of the object.'),
      'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
    }),
  )
    .or('null')
    .describe('Reference to the user that last updated the Event Enrichment.'),
  'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
}).configure({ ref: 'EventEnrichment' })

export type EventEnrichment = typeof EventEnrichmentSchema.infer

export const EventEnrichmentAssociationSchema = type({
  'type?': type("'service_reference' | 'event_orchestration_reference'").describe(
    'The type of the associated resource.',
  ),
  'id?': type('string').describe('The ID of the associated Service or Event Orchestration.'),
  'summary?': type('string').describe('The name of the associated Service or Event Orchestration.'),
  'self?': type('string.url').describe(
    'The API show URL at which the associated resource is accessible.',
  ),
})
  .describe('An association between an Event Enrichment and a Service or Event Orchestration.')
  .configure({ ref: 'EventEnrichmentAssociation' })

export type EventEnrichmentAssociation = typeof EventEnrichmentAssociationSchema.infer

export const EventEnrichmentReferenceSchema = type({
  'id?': type('string').describe('The ID of the Event Enrichment.'),
  'type?': type("'event_enrichment_reference'").describe(
    'A string that determines the schema of the object.',
  ),
  'summary?': type('string').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
  ),
  'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
})
  .describe('A reference to an Event Enrichment object.')
  .configure({ ref: 'EventEnrichmentReference' })

export type EventEnrichmentReference = typeof EventEnrichmentReferenceSchema.infer

export const EventEnrichmentDefaultSchema = type({
  'default?': type(EventEnrichmentReferenceSchema)
    .or('null')
    .describe('The current account default Event Enrichment. Null if no default is set.'),
  'previous_default?': type(EventEnrichmentReferenceSchema)
    .or('null')
    .describe(
      'The previous account default Event Enrichment, if one was replaced. Only present after a PUT request.',
    ),
})
  .describe(
    'The account default Event Enrichment, along with the previous default if one was replaced.',
  )
  .configure({ ref: 'EventEnrichmentDefault' })

export type EventEnrichmentDefault = typeof EventEnrichmentDefaultSchema.infer

export const EventEnrichmentRuleSchema = type({
  'id?': type('string').describe('The ID of this rule.'),
  'label?': type('string').describe("A description of this rule's purpose."),
  'conditions?': type(
    type({ 'expression?': type('string').describe('A PCL condition expression.') }),
  )
    .array()
    .describe("Conditions that must be satisfied for this rule's actions to execute."),
  'actions?': type(
    type({
      extractions: type(
        type({
          'target?': type('string').describe('The PD-CEF field to set with the extracted value.'),
          'template?': type('string | null').describe(
            'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
          ),
          'source?': type('string').describe(
            'The path to the event field where the regex will be applied. Used for regex-based extraction.',
          ),
          'regex?': type('string').describe(
            'A RE2 regular expression. If it contains capture groups, their values are extracted and appended. If no capture groups, the whole match is used. Used for regex-based extraction.',
          ),
        }),
      )
        .array()
        .describe(
          'Modify the event payload using regex-based extraction or template-based composition. Maximum 25 extractions per rule.',
        ),
    }).describe(
      'Modify the event payload using regex-based extraction or template-based composition.',
    ),
  )
    .or(
      type({
        enrichments: type(
          type({
            'schema_to_search?': type('string').describe(
              'The ID of the Enrichment Schema to query.',
            ),
            'search_values?': type(
              type({
                'path?': type('string').describe(
                  'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                ),
                'template?': type('string').describe(
                  'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                ),
                'query_field_name?': type('string').describe(
                  'The name of the Enrichment Schema field to search against. Must be a field of type `query`.',
                ),
              }),
            )
              .array()
              .describe(
                'Configurations that specify how to read values from the event to query the Enrichment Schema.',
              ),
            'target?': type('string').describe(
              'The PD-CEF field to set with the data retrieved from the Enrichment Schema.',
            ),
          }),
        )
          .array()
          .describe(
            'Query a CDP enrichment schema using event values and write results back into the event payload. Maximum 1 enrichment action per rule; maximum 5 enrichment actions applied per event per Event Enrichment.',
          ),
      }).describe(
        'Query a CDP enrichment schema using event values and write results back into the event payload.',
      ),
    )
    .describe(
      'Actions to perform when the rule conditions are met. Must be one of `extractions` or `enrichments`.',
    ),
  'disabled?': type('boolean').describe(
    'Indicates whether the rule is disabled and would therefore not be evaluated.',
  ),
}).configure({ ref: 'EventEnrichmentRule' })

export type EventEnrichmentRule = typeof EventEnrichmentRuleSchema.infer

export const EventEnrichmentOrchestrationPathSchema = type({
  'type?': type("'event_enrichment'").describe('The type of this orchestration path.'),
  'parent?': EventEnrichmentReferenceSchema.describe('Reference to the parent Event Enrichment.'),
  'self?': type('string.url').describe('The API show URL at which the object is accessible.'),
  'sets?': type(
    type({
      'id?': type('string').describe('The ID of this set. The first set must have id `start`.'),
      'rules?': type(EventEnrichmentRuleSchema).array().describe('The rules in this set.'),
    }),
  )
    .array()
    .describe('An array of sets of rules. Must contain a set with id `start`.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the rules were created.'),
  'created_by?': type(type({ 'id?': 'string', 'type?': 'string', 'self?': 'string.url' }))
    .or('null')
    .describe('Reference to the user that created the rules.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the rules were last updated.'),
  'updated_by?': type(type({ 'id?': 'string', 'type?': 'string', 'self?': 'string.url' }))
    .or('null')
    .describe('Reference to the user that last updated the rules.'),
  'version?': type('string').describe('Version of the rules configuration.'),
})
  .describe(
    'The rules configuration for an Event Enrichment, represented as an orchestration path.',
  )
  .configure({ ref: 'EventEnrichmentOrchestrationPath' })

export type EventEnrichmentOrchestrationPath = typeof EventEnrichmentOrchestrationPathSchema.infer

export const EventEnrichmentsSchema = type({
  'event_enrichments?': type(EventEnrichmentSchema)
    .array()
    .describe('The list of Event Enrichments.'),
  'limit?': type('number.integer').describe(
    'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
  ),
  'offset?': type('number.integer').describe('Echoes offset pagination property.'),
  'more?': type('boolean').describe('Indicates if there are additional records to return.'),
  'total?': type('number.integer | null').describe(
    'The total number of records matching the given query.',
  ),
}).configure({ ref: 'EventEnrichments' })

export type EventEnrichments = typeof EventEnrichmentsSchema.infer

export const EventRuleSchema = type(
  type({
    'id?': type('string').describe('ID of the Event Rule.'),
    'self?': type('string.url').describe('the API show URL at which the object is accessible.'),
    'disabled?': type('boolean').describe(
      'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
    ),
    'conditions?': type({
      operator: type("'and' | 'or'").describe('Operator to combine sub-conditions.'),
      subconditions: type(
        type({
          operator: type(
            "'exists' | 'nexists' | 'equals' | 'nequals' | 'contains' | 'ncontains' | 'matches' | 'nmatches'",
          ).describe('The type of operator to apply.'),
          parameters: type({
            path: type('string').describe(
              'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
            ),
            value: type('string').describe('Value to apply to the operator.'),
            'options?': type({}).describe('Options to configure the operator.'),
          }),
        }),
      )
        .array()
        .describe('Array of sub-conditions.'),
    }).describe(
      'Conditions evaluated to check if an event matches this Event Rule. Is always empty for the catch_all rule, though.',
    ),
    'time_frame?': type({
      'active_between?': type({
        start_time: type('number.integer').describe('The start time in milliseconds.'),
        end_time: type('number.integer').describe('End time in milliseconds.'),
      }).describe('A fixed window of time during which the rule is active.'),
      'scheduled_weekly?': type({
        start_time: type('number.integer').describe(
          'The amount of milliseconds into the day at which the window starts.',
        ),
        duration: type('number.integer').describe('The duration of the window in milliseconds.'),
        timezone: type('string').describe('The timezone.'),
        weekdays: type('number.integer[]').describe(
          'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
        ),
      }).describe(
        'A reccuring window of time based on the day of the week, during which the rule is active.',
      ),
    }).describe('Time-based conditions for limiting when the rule is active.'),
    'variables?': type(
      type({
        type: type("'regex'").describe('The type of operation to populate the variable.'),
        name: type('string').describe('The name of the variable.'),
        parameters: type({
          value: type('string').describe(
            'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
          ),
          path: type('string').describe(
            'Path to a field in an event, in dot-notation. For Event Rules on a Service, this will have to be a PD-CEF field.',
          ),
        }).describe('The parameters for performing the operation to populate the'),
      }),
    )
      .array()
      .describe(
        '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
      ),
  }),
)
  .and(
    type({
      'position?': type('number.integer').describe(
        'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
      ),
      'catch_all?': type('boolean').describe(
        'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
      ),
      'actions?': type(EventRuleActionsCommonSchema)
        .and(
          type({
            'route?': type(type({ value: type('string').describe("The target service's ID.") }))
              .or('null')
              .describe(
                'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
              ),
          }),
        )
        .describe(
          'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
        ),
    }),
  )
  .configure({ ref: 'EventRule' })

export type EventRule = typeof EventRuleSchema.infer

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = type({
  'time_window?': type('number.integer >= 300 & number.integer <= 3600').describe(
    'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
  ),
  'recommended_time_window?': type('number.integer').describe(
    "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
  ),
})
  .describe(
    'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
  )
  .configure({ ref: 'FlexibleTimeWindowIntelligentAlertGroupingConfig' })

export type FlexibleTimeWindowIntelligentAlertGroupingConfig =
  typeof FlexibleTimeWindowIntelligentAlertGroupingConfigSchema.infer

export const RecommendedRuleSchema = type({
  'recommendation_id?': type('string').describe(
    'The unique identifier for this recommendation (rule instance hash).',
  ),
  'type?': type("'service'").describe('The type of resource this recommendation applies to.'),
  'status?': type("'available'").describe('The availability status of the recommendation.'),
  'description?': type('string').describe(
    'A human-readable description of what the recommended rule does.',
  ),
  'pcl_expr?': type('string').describe(
    "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the recommendation was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the recommendation was last updated.'),
  'metrics?': type({
    'num_events_matching_rule?': type('number.integer').describe(
      "Total number of events that match the rule's condition.",
    ),
    'num_events_with_action?': type('number.integer').describe(
      'Total number of events that had the recommended action applied.',
    ),
    'num_events_with_action_matching_rule?': type('number.integer').describe(
      'Number of events that both match the condition and had the action applied.',
    ),
    'precision_metric?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(1)
      .describe(
        'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
      ),
    'recall?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(1)
      .describe(
        'Fraction of events with the action applied that also match the rule condition. Value between 0 and 1.',
      ),
  }).describe(
    "Performance metrics describing the recommendation's historical match rate and effectiveness.",
  ),
  'actions?': type({
    'suppress?': type('boolean').describe('If true, matching events will be suppressed.'),
    'severity?': type("'critical' | 'high' | 'warning' | 'info' | 'low'").describe(
      'Normalize the severity of matching events to this value.',
    ),
    'priority?': type('string').describe('The ID of the priority to assign to matching incidents.'),
  }).describe(
    'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
  ),
  'parent?': type({
    'id?': type('string').describe('The obfuscated ID of the service.'),
    'type?': type("'service_reference'").describe('The type of the parent resource.'),
  }).describe('The service this recommendation applies to.'),
})
  .describe('An AI-generated recommended rule for a Service Event Orchestration.')
  .configure({ ref: 'RecommendedRule' })

export type RecommendedRule = typeof RecommendedRuleSchema.infer

export const RecommendedRuleDecisionSchema = type({
  decision: type({
    feedback: type("'positive' | 'negative'").describe(
      'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
    ),
  }),
})
  .describe('A decision to dismiss a recommended rule, including feedback on its usefulness.')
  .configure({ ref: 'RecommendedRuleDecision' })

export type RecommendedRuleDecision = typeof RecommendedRuleDecisionSchema.infer

export const RulesetSchema = type({
  'id?': type('string').describe('ID of the Ruleset.'),
  'self?': type('string.url').describe('the API show URL at which the object is accessible'),
  'type?': "'global' | 'default_global'",
  'name?': type('string').describe('Name of the Ruleset.'),
  'routing_keys?': type('string[]').describe('Routing keys routed to this Ruleset.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the Ruleset was created at.'),
  'creator?': type({
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe('Reference to the user that has created the Ruleset.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the Ruleset was last updated.'),
  'updater?': type({
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe('Reference to the user that has updated the Ruleset last.'),
  'team?': type({
    id: 'string',
    type: type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe(
    'Reference to the team that owns the Ruleset. If none is specified, only admins have access.',
  ),
}).configure({ ref: 'Ruleset' })

export type Ruleset = typeof RulesetSchema.infer

export const AcknowledgeLogEntrySchema = type(LogEntrySchema)
  .and(
    type({
      'acknowledgement_timeout?': type('number.integer').describe(
        'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
      ),
      'type?': "'acknowledgement_log_entry'",
    }),
  )
  .configure({ ref: 'AcknowledgeLogEntry' })

export type AcknowledgeLogEntry = typeof AcknowledgeLogEntrySchema.infer

export const AnnotateLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'annotate_log_entry'" }))
  .configure({ ref: 'AnnotateLogEntry' })

export type AnnotateLogEntry = typeof AnnotateLogEntrySchema.infer

export const AssignLogEntrySchema = type(LogEntrySchema)
  .and(
    type({
      'assignees?': type(UserReferenceSchema)
        .array()
        .describe('An array of assigned Users for this log entry'),
      'type?': "'assign_log_entry'",
    }),
  )
  .configure({ ref: 'AssignLogEntry' })

export type AssignLogEntry = typeof AssignLogEntrySchema.infer

export const DelegateLogEntrySchema = type(LogEntrySchema)
  .and(
    type({
      'assignees?': type(UserReferenceSchema)
        .array()
        .describe('An array of assigned Users for this log entry'),
      'type?': "'delegate_log_entry'",
    }),
  )
  .configure({ ref: 'DelegateLogEntry' })

export type DelegateLogEntry = typeof DelegateLogEntrySchema.infer

export const EscalateLogEntrySchema = type(LogEntrySchema)
  .and(
    type({
      'assignees?': type(UserReferenceSchema)
        .array()
        .describe('An array of assigned Users for this log entry'),
      'type?': "'escalate_log_entry'",
    }),
  )
  .configure({ ref: 'EscalateLogEntry' })

export type EscalateLogEntry = typeof EscalateLogEntrySchema.infer

export const ExhaustEscalationPathLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'exhaust_escalation_path_log_entry'" }))
  .configure({ ref: 'ExhaustEscalationPathLogEntry' })

export type ExhaustEscalationPathLogEntry = typeof ExhaustEscalationPathLogEntrySchema.infer

export const LogEntryReferenceSchema = type(ReferenceSchema)
  .and(
    type({
      'type?':
        "'acknowledge_log_entry_reference' | 'annotate_log_entry_reference' | 'assign_log_entry_reference' | 'escalate_log_entry_reference' | 'exhaust_escalation_path_log_entry_reference' | 'notify_log_entry_reference' | 'reach_trigger_limit_log_entry_reference' | 'repeat_escalation_path_log_entry_reference' | 'resolve_log_entry_reference' | 'snooze_log_entry_reference' | 'trigger_log_entry_reference' | 'unacknowledge_log_entry_reference'",
    }),
  )
  .configure({ ref: 'LogEntryReference' })

export type LogEntryReference = typeof LogEntryReferenceSchema.infer

export const NotifyLogEntrySchema = type(LogEntrySchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time at which the log entry was created'),
      'user?': UserReferenceSchema,
      'type?': "'notify_log_entry'",
    }),
  )
  .configure({ ref: 'NotifyLogEntry' })

export type NotifyLogEntry = typeof NotifyLogEntrySchema.infer

export const ReachAckLimitLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'reach_ack_limit_log_entry'" }))
  .configure({ ref: 'ReachAckLimitLogEntry' })

export type ReachAckLimitLogEntry = typeof ReachAckLimitLogEntrySchema.infer

export const ReachTriggerLimitLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'reach_trigger_limit_log_entry'" }))
  .configure({ ref: 'ReachTriggerLimitLogEntry' })

export type ReachTriggerLimitLogEntry = typeof ReachTriggerLimitLogEntrySchema.infer

export const RepeatEscalationPathLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'repeat_escalation_path_log_entry'" }))
  .configure({ ref: 'RepeatEscalationPathLogEntry' })

export type RepeatEscalationPathLogEntry = typeof RepeatEscalationPathLogEntrySchema.infer

export const ResolveLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'resolve_log_entry'" }))
  .configure({ ref: 'ResolveLogEntry' })

export type ResolveLogEntry = typeof ResolveLogEntrySchema.infer

export const IncidentActionSchema = type({
  type: "'unacknowledge' | 'escalate' | 'resolve' | 'urgency_change'",
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'to?': type("'high'").describe(
    'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
  ),
})
  .describe(
    'An incident action is a pending change to an incident that will automatically happen at some future time.',
  )
  .configure({ ref: 'IncidentAction' })

export type IncidentAction = typeof IncidentActionSchema.infer

export const SnoozeLogEntrySchema = type(LogEntrySchema)
  .and(
    type({ 'changed_actions?': type(IncidentActionSchema).array(), 'type?': "'snooze_log_entry'" }),
  )
  .configure({ ref: 'SnoozeLogEntry' })

export type SnoozeLogEntry = typeof SnoozeLogEntrySchema.infer

export const TriggerLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'trigger_log_entry'" }))
  .configure({ ref: 'TriggerLogEntry' })

export type TriggerLogEntry = typeof TriggerLogEntrySchema.infer

export const UnacknowledgeLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'unacknowledge_log_entry'" }))
  .configure({ ref: 'UnacknowledgeLogEntry' })

export type UnacknowledgeLogEntry = typeof UnacknowledgeLogEntrySchema.infer

export const UrgencyChangeLogEntrySchema = type(LogEntrySchema)
  .and(type({ 'type?': "'urgency_change_log_entry'" }))
  .configure({ ref: 'UrgencyChangeLogEntry' })

export type UrgencyChangeLogEntry = typeof UrgencyChangeLogEntrySchema.infer

export const AddonReferenceSchema = type(ReferenceSchema)
  .and(
    type({
      'src?': type('string.url').describe('The URL source of the Addon'),
      'name?': type('string').describe('The user entered name of the Addon.'),
      'type?': "'full_page_addon_reference' | 'incident_show_addon_reference'",
    }),
  )
  .configure({ ref: 'AddonReference' })

export type AddonReference = typeof AddonReferenceSchema.infer

export const AddonSchema = type('unknown')
  .and(
    type({
      type: type("'full_page_addon' | 'incident_show_addon'").describe('The type of Add-on.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the Add-on.'),
      src: type('string.url').describe(
        'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
      ),
    }),
  )
  .configure({ ref: 'Addon' })

export type Addon = typeof AddonSchema.infer

export const BusinessServiceSchema = type('unknown')
  .and(
    type({
      'name?': type('string').describe('The name of the business service.'),
      'description?': type('string').describe(
        'The user-provided description of the business service.',
      ),
      'point_of_contact?': type('string').describe(
        'The point of contact assigned to this service.',
      ),
      'team?': type(
        type({
          id: 'string',
          'type?': type('string').describe('A string that determines the schema of the object.'),
          'self?': type('string.url').describe(
            'The API show URL at which the object is accessible.',
          ),
        }),
      )
        .or('null')
        .describe('Reference to the team that owns the business service.'),
    }),
  )
  .configure({ ref: 'BusinessService' })

export type BusinessService = typeof BusinessServiceSchema.infer

export const BusinessServiceReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'business_service_reference'" }))
  .configure({ ref: 'BusinessServiceReference' })

export type BusinessServiceReference = typeof BusinessServiceReferenceSchema.infer

export const IntegrationReferenceSchema = type(ReferenceSchema)
  .and(
    type({
      'type?':
        "'aws_cloudwatch_inbound_integration_reference' | 'cloudkick_inbound_integration_reference' | 'event_transformer_api_inbound_integration_reference' | 'generic_email_inbound_integration_reference' | 'generic_events_api_inbound_integration_reference' | 'keynote_inbound_integration_reference' | 'nagios_inbound_integration_reference' | 'pingdom_inbound_integration_reference' | 'sql_monitor_inbound_integration_reference' | 'events_api_v2_inbound_integration_reference' | 'inbound_integration_reference'",
    }),
  )
  .configure({ ref: 'IntegrationReference' })

export type IntegrationReference = typeof IntegrationReferenceSchema.infer

export const ChangeEventSchema = type('unknown')
  .and(
    type({
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the emitting tool detected or generated the event.'),
      'type?': type("'change_event'").describe('The type of object being created.'),
      'services?': type(ServiceReferenceSchema)
        .array()
        .describe('An array containing Service objects that this change event is associated with.'),
      'integration?': type('unknown').and(IntegrationReferenceSchema),
      'routing_key?': type('string').describe(
        'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
      ),
      'summary?': type('string').describe(
        'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
      ),
      'source?': type('string').describe(
        'The unique name of the location where the Change Event occurred.',
      ),
      'links?': type(type({ 'href?': 'string', 'text?': 'string' }))
        .array()
        .describe('List of links to include.'),
      'images?': type(type({ 'src?': 'string', 'href?': 'string', 'alt?': 'string' })).array(),
      'custom_details?': type({}).describe('Additional details about the change event.'),
    }),
  )
  .configure({ ref: 'ChangeEvent' })

export type ChangeEvent = typeof ChangeEventSchema.infer

export const TagSchema = type(
  type({
    'id?': 'string',
    'summary?': type('string | null').describe(
      'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
    ),
    'type?': type('string').describe(
      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
    ),
    'self?': type('string.url | null').describe(
      'the API show URL at which the object is accessible',
    ),
    'html_url?': type('string.url | null').describe(
      'a URL at which the entity is uniquely displayed in the Web app',
    ),
  }),
)
  .and(
    type({
      type: type("'tag'").describe('The type of object being created.'),
      label: type('string')
        .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
        .describe('The label of the tag.'),
    }),
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'tag_reference'" }))
  .configure({ ref: 'TagReference' })

export type TagReference = typeof TagReferenceSchema.infer

export const EntityReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'user_reference' | 'team_reference' | 'escalation_policy_reference'" }))
  .configure({ ref: 'EntityReference' })

export type EntityReference = typeof EntityReferenceSchema.infer

export const IncidentAddonSchema = type(AddonSchema)
  .and(
    type({
      'services?': type(ServiceReferenceSchema)
        .array()
        .describe(
          'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
        ),
      name: 'unknown',
      src: 'unknown',
    }),
  )
  .configure({ ref: 'IncidentAddon' })

export type IncidentAddon = typeof IncidentAddonSchema.infer

export const IncidentUrgencyTypeSchema = type({
  'type?': type("'constant' | 'use_support_hours'").describe(
    "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
  ),
  'urgency?': type("'low' | 'high' | 'severity_based'").describe(
    "The incidents' urgency, if type is constant.",
  ),
}).configure({ ref: 'IncidentUrgencyType' })

export type IncidentUrgencyType = typeof IncidentUrgencyTypeSchema.infer

export const IncidentUrgencyRuleSchema = type(IncidentUrgencyTypeSchema)
  .and(
    type({
      'during_support_hours?': IncidentUrgencyTypeSchema,
      'outside_support_hours?': IncidentUrgencyTypeSchema,
    }),
  )
  .configure({ ref: 'IncidentUrgencyRule' })

export type IncidentUrgencyRule = typeof IncidentUrgencyRuleSchema.infer

export const LicenseWithCountsSchema = type(
  type({
    id: type('string').describe('Uniquely identifies the resource'),
    description: type('string').describe(
      'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
    ),
    name: type('string').describe('Name of the License.\n'),
    valid_roles: type('string[]').describe('The roles a User with this License can have'),
    'role_group?': type("'FullUser' | 'Stakeholder'").describe(
      'Indicates whether this License is assignable to full or stakeholder Users',
    ),
    'type?': type('string').describe('Type of object'),
    'self?': type('string').describe('API URL to access the License'),
    'html_url?': type('string').describe('HTML URL to access the License'),
    'summary?': type('string').describe('Summary of the License'),
  }),
)
  .and(
    type({
      'current_value?': type('number.integer').describe(
        'How many of these Licenses are currently allocated to Users',
      ),
      'allocations_available?': type('number.integer | null').describe(
        'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
      ),
    }),
  )
  .configure({ ref: 'LicenseWithCounts' })

export type LicenseWithCounts = typeof LicenseWithCountsSchema.infer

export const LicenseReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'license_reference'" }))
  .configure({ ref: 'LicenseReference' })

export type LicenseReference = typeof LicenseReferenceSchema.infer

export const SupportHoursSchema = type({
  'type?': type("'fixed_time_per_day'").describe('The type of support hours'),
  'time_zone?': type('string').describe('The time zone for the support hours'),
  'days_of_week?': type(
    type('number.integer').describe(
      'The days of the week (1 through 7, for Monday through Sunday)',
    ),
  ).array(),
  'start_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe("The support hours' starting time of day (date portion is ignored)"),
  'end_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe("The support hours' ending time of day (date portion is ignored)"),
}).configure({ ref: 'SupportHours' })

export type SupportHours = typeof SupportHoursSchema.infer

export const IncidentNoteSchema = type({
  'id?': 'string',
  'user?': type(ReferenceSchema).and(
    type({ 'type?': "'user_reference' | 'bot_user_reference'" }).describe(
      'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
    ),
  ),
  'channel?': type({
    summary: type('string').describe('A string describing the source of the Note.'),
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
    'html_url?': type('string.url').describe(
      'a URL at which the entity is uniquely displayed in the Web app',
    ),
  }).describe('The means by which this Note was created. Has different formats depending on type.'),
  content: type('string').describe('The note content'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the note was submitted'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the note was last updated'),
}).configure({ ref: 'IncidentNote' })

export type IncidentNote = typeof IncidentNoteSchema.infer

export const OAuthDelegationSchema = type({
  id: type('string').describe('The unique identifier for the delegation'),
  status: type("'issued' | 'revoked'").describe('The current status of the delegation'),
  client_id: type('string').describe('The OAuth client ID'),
  delegation_type: type("'web' | 'mobile' | 'integration'").describe('The type of delegation'),
  scope: type('string').describe('The OAuth scopes granted'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the delegation was created (ISO 8601 format)'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the delegation expires (ISO 8601 format)'),
  self: type('string.url').describe('URL to retrieve this delegation in detail'),
}).configure({ ref: 'OAuthDelegation' })

export type OAuthDelegation = typeof OAuthDelegationSchema.infer

export const UserOAuthDelegationsSchema = type({
  oauth_delegations: type(OAuthDelegationSchema)
    .array()
    .describe('Array of OAuth delegation objects'),
  limit: type('number.integer').describe('Number of results per page'),
  more: type('boolean').describe('Whether there are more results available'),
  'next_cursor?': type('string').describe(
    'Cursor for retrieving the next page (only present when more is true)',
  ),
}).configure({ ref: 'UserOAuthDelegations' })

export type UserOAuthDelegations = typeof UserOAuthDelegationsSchema.infer

export const ScheduledActionSchema = type({
  type: type("'urgency_change'").describe(
    'The type of schedule action. Must be set to urgency_change.',
  ),
  at: type({
    type: type("'named_time'").describe('Must be set to named_time.'),
    name: type("'support_hours_start' | 'support_hours_end'").describe(
      'Designates either the start or the end of support hours.',
    ),
  }).describe('Represents when scheduled action will occur.'),
  to_urgency: type("'high'").describe('Urgency level. Must be set to high.'),
}).configure({ ref: 'ScheduledAction' })

export type ScheduledAction = typeof ScheduledActionSchema.infer

export const NotificationRuleReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'assignment_notification_rule_reference'" }))
  .configure({ ref: 'NotificationRuleReference' })

export type NotificationRuleReference = typeof NotificationRuleReferenceSchema.infer

export const NotificationRuleSchema = type('unknown')
  .and(
    type({
      type: type("'assignment_notification_rule'").describe('The type of object being created.'),
      start_delay_in_minutes: type('number.integer >= 0').describe(
        'The delay before firing the rule, in minutes.',
      ),
      contact_method: ContactMethodReferenceSchema,
      urgency: type("'high' | 'low'").describe(
        'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
      ),
    }).describe('A rule for contacting the user.'),
  )
  .configure({ ref: 'NotificationRule' })

export type NotificationRule = typeof NotificationRuleSchema.infer

export const ContactMethodSchema = type('unknown')
  .and(
    type({
      type: type(
        "'email_contact_method' | 'phone_contact_method' | 'push_notification_contact_method' | 'sms_contact_method' | 'whatsapp_contact_method'",
      ).describe('The type of contact method being created.'),
      label: type('string').describe('The label (e.g., "Work", "Mobile", etc.).'),
      address: type('string').describe(
        'The "address" to deliver to: email, phone number, etc., depending on the type.',
      ),
    }).describe('The method to contact a user.'),
  )
  .configure({ ref: 'ContactMethod' })

export type ContactMethod = typeof ContactMethodSchema.infer

export const EmailContactMethodSchema = type(ContactMethodSchema)
  .and(
    type({
      'type?': "'email_contact_method'",
      'send_short_email?': type('boolean').describe(
        'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
      ),
      'enabled?': type('boolean').describe(
        'If true, this email address is capable of receiving email notifications.',
      ),
    }),
  )
  .describe('The Email Contact Method of the User.')
  .configure({ ref: 'EmailContactMethod' })

export type EmailContactMethod = typeof EmailContactMethodSchema.infer

export const PhoneContactMethodSchema = type(ContactMethodSchema)
  .and(
    type({
      'type?': "'phone_contact_method' | 'sms_contact_method'",
      country_code: type('number.integer >= 1 & number.integer <= 1999').describe(
        'The 1-to-3 digit country calling code.',
      ),
      'enabled?': type('boolean').describe(
        'If true, this phone is capable of receiving notifications.',
      ),
      'blacklisted?': type('boolean').describe(
        'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
      ),
    }),
  )
  .describe('The Phone Contact Method of the User, used for Voice or SMS.')
  .configure({ ref: 'PhoneContactMethod' })

export type PhoneContactMethod = typeof PhoneContactMethodSchema.infer

export const WhatsAppContactMethodSchema = type(ContactMethodSchema)
  .and(
    type({
      'type?': "'whatsapp_contact_method'",
      country_code: type('number.integer >= 1 & number.integer <= 1999').describe(
        'The 1-to-3 digit country calling code.',
      ),
      'enabled?': type('boolean').describe(
        'If true, this phone is capable of receiving WhatsApp messages.',
      ),
      'blacklisted?': type('boolean').describe(
        'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
      ),
    }),
  )
  .describe(
    'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
  )
  .configure({ ref: 'WhatsAppContactMethod' })

export type WhatsAppContactMethod = typeof WhatsAppContactMethodSchema.infer

export const PushContactMethodSoundSchema = type({
  'type?': type("'alert_high_urgency' | 'alert_low_urgency'").describe('The type of sound.'),
  'file?': type('string').describe('The sound file name.'),
}).configure({ ref: 'PushContactMethodSound' })

export type PushContactMethodSound = typeof PushContactMethodSoundSchema.infer

export const PushContactMethodSchema = type(ContactMethodSchema)
  .and(
    type({
      'type?': "'push_notification_contact_method'",
      device_type: type("'android' | 'ios'").describe('The type of device.'),
      'sounds?': type(PushContactMethodSoundSchema).array(),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time at which the contact method was created.'),
      'blacklisted?': type('boolean').describe(
        'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
      ),
    }),
  )
  .describe('The Push Contact Method of the User.')
  .configure({ ref: 'PushContactMethod' })

export type PushContactMethod = typeof PushContactMethodSchema.infer

export const UserRoleSchema = type({
  'role?': type("'observer' | 'responder' | 'manager'").describe(
    'The role of the user for a set of resources.',
  ),
  'resources?': type(ReferenceSchema).array(),
}).configure({ ref: 'UserRole' })

export type UserRole = typeof UserRoleSchema.infer

export const UserSessionSchema = type({
  id: 'string',
  user_id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the user session was first created.'),
  type: type("'browser' | 'oauth'").describe('The type of the session'),
  summary: type('string').describe('The summary of the session'),
}).configure({ ref: 'UserSession' })

export type UserSession = typeof UserSessionSchema.infer

export const UserSchema = type('unknown')
  .and(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the user.'),
      type: type("'user'").describe('The type of object being created.'),
      email: type('string.email')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe("The user's email address."),
      'time_zone?': type('string').describe(
        "The preferred time zone name. If null, the account's time zone will be used.",
      ),
      'color?': type('string').describe('The schedule color.'),
      'role?': type(
        "'admin' | 'limited_user' | 'observer' | 'owner' | 'read_only_user' | 'restricted_access' | 'read_only_limited_user' | 'user'",
      ).describe(
        'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
      ),
      'avatar_url?': type('string.url').describe("The URL of the user's avatar."),
      'description?': type('string | null').describe("The user's bio."),
      'invitation_sent?': type('boolean').describe(
        'If true, the user has an outstanding invitation.',
      ),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe("The user's title."),
      'created_via_sso?': type('boolean').describe(
        'If true, the user was created via Single Sign-On (SSO).',
      ),
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe(
          'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
        ),
      'contact_methods?': type(ContactMethodReferenceSchema)
        .array()
        .describe('The list of contact methods for the user.'),
      'notification_rules?': type(NotificationRuleReferenceSchema)
        .array()
        .describe('The list of notification rules for the user.'),
      'http_cal_url?': type('string.url').describe(
        "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
      ),
      'web_cal_url?': type('string.url').describe(
        "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
      ),
    }),
  )
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const TeamSchema = type('unknown')
  .and(
    type({
      type: type("'team'").describe('The type of object being created.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the team.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the team.'),
      'default_role?': type("'manager' | 'none'").describe(
        'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
      ),
    }),
  )
  .configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const ImpactSchema = type({
  'id?': 'string',
  'name?': 'string',
  'type?': type("'business_service'").describe('The kind of object that has been impacted'),
  'status?': type("'impacted' | 'not_impacted'").describe(
    'The current impact status of the object',
  ),
  'additional_fields?': type({
    'highest_impacting_priority?': type(type({ 'id?': 'string', 'order?': 'number.integer' }))
      .or('null')
      .describe(
        'Priority information for the highest priority level that is affecting the impacted object.',
      ),
  }),
}).configure({ ref: 'Impact' })

export type Impact = typeof ImpactSchema.infer

export const ImpactorSchema = type({
  'id?': 'string',
  'type?': type("'incident'").describe('The kind of object that is impacting'),
}).configure({ ref: 'Impactor' })

export type Impactor = typeof ImpactorSchema.infer

export const IncidentReviewSectionSchema = type({
  'title?': type('string').describe('The title of the section.'),
  'content?': type('string | null').describe(
    "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
  ),
  'priority?': type('number.integer').describe(
    'The display order of the section within the Post-Incident Review. Lower values sort first.',
  ),
  'required?': type('boolean').describe(
    'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
  ),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time the section was marked completed, or `null` if it has not been completed.'),
})
  .describe(
    'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
  )
  .configure({ ref: 'IncidentReviewSection' })

export type IncidentReviewSection = typeof IncidentReviewSectionSchema.infer

export const IncidentReviewSchema = type({
  'id?': type('string').describe('The unique identifier of the Post-Incident Review.'),
  'incident_id?': type('string').describe(
    'The ID of the Incident this Post-Incident Review describes.',
  ),
  'title?': type('string').describe('The title of the Post-Incident Review.'),
  'status?': type("'started' | 'in_review' | 'completed'").describe(
    'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
  ),
  'sections?': type(IncidentReviewSectionSchema)
    .array()
    .describe('The sections of the Post-Incident Review, ordered by `priority`.'),
  'generation_status?': type("'idle' | 'generating'").describe(
    'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
  ),
  'ai_generated?': type('boolean').describe(
    'Whether this Post-Incident Review has been through the AI draft flow.',
  ),
  'template_id?': type('string | null').describe(
    'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
  ),
  'has_events?': type('boolean').describe(
    'Whether the Post-Incident Review has at least one event on its timeline.',
  ),
  'action_item_count?': type('number.integer').describe(
    'The total number of action items on this Post-Incident Review.',
  ),
  'completed_action_item_count?': type('number.integer').describe(
    'The number of completed action items on this Post-Incident Review.',
  ),
  'created_by?': type('string | null').describe(
    'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Post-Incident Review was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Post-Incident Review was last modified.'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
    ),
})
  .describe(
    'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
  )
  .configure({ ref: 'IncidentReview' })

export type IncidentReview = typeof IncidentReviewSchema.infer

export const IncidentReviewListItemSchema = type({
  'id?': type('string').describe('The unique identifier of the Post-Incident Review.'),
  'incident_id?': type('string').describe(
    'The ID of the Incident this Post-Incident Review describes.',
  ),
  'title?': type('string').describe('The title of the Post-Incident Review.'),
  'status?': type("'started' | 'in_review' | 'completed'").describe(
    'The status of the Post-Incident Review.',
  ),
  'action_item_count?': type('number.integer').describe(
    'The total number of action items on this Post-Incident Review.',
  ),
  'completed_action_item_count?': type('number.integer').describe(
    'The number of completed action items on this Post-Incident Review.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Post-Incident Review was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Post-Incident Review was last modified.'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
    ),
})
  .describe(
    'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
  )
  .configure({ ref: 'IncidentReviewListItem' })

export type IncidentReviewListItem = typeof IncidentReviewListItemSchema.infer

export const IncidentReviewActionItemSchema = type({
  'id?': type('string').describe('The unique identifier of the action item.'),
  'incident_id?': type('string').describe(
    'The ID of the Incident whose Post-Incident Review this action item belongs to.',
  ),
  'name?': type('string').describe('The name of the action item.'),
  'description?': type('string | null').describe('A long-form description of the action item.'),
  'status?': type('string').describe('The status of the action item on the Post-Incident Review.'),
  'priority?': type('string | null').describe('The priority of the action item.'),
  'assignee?': type('string | null').describe(
    'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
  ),
  'due_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time the action item is due, or `null` if no due date is set.'),
  'type?': type('string | null').describe(
    'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
  ),
  'external_url?': type('string').describe(
    'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
  ),
  'ai_generated?': type('boolean').describe('Whether this action item was generated by AI.'),
  'created_by?': type('string | null').describe(
    'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the action item was created.'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time the action item was completed, or `null` if it has not been completed.'),
})
  .describe(
    'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
  )
  .configure({ ref: 'IncidentReviewActionItem' })

export type IncidentReviewActionItem = typeof IncidentReviewActionItemSchema.infer

export const IncidentReviewMarkerEventSchema = type({
  'id?': type('string').describe('The unique identifier of the event.'),
  'body?': type('string').describe('The content of the note.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event was created.'),
})
  .describe(
    'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
  )
  .configure({ ref: 'IncidentReviewMarkerEvent' })

export type IncidentReviewMarkerEvent = typeof IncidentReviewMarkerEventSchema.infer

export const IncidentReviewMarkerSchema = type({
  'id?': type('string').describe('The unique identifier of the marker.'),
  'incident_review_id?': type('string').describe(
    'The ID of the Post-Incident Review this marker was added to.',
  ),
  'type?': type('string').describe(
    'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
  ),
  'title?': type('string').describe('The title of the marker.'),
  'events?': type(IncidentReviewMarkerEventSchema)
    .array()
    .describe('The note events attached to this marker.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the marker was created.'),
})
  .describe(
    'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
  )
  .configure({ ref: 'IncidentReviewMarker' })

export type IncidentReviewMarker = typeof IncidentReviewMarkerSchema.infer

export const IncidentTypeSchema = type({
  'enabled?': type('boolean').describe('State of this Incident Type object.'),
  'id?': 'string',
  'name?': type('string').describe('The name of the Incident Type.'),
  'parent?': type({ 'id?': 'string', 'type?': 'string' }).describe(
    'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
  ),
  'type?': type('string').describe(
    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
  ),
  'description?': type('string').describe('A succinct description of the Incident Type.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Incident Type was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Incident Type was last modified.'),
  'display_name?': type('string').describe(
    'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
  ),
}).configure({ ref: 'IncidentType' })

export type IncidentType = typeof IncidentTypeSchema.infer

export const CustomFieldsEditableFieldOptionSchema = type({
  'data?': type({
    data_type: type("'string'").describe(
      "The kind of data represented by this option. Must match the Field's `data_type`.",
    ),
    value: type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  }),
  id: type('string').describe('The ID of the resource.'),
  type: "'field_option'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was last updated.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was created at.'),
})
  .describe('')
  .configure({ ref: 'CustomFieldsEditableFieldOption' })

export type CustomFieldsEditableFieldOption = typeof CustomFieldsEditableFieldOptionSchema.infer

export const IncidentTypeCustomFieldsSchema = type({
  enabled: type('boolean').describe('Whether the custom field is enabled.'),
  id: type('string').describe('The ID of the resource.'),
  name: 'unknown',
  type: "'field'",
  self: type('string.url | null').describe('The API show URL at which the object is accessible'),
  'description?': 'unknown',
  field_type: 'unknown',
  data_type: 'unknown',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the custom field was last updated.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the custom field was created at.'),
  display_name: 'unknown',
  'default_value?': 'unknown | unknown | unknown | unknown | unknown | unknown | null',
  incident_type: type('string').describe(
    'The id of the incident type the custom field is associated with.',
  ),
  summary: type('string | null').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
  ),
  field_options: type(CustomFieldsEditableFieldOptionSchema)
    .array()
    .describe('The options for the custom field.'),
}).configure({ ref: 'IncidentTypeCustomFields' })

export type IncidentTypeCustomFields = typeof IncidentTypeCustomFieldsSchema.infer

export const IncidentTypeCustomFieldWithOptionsSchema = type({
  enabled: type('boolean').describe('Whether the custom field is enabled.'),
  id: type('string').describe('The ID of the resource.'),
  name: 'unknown',
  type: "'field'",
  self: type('string.url | null').describe('The API show URL at which the object is accessible'),
  'description?': 'unknown',
  field_type: 'unknown',
  data_type: 'unknown',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was last updated.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was created at.'),
  display_name: 'unknown',
  'default_value?': 'unknown',
  incident_type: type('string').describe(
    'The id of the incident type the custom field is associated with.',
  ),
  summary: type('string | null').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
  ),
  'field_options?': type(
    type({
      'id?': 'string',
      'type?': "'field_option'",
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time the field option was last updated.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time the field option was created at.'),
      'data?': type({ 'value?': 'string', 'data_type?': "'string'" }),
    }),
  )
    .array()
    .describe(
      'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
    ),
}).configure({ ref: 'IncidentTypeCustomFieldWithOptions' })

export type IncidentTypeCustomFieldWithOptions =
  typeof IncidentTypeCustomFieldWithOptionsSchema.infer

export const IncidentTypeReferenceSchema = type({
  'id?': 'string',
  'name?': type('string').describe('The name of the Incident Type.'),
}).configure({ ref: 'IncidentTypeReference' })

export type IncidentTypeReference = typeof IncidentTypeReferenceSchema.infer

export const EscalationPolicyReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'escalation_policy_reference'" }))
  .configure({ ref: 'EscalationPolicyReference' })

export type EscalationPolicyReference = typeof EscalationPolicyReferenceSchema.infer

export const TimeBasedAlertGroupingConfigurationSchema = type({
  'timeout?': type('number.integer >= 1 & number.integer <= 1440').describe(
    'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
  ),
})
  .describe('The configuration for Time Based Alert Grouping')
  .configure({ ref: 'TimeBasedAlertGroupingConfiguration' })

export type TimeBasedAlertGroupingConfiguration =
  typeof TimeBasedAlertGroupingConfigurationSchema.infer

export const ContentBasedAlertGroupingConfigurationSchema = type({
  'aggregate?': type("'all, any'").describe(
    'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
  ),
  'fields?': type('string[]').describe(
    'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
  ),
  'time_window?': type('number.integer >= 300 & number.integer <= 86400').describe(
    'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
  ),
  'recommended_time_window?': type('number.integer').describe(
    "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
  ),
})
  .describe('The configuration for Content Based Alert Grouping')
  .configure({ ref: 'ContentBasedAlertGroupingConfiguration' })

export type ContentBasedAlertGroupingConfiguration =
  typeof ContentBasedAlertGroupingConfigurationSchema.infer

export const AlertGroupingParametersSchema = type({
  'type?': "'time' | 'intelligent' | 'content_based' | null",
  'config?': type(
    type(FlexibleTimeWindowIntelligentAlertGroupingConfigSchema).or(
      TimeBasedAlertGroupingConfigurationSchema,
    ),
  ).or(ContentBasedAlertGroupingConfigurationSchema),
})
  .describe(
    'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
  )
  .configure({ ref: 'AlertGroupingParameters' })

export type AlertGroupingParameters = typeof AlertGroupingParametersSchema.infer

export const ServiceSchema = type('unknown')
  .and(
    type({
      type: type("'service'").describe('The type of object being created.'),
      'name?': type('string').describe('The name of the service.'),
      'description?': type('string').describe('The user-provided description of the service.'),
      'auto_resolve_timeout?': type('number.integer').describe(
        'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
      ),
      'acknowledgement_timeout?': type('number.integer').describe(
        'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time when this service was created'),
      'status?': type("'active' | 'warning' | 'critical' | 'maintenance' | 'disabled'").describe(
        'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
      ),
      'last_incident_timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time when the most recent incident was created for this service.'),
      escalation_policy: EscalationPolicyReferenceSchema,
      'response_play?': type('unknown').describe('Response plays associated with this service.'),
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe('The set of teams associated with this service.'),
      'integrations?': type(IntegrationReferenceSchema)
        .array()
        .describe(
          'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
        ),
      'incident_urgency_rule?': IncidentUrgencyRuleSchema,
      'support_hours?': SupportHoursSchema,
      'scheduled_actions?': type(ScheduledActionSchema)
        .array()
        .describe('An array containing scheduled actions for the service.'),
      'addons?': type(AddonReferenceSchema)
        .array()
        .describe('The array of Add-ons associated with this service.'),
      'alert_creation?': type("'create_incidents' | 'create_alerts_and_incidents'").describe(
        'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
      ),
      'alert_grouping_parameters?': type(AlertGroupingParametersSchema)
        .or(
          type({
            'id?': type('string').describe('id of the related alert grouping setting'),
            'type?': type('string').describe(
              'type of reference eg. alert_grouping_setting_reference',
            ),
            'summary?': type('string').describe('an explanation of this reference'),
            'self?': type('string').describe('link to api endpoint for this setting'),
            'html_url?': type('string').describe('link to the ui page to edit the setting'),
          }).describe(
            "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
          ),
        )
        .describe('Alert Grouping Parameters'),
      'alert_grouping?': type("'time' | 'intelligent'").describe(
        'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
      ),
      'alert_grouping_timeout?': type('number.integer').describe(
        'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
      ),
      'auto_pause_notifications_parameters?': AutoPauseNotificationsParametersSchema,
    }),
  )
  .configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const AssignmentSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time at which the assignment was created.'),
  assignee: type(UserReferenceSchema).or(UserSchema),
}).configure({ ref: 'Assignment' })

export type Assignment = typeof AssignmentSchema.infer

export const AlertCountSchema = type({
  'triggered?': type('number.integer').describe(
    'The count of triggered alerts grouped into this incident',
  ),
  'resolved?': type('number.integer').describe(
    'The count of resolved alerts grouped into this incident',
  ),
  'all?': type('number.integer').describe('The total count of alerts grouped into this incident'),
}).configure({ ref: 'AlertCount' })

export type AlertCount = typeof AlertCountSchema.infer

export const EscalationTargetReferenceSchema = type(ReferenceSchema)
  .and(
    type({
      'type?':
        "'user' | 'schedule' | 'user_reference' | 'schedule_reference' | 'schedule_v3_reference'",
    }).describe(
      'The escalation target is the entity that will be assigned an incident upon escalation.',
    ),
  )
  .configure({ ref: 'EscalationTargetReference' })

export type EscalationTargetReference = typeof EscalationTargetReferenceSchema.infer

export const EscalationRuleSchema = type({
  'id?': 'string',
  escalation_delay_in_minutes: type('number.integer').describe(
    'The number of minutes before an unacknowledged incident escalates away from this rule.',
  ),
  targets: type(type(EscalationTargetReferenceSchema).array())
    .and(type('1 <= unknown[] <= 10'))
    .describe('The targets an incident should be assigned to upon reaching this rule.'),
  'escalation_rule_assignment_strategy?': type("'round_robin' | 'assign_to_everyone'").describe(
    'The strategy used to assign the escalation rule to an incident.',
  ),
}).configure({ ref: 'EscalationRule' })

export type EscalationRule = typeof EscalationRuleSchema.infer

export const EscalationPolicySchema = type('unknown')
  .and(
    type({
      type: type("'escalation_policy'").describe('The type of object being created.'),
      name: type('string').describe('The name of the escalation policy.'),
      'description?': type('string').describe('Escalation policy description.'),
      'num_loops?': type('number.integer >= 0').describe(
        'The number of times the escalation policy will repeat after reaching the end of its escalation.',
      ),
      'on_call_handoff_notifications?': type("'if_has_services' | 'always'").describe(
        'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
      ),
      escalation_rules: type(EscalationRuleSchema).array(),
      'services?': type(ServiceReferenceSchema).array(),
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe(
          'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
        ),
    }),
  )
  .configure({ ref: 'EscalationPolicy' })

export type EscalationPolicy = typeof EscalationPolicySchema.infer

export const AcknowledgerReferenceSchema = type(ReferenceSchema)
  .and(
    type({ 'type?': "'user_reference' | 'service_reference'" }).describe(
      'The acknowledger represents the entity that made the acknowledgement for an incident.',
    ),
  )
  .configure({ ref: 'AcknowledgerReference' })

export type AcknowledgerReference = typeof AcknowledgerReferenceSchema.infer

export const AcknowledgementSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time at which the acknowledgement was created.'),
  acknowledger: type(type(AcknowledgerReferenceSchema).or(UserSchema)).or(ServiceSchema),
}).configure({ ref: 'Acknowledgement' })

export type Acknowledgement = typeof AcknowledgementSchema.infer

export const PrioritySchema = type('unknown')
  .and(
    type({
      'name?': type('string').describe('The user-provided short name of the priority.'),
      'description?': type('string').describe('The user-provided description of the priority.'),
    }),
  )
  .configure({ ref: 'Priority' })

export type Priority = typeof PrioritySchema.infer

export const ResolveReasonSchema = type({
  'type?': type("'merge_resolve_reason'").describe(
    'The reason the incident was resolved. The only reason currently supported is merge.',
  ),
  'incident?': IncidentReferenceSchema,
}).configure({ ref: 'ResolveReason' })

export type ResolveReason = typeof ResolveReasonSchema.infer

export const ConferenceBridgeSchema = type({
  'conference_number?': type('string').describe(
    'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
  ),
  'conference_url?': type('string.url').describe(
    'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
  ),
}).configure({ ref: 'ConferenceBridge' })

export type ConferenceBridge = typeof ConferenceBridgeSchema.infer

export const IncidentsRespondersReferenceSchema = type({
  'state?': type("'pending' | 'joined' | 'declined' | 'user_cancelled'").describe(
    'The status of the responder being added to the incident',
  ),
  'user?': UserReferenceSchema,
  'incident?': IncidentReferenceSchema,
  'updated_at?': 'string',
  'message?': type('string').describe('The message sent with the responder request'),
  'requester?': UserReferenceSchema,
  'requested_at?': 'string',
  'escalation_policy_requests?': type('string[]').describe(
    'Names of escalation policies that this responder was requested through, if applicable',
  ),
}).configure({ ref: 'IncidentsRespondersReference' })

export type IncidentsRespondersReference = typeof IncidentsRespondersReferenceSchema.infer

export const ResponderRequestTargetReferenceSchema = type({
  'type?': type('string').describe('The type of target (either a user or an escalation policy)'),
  'id?': type('string').describe('The id of the user or escalation policy'),
  'summary?': 'string',
  'incident_responders?': type(IncidentsRespondersReferenceSchema)
    .array()
    .describe('An array of responders associated with the specified incident'),
}).configure({ ref: 'ResponderRequestTargetReference' })

export type ResponderRequestTargetReference = typeof ResponderRequestTargetReferenceSchema.infer

export const ResponderRequestSchema = type({
  'id?': type('string').describe('The ID of the responder request'),
  'incident?': IncidentReferenceSchema,
  'requester?': UserReferenceSchema,
  'requested_at?': type('string').describe('The time the request was made'),
  'message?': type('string').describe('The message sent with the responder request'),
  'responder_request_targets?': type(ResponderRequestTargetReferenceSchema)
    .array()
    .describe('The array of targets the responder request is being sent to'),
}).configure({ ref: 'ResponderRequest' })

export type ResponderRequest = typeof ResponderRequestSchema.infer

export const IncidentBodySchema = type({
  'details?': type({}).describe('Additional incident details.'),
  type: 'unknown',
}).configure({ ref: 'IncidentBody' })

export type IncidentBody = typeof IncidentBodySchema.infer

export const IncidentSchema = type('unknown')
  .and(
    type({
      'incident_number?': type('number.integer').describe(
        'The number of the incident. This is unique across your account.',
      ),
      'title?': type('string').describe(
        'A succinct description of the nature, symptoms, cause, or effect of the incident.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the incident was first triggered.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the incident was last modified.'),
      'status?': type("'triggered' | 'acknowledged' | 'resolved'").describe(
        'The current status of the incident.',
      ),
      'incident_key?': type('string').describe("The incident's de-duplication key."),
      'service?': type(ServiceReferenceSchema)
        .or(ServiceSchema)
        .describe(
          'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
        ),
      'assignments?': type(AssignmentSchema)
        .array()
        .describe(
          'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
        ),
      'assigned_via?': type("'escalation_policy' | 'direct_assignment'").describe(
        'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
      ),
      'last_status_change_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
      ),
      'resolved_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time the incident became "resolved" or `null` if the incident is not resolved.',
      ),
      'first_trigger_log_entry?': type(LogEntryReferenceSchema)
        .or(TriggerLogEntrySchema)
        .describe(
          'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
        ),
      'alert_counts?': AlertCountSchema,
      'is_mergeable?': type('boolean').describe(
        'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
      ),
      'incident_type?': type({
        'name?': type('string').describe('The name of the Incident Type.'),
      }).describe('The incident type of the incident.'),
      'escalation_policy?': type(EscalationPolicyReferenceSchema)
        .or(EscalationPolicySchema)
        .describe(
          'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
        ),
      'teams?': type(type(TeamReferenceSchema).or(TeamSchema))
        .array()
        .describe(
          'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
        ),
      'pending_actions?': type(IncidentActionSchema)
        .array()
        .describe(
          'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
        ),
      'acknowledgements?': type(AcknowledgementSchema)
        .array()
        .describe(
          'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
        ),
      'alert_grouping?': type({
        'grouping_type?': "'basic' | 'advanced' | 'rules'",
        'started_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ended_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'alert_grouping_active?': 'boolean',
      }).describe(
        'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
      ),
      'last_status_change_by?': type(type(AgentReferenceSchema).or(UserSchema))
        .or(ServiceSchema)
        .describe(
          'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
        ),
      'priority?': PrioritySchema,
      'resolve_reason?': ResolveReasonSchema,
      'conference_bridge?': ConferenceBridgeSchema.describe(
        'The conference bridge information attached to the incident. Only returned if the `include[]=conference_bridge` query parameter is provided.',
      ),
      'incidents_responders?': type(IncidentsRespondersReferenceSchema)
        .array()
        .describe(
          'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
        ),
      'responder_requests?': type(ResponderRequestSchema)
        .array()
        .describe(
          'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
        ),
      'urgency?': type("'high' | 'low'").describe('The current urgency of the incident.'),
      'body?': IncidentBodySchema.describe(
        'The additional incident body details. Only returned if the `include[]=body` query parameter is provided.',
      ),
    }),
  )
  .configure({ ref: 'Incident' })

export type Incident = typeof IncidentSchema.infer

export const ExtensionReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'extension_reference'" }))
  .configure({ ref: 'ExtensionReference' })

export type ExtensionReference = typeof ExtensionReferenceSchema.infer

export const ExtensionSchemaReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'extension_schema_reference'" }))
  .configure({ ref: 'ExtensionSchemaReference' })

export type ExtensionSchemaReference = typeof ExtensionSchemaReferenceSchema.infer

export const ExtensionSchema = type('unknown')
  .and(
    type({
      name: type('string').describe('The name of the extension.'),
      'type?': type("'extension'").describe('The type of object being created.'),
      'endpoint_url?': type('string.url').describe('The url of the extension.'),
      extension_objects: type(ServiceReferenceSchema)
        .array()
        .describe('The objects for which the extension applies'),
      extension_schema: ExtensionSchemaReferenceSchema,
      'temporarily_disabled?': type('boolean').describe(
        'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
      ),
      'config?': type({}).describe(
        'The object that contains extension configuration values depending on the extension schema specification.',
      ),
    }),
  )
  .configure({ ref: 'Extension' })

export type Extension = typeof ExtensionSchema.infer

export const ServiceCustomFieldsFieldOptionReadModelSchema = type({
  'created_at?': 'unknown',
  'data?': type({
    'data_type?': type("'string'").describe(
      "The kind of data represented by this option. Must match the Field's `data_type`.",
    ),
    'value?': type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  }),
  'id?': 'unknown',
  'type?': "'field_option'",
  'updated_at?': 'unknown',
}).configure({ ref: 'ServiceCustomFieldsFieldOptionReadModel' })

export type ServiceCustomFieldsFieldOptionReadModel =
  typeof ServiceCustomFieldsFieldOptionReadModelSchema.infer

export const ServiceCustomFieldsFieldReadModelSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was created at.'),
  'data_type?': 'unknown',
  'description?': 'unknown',
  'display_name?': 'unknown',
  'enabled?': 'unknown',
  'field_options?': type(ServiceCustomFieldsFieldOptionReadModelSchema)
    .array()
    .describe(
      'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
    ),
  'field_type?': 'unknown',
  'id?': type('string').describe('The ID of the resource.'),
  'name?': 'unknown',
  'self?': type('string.url | null').describe('The API show URL at which the object is accessible'),
  'summary?': type('string | null').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
  ),
  'type?': "'field'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was updated at.'),
})
  .describe('Details of the custom field.')
  .configure({ ref: 'ServiceCustomFieldsFieldReadModel' })

export type ServiceCustomFieldsFieldReadModel = typeof ServiceCustomFieldsFieldReadModelSchema.infer

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = type({
  data: type({
    data_type: type("'string'").describe(
      "The kind of data represented by this option. Must match the Field's `data_type`.",
    ),
    value: type('string')
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The value of the field option. Must be unique within the field.'),
  }).describe('The data content of the field option.'),
})
  .describe(
    'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
  )
  .configure({ ref: 'ServiceCustomFieldsFieldOptionUpdateModel' })

export type ServiceCustomFieldsFieldOptionUpdateModel =
  typeof ServiceCustomFieldsFieldOptionUpdateModelSchema.infer

export const ServiceCustomFieldsFieldCreateModelSchema = type({
  data_type: 'unknown',
  'description?': 'unknown',
  display_name: 'unknown',
  'enabled?': 'unknown',
  'field_options?': type(ServiceCustomFieldsFieldOptionUpdateModelSchema).array(),
  field_type: 'unknown',
  name: 'unknown',
})
  .describe('Details of the custom field to be created.')
  .configure({ ref: 'ServiceCustomFieldsFieldCreateModel' })

export type ServiceCustomFieldsFieldCreateModel =
  typeof ServiceCustomFieldsFieldCreateModelSchema.infer

export const ServiceCustomFieldsFieldUpdateModelSchema = type({
  'description?': 'unknown',
  'display_name?': 'unknown',
  'enabled?': 'unknown',
  'field_options?': type(
    type(ServiceCustomFieldsFieldOptionUpdateModelSchema).and(
      type({
        'id?': type('string').describe(
          'The unique identifier of the field option. How this field is used determines the behavior:\n  - When included with a valid `id`: Updates the corresponding existing field option\n  - When omitted or null: Creates a new field option\n',
        ),
      }),
    ),
  )
    .array()
    .describe(
      "List of field options to update, insert or delete. This field supports several behaviors:\n  - Empty array: Deletes all field options\n  - Omitting the `field_options` array entirely: Preserves all existing options\n  - Not listing an existing option: Deletes that option (unless it's the current default value)\n",
    ),
})
  .describe('Details of the custom field to be updated.')
  .configure({ ref: 'ServiceCustomFieldsFieldUpdateModel' })

export type ServiceCustomFieldsFieldUpdateModel =
  typeof ServiceCustomFieldsFieldUpdateModelSchema.infer

export const ServiceCustomFieldsFieldValueReadModelSchema = type({
  'data_type?': 'unknown',
  'description?': 'unknown',
  'display_name?': 'unknown',
  'field_type?': 'unknown',
  'id?': 'unknown',
  'name?': 'unknown',
  'type?': type("'field_value'").describe('Determines the type of the reference.'),
  'value?': 'unknown | unknown | unknown | unknown | unknown | unknown',
}).configure({ ref: 'ServiceCustomFieldsFieldValueReadModel' })

export type ServiceCustomFieldsFieldValueReadModel =
  typeof ServiceCustomFieldsFieldValueReadModelSchema.infer

export const ServiceCustomFieldsFieldValueUpdateModelSchema = type(
  type({ id: 'unknown', value: 'unknown | unknown | unknown | unknown | unknown | unknown' }),
)
  .or(type({ name: 'unknown', value: 'unknown | unknown | unknown | unknown | unknown | unknown' }))
  .describe(
    'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
  )
  .configure({ ref: 'ServiceCustomFieldsFieldValueUpdateModel' })

export type ServiceCustomFieldsFieldValueUpdateModel =
  typeof ServiceCustomFieldsFieldValueUpdateModelSchema.infer

export const PriorityReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'priority_reference'" }))
  .configure({ ref: 'PriorityReference' })

export type PriorityReference = typeof PriorityReferenceSchema.infer

export const VendorReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'vendor_reference'" }))
  .configure({ ref: 'VendorReference' })

export type VendorReference = typeof VendorReferenceSchema.infer

export const MatchPredicateSchema = scope({
  MatchPredicateSchema: {
    type: "'all' | 'any' | 'not' | 'contains' | 'exactly' | 'regex'",
    'matcher?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Required if the type is `contains`, `exactly` or `regex`.'),
    part: [
      "'body' | 'subject' | 'from_addresses'",
      '@',
      'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
    ],
    children: [
      'MatchPredicateSchema[]',
      '@',
      'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
    ],
  },
})
  .export()
  .MatchPredicateSchema.configure({ ref: 'MatchPredicate' })

export type MatchPredicate = typeof MatchPredicateSchema.infer

export const EmailParserSchema = type({
  action: "'trigger' | 'resolve'",
  match_predicate: MatchPredicateSchema,
  'value_extractors?': type(
    type(
      type({
        type: "'entire' | 'regex' | 'between'",
        part: "'body' | 'subject' | 'from_addresses'",
        value_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
          ),
        'regex?': 'string',
        'starts_after?': 'string',
        'ends_with?': 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
    ),
}).configure({ ref: 'EmailParser' })

export type EmailParser = typeof EmailParserSchema.infer

export const IntegrationSchema = type('unknown')
  .and(
    type({
      'type?':
        "'aws_cloudwatch_inbound_integration' | 'cloudkick_inbound_integration' | 'event_transformer_api_inbound_integration' | 'generic_email_inbound_integration' | 'generic_events_api_inbound_integration' | 'keynote_inbound_integration' | 'nagios_inbound_integration' | 'pingdom_inbound_integration' | 'sql_monitor_inbound_integration' | 'events_api_v2_inbound_integration'",
      'name?': type('string').describe('The name of this integration.'),
      'service?': ServiceReferenceSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time when this integration was created.'),
      'vendor?': VendorReferenceSchema,
      'integration_email?': type('string').describe(
        'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
      ),
      'email_incident_creation?': type(
        "'on_new_email' | 'on_new_email_subject' | 'only_if_no_open_incidents' | 'use_rules'",
      ).describe('Specify for generic_email_inbound_integration'),
      'email_filter_mode?': type("'all-email' | 'or-rules-email' | 'and-rules-email'").describe(
        'Specify for generic_email_inbound_integration. May override email_incident_creation',
      ),
      'email_parsers?': type(type(EmailParserSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Specify for generic_email_inbound_integration.'),
      'email_parsing_fallback?': type("'open_new_incident' | 'discard'").describe(
        'Specify for generic_email_inbound_integration.',
      ),
      'email_filters?': type(
        type(
          type({
            subject_mode: "'match' | 'no-match' | 'always'",
            'subject_regex?': type('string').describe(
              'Specify if subject_mode is set to match or no-match',
            ),
            body_mode: "'match' | 'no-match' | 'always'",
            'body_regex?': type('string').describe(
              'Specify if body_mode is set to match or no-match',
            ),
            from_email_mode: "'match' | 'no-match' | 'always'",
            'from_email_regex?': type('string').describe(
              'Specify if from_email_mode is set to match or no-match',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Specify for generic_email_inbound_integration.'),
    }),
  )
  .configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const MaintenanceWindowReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'maintenance_window_reference'" }))
  .configure({ ref: 'MaintenanceWindowReference' })

export type MaintenanceWindowReference = typeof MaintenanceWindowReferenceSchema.infer

export const MaintenanceWindowSchema = type('unknown')
  .and(
    type({
      type: type("'maintenance_window'").describe('The type of object being created.'),
      'sequence_number?': type('number.integer').describe(
        'The order in which the maintenance window was created.',
      ),
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
      ),
      'description?': type('string').describe('A description for this maintenance window.'),
      'created_by?': UserReferenceSchema,
      services: type(ServiceReferenceSchema).array(),
      'teams?': type(TeamReferenceSchema).array(),
    }),
  )
  .configure({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const ScheduleReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'schedule_reference'" }))
  .configure({ ref: 'ScheduleReference' })

export type ScheduleReference = typeof ScheduleReferenceSchema.infer

export const ScheduleLayerUserSchema = type({ user: UserReferenceSchema }).configure({
  ref: 'ScheduleLayerUser',
})

export type ScheduleLayerUser = typeof ScheduleLayerUserSchema.infer

export const RestrictionSchema = type({
  type: type("'daily_restriction' | 'weekly_restriction'").describe(
    'Specify the types of `restriction`.',
  ),
  duration_seconds: type('number.integer').describe('The duration of the restriction in seconds.'),
  start_time_of_day: type('string').describe('The start time in HH:mm:ss format.'),
  'start_day_of_week?': type('number.integer >= 1 & number.integer <= 7').describe(
    'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
  ),
}).configure({ ref: 'Restriction' })

export type Restriction = typeof RestrictionSchema.infer

export const ScheduleLayerEntrySchema = type({
  'user?': UserReferenceSchema,
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of this entry.'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of this entry. If null, the entry does not end.'),
}).configure({ ref: 'ScheduleLayerEntry' })

export type ScheduleLayerEntry = typeof ScheduleLayerEntrySchema.infer

export const ScheduleLayerSchema = type({
  'id?': 'string',
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of this layer.'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of this layer. If `null`, the layer does not end.'),
  users: type(ScheduleLayerUserSchema)
    .array()
    .describe(
      'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
    ),
  'restrictions?': type(RestrictionSchema)
    .array()
    .describe(
      'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
    ),
  rotation_virtual_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The effective start time of the layer. This can be before the start time of the schedule.',
  ),
  rotation_turn_length_seconds: type('number.integer').describe(
    'The duration of each on-call shift in seconds.',
  ),
  'name?': type('string').describe('The name of the schedule layer.'),
  'rendered_schedule_entries?': type(ScheduleLayerEntrySchema)
    .array()
    .describe(
      'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
    ),
  'rendered_coverage_percentage?': type('number').describe(
    'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
  ),
}).configure({ ref: 'ScheduleLayer' })

export type ScheduleLayer = typeof ScheduleLayerSchema.infer

export const SubScheduleSchema = type({
  name: type("'Final Schedule' | 'Overrides'").describe('The name of the subschedule'),
  'rendered_schedule_entries?': type(ScheduleLayerEntrySchema)
    .array()
    .describe(
      'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
    ),
  'rendered_coverage_percentage?': type('number').describe(
    'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
  ),
}).configure({ ref: 'SubSchedule' })

export type SubSchedule = typeof SubScheduleSchema.infer

export const ScheduleSchema = type('unknown')
  .and(
    type({
      type: type("'schedule'").describe('The type of object being created.'),
      'schedule_layers?': type(ScheduleLayerSchema).array().describe('A list of schedule layers.'),
      time_zone: type('string').describe('The time zone of the schedule.'),
      'name?': type('string').describe('The name of the schedule'),
      'description?': type('string').describe('The description of the schedule'),
      'final_schedule?': SubScheduleSchema,
      'overrides_subschedule?': SubScheduleSchema,
      'escalation_policies?': type(EscalationPolicyReferenceSchema)
        .array()
        .describe('An array of all of the escalation policies that uses this schedule.'),
      'users?': type(UserReferenceSchema)
        .array()
        .describe('An array of all of the users on the schedule.'),
      'teams?': type(TeamReferenceSchema)
        .array()
        .describe('An array of all of the teams on the schedule.'),
      'next_oncall_for_user?': type({
        'start?': type('string').describe('The start date for the User shift'),
        'end?': type('string').describe('The end date for the User shift'),
        'user?': ReferenceSchema,
      }),
    }),
  )
  .configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const SREMemorySchema = type({
  'id?': type('string').describe('The unique identifier for this memory.'),
  content: type('string').describe('The content of the SRE memory.'),
  'attributes?': type({
    'account_id?': type('string').describe('The ID of the account this memory is associated with.'),
    'service_id?': type('string').describe('The ID of the service this memory is associated with.'),
    'incident_id?': type('string').describe(
      'The ID of the incident this memory is associated with.',
    ),
    'type?': type(
      "'runbook' | 'service_profile' | 'incident_playbook' | 'incident_summary'",
    ).describe('The type of memory.'),
  }).describe('Additional attributes associated with this memory.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the memory was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the memory was last updated.'),
  type: 'unknown',
}).configure({ ref: 'SREMemory' })

export type SREMemory = typeof SREMemorySchema.infer

export const StandardInclusionExclusionSchema = type({
  'type?': "'technical_service_reference'",
  'id?': 'string',
}).configure({ ref: 'StandardInclusionExclusion' })

export type StandardInclusionExclusion = typeof StandardInclusionExclusionSchema.infer

export const StandardSchema = type({
  'active?': 'boolean',
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'type?': 'string',
  'resource_type?': "'technical_service'",
  'exclusions?': type(StandardInclusionExclusionSchema).array(),
  'inclusions?': type(StandardInclusionExclusionSchema).array(),
}).configure({ ref: 'Standard' })

export type Standard = typeof StandardSchema.infer

export const StatusDashboardSchema = type({
  'id?': 'string',
  'url_slug?': 'string',
  'name?': 'string',
}).configure({ ref: 'StatusDashboard' })

export type StatusDashboard = typeof StatusDashboardSchema.infer

export const OverrideSchema = type('unknown')
  .and(
    type({
      'id?': 'string',
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start date and time for the override.'),
      end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end date and time for the override.'),
      user: UserReferenceSchema,
    }),
  )
  .configure({ ref: 'Override' })

export type Override = typeof OverrideSchema.infer

export const WeeklyRestrictionSchema = type(RestrictionSchema)
  .and(
    type({
      start_day_of_week: type('number.integer >= 1 & number.integer <= 7').describe(
        'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
      ),
    }),
  )
  .configure({ ref: 'WeeklyRestriction' })

export type WeeklyRestriction = typeof WeeklyRestrictionSchema.infer

export const PaginationSchema = type({
  'offset?': type('number.integer').describe('Echoes offset pagination property.'),
  'limit?': type('number.integer').describe('Echoes limit pagination property.'),
  'more?': type('boolean').describe('Indicates if there are additional records to return'),
  'total?': type('number.integer | null').describe(
    'The total number of records matching the given query.',
  ),
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const LiveListResponseSchema = type({
  'limit?': type('number.integer').describe('Echoes limit pagination property.'),
  'more?': type('boolean').describe('Indicates if there are additional records to return'),
}).configure({ ref: 'LiveListResponse' })

export type LiveListResponse = typeof LiveListResponseSchema.infer

export const V3ScheduleReferenceSchema = type({
  id: 'string',
  type: "'schedule_v3_reference'",
  summary: type('string').describe('Schedule name'),
  'self?': 'string.url',
  'html_url?': 'string.url',
})
  .describe(
    'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
  )
  .configure({ ref: 'V3ScheduleReference' })

export type V3ScheduleReference = typeof V3ScheduleReferenceSchema.infer

export const OncallSchema = type({
  'escalation_policy?': EscalationPolicyReferenceSchema,
  'user?': UserReferenceSchema,
  'schedule?': type(ScheduleReferenceSchema)
    .or(V3ScheduleReferenceSchema)
    .describe(
      'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
    ),
  'escalation_level?': type('number.integer').describe('The escalation level for the on-call.'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start of the on-call. If `null`, the on-call is a permanent user on-call.'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the on-call. If `null`, the user does not go off-call.'),
}).configure({ ref: 'Oncall' })

export type Oncall = typeof OncallSchema.infer

export const VendorSchema = type('unknown')
  .and(
    type({
      'name?': type('string').describe('The short name of the vendor'),
      'website_url?': type('string.url').describe("URL of the vendor's main website"),
      'logo_url?': type('string.url').describe('URL of a logo identifying the vendor'),
      'thumbnail_url?': type('string.url').describe(
        'URL of a small thumbnail image identifying the vendor',
      ),
      'description?': type('string').describe(
        'A short description of this vendor, and common use-cases of integrations for this vendor.',
      ),
      'integration_guide_url?': type('string.url').describe(
        'URL of an integration guide for this vendor',
      ),
    }),
  )
  .configure({ ref: 'Vendor' })

export type Vendor = typeof VendorSchema.infer

export const ExtensionSchemaSchema = type({
  'icon_url?': type('string.url').describe('A small logo, 18-by-18 pixels.'),
  'logo_url?': type('string.url').describe(
    'A large logo, 75 pixels high and no more than 300 pixels wide.',
  ),
  'label?': type('string').describe('Human friendly display label'),
  'key?': type('string').describe('Machine friendly display label'),
  'description?': type('string').describe('The long description for the Extension'),
  'guide_url?': type('string.url').describe("A link to the extension's support guide"),
  'send_types?': type(
    "'trigger' | 'acknowledge' | 'resolve' | 'delegate' | 'escalate' | 'unacknowledge' | 'assign' | 'custom'",
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The types of PagerDuty incident events that will activate this Extension'),
  'url?': type('string').describe(
    'The url that the webhook payload will be sent to for this Extension.',
  ),
}).configure({ ref: 'ExtensionSchema' })

export type ExtensionSchema = typeof ExtensionSchemaSchema.infer

export const AlertSchema = type('unknown')
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time the alert was first triggered.'),
      type: type("'alert'").describe('The type of object being created.'),
      'status?': type("'triggered' | 'resolved'").describe('The current status of the alert.'),
      'alert_key?': type('string').describe("The alert's de-duplication key."),
      'service?': ServiceReferenceSchema,
      'first_trigger_log_entry?': LogEntryReferenceSchema,
      'incident?': IncidentReferenceSchema,
      'suppressed?': type('boolean').describe(
        'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
      ),
      'severity?': type("'info' | 'warning' | 'error' | 'critical'").describe(
        'The magnitude of the problem as reported by the monitoring tool.',
      ),
      'integration?': IntegrationReferenceSchema,
      'body?': type({
        'type?': type("'alert_body'").describe('The type of the body.'),
        'contexts?': type(ContextSchema)
          .array()
          .describe('Contexts to be included with the body such as links to graphs or images.'),
        'details?': type({}).describe(
          'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
        ),
      }).describe('A JSON object containing data describing the alert.'),
    }),
  )
  .configure({ ref: 'Alert' })

export type Alert = typeof AlertSchema.infer

export const AlertReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'alert_reference'" }))
  .configure({ ref: 'AlertReference' })

export type AlertReference = typeof AlertReferenceSchema.infer

export const AlertUpdateIncidentReferenceSchema = type({
  id: 'string',
  'type?': "'incident_reference'",
}).configure({ ref: 'AlertUpdateIncidentReference' })

export type AlertUpdateIncidentReference = typeof AlertUpdateIncidentReferenceSchema.infer

export const AlertUpdateSchema = type({
  'status?': "'resolved' | 'triggered'",
  'incident?': AlertUpdateIncidentReferenceSchema,
}).configure({ ref: 'AlertUpdate' })

export type AlertUpdate = typeof AlertUpdateSchema.infer

export const IncidentPrivilegeSchema = type({
  'role?':
    "'admin' | 'manager' | 'observer' | 'owner' | 'read_only' | 'responder' | 'team_responder' | 'read_only_limited_user' | 'none'",
  'permissions?': type(
    "'create' | 'update' | 'destroy' | 'new' | 'edit' | 'crud' | 'delete' | 'manage' | 'add' | 'index' | 'read' | 'show' | 'manage_incidents' | 'manually_trigger_incident'",
  ).array(),
}).configure({ ref: 'IncidentPrivilege' })

export type IncidentPrivilege = typeof IncidentPrivilegeSchema.infer

export const IncidentWorkflowSchema = type('unknown')
  .and(
    type({
      'type?': "'incident_workflow'",
      'name?': type('string').describe('A descriptive name for the Incident Workflow'),
      'description?': type('string').describe('A description of what the Incident Workflow does'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp this Incident Workflow was created'),
      'team?': type({
        'type?': type("'team_reference'").describe('Type of the referenced object'),
        'id?': type('string').describe('Unique identifier for the resource'),
      }).describe(
        'If specified then workflow edit permissions will be scoped to members of this team',
      ),
      'is_enabled?': type('boolean').describe(
        "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
      ),
      'steps?': type(
        type('unknown').and(
          type({
            'type?': "'step'",
            name: type('string').describe('A descriptive name for the Step'),
            'description?': type('string').describe(
              'A description of the action performed by the Step',
            ),
            action_configuration: type({
              action_id: type('string').describe('The identifier of the Action to execute'),
              'description?': type('string').describe('Description of the Action'),
              inputs: type(
                type({
                  name: type('string').describe(
                    'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                  ),
                  'parameter_type?': type('string').describe('The data type of this Input'),
                  value: type('string').describe('The configured value of the Input'),
                }),
              )
                .array()
                .describe(
                  'An unordered list of standard inputs used to configure the Action to execute',
                ),
              'inline_steps_inputs?': type(
                type({
                  name: type('string').describe(
                    'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                  ),
                  value: type({
                    'steps?': type(
                      type('unknown').and(
                        type({
                          'type?': "'step'",
                          name: type('string').describe('A descriptive name for the Step'),
                          action_configuration: type({
                            action_id: type('string').describe(
                              'The identifier of the Action to execute',
                            ),
                            'description?': type('string').describe('Description of the Action'),
                            inputs: type(
                              type({
                                name: type('string').describe(
                                  'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                ),
                                'parameter_type?': type('string').describe(
                                  'The data type of this Input',
                                ),
                                value: type('string').describe('The configured value of the Input'),
                              }),
                            )
                              .array()
                              .describe(
                                'An unordered list of standard inputs used to configure the Action to execute',
                              ),
                            'outputs?': type(
                              type({
                                name: type('string').describe(
                                  'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                ),
                                'reference_name?': type('string').describe(
                                  'The reference name of the Output',
                                ),
                                'parameter_type?': type('string').describe(
                                  'The data type produced by this Output',
                                ),
                                value: 'unknown',
                              }),
                            )
                              .array()
                              .describe('An unordered list of outputs this action produces'),
                          }).describe('Configuration of automated action executed by this Step'),
                        }),
                      ),
                    ).array(),
                  }).describe('The configured value of the Inline Steps Input'),
                }),
              )
                .array()
                .describe(
                  'An unordered list of specialized inputs used to configure a workflow-within-a-workflow',
                ),
              'outputs?': type(
                type({
                  name: type('string').describe(
                    'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                  ),
                  'reference_name?': type('string').describe('The reference name of the Output'),
                  'parameter_type?': type('string').describe(
                    'The data type produced by this Output',
                  ),
                  value: 'unknown',
                }),
              )
                .array()
                .describe('An unordered list of outputs this action produces'),
            }).describe('Configuration of automated action executed by this Step'),
          }),
        ),
      )
        .array()
        .describe('The ordered list of steps that execute sequentially as part of the workflow'),
    }),
  )
  .configure({ ref: 'IncidentWorkflow' })

export type IncidentWorkflow = typeof IncidentWorkflowSchema.infer

export const IncidentWorkflowActionSchema = type('unknown')
  .and(
    type({
      'type?': "'action'",
      'domain_name?': type('string').describe(
        'The Verified Domain of the account that created the action',
      ),
      'package_name?': type('string').describe(
        'The Package Name corresponding to the broad category of the Action',
      ),
      'function_name?': type('string').describe(
        'The Function Name describing the specific functionality of the Action',
      ),
      'version?': type('number').describe('The version of the Action'),
      'name?': type('string').describe('The descriptive name of the Action'),
      'description?': type('string').describe('A description of the Action'),
      'action_type?': type("'action' | 'trigger'").describe('The type of Action'),
      'action_tier?': type("'basic-action' | 'standard-action' | 'premium-action'").describe(
        'The tier of the Action',
      ),
      'trigger_type?': type("'polling' | 'subscription' | 'web'").describe(
        'The type of Trigger this Action is, if action_type is trigger',
      ),
      'tags?': type('string[]').describe('A set of tags to apply to this action.'),
      'search_keywords?': type('string[]').describe(
        'A set of search keywords to apply to this action.',
      ),
      'metadata?': type('string').describe(
        'JSON-formatted string of metadata pertaining to the Action',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date-time at which this Action was created'),
      'created_by_user_id?': type('string').describe(
        'The obfuscated Id of the User who created this Action',
      ),
      'inputs?': type(
        type({
          'name?': type('string').describe('The name of the Input'),
          'description?': type('string').describe('Describes what the purpose of the Input'),
          'type?': type(
            "'text' | 'password' | 'integer' | 'decimal' | 'date' | 'dateTime' | 'boolean' | 'singleChoice' | 'multipleChoice' | 'json' | 'connection' | 'trigger'",
          ).describe('The data type of this Input'),
          'default_value?': type('string').describe(
            'Serialized form of the default value that the input will take',
          ),
          'is_required?': type('boolean').describe(
            'Whether a value must be provided for this input',
          ),
          'is_hidden?': type('boolean').describe(
            'If true then this input will not be shown to users when configuring this action',
          ),
          'advanced?': 'boolean',
          'metadata?': 'string',
          'connection_type_id?': type('string').describe('The configured value of the Input'),
        }),
      )
        .array()
        .describe('Inputs whose values used during Action execution'),
      'outputs?': type(
        type({
          'name?': type('string').describe('The name of the Output'),
          'description?': 'string',
          'type?': type(
            "'text' | 'password' | 'integer' | 'decimal' | 'date' | 'dateTime' | 'boolean' | 'singleChoice' | 'multipleChoice' | 'json'",
          ).describe('The data type produced by this Output'),
        }),
      )
        .array()
        .describe('Outputs whose values set during Action execution'),
    }),
  )
  .configure({ ref: 'IncidentWorkflowAction' })

export type IncidentWorkflowAction = typeof IncidentWorkflowActionSchema.infer

export const IncidentWorkflowInstanceSchema = type({
  'id?': 'string',
  'type?': type("'incident_workflow_instance'").describe(
    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
  ),
  'incident?': ReferenceSchema,
}).configure({ ref: 'IncidentWorkflowInstance' })

export type IncidentWorkflowInstance = typeof IncidentWorkflowInstanceSchema.infer

export const IncidentWorkflowTriggerInstanceSchema = type('unknown')
  .and(
    type({
      'type?': "'incident_workflow_instance'",
      'name?': type('string').describe('A descriptive name for the Incident Workflow Instance'),
      'description?': type('string').describe('A description of what the Incident Workflow does'),
      'status?': type("'completed' | 'running' | 'queued'").describe(
        'The current status of the Incident Workflow Instance',
      ),
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp this Incident Workflow started'),
      'ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp this Incident Workflow ended'),
      'workflow?': type({
        'id?': 'string',
        'name?': 'string | null',
        'type?': type("'workflow_reference'").describe(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        'self?': type('string.url | null').describe(
          'the API show URL at which the object is accessible',
        ),
        'html_url?': type('string.url | null').describe(
          'a URL at which the entity is uniquely displayed in the Web app',
        ),
      }).describe('A reference to the Incident Workflow of which this is an instance'),
    }),
  )
  .configure({ ref: 'IncidentWorkflowTriggerInstance' })

export type IncidentWorkflowTriggerInstance = typeof IncidentWorkflowTriggerInstanceSchema.infer

export const IncidentWorkflowActionInvocationSchema = type({
  'id?': 'string',
  'type?': "'action_invocation'",
  'action_id?': type('string').describe('Reference to the Action that was invoked'),
  'inputs?': type(type('unknown').and(type({ 'value?': 'string' }))).array(),
  'outputs?': type(type('unknown').and(type({ 'value?': 'string' }))).array(),
}).configure({ ref: 'IncidentWorkflowActionInvocation' })

export type IncidentWorkflowActionInvocation = typeof IncidentWorkflowActionInvocationSchema.infer

export const IncidentWorkflowTriggerSchema = type('unknown')
  .and(
    type({
      'type?': "'workflow_trigger'",
      'trigger_type_name?': type('string').describe('Human readable name for the trigger type'),
      'trigger_type?': "'conditional' | 'manual' | 'incident_type'",
      'condition?': type('string').describe(
        'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
      ),
      'trigger_url?': 'string.url',
      'incident_types?': type('string[]').describe(
        'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
      ),
      'workflow?': type({
        'id?': 'string',
        'type?': type("'workflow_reference'").describe(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        'name?': type('string').describe('A descriptive name for the Incident Workflow'),
        'self?': type('string.url | null').describe(
          'the API show URL at which the object is accessible',
        ),
        'html_url?': type('string.url | null').describe(
          'a URL at which the entity is uniquely displayed in the Web app',
        ),
      }).describe('Workflow to start when this trigger is invoked'),
      'services?': type(
        type({
          'id?': 'string',
          'summary?': type('string | null').describe(
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          ),
          'type?': type("'service'").describe(
            'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
          ),
          'self?': type('string.url | null').describe(
            'the API show URL at which the object is accessible',
          ),
          'html_url?': type('string.url | null').describe(
            'a URL at which the entity is uniquely displayed in the Web app',
          ),
        }),
      )
        .array()
        .describe(
          'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
        ),
      'is_subscribed_to_all_services?': type('boolean').describe(
        'Indicates that the Trigger should be associated with All Services',
      ),
      'permissions?': type({
        'restricted?': type('boolean').describe(
          'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
        ),
        'team_id?': type('string').describe(
          'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
        ),
      }).describe(
        'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
      ),
      'is_disabled?': type('boolean').describe(
        'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
      ),
    }),
  )
  .configure({ ref: 'IncidentWorkflowTrigger' })

export type IncidentWorkflowTrigger = typeof IncidentWorkflowTriggerSchema.infer

export const CidrEntrySchema = type({
  cidr: type('string')
    .and(
      /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\/([1-9]|[12]\d|3[0-2])$/,
    )
    .describe(
      'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
    ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  )
    .or('null')
    .describe('An optional human-readable description for the entry. Limited to 64 characters.'),
})
  .describe('A single CIDR entry within an IP allow list.')
  .configure({ ref: 'CidrEntry' })

export type CidrEntry = typeof CidrEntrySchema.infer

export const IpAllowListTargetSchema = type({
  type: type("'surface'").describe('The kind of target.'),
  value: type("'web' | 'mobile'").describe('The surface to enforce the allow list on.'),
})
  .describe('A surface that the IP allow list is enforced on.')
  .configure({ ref: 'IpAllowListTarget' })

export type IpAllowListTarget = typeof IpAllowListTargetSchema.infer

export const IpAllowListSchema = type({
  'id?': type('string').describe(
    'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
  ),
  'type?': type("'ip_allow_list'").describe('A string that determines the schema of the object.'),
  state: type("'enabled' | 'disabled'").describe(
    'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
  ),
  cidr_entries: type(type(CidrEntrySchema).array())
    .and(type('unknown[] <= 100'))
    .describe(
      'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
    ),
  targets: type(type(IpAllowListTargetSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
    ),
})
  .describe(
    "An IP allow list restricts access to a PagerDuty account's subdomain to a set\nof IPv4 CIDR ranges. Enforcement applies to the surfaces listed in\n`targets`.\n",
  )
  .configure({ ref: 'IpAllowList' })

export type IpAllowList = typeof IpAllowListSchema.infer

export const IpAllowListUpdateSchema = type({
  'type?': 'unknown',
  'state?': 'unknown',
  'cidr_entries?': 'unknown',
  'targets?': 'unknown',
})
  .describe(
    'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
  )
  .configure({ ref: 'IpAllowListUpdate' })

export type IpAllowListUpdate = typeof IpAllowListUpdateSchema.infer

export const StatusUpdateSchema = type({
  'id?': 'string',
  'message?': type('string').describe('The message of the status update.'),
  'created_at?': type('string').describe('The date/time when this status update was created.'),
  'sender?': UserReferenceSchema,
  'subject?': type('string').describe(
    'The subject of the custom html email status update. Present if included in request body.',
  ),
  'html_message?': type('string').describe(
    'The html content of the custom html email status update. Present if included in request body.',
  ),
}).configure({ ref: 'StatusUpdate' })

export type StatusUpdate = typeof StatusUpdateSchema.infer

export const WebhookObjectSchema = type(ReferenceSchema)
  .and(
    type({ 'type?': "'service' | 'service_reference'" }).describe(
      'The webhook object (service) that the webhook belongs to.',
    ),
  )
  .configure({ ref: 'WebhookObject' })

export type WebhookObject = typeof WebhookObjectSchema.infer

export const OutboundIntegrationReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'outbound_integration_reference'" }))
  .configure({ ref: 'OutboundIntegrationReference' })

export type OutboundIntegrationReference = typeof OutboundIntegrationReferenceSchema.infer

export const WebhookSchema = type({
  'endpoint_url?': type('string.url').describe('The url endpoint the webhook payload is sent to.'),
  'name?': type('string').describe('The name of the webhook.'),
  'webhook_object?': WebhookObjectSchema,
  'config?': type({}).describe(
    'The object that contains webhook configuration values depending on the webhook type specification.',
  ),
  'outbound_integration?': OutboundIntegrationReferenceSchema,
})
  .describe('Information about the configured webhook.')
  .configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const ActionSchema = type({
  'id?': type('string.uuid').describe(
    'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
  ),
  'triggered_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time when this message was was sent.'),
  'webhook?': WebhookSchema,
})
  .describe('A message containing information about a single PagerDuty action.')
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const WebhookIncidentActionSchema = type(ActionSchema)
  .and(
    type({
      'type?': type(
        "'incident.trigger' | 'incident.acknowledge' | 'incident.unacknowledge' | 'incident.resolve' | 'incident.assign' | 'incident.escalate' | 'incident.delegate' | 'incident.annotate'",
      ).describe(
        'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
      ),
      'incident?': IncidentSchema,
      'log_entries?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema)).or(
                                  AssignLogEntrySchema,
                                ),
                              ).or(DelegateLogEntrySchema),
                            ).or(EscalateLogEntrySchema),
                          ).or(ExhaustEscalationPathLogEntrySchema),
                        ).or(NotifyLogEntrySchema),
                      ).or(ReachAckLimitLogEntrySchema),
                    ).or(ReachTriggerLimitLogEntrySchema),
                  ).or(RepeatEscalationPathLogEntrySchema),
                ).or(ResolveLogEntrySchema),
              ).or(SnoozeLogEntrySchema),
            ).or(TriggerLogEntrySchema),
          ).or(UnacknowledgeLogEntrySchema),
        ).or(UrgencyChangeLogEntrySchema),
      )
        .array()
        .describe(
          'Log Entries that correspond to the action this Webhook is reporting. Includes the channels.',
        ),
    }),
  )
  .configure({ ref: 'WebhookIncidentAction' })

export type WebhookIncidentAction = typeof WebhookIncidentActionSchema.infer

export const WebhookReferenceSchema = type(ReferenceSchema)
  .and(type({ 'type?': "'webhook_reference'" }))
  .configure({ ref: 'WebhookReference' })

export type WebhookReference = typeof WebhookReferenceSchema.infer

export const WebhookSubscriptionSchema = type({
  'id?': 'string',
  type: type("'webhook_subscription'").describe('The type indicating the schema of the object.'),
  'active?': type('boolean').describe(
    'Determines whether this subscription will produce webhook events.',
  ),
  delivery_method: type({
    'id?': 'string',
    'secret?': type('string | null').describe(
      'The secret used to sign webhook payloads. Only provided on the initial create response.',
    ),
    'temporarily_disabled?': type('boolean').describe(
      'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
    ),
    type: type("'http_delivery_method'").describe('Indicates the type of the delivery method.'),
    url: type('string.url').describe('The destination URL for webhook delivery.'),
    'custom_headers?': type(
      type({
        'name?': type('string').describe('The header name'),
        'value?': type('string').describe('The header value'),
      }),
    )
      .array()
      .describe(
        "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
      ),
  }),
  'description?': type('string').describe('A short description of the webhook subscription.'),
  events: type('string[]')
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The set of outbound event types the webhook will receive.'),
  filter: type({
    'id?': type('string').describe(
      'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
    ),
    type: type("'account_reference' | 'service_reference' | 'team_reference'").describe(
      'The type of object being used as the filter.',
    ),
  }),
  'oauth_client?': type({
    id: type('string').describe('The ID of the OAuth client'),
    type: type("'oauth_client_reference'").describe('The type of object being referenced'),
    'summary?': type('string').describe(
      'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
    ),
  }).describe(
    'OAuth client details. This field is populated in responses when oauth_client_id is set.',
  ),
}).configure({ ref: 'WebhookSubscription' })

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

export const WebhookSubscriptionUpdateSchema = type({
  'webhook_subscription?': type({
    'description?': type('string').describe('A short description of the webhook subscription.'),
    'events?': type('string[]')
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('The set of outbound event types the subscription will receive.'),
    'filter?': type({
      'id?': type('string').describe(
        'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
      ),
      'type?': type("'account_reference' | 'service_reference' | 'team_reference'").describe(
        'The type of object being used as the filter.',
      ),
    }),
    'active?': type('boolean').describe(
      'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
    ),
    'oauth_client_id?': type('string | null').describe(
      'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
    ),
  }),
}).configure({ ref: 'WebhookSubscriptionUpdate' })

export type WebhookSubscriptionUpdate = typeof WebhookSubscriptionUpdateSchema.infer

export const OAuthClientSchema = type({
  'id?': type('string').describe('The ID of the OAuth client'),
  type: type("'oauth_client'").describe('The type of object being created'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A human-readable name for the OAuth client'),
  client_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The OAuth client ID provided by the OAuth server'),
  'scope?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The OAuth scopes requested for this client'),
  token_url: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The OAuth token endpoint URL'),
  grant_type: type("'client_credentials'").describe(
    'The OAuth grant type (currently only client_credentials is supported)',
  ),
  'status?': type("'active' | 'error'").describe('The current status of the OAuth client'),
}).configure({ ref: 'OAuthClient' })

export type OAuthClient = typeof OAuthClientSchema.infer

export const CreateOAuthClientRequestSchema = type({
  oauth_client: type({
    name: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('A human-readable name for the OAuth client'),
    client_id: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth client ID provided by the OAuth server'),
    client_secret: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth client secret provided by the OAuth server'),
    'scope?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth scopes requested for this client'),
    token_url: type('string.url')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth token endpoint URL'),
    grant_type: type("'client_credentials'").describe(
      'The OAuth grant type (currently only client_credentials is supported)',
    ),
  }),
}).configure({ ref: 'CreateOAuthClientRequest' })

export type CreateOAuthClientRequest = typeof CreateOAuthClientRequestSchema.infer

export const UpdateOAuthClientRequestSchema = type({
  oauth_client: type({
    'name?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('A human-readable name for the OAuth client'),
    'client_id?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth client ID provided by the OAuth server'),
    'client_secret?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth client secret provided by the OAuth server'),
    'scope?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth scopes requested for this client'),
    'token_url?': type('string.url')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The OAuth token endpoint URL'),
    'grant_type?': type("'client_credentials'").describe(
      'The OAuth grant type (currently only client_credentials is supported)',
    ),
  }),
}).configure({ ref: 'UpdateOAuthClientRequest' })

export type UpdateOAuthClientRequest = typeof UpdateOAuthClientRequestSchema.infer

export const WebhooksV1ServiceSchema = type({
  'id?': 'string',
  'name?': type('string').describe('The name of the service.'),
  'html_url?': 'string.url',
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the service was deleted, if it has been removed.'),
  'description?': type('string').describe('The description of the service.'),
})
  .describe('The service on which the incident occurred.')
  .configure({ ref: 'WebhooksV1Service' })

export type WebhooksV1Service = typeof WebhooksV1ServiceSchema.infer

export const WebhooksV1AssignedToUserSchema = type({
  'id?': 'string',
  'name?': type('string').describe("The user's name."),
  'email?': type('string.email').describe("The user's email address."),
  'html_url?': 'string.url',
})
  .describe('The user assigned to the incident.')
  .configure({ ref: 'WebhooksV1AssignedToUser' })

export type WebhooksV1AssignedToUser = typeof WebhooksV1AssignedToUserSchema.infer

export const WebhooksV1AssignedToSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time at which the assignment was created.'),
  'object?': type(WebhooksV1AssignedToUserSchema).and(type({ 'type?': "'user'" })),
}).configure({ ref: 'WebhooksV1AssignedTo' })

export type WebhooksV1AssignedTo = typeof WebhooksV1AssignedToSchema.infer

export const WebhooksV1IncidentDataSchema = type({
  'id?': 'string',
  'incident_number?': type('number.integer').describe(
    'The number of the incident. This is unique across the account.',
  ),
  'created_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the incident was first triggered.'),
  'status?': type("'triggered' | 'acknowledged' | 'resolved'").describe(
    'The current status of the incident.',
  ),
  'html_url?': 'string.url',
  'incident_key?': type('string').describe("The incident's de-duplication key."),
  'service?': WebhooksV1ServiceSchema,
  'assigned_to_user?': WebhooksV1AssignedToUserSchema,
  'assigned_to?': type(WebhooksV1AssignedToSchema).array(),
  'trigger_summary_data?': type({ 'subject?': 'string' }),
  'trigger_details_html_url?': 'string.url',
  'last_status_change_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the status of the incident last changed.'),
  'last_status_change_by?': WebhooksV1AssignedToUserSchema,
  'number_of_escalations?': type('number.integer >= 0').describe(
    'Number of times the incident has been escalated.',
  ),
  'urgency?': "'high' | 'low'",
})
  .describe('The incident details at the time of the state change.')
  .configure({ ref: 'WebhooksV1IncidentData' })

export type WebhooksV1IncidentData = typeof WebhooksV1IncidentDataSchema.infer

export const WebhooksV1MessageSchema = type({
  'id?': type('string.uuid').describe(
    'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
  ),
  'type?': type(
    "'incident.trigger' | 'incident.acknowledge' | 'incident.unacknowledge' | 'incident.resolve' | 'incident.assign' | 'incident.escalate' | 'incident.delegate'",
  ).describe('The type of action being reported by this message.'),
  'created_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time when the incident changed state.'),
  'data?': type({ 'incident?': WebhooksV1IncidentDataSchema }),
})
  .describe('A message containing information about a single PagerDuty action.')
  .configure({ ref: 'WebhooksV1Message' })

export type WebhooksV1Message = typeof WebhooksV1MessageSchema.infer

export const NotificationSubscriberSchema = type({
  'subscriber_id?': type('string').describe('The ID of the entity being subscribed'),
  'subscriber_type?': type("'user' | 'team'").describe('The type of the entity being subscribed'),
})
  .describe('A reference of a subscriber entity.')
  .configure({ ref: 'NotificationSubscriber' })

export type NotificationSubscriber = typeof NotificationSubscriberSchema.infer

export const NotificationSubscriberWithContextSchema = type({
  'subscriber_id?': type('string').describe('The ID of the entity being subscribed'),
  'subscriber_type?': type("'user' | 'team'").describe('The type of the entity being subscribed'),
  'has_indirect_subscription?': type('boolean').describe(
    'If this subcriber has an indirect subscription to this incident via another object',
  ),
  'subscribed_via?': type(
    type(
      type({
        'id?': type('string').describe('The id of the object this subscriber is subscribed via'),
        'name?': type('string').describe(
          'The type of the object this subscriber is subscribed via',
        ),
      }),
    ).array(),
  ).or('null'),
})
  .describe('A reference of a subscriber entity with additional subscription context.')
  .configure({ ref: 'NotificationSubscriberWithContext' })

export type NotificationSubscriberWithContext = typeof NotificationSubscriberWithContextSchema.infer

export const NotificationSubscribableSchema = type({
  'subscribable_id?': type('string').describe('The ID of the entity to subscribe to'),
  'subscribable_type?': type("'incident' | 'business_service'").describe(
    'The type of the entity being subscribed to',
  ),
})
  .describe('A reference of a subscribable entity.')
  .configure({ ref: 'NotificationSubscribable' })

export type NotificationSubscribable = typeof NotificationSubscribableSchema.infer

export const NotificationSubscriptionSchema = type({
  'subscriber_id?': type('string').describe('The ID of the entity being subscribed'),
  'subscriber_type?': type("'user' | 'team'").describe('The type of the entity being subscribed'),
  'subscribable_id?': type('string').describe('The ID of the entity being subscribed to'),
  'subscribable_type?': type("'incident' | 'business_service'").describe(
    'The type of the entity being subscribed to',
  ),
  'account_id?': type('string').describe(
    'The ID of the account belonging to the subscriber entity',
  ),
})
  .describe(
    'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
  )
  .configure({ ref: 'NotificationSubscription' })

export type NotificationSubscription = typeof NotificationSubscriptionSchema.infer

export const NotificationSubscriptionWithContextSchema = type({
  'subscriber_id?': type('string').describe('The ID of the entity being subscribed'),
  'subscriber_type?': type("'user' | 'team'").describe('The type of the entity being subscribed'),
  'subscribable_id?': type('string').describe('The ID of the entity being subscribed to'),
  'subscribable_type?': type("'incident' | 'business_service'").describe(
    'The type of the entity being subscribed to',
  ),
  'account_id?': type('string').describe('The type of the entity being subscribed to'),
  'result?': type("'success' | 'duplicate' | 'unauthorized'").describe(
    'The resulting status of the subscription',
  ),
})
  .describe(
    'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
  )
  .configure({ ref: 'NotificationSubscriptionWithContext' })

export type NotificationSubscriptionWithContext =
  typeof NotificationSubscriptionWithContextSchema.infer

export const AlertGroupingSettingSchema = type({
  'id?': 'string',
  'name?': type('string | null').describe(
    'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
  ),
  'description?': type('string | null').describe(
    'An optional description in string that provides more information about an AlertGroupingSetting object.',
  ),
  'type?': "'content_based' | 'content_based_intelligent' | 'intelligent' | 'time'",
  'config?': type(
    type(
      type(ContentBasedAlertGroupingConfigurationSchema).or(
        ContentBasedIntelligentAlertGroupingConfigurationSchema,
      ),
    ).or(
      type({
        'timeout?': type('number.integer >= 60 & number.integer <= 86400').describe(
          'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
        ),
      }).describe('The configuration for Time Based Alert Grouping'),
    ),
  ).or(
    type({
      'time_window?': type('number.integer >= 300 & number.integer <= 3600').describe(
        'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
      ),
      'recommended_time_window?': type('number.integer').describe(
        "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
      ),
      'iag_fields?': type('string[]').describe(
        'An array of strings which represent the iag fields with which to intelligently group against.',
      ),
    }).describe('The configuration for Intelligent Alert Grouping'),
  ),
  'services?': type(ServiceReferenceSchema)
    .array()
    .describe(
      'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO8601 date/time an AlertGroupingSetting got created at.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO8601 date/time an AlertGroupingSetting last got updated at.'),
})
  .describe(
    'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
  )
  .configure({ ref: 'AlertGroupingSetting' })

export type AlertGroupingSetting = typeof AlertGroupingSettingSchema.infer

export const RelatedIncidentServiceDependencyBaseSchema = type({
  'id?': type('string').describe('The ID of the Service referenced.'),
  'type?': type("'business_service_reference' | 'technical_service_reference'").describe(
    'The type of the related Service.',
  ),
  'self?': type('string.url | null').describe(
    'The API show URL at which the object is accessible.',
  ),
}).configure({ ref: 'RelatedIncidentServiceDependencyBase' })

export type RelatedIncidentServiceDependencyBase =
  typeof RelatedIncidentServiceDependencyBaseSchema.infer

export const RelatedIncidentMachineLearningRelationshipSchema = type({
  'grouping_classification?': type("'similar_contents' | 'prior_feedback'").describe(
    'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
  ),
  'user_feedback?': type({
    'positive_feedback_count?': type('number.integer').describe(
      'The total number of times Users agreed that the Incidents are related.',
    ),
    'negative_feedback_count?': type('number.integer').describe(
      'The total number of times Users disagreed that the Incidents are related.',
    ),
  }).describe(
    'The feedback provided from Users to influence the machine learning algorithm for future Related Incidents.',
  ),
})
  .describe(
    'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
  )
  .configure({ ref: 'RelatedIncidentMachineLearningRelationship' })

export type RelatedIncidentMachineLearningRelationship =
  typeof RelatedIncidentMachineLearningRelationshipSchema.infer

export const RelatedIncidentServiceDependencyRelationshipSchema = type({
  'dependent_services?': type(RelatedIncidentServiceDependencyBaseSchema).array(),
  'supporting_services?': type(RelatedIncidentServiceDependencyBaseSchema).array(),
})
  .describe(
    'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
  )
  .configure({ ref: 'RelatedIncidentServiceDependencyRelationship' })

export type RelatedIncidentServiceDependencyRelationship =
  typeof RelatedIncidentServiceDependencyRelationshipSchema.infer

export const HandoffNotificationRuleSchema = type({
  id: 'string',
  'notify_advance_in_minutes?': type('number.integer >= 0').describe(
    'The delay before firing the rule, in minutes.',
  ),
  handoff_type: type("'both' | 'oncall' | 'offcall'").describe(
    'The type of handoff being created.',
  ),
  contact_method: ContactMethodReferenceSchema,
})
  .describe('A rule for contacting the user for Handoff Notifications.')
  .configure({ ref: 'HandoffNotificationRule' })

export type HandoffNotificationRule = typeof HandoffNotificationRuleSchema.infer

export const OrchestrationIntegrationSchema = type({
  'id?': type('string').describe('ID of the Integration.'),
  'label?': type('string').describe('Name of the Integration.'),
  'parameters?': type({
    'routing_key?': type('string').describe(
      'Routing Key used to send Events to this Orchestration',
    ),
    'type?': 'string',
  }),
}).configure({ ref: 'OrchestrationIntegration' })

export type OrchestrationIntegration = typeof OrchestrationIntegrationSchema.infer

export const OrchestrationSchema = type({
  'id?': type('string').describe('ID of the Orchestration.'),
  'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  'name?': type('string').describe('Name of the Orchestration.'),
  'description?': type('string').describe("A description of this Orchestration's purpose."),
  'team?': type({
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe(
    'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
  ),
  'integrations?': type(OrchestrationIntegrationSchema).array(),
  'routes?': type('number.integer').describe(
    'Number of different Service Orchestration being routed to',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the Orchestration was created at.'),
  'created_by?': type({
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe('Reference to the user that has created the Orchestration.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the Orchestration was last updated.'),
  'updated_by?': type({
    'id?': 'string',
    'type?': type('string').describe('A string that determines the schema of the object'),
    'self?': type('string.url').describe('The API show URL at which the object is accessible'),
  }).describe('Reference to the user that has updated the Orchestration last.'),
  'version?': type('string').describe('Version of the Orchestration.'),
}).configure({ ref: 'Orchestration' })

export type Orchestration = typeof OrchestrationSchema.infer

export const OrchestrationCacheVariableTriggerEventCountSchema = type('unknown')
  .and(
    type({
      'configuration?': type({
        'type?': type("'trigger_event_count'").describe(
          'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
        ),
        'ttl_seconds?': type('number.integer').describe(
          'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
        ),
      }),
      'conditions?': type(
        type({
          'expression?': type('string').describe(
            'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
          ),
        }),
      )
        .array()
        .describe(
          'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
        ),
    }),
  )
  .configure({ ref: 'OrchestrationCacheVariableTriggerEventCount' })

export type OrchestrationCacheVariableTriggerEventCount =
  typeof OrchestrationCacheVariableTriggerEventCountSchema.infer

export const OrchestrationCacheVariableRecentValueSchema = type(
  type({
    'id?': 'string',
    name: type('string').describe('The name of the Cache Variable'),
    'disabled?': type('boolean').describe(
      'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date/time the object was created.'),
    'created_by?': type({
      'id?': 'string',
      'type?': type('string').describe(
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      ),
      'self?': type('string.url').describe('The API show URL at which the object is accessible'),
    }).describe('Reference to the user that created the object.'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date/time the object was last updated.'),
    'updated_by?': type({
      'id?': 'string',
      'type?': type('string').describe(
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      ),
      'self?': type('string.url').describe('The API show URL at which the object is accessible'),
    }).describe('Reference to the user that last updated the object.'),
    configuration: 'unknown',
  }),
)
  .and(
    type({
      'configuration?': type({
        'type?': type("'recent_value'").describe(
          'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
        ),
        'source?': type('string').describe(
          'The path to the event field where the regex will be applied to extract a value.',
        ),
        'regex?': type('string').describe(
          'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
        ),
      }),
      'conditions?': type(
        type({
          'expression?': type('string').describe(
            'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
          ),
        }),
      )
        .array()
        .describe(
          'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
        ),
    }),
  )
  .configure({ ref: 'OrchestrationCacheVariableRecentValue' })

export type OrchestrationCacheVariableRecentValue =
  typeof OrchestrationCacheVariableRecentValueSchema.infer

export const OrchestrationCacheVariableExternalDataSchema = type('unknown')
  .and(
    type({
      'configuration?': type({
        'type?': type("'external_data'").describe(
          'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
        ),
        'data_type?': type("'string' | 'number' | 'boolean'").describe(
          'The type of data that will eventually be set for this cache variable via an API request.\n',
        ),
        'ttl_seconds?': type('number.integer').describe(
          'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
        ),
      }),
      'data_endpoint?': type('string.url').describe(
        'The endpoint that can be used to manage the data for an `external_data` type cache variable',
      ),
    }),
  )
  .configure({ ref: 'OrchestrationCacheVariableExternalData' })

export type OrchestrationCacheVariableExternalData =
  typeof OrchestrationCacheVariableExternalDataSchema.infer

export const OrchestrationGlobalSchema = type(
  type({
    orchestration_path: type({
      'type?': 'string',
      'parent?': type({
        'id?': type('string').describe('ID of the object these Orchestration Rules belongs to.'),
        'type?': type('string').describe(
          'A string that determines the schema of the parent object',
        ),
        'self?': type('string.url').describe(
          'The API show URL at which the parent object is accessible',
        ),
      }),
      'sets?': type(
        type({
          'id?': type('string').describe(
            'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
          ),
          'rules?': type(
            type({
              'id?': type('string').describe('ID of the rule'),
              'label?': type('string').describe("A description of this rule's purpose."),
              'conditions?': type(
                type({ 'expression?': type('string').describe('A PCL condition string') }),
              )
                .array()
                .describe(
                  'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                ),
              'actions?': type({}).describe(
                'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
              ),
              'disabled?': type('boolean').describe(
                'Indicates whether the rule is disabled and would therefore not be evaluated.',
              ),
            }),
          ).array(),
        }).describe('A set of rules'),
      )
        .array()
        .describe(
          'Must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph of rules.',
        ),
      'catch_all?': type({
        'actions?': type({}).describe(
          'These are the actions that will be taken to change the resulting alert and incident.',
        ),
      }).describe(
        'When none of the Rules in a set match an event, we apply the catch_all actions to the event.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time the object was created.'),
      'created_by?': type({
        'id?': 'string',
        'type?': type('string').describe(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        'self?': type('string.url').describe('The API show URL at which the object is accessible'),
      }).describe('Reference to the user that created the object.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date/time the object was last updated.'),
      'updated_by?': type({
        'id?': 'string',
        'type?': type('string').describe(
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        ),
        'self?': type('string.url').describe('The API show URL at which the object is accessible'),
      }).describe('Reference to the user that last updated the object.'),
      'version?': type('string').describe('Version of these Orchestration Rules'),
    }),
  }),
)
  .and(
    type({
      'orchestration_path?': type({
        'type?': type('unknown').describe('Indicates that these are a set of "global" rules.'),
        'parent?': type({
          'id?': type('unknown').describe(
            'ID of the Global Event Orchestration these Global Rules belongs to.',
          ),
          'type?': "'event_orchestration_reference'",
        }),
        'sets?': type('unknown').describe(
          'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
        ),
        'catch_all?': type({
          'actions?': type(
            type(
              type(
                type(
                  type(
                    type({
                      'suppress?': type('boolean').describe(
                        'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                      ),
                      'suspend?': type('number.integer').describe(
                        "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                      ),
                      'drop_event?': type('boolean').describe(
                        'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
                      ),
                    }),
                  ).and(
                    type({
                      'priority?': type('string').describe(
                        'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                      ),
                      'escalation_policy?': type('string').describe(
                        "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                      ),
                      'annotate?': type('string').describe(
                        'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                      ),
                    }),
                  ),
                ).and('unknown'),
              ).and(
                type({
                  'automation_actions?': type(
                    type({
                      'name?': type('string').describe('The name of the Webhook.'),
                      'url?': type('string').describe(
                        "The API endpoint where PagerDuty's servers will send the webhook request.",
                      ),
                      'auto_send?': type('boolean').describe(
                        "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                      ),
                      'headers?': type(
                        type({
                          'key?': 'string',
                          'value?': type('string').describe(
                            'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the header value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          "Specify custom key/value pairs that'll be sent with the webhook request as request headers.",
                        ),
                      'trigger_types?': type(
                        type("'alert_triggered' | 'alert_suppressed' | 'alert_suspended'").array(),
                      )
                        .and(type('unknown[] == 1'))
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                        .describe(
                          'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                        ),
                      'parameters?': type(
                        type({
                          'key?': 'string',
                          'value?': type('string').describe(
                            'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the parameter value.',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          "Specify custom key/value pairs that'll be included in the webhook request's JSON payload.",
                        ),
                    }),
                  )
                    .array()
                    .describe('Create a Webhoook associated with the resulting incident.'),
                }),
              ),
            ).and(
              type({
                'incident_type?': type('string | null').describe(
                  'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                ),
              }),
            ),
          ).and(
            type({
              'incident_custom_field_updates?': type(
                type({
                  'id?': type('string').describe(
                    'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                  ),
                  'value?': type('string').describe(
                    'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                  ),
                }),
              )
                .array()
                .describe('Configure custom field updates for the incident.'),
            }),
          ),
        }).describe(
          'When none of the rules match an event, the event will be routed according to the catch_all settings.',
        ),
      }),
    }),
  )
  .configure({ ref: 'OrchestrationGlobal' })

export type OrchestrationGlobal = typeof OrchestrationGlobalSchema.infer

export const OrchestrationRouterSchema = type('unknown')
  .and(
    type({
      'orchestration_path?': type({
        'type?': type('unknown').describe('Indicates that these are a "router" type set of rules.'),
        'parent?': type({
          'id?': type('unknown').describe(
            'ID of the Global Event Orchestration this Router belongs to.',
          ),
          'type?': "'event_orchestration_reference'",
        }),
        'sets?': type('unknown').describe(
          'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
        ),
        'catch_all?': type({
          'actions?': type({
            'route_to?': type('string').describe(
              "With a value of 'unrouted', all events are sent to the Unrouted Orchestration.",
            ),
          }),
        }).describe(
          'When none of the rules match an event, the event will be routed according to the catch_all settings.',
        ),
      }),
    }),
  )
  .configure({ ref: 'OrchestrationRouter' })

export type OrchestrationRouter = typeof OrchestrationRouterSchema.infer

export const OrchestrationUnroutedSchema = type('unknown')
  .and(
    type({
      'orchestration_path?': type({
        'type?': type('unknown').describe(
          'Indicates that these are a "unrouted" type set of rules.',
        ),
        'parent?': type({
          'id?': type('unknown').describe(
            'ID of the Global Event Orchestration this Unrouted Orchestration belongs to.',
          ),
          'type?': "'event_orchestration_reference'",
        }),
        'sets?': type('unknown').describe(
          'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
        ),
        'catch_all?': type({
          'actions?': type({
            'severity?': type("'info' | 'error' | 'warning' | 'critical'").describe(
              'Set the severity of the resulting alert.',
            ),
            'event_action?': type("'trigger' | 'resolve'").describe(
              'Set whether the resulting alert status is trigger or resolve.',
            ),
            'variables?': type(
              type({
                'name?': type('string').describe('The name of the variable'),
                'path?': type('string').describe('Path to a field in an event, in dot-notation.'),
                'type?': type("'regex'").describe(
                  'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                ),
                'value?': type('string').describe(
                  'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                ),
              }),
            )
              .array()
              .describe(
                'Populate variables from event payloads and use those variables in other event actions.',
              ),
            'extractions?': type(
              type(
                type({
                  'target?': type('string').describe(
                    'The PD-CEF field that will be set with the value from the template.',
                  ),
                  'template?': type('string').describe(
                    'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                  ),
                }).describe('Use a template string & variables'),
              ).or(
                type({
                  'target?': type('string').describe(
                    'The PD-CEF field that will be set with the value from the regex.',
                  ),
                  'regex?': type('string').describe(
                    'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                  ),
                  'source?': type('string').describe(
                    'The path to the event field where the regex will be applied to extract a value.',
                  ),
                }).describe('Use a regex to extract a value'),
              ),
            )
              .array()
              .describe(
                'Dynamically extract values to set and modify new and existing PD-CEF fields.',
              ),
          }),
        }),
      }),
    }),
  )
  .configure({ ref: 'OrchestrationUnrouted' })

export type OrchestrationUnrouted = typeof OrchestrationUnroutedSchema.infer

export const ServiceOrchestrationSchema = type('unknown')
  .and(
    type({
      'orchestration_path?': type(
        type({
          'migrated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
          ),
          'migrated_by?': type({
            'id?': 'string',
            'type?': type('string').describe(
              'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            ),
            'self?': type('string.url').describe(
              'The API show URL at which the object is accessible',
            ),
          }).describe(
            "Reference to the user that converted the service's Event Rules to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
          ),
          'migrated_from?': type({
            'id?': 'string',
            'type?': type('string').describe(
              'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            ),
            'self?': type('string.url').describe(
              'The API show URL at which the object is accessible',
            ),
          }).describe(
            'Reference to the Service Event Rules that were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.',
          ),
          'migrated_status?': type("'completed'").describe(
            "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
          ),
          'migrated_via?': type("'API' | 'UI'").describe(
            'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
          ),
        }),
      ).and(
        type({
          'type?': type('unknown').describe(
            'Indicates that these are sets of rules belonging to a service.',
          ),
          'parent?': type({
            'id?': type('unknown').describe('The ID of the Service this Orchestration belongs to.'),
            'type?': "'service_reference'",
          }),
          'sets?': type('unknown').describe(
            'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
          ),
          'catch_all?': type({
            'actions?': type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'suppress?': type('boolean').describe(
                            'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                          ),
                          'suspend?': type('number.integer').describe(
                            "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                          ),
                        }),
                      ).and('unknown'),
                    ).and('unknown'),
                  ).and(
                    type({
                      'pagerduty_automation_actions?': type(
                        type({
                          'action_id?': type('string').describe('Automation Action ID'),
                          'trigger_types?': type(
                            type(
                              "'alert_triggered' | 'alert_suppressed' | 'alert_suspended'",
                            ).array(),
                          )
                            .and(type('unknown[] == 1'))
                            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                            .describe(
                              'The Automation Action will be triggered whenever an alert reaches the specified state',
                            ),
                        }),
                      )
                        .array()
                        .describe(
                          'Configure an Automation Action to be run for certain alert states.',
                        ),
                    }),
                  ),
                ).and('unknown'),
              ).and('unknown'),
            ).and('unknown'),
          }),
        }),
      ),
    }),
  )
  .configure({ ref: 'ServiceOrchestration' })

export type ServiceOrchestration = typeof ServiceOrchestrationSchema.infer

export const OrchestrationWarningIneligibleSchema = type({
  'message?': type('string').describe(
    'A description of the warning and any potential side effects.',
  ),
  'rule_id?': type('string').describe('The ID of the rule using the feature.'),
  'feature?': type('string').describe(
    'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
  ),
  'feature_type?': type('string').describe(
    "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
  ),
  'warning_type?': type("'forbidden_feature' | 'invalid_routing'").describe(
    'The type of warning that is being returned for the rule.',
  ),
})
  .describe(
    'This rule is using a feature that is currently unavailable on the current account plan.',
  )
  .configure({ ref: 'OrchestrationWarningIneligible' })

export type OrchestrationWarningIneligible = typeof OrchestrationWarningIneligibleSchema.infer

export const OrchestrationWarningInvalidDataSchema = type({
  'message?': type('string').describe(
    'A description of the warning and any potential side effects.',
  ),
  'rule_id?': type('string').describe('The ID of the rule using the feature.'),
  'feature?': type('string').describe(
    'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
  ),
  'feature_type?': type('string').describe(
    'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
  ),
  'warning_type?': type("'invalid_data'").describe(
    'The type of warning that is being returned for the rule.',
  ),
})
  .describe('This rule includes invalid data for a feature item.')
  .configure({ ref: 'OrchestrationWarningInvalidData' })

export type OrchestrationWarningInvalidData = typeof OrchestrationWarningInvalidDataSchema.infer

export const EditableTemplateSchema = type({
  'template_type?': type("'status_update'").describe(
    'The type of template (`status_update` is the only supported template at this time)',
  ),
  'name?': type('string').describe('The name of the template'),
  'description?': type('string | null').describe('Description of the template'),
  'templated_fields?': type({
    'email_subject?': type('string | null').describe('The subject of the e-mail'),
    'email_body?': type('string | null').describe('The HTML body of the e-mail message'),
    'message?': type('string | null').describe(
      'The short-message of the template (SMS, Push notification, Slack,\netc)',
    ),
  }),
}).configure({ ref: 'EditableTemplate' })

export type EditableTemplate = typeof EditableTemplateSchema.infer

export const TemplateSchema = type(EditableTemplateSchema)
  .and(
    type({
      'id?': 'string',
      'summary?': type('string | null').describe(
        'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
      ),
      'self?': type('string.url | null').describe(
        'the API show URL at which the object is accessible',
      ),
      'html_url?': type('string.url | null').describe(
        'a URL at which the entity is uniquely displayed in the Web app',
      ),
      'type?': "'template'",
      'created_by?': type(UserReferenceSchema)
        .or(type(ReferenceSchema).and(type({ 'type?': "'account_reference'" })))
        .describe('User/Account object reference of the creator'),
      'updated_by?': type(UserReferenceSchema)
        .or('unknown')
        .describe('User/Account object reference of the updator'),
    }),
  )
  .configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const RenderedTemplateSchema = type({
  'templated_fields?': type({
    'email_subject?': type('string').describe('The rendered e-mail subject'),
    'email_body?': type('string').describe('The rendered e-mail body'),
    'message?': type('string').describe('The rendered short message (SMS, Push, Slack, etc)'),
  }),
  'warnings?': type({
    'email_subject?': type('string[]').describe('List of warnings for email_subject'),
    'email_body?': type('string[]').describe('List of warnings for email_body'),
    'message?': type('string[]').describe('List of warnings for message field'),
  }).describe(
    'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
  ),
  'errors?': type('string[]').describe('List of errors'),
}).configure({ ref: 'RenderedTemplate' })

export type RenderedTemplate = typeof RenderedTemplateSchema.infer

export const StatusUpdateTemplateInputSchema = type({
  'incident_id?': type('string').describe('The incident id to render the template for'),
  'status_update?': type({
    'message?': type('string').describe(
      'An optional status update message that will be sent to the template',
    ),
  }),
  'external?': type('unknown').describe(
    'An optional object collection that can be referenced in the template.',
  ),
}).configure({ ref: 'StatusUpdateTemplateInput' })

export type StatusUpdateTemplateInput = typeof StatusUpdateTemplateInputSchema.infer

export const CustomFieldsFieldSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was created at.'),
  'data_type?': 'unknown',
  'default_value?': 'unknown',
  'description?': 'unknown',
  'display_name?': 'unknown',
  'field_type?': 'unknown',
  'id?': type('string').describe('The ID of the resource.'),
  'name?': 'unknown',
  'self?': type('string.url | null').describe('The API show URL at which the object is accessible'),
  'summary?': type('string | null').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
  ),
  'type?': "'field'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was last updated.'),
}).configure({ ref: 'CustomFieldsField' })

export type CustomFieldsField = typeof CustomFieldsFieldSchema.infer

export const CustomFieldsEditableFieldSchema = type({
  'display_name?': 'unknown',
  'description?': 'unknown',
  'default_value?': 'unknown',
  'enabled?': type('true | false').describe('Whether the field is enabled.'),
}).configure({ ref: 'CustomFieldsEditableField' })

export type CustomFieldsEditableField = typeof CustomFieldsEditableFieldSchema.infer

export const CustomFieldsFieldOptionSchema = type(CustomFieldsEditableFieldOptionSchema)
  .and(type({ id: 'unknown', data: 'unknown', created_at: 'unknown', updated_at: 'unknown' }))
  .configure({ ref: 'CustomFieldsFieldOption' })

export type CustomFieldsFieldOption = typeof CustomFieldsFieldOptionSchema.infer

export const CustomFieldsFieldWithOptionsSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was created at.'),
  'data_type?': 'unknown',
  'default_value?': 'unknown',
  'description?': 'unknown',
  'display_name?': 'unknown',
  'field_options?': type(type(CustomFieldsFieldOptionSchema).array())
    .or('null')
    .describe('The fixed list of value options that may be stored in this field.'),
  'field_type?': 'unknown',
  'id?': type('string').describe('The ID of the resource.'),
  'name?': 'unknown',
  'self?': type('string.url | null').describe('The API show URL at which the object is accessible'),
  'summary?': type('string | null').describe(
    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
  ),
  'type?': "'field'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date/time the object was last updated.'),
}).configure({ ref: 'CustomFieldsFieldWithOptions' })

export type CustomFieldsFieldWithOptions = typeof CustomFieldsFieldWithOptionsSchema.infer

export const CustomFieldsFieldValueSchema = type({
  id: type('string').describe('Id of the field.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
    ),
  type: type("'field_value'").describe('Determines the type of the reference.'),
  display_name: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The human-readable name of the field. This must be unique across an account.'),
  field_type: type(
    "'single_value' | 'single_value_fixed' | 'multi_value' | 'multi_value_fixed'",
  ).describe('The type of data this field contains. In combination with the `data_type` field.'),
  data_type: type("'boolean' | 'integer' | 'float' | 'string' | 'datetime' | 'url'").describe(
    'The kind of data the custom field is allowed to contain.',
  ),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe('A description of the data this field contains.'),
  value: type(
    type(
      type(
        type(type(type({ 'value?': 'boolean | null' })).or(type({ 'value?': 'number | null' }))).or(
          type({ 'value?': 'number.integer | null' }),
        ),
      ).or(
        type({
          'value?': type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            ).or('null'),
          ).or(
            type(
              type(
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            ).or('null'),
          ),
        }),
      ),
    ).or(
      type({
        'value?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
  ).or(
    type({
      'value?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    }),
  ),
}).configure({ ref: 'CustomFieldsFieldValue' })

export type CustomFieldsFieldValue = typeof CustomFieldsFieldValueSchema.infer

export const CustomFieldsEditableFieldValueSchema = type(
  type({
    'name?': 'unknown',
    'value?': 'unknown | unknown | unknown | unknown | unknown | unknown',
  }),
)
  .or(
    type({
      'id?': type('string').describe('The ID of the Field.'),
      'value?': 'unknown | unknown | unknown | unknown | unknown | unknown',
    }),
  )
  .configure({ ref: 'CustomFieldsEditableFieldValue' })

export type CustomFieldsEditableFieldValue = typeof CustomFieldsEditableFieldValueSchema.infer

export const FeatureEnablementSchema = type({
  'feature?': type('string').describe(
    'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  ),
  enabled: type('boolean').describe(
    'A boolean value indicating whether the specified product addon is enabled or disabled.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the feature enablement was last updated.'),
  'warnings?': type(type({ 'message?': type('string').describe('The warning message.') }))
    .array()
    .describe(
      'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
    ),
}).configure({ ref: 'FeatureEnablement' })

export type FeatureEnablement = typeof FeatureEnablementSchema.infer

export const StandardAppliedSchema = type({
  'resource_id?': 'string',
  'resource_type?': "'technical_service'",
  'score?': type({ 'passing?': 'number.integer', 'total?': 'number.integer' }),
  'standards?': type(
    type({
      'active?': 'boolean',
      'description?': 'string',
      'id?': 'string',
      'name?': 'string',
      'type?': 'string',
      'pass?': 'boolean',
    }),
  ).array(),
}).configure({ ref: 'StandardApplied' })

export type StandardApplied = typeof StandardAppliedSchema.infer

export const StatusPageSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a Status Page entry.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 125 || ctx.mustBe('at most 125 characters'))
    .describe(
      'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
    ),
  'published_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date time moment when a Status Page was published to be publicly available.'),
  'status_page_type?': type("'public' | 'private' | 'audience_specific'").describe(
    'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
  ),
  'url?': type('string.url').describe(
    "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
  ),
  'type?': type('string').describe(
    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
  ),
})
  .describe(
    'A Status Page with all the configuration needed to present the system status in a public or private manner.',
  )
  .configure({ ref: 'StatusPage' })

export type StatusPage = typeof StatusPageSchema.infer

export const StatusPageImpactSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a Impact entry.',
  ),
  'self?': type('string').describe('The API resource URL of the Impact.'),
  'description?': type('string').describe(
    'The description is a human-readable text that describes the Impact level.',
  ),
  'post_type?': type("'incident' | 'maintenance'").describe('The type of the Post.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Impact.',
  ),
})
  .describe(
    'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
  )
  .configure({ ref: 'StatusPageImpact' })

export type StatusPageImpact = typeof StatusPageImpactSchema.infer

export const StatusPagePostUpdateSchema = type({
  'id?': type('string').describe('The ID of the Post Update.'),
  'self?': type('string').describe('The path to which the Post Update resource is accessible.'),
  'post?': type({
    id: type('string').describe('Status page post unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Post'),
  'message?': type('string').describe('The message of the Post Update.'),
  'reviewed_status?': type("'approved' | 'not_reviewed'").describe(
    'The status of the Post Updates to retrieve.',
  ),
  'status?': type({
    id: type('string').describe('Status page Status unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Status'),
  'severity?': type({
    id: type('string').describe('Status page Severity unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Severity'),
  'impacted_services?': type(
    type(
      type({
        'service?': type({
          'id?': type('string').describe(
            'An unique identifier within Status Page scope that defines a Service entry.',
          ),
          'type?': type('string').describe(
            'The type of the object returned by the API - in this case, a Status Page Service.',
          ),
        }).describe('Status Page Service'),
        'impact?': type({
          'id?': type('string').describe(
            'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
          ),
          'type?': type('string').describe(
            'The type of the object returned by the API - in this case, a Status Page Impact.',
          ),
        }).describe('Status Page Impact'),
      }).describe('Status Page Post Update Impact'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe(
      'Impacted services represent the status page services affected by a post update, and its impact.',
    ),
  'update_frequency_ms?': type('number.integer | null').describe(
    'The frequency of the next Post Update in milliseconds.',
  ),
  'notify_subscribers?': type('boolean').describe(
    'Determines if the subscribers should be notified of the Post Update.',
  ),
  'reported_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the Post Update was reported.'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Post Update.',
  ),
})
  .describe('An update for a Post.')
  .configure({ ref: 'StatusPagePostUpdate' })

export type StatusPagePostUpdate = typeof StatusPagePostUpdateSchema.infer

export const StatusPagePostSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a single Post resource.',
  ),
  'self?': type('string').describe('The API resource URL of the Post.'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Post.',
  ),
  'post_type?': type("'incident' | 'maintenance'").describe('The type of the Post.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'linked_resource?': type({
    id: type('string').describe('Linked resource unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Linked resource'),
  'postmortem?': type({
    id: type('string').describe('Postmortem unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Postmortem'),
  'title?': type('string').describe('The title given to a Post.'),
  'starts_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time the Post intent becomes effective - only for maintenance post type.',
    ),
  'ends_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the Post intent is concluded - only for maintenance post type.'),
  'updates?': type(
    type(
      StatusPagePostUpdateSchema.describe(
        'Post Update associated to a given Post as a referenced or included resource',
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 50'))
    .describe('List of status_page_post_update references associated to a Post.'),
})
  .describe(
    'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
  )
  .configure({ ref: 'StatusPagePost' })

export type StatusPagePost = typeof StatusPagePostSchema.infer

export const StatusPagePostPostRequestSchema = type({
  type: type("'status_page_post'").describe(
    'The type of the object returned by the API - in this case, a Status Page Post.',
  ),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The title given to a Post.'),
  post_type: type("'incident' | 'maintenance'").describe('The type of the Post.'),
  starts_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time the Post intent becomes effective - only for maintenance post type.',
    ),
  ends_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the Post intent is concluded - only for maintenance post type.'),
  updates: type(
    type(
      type({
        'self?': type('string').describe(
          'The path to which the Post Update resource is accessible.',
        ),
        message: type('string')
          .narrow((data, ctx) => [...data].length <= 7500 || ctx.mustBe('at most 7500 characters'))
          .describe('The message of the Post Update.'),
        status: type({
          id: type('string').describe('Status page Status unique identifier'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Status Page Status'),
        severity: type({
          id: type('string').describe('Status page Severity unique identifier'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Status Page Severity'),
        impacted_services: type('unknown[]')
          .and(type('unknown[] >= 0'))
          .describe(
            'Impacted services represent the status page services affected by a post update, and its impact.',
          ),
        update_frequency_ms: type('number.integer | null').describe(
          'The frequency of the next Post Update in milliseconds.',
        ),
        notify_subscribers: type('boolean').describe(
          'Determines if the subscribers should be notified of the Post Update.',
        ),
        'reported_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time the Post Update was reported.'),
        type: type('string').describe(
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
        ),
      }).describe(
        'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 50'))
    .describe('Post Updates to be associated with a Post'),
  status_page: type({
    id: type('string').describe('Status page unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
})
  .describe('Request schema for creating/updating a given Status Page Post resource.')
  .configure({ ref: 'StatusPagePostPostRequest' })

export type StatusPagePostPostRequest = typeof StatusPagePostPostRequestSchema.infer

export const StatusPagePostPutRequestSchema = type({
  type: type("'status_page_post'").describe(
    'The type of the object returned by the API - in this case, a Status Page Post.',
  ),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The title given to a Post.'),
  post_type: type("'incident' | 'maintenance'").describe('The type of the Post.'),
  starts_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time the Post intent becomes effective - only for maintenance post type.',
    ),
  ends_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the Post intent is concluded - only for maintenance post type.'),
  status_page: type({
    id: type('string').describe('Status page unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
})
  .describe('Request schema for creating a given Status Page Post resource.')
  .configure({ ref: 'StatusPagePostPutRequest' })

export type StatusPagePostPutRequest = typeof StatusPagePostPutRequestSchema.infer

export const StatusPagePostUpdateRequestSchema = type({
  'self?': type('string').describe('The path to which the Post Update resource is accessible.'),
  post: type({
    id: type('string').describe('Status page post unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Post'),
  message: type('string')
    .narrow((data, ctx) => [...data].length <= 7500 || ctx.mustBe('at most 7500 characters'))
    .describe('The message of the Post Update.'),
  status: type({
    id: type('string').describe('Status page Status unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Status'),
  severity: type({
    id: type('string').describe('Status page Severity unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Severity'),
  impacted_services: type(
    type(
      type({
        service: type({
          id: type('string').describe(
            'An unique identifier within Status Page scope that defines a Service entry.',
          ),
          type: type('string').describe(
            'The type of the object - in this case, a Status Page Service.',
          ),
        }).describe('Status Page Service'),
        impact: type({
          id: type('string').describe(
            'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
          ),
          type: type('string').describe(
            'The type of the object - in this case, a Status Page Impact.',
          ),
        }).describe('Status Page Impact'),
      }).describe(
        'A Status Page Service and the Impact it has in a Post Update, as sent in a request.',
      ),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe(
      'Impacted services represent the status page services affected by a post update, and its impact.',
    ),
  update_frequency_ms: type('number.integer | null').describe(
    'The frequency of the next Post Update in milliseconds.',
  ),
  notify_subscribers: type('boolean').describe(
    'Determines if the subscribers should be notified of the Post Update.',
  ),
  'reported_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the Post Update was reported.'),
  type: type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Post Update.',
  ),
})
  .describe('Attributes for Post Update creation/update')
  .configure({ ref: 'StatusPagePostUpdateRequest' })

export type StatusPagePostUpdateRequest = typeof StatusPagePostUpdateRequestSchema.infer

export const StatusPagePostmortemSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a single Postmortem resource.',
  ),
  'self?': type('string').describe('The API resource URL of the Postmortem.'),
  'post?': type({
    id: type('string').describe('The id of the status page post.'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Post'),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('The message of the Postmortem (supports Rich-Text).'),
  'notify_subscribers?': type('boolean').describe(
    'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
  ),
  'reported_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the Postmortem was reported.'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
  ),
})
  .describe(
    'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
  )
  .configure({ ref: 'StatusPagePostmortem' })

export type StatusPagePostmortem = typeof StatusPagePostmortemSchema.infer

export const StatusPagePostmortemRequestSchema = type({
  type: type("'status_page_post_postmortem'").describe(
    'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
  ),
  post: type({
    id: type('string').describe('Status page post unique identifier'),
    type: type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page Post'),
  message: type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('The message of the Postmortem (supports Rich-Text).'),
  notify_subscribers: type('boolean').describe(
    'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
  ),
})
  .describe('Request to create/update a given Postmortem resource.')
  .configure({ ref: 'StatusPagePostmortemRequest' })

export type StatusPagePostmortemRequest = typeof StatusPagePostmortemRequestSchema.infer

export const StatusPageServiceSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a Service entry.',
  ),
  'self?': type('string').describe('The API resource URL of the Service.'),
  'name?': type('string').describe('The name of the Service.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'business_service?': type({
    id: type('string').describe('Business Service unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Business Service'),
  'type?': type('string').describe('A string that determines the schema of the object.'),
})
  .describe('A Service represents a PagerDuty service that is linked to a Status Page.')
  .configure({ ref: 'StatusPageService' })

export type StatusPageService = typeof StatusPageServiceSchema.infer

export const StatusPageSeveritySchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a Severity entry.',
  ),
  'self?': type('string').describe('The API resource URL of the Severity.'),
  'description?': type('string').describe(
    'The description is a human-readable text that describes the Severity level.',
  ),
  'post_type?': type("'incident' | 'maintenance'").describe('The type of the Post.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Severity.',
  ),
})
  .describe('A Severity represents a level of impact for a given Status Page post.')
  .configure({ ref: 'StatusPageSeverity' })

export type StatusPageSeverity = typeof StatusPageSeveritySchema.infer

export const StatusPageSubscriptionSchema = type({
  'channel?': type("'webhook' | 'email' | 'slack'").describe('The channel of the subscription.'),
  'contact?': type('string').describe(
    "The subscriber's contact - email address, webhook URL, etc...",
  ),
  'id?': type('string').describe('The ID of the Subscription.'),
  'self?': type('string').describe('The path in which the Subscription resource is accessible.'),
  'status?': type("'active' | 'pending' | 'suspended'").describe('The status of the Subscription.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'subscribable_object?': type({
    'id?': type('string').describe('The ID of the subscribed entity.'),
    'type?': type("'status_page' | 'status_page_service' | 'status_page_post'").describe(
      'The type of the subscribed entity.',
    ),
  }).describe('The subscribed entity for a given subscription.'),
  'type?': type('string').describe('A string that determines the schema of the object.'),
})
  .describe(
    'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
  )
  .configure({ ref: 'StatusPageSubscription' })

export type StatusPageSubscription = typeof StatusPageSubscriptionSchema.infer

export const StatusPageStatusSchema = type({
  'id?': type('string').describe(
    'An unique identifier within Status Page scope that defines a Status entry.',
  ),
  'self?': type('string').describe('The API resource URL of the Status.'),
  'description?': type('string').describe(
    'The description is a human-readable text that describes the Status level.',
  ),
  'post_type?': type("'incident' | 'maintenance'").describe('The type of the Post.'),
  'status_page?': type({
    id: type('string').describe('Status page unique identifier'),
    'type?': type('string').describe('A string that determines the schema of the object.'),
  }).describe('Status Page'),
  'type?': type('string').describe(
    'The type of the object returned by the API - in this case, a Status Page Status.',
  ),
})
  .describe(
    'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
  )
  .configure({ ref: 'StatusPageStatus' })

export type StatusPageStatus = typeof StatusPageStatusSchema.infer

export const WorkflowIntegrationSchema = type('unknown')
  .and(
    type({
      'id?': type('string').describe('The ID of the integration'),
      'type?': type('string').describe('The type of the resource'),
      'domain_name?': type('string').describe('Will be pagerduty.com'),
      'package_name?': type('string').describe('The package that the integration is part of'),
      'name?': type('string').describe('The name of the integration'),
      'description?': type('string').describe('The description of the integration'),
      'icon_svg?': type('string').describe('The svg string of the icon for the integration'),
      'tags?': type('string[]').describe('A list of tags applied to the integration'),
      'search_keywords?': type('string[]').describe(
        'A list of keywords that match this integration',
      ),
      'is_deprecated?': type('boolean').describe('Whether or not the integration is deprecated'),
      'entitled?': type('boolean').describe('Whether or not the integration is entitled'),
      'application?': type('string').describe(
        'The application that this integration is associated with',
      ),
      'configuration_schema?': type({}).describe(
        'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
      ),
      'secrets_schema?': type({}).describe(
        'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_by?': type(
        type({
          'type?': type("'user_reference'").describe('Type of the referenced object'),
          'id?': type('string').describe('Unique identifier of the user'),
          'summary?': type('string').describe("The user's name"),
          'html_url?': type('string.url').describe(
            'a URL at which the entity is uniquely displayed in the Web app',
          ),
          'self?': type('string.url').describe(
            'the API show URL at which the object is accessible',
          ),
        }),
      )
        .or('null')
        .describe('Reference to the user who created this connection'),
    }).describe('An Integration that can be used in a Workflow'),
  )
  .configure({ ref: 'WorkflowIntegration' })

export type WorkflowIntegration = typeof WorkflowIntegrationSchema.infer

export const WorkflowIntegrationConnectionSchema = type('unknown')
  .and(
    type({
      'id?': type('string').describe('The ID of the connection'),
      'type?': type('string').describe('The type of the connection'),
      'integration_id?': type('string').describe(
        'The integration ID that this connection is associated with',
      ),
      'name?': type('string').describe('The name given to the connection'),
      'service_url?': type('string').describe(
        'The URL of the service that this connection is associated with',
      ),
      'external_id?': type('string').describe(
        'The ID of the external system that this connection is used to connect to',
      ),
      'external_id_label?': type('string').describe(
        'The label of the external system that this connection is used to connect to',
      ),
      'scopes?': type(
        type('string').describe('The scopes that this connection has access to'),
      ).array(),
      'is_default?': type('boolean').describe(
        'Whether or not this connection is the default connection for this integration',
      ),
      'health?': type({
        'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
        'health_message?': type('string').describe(
          'A message describing the health of the connection',
        ),
        'last_checked_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp of the last health check'),
      }),
      'configuration?': type({}).describe('The configuration for this connection'),
      'secrets?': type({}).describe(
        'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
      ),
      'teams?': type(
        type({
          'team_id?': type('string').describe('The ID of the team'),
          'type?': "'team_reference'",
        }),
      )
        .array()
        .describe('The teams whose managers are allowed to use or edit this connection'),
      'apps?': type(
        type({
          'app_id?': type('string').describe('The ID of the app'),
          'type?': "'pd_app_reference'",
        }),
      )
        .array()
        .describe('The app IDs for this connection'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp of when the connection was created'),
      'created_by?': type(
        type({
          'type?': type("'user_reference'").describe('Type of the referenced object'),
          'id?': type('string').describe('Unique identifier of the user'),
          'summary?': type('string').describe("The user's name"),
          'html_url?': type('string.url').describe(
            'a URL at which the entity is uniquely displayed in the Web app',
          ),
          'self?': type('string.url').describe(
            'the API show URL at which the object is accessible',
          ),
        }),
      )
        .or('null')
        .describe('Reference to the user who created this connection'),
    }),
  )
  .configure({ ref: 'WorkflowIntegrationConnection' })

export type WorkflowIntegrationConnection = typeof WorkflowIntegrationConnectionSchema.infer

export const V3ErrorResponseSchema = type({
  error: type({
    message: 'string',
    code: 'number.integer',
    'errors?': type({ '[string]': 'string[]' }).describe(
      'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
    ),
  }),
}).configure({ ref: 'V3ErrorResponse' })

export type V3ErrorResponse = typeof V3ErrorResponseSchema.infer

export const CreateScheduleRequestSchema = type({
  schedule: type({
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    time_zone: type('string').describe('IANA timezone identifier'),
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
    'teams?': type(type({ id: 'string', type: "'team_reference'" }))
      .array()
      .describe('Teams to associate with this schedule'),
  }),
}).configure({ ref: 'CreateScheduleRequest' })

export type CreateScheduleRequest = typeof CreateScheduleRequestSchema.infer

export const UpdateScheduleRequestSchema = type({
  schedule: type({
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    time_zone: 'string',
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
    'teams?': type(type({ id: 'string', type: "'team_reference'" }))
      .array()
      .describe('Teams to associate with this schedule'),
  }).describe(
    '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
  ),
}).configure({ ref: 'UpdateScheduleRequest' })

export type UpdateScheduleRequest = typeof UpdateScheduleRequestSchema.infer

export const ZonedDateTimeSchema = type({
  date_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time'),
  time_zone: type('string').describe('IANA timezone identifier'),
})
  .describe(
    'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
  )
  .configure({ ref: 'ZonedDateTime' })

export type ZonedDateTime = typeof ZonedDateTimeSchema.infer

export const ShiftMemberSchema = type({
  type: type("'user_member' | 'empty_member'").describe(
    '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
  ),
  'user_id?': type('string').describe('The ID of the user. Required when type is `user_member`.'),
})
  .describe('A member (user) assigned to a shift or rotation slot')
  .configure({ ref: 'ShiftMember' })

export type ShiftMember = typeof ShiftMemberSchema.infer

export const EventAssignmentStrategySchema = type({
  type: "'rotating_member_assignment_strategy' | 'every_member_assignment_strategy'",
  'shifts_per_member?': type('number.integer >= 1').describe(
    'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
  ),
  members: type(type(ShiftMemberSchema).array()).and(type('1 <= unknown[] <= 60')),
})
  .describe(
    "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
  )
  .configure({ ref: 'EventAssignmentStrategy' })

export type EventAssignmentStrategy = typeof EventAssignmentStrategySchema.infer

export const EventSchema = type({
  id: 'string',
  type: "'schedule_event'",
  name: type('string').describe('Display name for this event'),
  start_time: ZonedDateTimeSchema,
  end_time: ZonedDateTimeSchema,
  effective_since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this event starts producing shifts (UTC)'),
  'effective_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this event stops producing shifts (UTC). Null means indefinite.'),
  recurrence: type('string[]').describe(
    'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
  ),
  assignment_strategy: EventAssignmentStrategySchema,
  'self?': 'string.url',
  'html_url?': 'string.url',
})
  .describe(
    'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
  )
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const RotationSchema = type({
  id: 'string',
  type: "'schedule_rotation'",
  'events?': type(EventSchema).array().describe('Events in this rotation'),
  'self?': 'string.url',
  'html_url?': 'string.url',
})
  .describe(
    "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
  )
  .configure({ ref: 'Rotation' })

export type Rotation = typeof RotationSchema.infer

export const ShiftSourceSchema = type({
  type: "'schedule_rotation' | 'custom_shift' | 'schedule_rotation_override' | 'custom_shift_override'",
  'rotation_id?': type('string').describe(
    'Present for schedule_rotation and schedule_rotation_override sources',
  ),
  'shift_id?': type('string').describe(
    'Present for custom_shift and custom_shift_override sources',
  ),
  'override_id?': type('string').describe(
    'Present for schedule_rotation_override and custom_shift_override sources',
  ),
})
  .describe('Where a computed shift assignment originated')
  .configure({ ref: 'ShiftSource' })

export type ShiftSource = typeof ShiftSourceSchema.infer

export const ComputedShiftAssignmentSchema = type({
  type: "'computed_shift_assignment'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  member: ShiftMemberSchema,
  source: ShiftSourceSchema,
})
  .describe('A single computed on-call assignment within the final schedule')
  .configure({ ref: 'ComputedShiftAssignment' })

export type ComputedShiftAssignment = typeof ComputedShiftAssignmentSchema.infer

export const FinalScheduleSchema = type({
  type: "'final_schedule'",
  rendered_coverage_percentage: type('number').describe(
    'Percentage of the requested time range that has on-call coverage (0–100)',
  ),
  computed_shift_assignments: type(ComputedShiftAssignmentSchema).array(),
})
  .describe(
    'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
  )
  .configure({ ref: 'FinalSchedule' })

export type FinalSchedule = typeof FinalScheduleSchema.infer

export const ScheduleResponseSchema = type({
  schedule: type({
    id: 'string',
    type: type("'schedule_v3'").describe(
      'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
    ),
    name: 'string',
    time_zone: 'string',
    'description?': 'string',
    'teams?': type(TeamReferenceSchema).array(),
    'escalation_policies?': type(EscalationPolicyReferenceSchema)
      .array()
      .describe('Escalation policies that reference this schedule'),
    'users?': type(UserReferenceSchema)
      .array()
      .describe('All users referenced in this schedule (only present when include[]=users)'),
    'rotations?': type(RotationSchema).array().describe('Rotations in this schedule'),
    'final_schedule?': FinalScheduleSchema,
    'http_cal_url?': type('string.url').describe('iCal HTTP feed URL for this schedule'),
    'web_cal_url?': type('string.url').describe('iCal webcal URL for this schedule'),
    'self?': 'string.url',
    'html_url?': 'string.url',
  }),
}).configure({ ref: 'ScheduleResponse' })

export type ScheduleResponse = typeof ScheduleResponseSchema.infer

export const RotationResponseSchema = type({ rotation: RotationSchema }).configure({
  ref: 'RotationResponse',
})

export type RotationResponse = typeof RotationResponseSchema.infer

export const CreateEventRequestSchema = type({
  event: type({
    name: type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
    ),
    'effective_until?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When this event stops producing shifts. Omit or null for indefinite.'),
    recurrence: type('string[]').describe(
      'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
    ),
    assignment_strategy: EventAssignmentStrategySchema,
  }),
}).configure({ ref: 'CreateEventRequest' })

export type CreateEventRequest = typeof CreateEventRequestSchema.infer

export const UpdateEventRequestSchema = type({
  event: type({
    name: type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Can be at most 12 months in the future.\n'),
    'effective_until?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    recurrence: type('string[]').describe(
      'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
    ),
    assignment_strategy: EventAssignmentStrategySchema,
  }),
})
  .describe(
    "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
  )
  .configure({ ref: 'UpdateEventRequest' })

export type UpdateEventRequest = typeof UpdateEventRequestSchema.infer

export const EventResponseSchema = type({ event: EventSchema }).configure({ ref: 'EventResponse' })

export type EventResponse = typeof EventResponseSchema.infer

export const ShiftAssignmentSchema = type({
  id: type('string').describe('Assignment ID'),
  type: "'shift_assignment'",
  member: ShiftMemberSchema,
})
  .describe('Assigns a member to a shift')
  .configure({ ref: 'ShiftAssignment' })

export type ShiftAssignment = typeof ShiftAssignmentSchema.infer

export const CustomShiftSchema = type({
  id: 'string',
  type: "'custom_shift'",
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  assignments: type(type(ShiftAssignmentSchema).array())
    .and(type('unknown[] == 1'))
    .describe('Exactly one assignment per custom shift'),
  'self?': 'string.url',
  'html_url?': 'string.url',
})
  .describe('An ad-hoc one-off shift outside of rotation events')
  .configure({ ref: 'CustomShift' })

export type CustomShift = typeof CustomShiftSchema.infer

export const CreateCustomShiftsRequestSchema = type({
  custom_shifts: type(
    type(
      type({
        type: "'custom_shift'",
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        assignments: type(
          type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
        ).and(type('unknown[] == 1')),
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
}).configure({ ref: 'CreateCustomShiftsRequest' })

export type CreateCustomShiftsRequest = typeof CreateCustomShiftsRequestSchema.infer

export const UpdateCustomShiftRequestSchema = type({
  custom_shift: type({
    type: "'custom_shift'",
    start_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    end_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    assignments: type(
      type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
    ).and(type('unknown[] == 1')),
  }).describe(
    'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
  ),
}).configure({ ref: 'UpdateCustomShiftRequest' })

export type UpdateCustomShiftRequest = typeof UpdateCustomShiftRequestSchema.infer

export const OverrideShiftSchema = type({
  id: 'string',
  type: "'override_shift'",
  'rotation_id?': type('string').describe(
    'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
  ),
  'custom_shift_id?': type('string').describe(
    'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  overridden_member: ShiftMemberSchema,
  overriding_member: ShiftMemberSchema,
  'self?': 'string.url',
  'html_url?': 'string.url',
})
  .describe(
    'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
  )
  .configure({ ref: 'OverrideShift' })

export type OverrideShift = typeof OverrideShiftSchema.infer

export const CreateOverridesRequestSchema = type({
  overrides: type(
    type(
      type({
        'type?': type("'override_shift'").describe('Optional.'),
        'rotation_id?': type('string').describe('Mutually exclusive with custom_shift_id'),
        'custom_shift_id?': type('string').describe('Mutually exclusive with rotation_id'),
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Must be within one year from now. A value in the past is set\nto the current time.\n',
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        overridden_member: ShiftMemberSchema,
        overriding_member: ShiftMemberSchema,
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
}).configure({ ref: 'CreateOverridesRequest' })

export type CreateOverridesRequest = typeof CreateOverridesRequestSchema.infer

export const UpdateOverrideRequestSchema = type({
  override: type({
    type: "'override_shift'",
    start_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    end_time: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'overridden_member?': ShiftMemberSchema,
    overriding_member: ShiftMemberSchema,
  }),
})
  .describe(
    'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
  )
  .configure({ ref: 'UpdateOverrideRequest' })

export type UpdateOverrideRequest = typeof UpdateOverrideRequestSchema.infer

export const HeaderAcceptParamsSchema = resolver(type('string'))
export const HeaderContentTypeParamsSchema = resolver(type("'application/json'"))
export const HeaderAuthorizationParamsSchema = resolver(
  type('string').and(/^Bearer [A-Za-z0-9\-._~+\/]+=*$/),
)
export const HeaderMCPAcceptParamsSchema = resolver(type("'application/json, text/event-stream'"))
export const AuditSinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AuditUntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AuditRootResourceTypesParamsSchema = resolver(
  type("'users' | 'teams' | 'schedules' | 'escalation_policies' | 'services' | 'ip_allow_lists'"),
)
export const AuditActorTypeParamsSchema = resolver(
  type("'user_reference' | 'api_key_reference' | 'app_reference'"),
)
export const AuditActorIdParamsSchema = resolver(type('string'))
export const AuditMethodTypeParamsSchema = resolver(
  type("'browser' | 'oauth' | 'api_token' | 'identity_provider' | 'other'").describe(
    'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
  ),
)
export const AuditMethodTruncatedTokenParamsSchema = resolver(type('string'))
export const AuditActionsParamsSchema = resolver(
  type("'create' | 'update' | 'delete'").describe('The action executed on the aggregate\n'),
)
export const OffsetLimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OffsetOffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OffsetTotalParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const StatusPageLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0 & number.integer <= 100'),
)
export const StatusPageOffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const AutomationActionsNameParamsSchema = resolver(type('string'))
export const AutomationActionsRunnersIncludeParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'associated_actions'[]").narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  ),
)
export const AutomationActionsRunnerIdParamsSchema = resolver(type('string'))
export const AutomationActionsClassificationParamsSchema = resolver(
  AutomationActionsActionClassificationEnumSchema,
)
export const AutomationActionsActionTypeParamsSchema = resolver(
  type("'script' | 'process_automation'"),
)
export const AutomationActionsTeamIdParamsSchema = resolver(type('string'))
export const AutomationActionsServiceIdParamsSchema = resolver(type('string'))
export const AutomationActionsInvocationStateParamsSchema = resolver(
  type(
    "'prepared' | 'created' | 'sent' | 'queued' | 'running' | 'aborted' | 'completed' | 'error' | 'unknown'",
  ).describe(
    'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
  ),
)
export const AutomationActionsNotInvocationStateParamsSchema = resolver(
  AutomationActionsInvocationStateSchemaParamsSchema,
)
export const AutomationActionsIncidentIdParamsSchema = resolver(type('string'))
export const AutomationActionsActionIdParamsSchema = resolver(type('string'))
export const IncidentListLimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const IncidentTypeIdOrNameParamsSchema = resolver(type('string'))
export const IncidentTypeIdOrNameDubParamsSchema = resolver(type('string'))
export const IncidentTypeListFilterParamsSchema = resolver(type("'enabled' | 'disabled' | 'all'"))
export const IncidentReviewsLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const IncidentReviewsCreatedSinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const IncidentReviewsCreatedUntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const IncidentReviewsStatusParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'started' | 'in_review' | 'completed'").array(),
  ),
)
export const IncidentReviewsStatusNotParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'started' | 'in_review' | 'completed'").array(),
  ),
)
export const IncidentReviewsStatusNotEmptyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncidentReviewsHasOpenActionItemsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncidentReviewActionItemsAssigneeParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IncidentReviewActionItemsAssigneeNotParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncidentReviewActionItemsStatusParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IncidentReviewActionItemsStatusNotParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PastIncidentsLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 999'),
)
export const PastIncidentsTotalParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CursorLimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CursorCursorParamsSchema = resolver(type('string'))
export const EarlyAccessAnalyticsParamsSchema = resolver(type("'analytics-v2'"))
export const EarlyAccessBisParamsSchema = resolver(type('string'))
export const EarlyAccessStatusDashboardsParamsSchema = resolver(type('string'))
export const WebhooksFilterTypeParamsSchema = resolver(type("'account' | 'service' | 'team'"))
export const WebhooksFilterIdParamsSchema = resolver(type('string'))
export const OauthDelegationIdParamsSchema = resolver(type('string'))
export const OauthDelegationStatusParamsSchema = resolver(type("'issued' | 'revoked'"))
export const OauthDelegationTypeParamsSchema = resolver(type("'mobile' | 'web'"))
export const OauthDelegationFilterTypeParamsSchema = resolver(
  type("'mobile' | 'web' | 'integration'"),
)
export const OauthDelegationUserIdParamsSchema = resolver(type('string'))
export const OauthDelegationRequestedAtEndParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const OauthClientIdParamsSchema = resolver(type('string'))
export const IdParamsSchema = resolver(type('string'))
export const IdsParamsSchema = resolver(type('string'))
export const ResponderIdParamsSchema = resolver(type('string'))
export const EntityTypeParamsSchema = resolver(type("'users' | 'teams' | 'escalation_policies'"))
export const BusinessServiceIdParamsSchema = resolver(type('string'))
export const TeamIdParamsSchema = resolver(type('string'))
export const TeamUserIdParamsSchema = resolver(type('string'))
export const TeamEscalationPolicyIdParamsSchema = resolver(type('string'))
export const EscalationPolicyEscalationRuleIdParamsSchema = resolver(type('string'))
export const ImpactsAdditionalFieldsParamsSchema = resolver(
  type("'services.highest_impacting_priority' | 'total_impacted_count'"),
)
export const IncludeAddonParamsSchema = resolver(type("'services'"))
export const IncludeEscalationPolicyParamsSchema = resolver(
  type("'services' | 'teams' | 'targets' | 'escalation_rule_assignment_strategies'"),
)
export const IncludeDeprecatedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeLogEntryParamsSchema = resolver(
  type("'incidents' | 'services' | 'channels' | 'teams'"),
)
export const IncludeUserParamsSchema = resolver(
  type("'contact_methods' | 'notification_rules' | 'teams' | 'subdomains'"),
)
export const IncludeUserDetailParamsSchema = resolver(
  type("'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'"),
)
export const IncludeMaintenanceWindowParamsSchema = resolver(type("'teams' | 'services' | 'users'"))
export const IncludeTeamsParamsSchema = resolver(type("'privileges'"))
export const IncludeTeamsMembersParamsSchema = resolver(type("'users'"))
export const IncludeTriggersParamsSchema = resolver(type("'triggers'"))
export const SortByEscalationPolicyParamsSchema = resolver(
  type("'name' | 'name:asc' | 'name:desc'"),
)
export const SortByServiceParamsSchema = resolver(type("'name' | 'name:asc' | 'name:desc'"))
export const ScheduleOverflowParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ScheduleOverrideIdParamsSchema = resolver(type('string'))
export const TeamIdsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const TimeZoneParamsSchema = resolver(type('string'))
export const IncidentListTimeZoneParamsSchema = resolver(type('string'))
export const ScheduleTimeZoneParamsSchema = resolver(type('string'))
export const ScheduleListTimeZoneParamsSchema = resolver(type('string'))
export const SessionConfigurationTypeParamsSchema = resolver(type("'mobile' | 'web'"))
export const OptionalSessionConfigurationTypeParamsSchema = resolver(type("'mobile' | 'web'"))
export const ServiceIdParamsSchema = resolver(type('string'))
export const ServicesParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IntegrationIdParamsSchema = resolver(type('string'))
export const IntegrationIdsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const LogEntryIsOverviewParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UrlSlugParamsSchema = resolver(type('string'))
export const DateRangeParamsSchema = resolver(type("'all'"))
export const IncidentKeyParamsSchema = resolver(type('string'))
export const IncidentServicesParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const IncidentAssignedToUserParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const IncidentUrgenciesParamsSchema = resolver(type("'high' | 'low'"))
export const FromHeaderParamsSchema = resolver(type('string.email'))
export const OptionalFromHeaderParamsSchema = resolver(type('string.email'))
export const UserContactMethodIdParamsSchema = resolver(type('string'))
export const UserNotificationRuleIdParamsSchema = resolver(type('string'))
export const UserStatusUpdateNotificationRuleIdParamsSchema = resolver(type('string'))
export const OncallHandoffNotificationRuleIdParamsSchema = resolver(type('string'))
export const SessionIdParamsSchema = resolver(type('string'))
export const TypeParamsSchema = resolver(type('string'))
export const AlertKeyParamsSchema = resolver(type('string'))
export const ResponsePlayIdParamsSchema = resolver(type('string'))
export const QueryParamsSchema = resolver(type('string'))
export const TagQueryParamsSchema = resolver(type('string'))
export const AddonServicesParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const AddonFilterParamsSchema = resolver(type("'full_page_addon' | 'incident_show_addon'"))
export const ChangeSinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(/YYYY-MM-DDThh:mm:ssZ/),
)
export const ChangeUntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(/YYYY-MM-DDThh:mm:ssZ/),
)
export const UserIdsEscalationPoliciesParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const ExtensionObjectIdParamsSchema = resolver(type('string'))
export const ExtensionSchemaIdParamsSchema = resolver(type('string'))
export const IncludeExtensionsParamsSchema = resolver(
  type("'extension_objects' | 'extension_schemas'"),
)
export const IncludeExtensionsIdParamsSchema = resolver(
  type("'extension_schemas' | 'extension_objects' | 'temporarily_disabled'"),
)
export const IncludeIncidentWorkflowChildrenParamsSchema = resolver(type("'steps' | 'team'"))
export const StatusesIncidentsParamsSchema = resolver(
  type("'triggered' | 'acknowledged' | 'resolved'"),
)
export const SortByIncidentsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type('string[]')
        .and(type('unknown[] <= 2'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const IncludeIncidentsParamsSchema = resolver(
  type(
    "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
  ),
)
export const IncludeIncidentParamsSchema = resolver(
  type(
    "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'custom_fields' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
  ),
)
export const SinceIncidentsParamsSchema = resolver(type('string'))
export const UntilIncidentsParamsSchema = resolver(type('string'))
export const StatusesIncidentAlertsParamsSchema = resolver(type("'triggered' | 'resolved'"))
export const SortByIncidentAlertsParamsSchema = resolver(
  type(
    "'created_at' | 'resolved_at' | 'created_at:asc' | 'created_at:desc' | 'resolved_at:asc' | 'resolved_at:desc'",
  ),
)
export const IncludeIncidentAlertsParamsSchema = resolver(
  type("'services' | 'first_trigger_log_entries' | 'incidents'"),
)
export const AlertIdParamsSchema = resolver(type('string'))
export const StatusesIncidentCountParamsSchema = resolver(
  type("'triggered' | 'acknowledged' | 'resolved' | 'any' | 'all'"),
)
export const FilterMaintenanceWindowsParamsSchema = resolver(
  type("'past' | 'future' | 'ongoing' | 'open' | 'all'"),
)
export const SinceNotificationsParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UntilNotificationsParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FilterNotificationsParamsSchema = resolver(
  type("'sms_notification' | 'email_notification' | 'phone_notification' | 'push_notification'"),
)
export const IncludeNotificationsParamsSchema = resolver(type("'users'"))
export const IncludeOncallsParamsSchema = resolver(
  type("'escalation_policies' | 'users' | 'schedules'"),
)
export const UserIdsOncallsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const EscalationPolicyIdsOncallsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const ScheduleIdsOncallsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const SinceOncallsParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UntilOncallsParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const EarliestOncallsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const FilterForManualRunParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const RuleIdParamsSchema = resolver(type('string'))
export const SinceSchedulesParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UntilSchedulesParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const EditableSchedulesParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const OverflowSchedulesParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeServicesParamsSchema = resolver(
  type("'escalation_policies' | 'teams' | 'integrations' | 'auto_pause_notifications_parameters'"),
)
export const ServiceNameParamsSchema = resolver(type('string'))
export const IncludeServicesIdParamsSchema = resolver(
  type("'escalation_policies' | 'teams' | 'auto_pause_notifications_parameters' | 'integrations'"),
)
export const IncludeServicesIntegrationsParamsSchema = resolver(type("'services' | 'vendors'"))
export const ReassignmentTeamParamsSchema = resolver(type('string'))
export const IncludeNotificationRulesParamsSchema = resolver(type("'contact_methods'"))
export const AdditionalDetailsParamsSchema = resolver(type("'incident'"))
export const IncludeSchedulesParamsSchema = resolver(
  type("'schedule_layers' | 'overrides_subschedule' | 'final_schedule'"),
)
export const IncludeNextOncallForUserParamsSchema = resolver(type('string'))
export const SortByEventOrchestrationParamsSchema = resolver(
  type(
    "'name:asc' | 'name:desc' | 'routes:asc' | 'routes:desc' | 'created_at:asc' | 'created_at:desc'",
  ),
)
export const EventOrchestrationIdParamsSchema = resolver(type('string'))
export const EventOrchestrationIntegrationIdParamsSchema = resolver(type('string'))
export const EventOrchestrationCacheVariableIdParamsSchema = resolver(type('string'))
export const UrgencyParamsSchema = resolver(type("'high' | 'low' | 'all'"))
export const TemplateQueryParamsSchema = resolver(type('string'))
export const TemplateTypeParamsSchema = resolver(type('string'))
export const SortByTemplateParamsSchema = resolver(
  type("'name' | 'name:asc' | 'name:desc' | 'created_at' | 'created_at:asc' | 'created_at:desc'"),
)
export const ScheduleIdParamsSchema = resolver(type('string'))
export const ScheduleSinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ScheduleUntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const PausedIncidentReportsServiceIdParamsSchema = resolver(type('string'))
export const PausedIncidentReportsSuspendedByParamsSchema = resolver(type("'auto_pause' | 'rules'"))
export const TriggersFilterWorkflowIdParamsSchema = resolver(type('string'))
export const TriggersFilterWorkflowNameContainsParamsSchema = resolver(type('string'))
export const TriggersFilterIncidentIdParamsSchema = resolver(type('string'))
export const TriggersFilterServiceIdParamsSchema = resolver(type('string'))
export const TriggersFilterTriggerTypeParamsSchema = resolver(
  type("'manual' | 'conditional' | 'incident_type'"),
)
export const TriggersFilterIsDisabledParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TriggersPathTriggerIdParamsSchema = resolver(type('string'))
export const TriggersPathServiceIdParamsSchema = resolver(type('string'))
export const TriggersPathTriggerTypeParamsSchema = resolver(type("'manual' | 'conditional'"))
export const TriggersSortByParamsSchema = resolver(
  type(
    "'workflow_id' | 'workflow_id asc' | 'workflow_id desc' | 'workflow_name' | 'workflow_name asc' | 'workflow_name desc'",
  ),
)
export const ActionsFilterKeywordParamsSchema = resolver(type('string'))
export const NoteIdParamsSchema = resolver(type('string'))
export const EnablementFeatureNameParamsSchema = resolver(type("'aiops'"))
export const IncludeCustomfieldsFieldParamsSchema = resolver(type("'field_options'"))
export const IncludeCustomfieldsFieldConfigurationParamsSchema = resolver(type("'fields'"))
export const FieldIdParamsSchema = resolver(type('string'))
export const FieldOptionIdParamsSchema = resolver(type('string'))
export const FieldConfigurationIdParamsSchema = resolver(type('string'))
export const IncludeRulesetMigratedMetadataParamsSchema = resolver(type("'migrated_metadata'"))
export const ActiveStandardParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ResourceIdStandardParamsSchema = resolver(type('string'))
export const ResourceTypeStandardParamsSchema = resolver(type("'technical_services'"))
export const ResourceIdsStandardParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IdStandardParamsSchema = resolver(type('string'))
export const QueryResourceTypeStandardParamsSchema = resolver(type("'technical_service'"))
export const OffsetAfterParamsSchema = resolver(type('string'))
export const OffsetBeforeParamsSchema = resolver(type('string'))
export const StatusPageIdParamsSchema = resolver(type('string'))
export const StatusPageTypeParamsSchema = resolver(
  type("'public' | 'private' | 'audience_specific'"),
)
export const StatusPageImpactIdParamsSchema = resolver(type('string'))
export const StatusPageImpactPostTypeParamsSchema = resolver(type("'incident' | 'maintenance'"))
export const StatusPagePostUpdateIdParamsSchema = resolver(type('string'))
export const StatusPagePostUpdateReviewedStatusParamsSchema = resolver(
  type("'approved' | 'not_reviewed'"),
)
export const StatusPagePostIdParamsSchema = resolver(type('string'))
export const StatusPagePostTypeParamsSchema = resolver(type("'incident' | 'maintenance'"))
export const StatusPagePostReviewedStatusParamsSchema = resolver(
  type("'approved' | 'not_reviewed'"),
)
export const StatusPagePostStatusParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const StatusPagePostIncludeParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to("'status_page_post_update'[]"),
)
export const StatusPageServiceIdParamsSchema = resolver(type('string'))
export const StatusPageSeverityIdParamsSchema = resolver(type('string'))
export const StatusPageSeverityPostTypeParamsSchema = resolver(type("'incident' | 'maintenance'"))
export const StatusPageStatusIdParamsSchema = resolver(type('string'))
export const StatusPageStatusPostTypeParamsSchema = resolver(type("'incident' | 'maintenance'"))
export const StatusPageSubscriptionIdParamsSchema = resolver(type('string'))
export const StatusPageSubscriptionStatusParamsSchema = resolver(
  type("'active' | 'pending' | 'suspended'"),
)
export const StatusPageSubscriptionChannelParamsSchema = resolver(
  type("'webhook' | 'email' | 'slack'"),
)
export const ApplicationParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const WorkflowIntegrationsIntegrationIdParamsSchema = resolver(type('string'))
export const NameParamsSchema = resolver(type('string'))
export const SreMemoriesServiceIdParamsSchema = resolver(type('string'))
export const SreMemoriesIncidentIdParamsSchema = resolver(type('string'))
export const SreMemoriesTypeParamsSchema = resolver(
  type("'runbook' | 'service_profile' | 'incident_playbook'"),
)
export const SreMemoriesLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const ScheduleV3IdParamsSchema = resolver(type('string'))
export const ScheduleV3RotationIdParamsSchema = resolver(type('string'))
export const ScheduleV3EventIdParamsSchema = resolver(type('string'))
export const ScheduleV3CustomShiftIdParamsSchema = resolver(type('string'))
export const ScheduleV3OverrideIdParamsSchema = resolver(type('string'))
export const ScheduleV3SinceParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ScheduleV3UntilParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ScheduleV3TimeZoneParamsSchema = resolver(type('string'))
export const ScheduleV3OverflowParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ScheduleV3IncludeParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'final_schedule' | 'users'").array(),
  ),
)
export const ScheduleV3LimitRotationsEventsParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 1000'),
)
export const ScheduleV3LimitSchedulesParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const ScheduleV3UserIdParamsSchema = resolver(type('string'))
export const ScheduleV3OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const ScheduleV3SinceRequiredParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ScheduleV3UntilRequiredParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const RecommendationActionsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'suppress' | 'severity' | 'priority'")
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const RecommendationLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 50'),
)
export const RecommendationServiceIdQueryParamsSchema = resolver(type('string'))
export const RecommendationServiceIdsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const RecommendationIdParamsSchema = resolver(type('string'))
export const RecommendationRuleIdParamsSchema = resolver(type('string'))
export const EventEnrichmentIdParamsSchema = resolver(type('string'))
export const EnrichmentAssociationTypeParamsSchema = resolver(
  type("'service' | 'event_orchestration'"),
)
export const EnrichmentIncludeParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to("'privileges'[]"),
)
export const EnrichmentSchemaIdParamsSchema = resolver(type('string.uuid'))
export const EnrichmentRecordIdParamsSchema = resolver(type('string'))
export const EnrichmentCsvFilenameParamsSchema = resolver(type('string'))
export const EnrichmentRecordsLimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100'),
)
export const EnrichmentRecordsCursorParamsSchema = resolver(type('string'))
export const ServicenowIntegrationIdParamsSchema = resolver(type('string'))
export const ServicenowTableIdParamsSchema = resolver(type('string'))
export const ServicenowCredentialsIdParamsSchema = resolver(type('string'))
export const ScribeTranscriptFormatParamsSchema = resolver(type("'enhanced' | 'raw'"))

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
        type({
          cache_variable: type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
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
        type({
          cache_variable: type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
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
        type(
          type(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ).or(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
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
        type(
          type(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ).or(
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
        ).or(OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response),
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
        type({
          'id?': type('string').describe('The ID of the connection'),
          'type?': type('string').describe('The type of the connection'),
          'integration_id?': type('string').describe(
            'The integration ID that this connection is associated with',
          ),
          name: type('string').describe('The name given to the connection'),
          'service_url?': type('string').describe(
            'The URL of the service that this connection is associated with',
          ),
          'external_id?': type('string').describe(
            'The ID of the external system that this connection is used to connect to',
          ),
          'external_id_label?': type('string').describe(
            'The label of the external system that this connection is used to connect to',
          ),
          'scopes?': type(
            type('string').describe('The scopes that this connection has access to'),
          ).array(),
          'is_default?': type('boolean').describe(
            'Whether or not this connection is the default connection for this integration',
          ),
          'health?': type({
            'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
            'health_message?': type('string').describe(
              'A message describing the health of the connection',
            ),
            'last_checked_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the last health check'),
          }),
          'configuration?': type({}).describe(
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          ),
          secrets: type({}).describe(
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          ),
          'teams?': type(
            type({
              'team_id?': type('string').describe('The ID of the team'),
              'type?': "'team_reference'",
            }),
          )
            .array()
            .describe('The teams whose managers are allowed to use or edit this connection'),
          'apps?': type(
            type({
              'app_id?': type('string').describe('The ID of the app'),
              'type?': "'pd_app_reference'",
            }),
          )
            .array()
            .describe('The app IDs for this connection'),
        }).describe('Create a new connection for a Workflow Integration'),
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
        type({
          'id?': type('string').describe('The ID of the connection'),
          'type?': type('string').describe('The type of the connection'),
          'integration_id?': type('string').describe(
            'The integration ID that this connection is associated with',
          ),
          name: type('string').describe('The name given to the connection'),
          'service_url?': type('string').describe(
            'The URL of the service that this connection is associated with',
          ),
          'external_id?': type('string').describe(
            'The ID of the external system that this connection is used to connect to',
          ),
          'external_id_label?': type('string').describe(
            'The label of the external system that this connection is used to connect to',
          ),
          'scopes?': type(
            type('string').describe('The scopes that this connection has access to'),
          ).array(),
          'is_default?': type('boolean').describe(
            'Whether or not this connection is the default connection for this integration',
          ),
          'health?': type({
            'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
            'health_message?': type('string').describe(
              'A message describing the health of the connection',
            ),
            'last_checked_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the last health check'),
          }),
          'configuration?': type({}).describe(
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          ),
          secrets: type({}).describe(
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          ),
          'teams?': type(
            type({
              'team_id?': type('string').describe('The ID of the team'),
              'type?': "'team_reference'",
            }),
          )
            .array()
            .describe('The teams whose managers are allowed to use or edit this connection'),
          'apps?': type(
            type({
              'app_id?': type('string').describe('The ID of the app'),
              'type?': "'pd_app_reference'",
            }),
          )
            .array()
            .describe('The app IDs for this connection'),
        }).describe('Update a connection for a Workflow Integration'),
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
      schema: resolver(type({ event_enrichment: EventEnrichmentSchema })),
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
      schema: resolver(type({ event_enrichment: EventEnrichmentSchema })),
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
      schema: resolver(type({ 'default?': type(EventEnrichmentReferenceSchema).or('null') })),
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
      schema: resolver(type({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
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
      schema: resolver(type({ associations: type(EventEnrichmentAssociationSchema).array() })),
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
      schema: resolver(type({ associations: type(EventEnrichmentAssociationSchema).array() })),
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
        type({
          'integration_type?': type("'CSV'").describe(
            'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
          ),
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the enrichment schema.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Description of this set of enrichment data.'),
          fields: type(
            type(
              type({
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  )
                  .describe(
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                  ),
                type: type("'query' | 'enriched'").describe(
                  'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                ),
              }),
            ).array(),
          )
            .and(type('2 <= unknown[] <= 25'))
            .describe(
              'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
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
        type({
          file: type('File').describe(
            'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
          ),
        }),
      ),
    },
    'text/csv': {
      schema: resolver(
        type('string').describe(
          'The raw CSV content (max 10 MB). Provide the filename via the `filename` query parameter.',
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
        type({
          schema: type({
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Display name of the enrichment schema.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              )
              .describe('Description of this set of enrichment data.'),
          }),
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
        type({ file: type('File').describe('The CSV file to upload (max 10 MB).') }),
      ),
    },
    'text/csv': {
      schema: resolver(
        type('string').describe(
          'The raw CSV content (max 10 MB). Optionally provide the filename via the `filename` query parameter.',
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
        type({
          schema_id: type('string.uuid').describe('The ID of the enrichment schema to query.'),
          query: type(
            type(
              type({
                field: type('string').describe('The query field name.'),
                value: type('string').describe('The value to match for this field.'),
              }),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 3'))
            .describe(
              'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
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
        type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('The name of the integration.'),
          'description?': type('string')
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
            .describe('An optional description of the integration.'),
          cmdb_tables: type(type(ServiceNowTableInputSchema).array())
            .and(type('1 <= unknown[] <= 8'))
            .describe(
              'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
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
      schema: resolver(type({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(type({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(type({ credentials: ServiceNowCredentialsInputSchema })),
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
      schema: resolver(type({ credentials: ServiceNowCredentialsSchema })),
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
        type({
          'error?': type({
            'code?': 'number.integer',
            'message?': type('string').describe('Error message string'),
            'errors?': type(type('string').describe('Human-readable error details')).array(),
          }),
        }).describe('Generic error response from the PagerDuty API'),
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
        type({
          'cache_variables?': type(
            type(
              type(OrchestrationCacheVariableRecentValueSchema).or(
                OrchestrationCacheVariableTriggerEventCountSchema,
              ),
            ).or(OrchestrationCacheVariableExternalDataSchema),
          ).array(),
        }),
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
        type({
          'cache_variable?': type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        }),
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
        type(
          type(
            type({
              cache_variable_data: type('string').describe(
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              ),
              'updated_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date/time the cache variable data was last updated.'),
            }),
          ).or(
            type({
              cache_variable_data: type('number').describe(
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              ),
              'updated_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date/time the cache variable data was last updated.'),
            }),
          ),
        ).or(
          type({
            cache_variable_data: type('boolean').describe(
              'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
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
        type({
          'cache_variable?': type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        }),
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
        type({
          'cache_variable?': type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        }),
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
        type({ 'active?': type('boolean').describe('The status of the service orchestration.') }),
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
        type({
          'recommended_rules?': type(RecommendedRuleSchema).array(),
          'next_cursor?': type('string | null').describe(
            'Cursor to retrieve the next page of results. Null if there are no more results.',
          ),
        }),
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
      schema: resolver(type({ 'status?': "'ok'" })),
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
      schema: resolver(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
      schema: resolver(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
      schema: resolver(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
      schema: resolver(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema })),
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
      schema: resolver(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema })),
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
        type({
          'associations?': type(EventEnrichmentAssociationSchema).array(),
          'limit?': 'number.integer',
          'offset?': 'number.integer',
          'more?': 'boolean',
          'total?': 'number.integer | null',
        }),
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
      schema: resolver(type({ 'status?': "'created'" })),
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
        type({
          'associations?': type(
            type({
              'status?': type('number.integer').describe(
                'The HTTP status code for this individual association attempt.',
              ),
              'errors?': type('string[]').describe(
                'Error messages for this association attempt, if any.',
              ),
              'association?': type({
                'type?': "'service_reference' | 'event_orchestration_reference'",
                'id?': 'string',
              }),
            }),
          ).array(),
        }),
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
      schema: resolver(type({ 'status?': "'ok'" })),
      examples: { response: { summary: 'Example Response', value: { status: 'ok' } } },
    },
  },
}
export const EnrichmentSchemaPostResponseResponse = {
  description: 'The enrichment schema was created successfully.',
  content: {
    'application/json': {
      schema: resolver(type({ 'schema?': EnrichmentSchemaSchema })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(type('unknown').describe('Attaches SME and Runbook URLs to Incident')),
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
      schema: resolver(type({ 'schema?': EnrichmentSchemaSchema })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(type('unknown').describe('Auto generated schema from CSV upload')),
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
      schema: resolver(type({ 'schema?': EnrichmentSchemaSchema })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(type('unknown').describe('Attaches SME and Runbook URLs to Incident')),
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
        type({
          'schemas?': type(EnrichmentSchemaSchema)
            .array()
            .describe('The list of enrichment schemas.'),
        }),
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
      schema: resolver(type({ 'schema?': EnrichmentSchemaSchema })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              type('unknown').describe('Attaches SME and Runbook URLs to incidents'),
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
      schema: resolver(type({ 'schema?': EnrichmentSchemaSchema })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(type('unknown').describe('Attaches SME and Runbook URLs to Incident')),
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
        type({
          'upload_id?': type('string.uuid').describe(
            'Unique identifier for the CSV upload operation.',
          ),
          'schema_id?': type('string.uuid').describe(
            'The schema the CSV data is being uploaded to.',
          ),
          'filename?': type('string | null').describe(
            'Original filename of the uploaded CSV file.',
          ),
          'size_bytes?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Size of the uploaded file in bytes.'),
          'status?': type('string').describe('Status of the upload operation.'),
          'accepted_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the upload was accepted.'),
        }),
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
        type({
          'schema_id?': type('string.uuid').describe('The schema the records belong to.'),
          'records?': type(EnrichmentRecordSchema)
            .array()
            .describe('The page of enrichment records.'),
          'next_cursor?': type('string | null').describe(
            'Cursor for fetching the next page, or `null` if there are no more pages.',
          ),
        }),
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
      schema: resolver(type({ 'record?': EnrichmentRecordSchema })),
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
        type({
          'records?': type(EnrichmentRecordSchema)
            .array()
            .describe('The enrichment records matching the query.'),
        }),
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
      schema: resolver(type({ 'integration?': ServiceNowIntegrationSchema })),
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
      schema: resolver(type({ 'integration?': ServiceNowIntegrationSchema })),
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
        type({
          'integrations?': type(ServiceNowIntegrationSchema)
            .array()
            .describe('The list of ServiceNow enrichment integrations.'),
        }),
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
      schema: resolver(type({ 'cmdb_table?': ServiceNowTableSchema })),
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
      schema: resolver(type({ 'cmdb_table?': ServiceNowTableSchema })),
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
        type({
          'status?': type('string').describe('The outcome of the enable operation.'),
          'message?': type('string').describe('A human-readable message describing the result.'),
        }),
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
        type({
          'enrichment_data?': type(type({ '[string]': 'string' }))
            .array()
            .describe(
              'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
            ),
        }),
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
      schema: resolver(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
      schema: resolver(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
      schema: resolver(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
