import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ServiceNowFieldMappingSchema = Type.Object(
  {
    servicenow_field: Type.String({
      description:
        'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
    }),
    event_field: Type.String({
      description: 'The event field that the ServiceNow value is mapped to.',
    }),
    type: Type.Optional(
      Type.Union([Type.Literal('query'), Type.Literal('enriched'), Type.Literal('discriminator')], {
        description:
          "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
      }),
    ),
  },
  { ref: 'ServiceNowFieldMapping' },
)

export type ServiceNowFieldMapping = Static<typeof ServiceNowFieldMappingSchema>

export const ServiceNowTableSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
        readOnly: true,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description:
          'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
      }),
    ),
    ci_table_name: Type.Optional(
      Type.String({
        description:
          'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
      }),
    ),
    query_filter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
        }),
        Type.Null(),
      ]),
    ),
    field_mappings: Type.Optional(
      Type.Array(ServiceNowFieldMappingSchema, {
        description:
          'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('disabled'),
          Type.Literal('syncing'),
          Type.Literal('active'),
          Type.Literal('error'),
        ],
        {
          description:
            'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
          readOnly: true,
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the table configuration was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the table configuration was last updated.',
        readOnly: true,
      }),
    ),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ServiceNowTable' },
)

export type ServiceNowTable = Static<typeof ServiceNowTableSchema>

export const ServiceNowCredentialsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
        readOnly: true,
      }),
    ),
    instance_endpoint: Type.Optional(
      Type.String({
        description:
          'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The ServiceNow password. Only accepted in requests and never returned in responses.',
        writeOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the credentials were created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the credentials were last updated.',
        readOnly: true,
      }),
    ),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date/time the credentials were deleted, or `null` if they have not been deleted.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ServiceNowCredentials' },
)

export type ServiceNowCredentials = Static<typeof ServiceNowCredentialsSchema>

export const ServiceNowIntegrationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the integration.' })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description of the integration.' }),
        Type.Null(),
      ]),
    ),
    cmdb_tables: Type.Optional(
      Type.Array(ServiceNowTableSchema, {
        description:
          'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
      }),
    ),
    credentials: Type.Optional(Type.Union([ServiceNowCredentialsSchema, Type.Null()])),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the integration was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the integration was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ServiceNowIntegration' },
)

export type ServiceNowIntegration = Static<typeof ServiceNowIntegrationSchema>

export const ServiceNowFieldMappingInputSchema = Type.Object(
  {
    servicenow_field: Type.String({
      description:
        'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
    }),
    event_field: Type.String({
      description: 'The event field that the ServiceNow value is mapped to.',
    }),
    type: Type.Optional(
      Type.Literal('query', {
        description:
          'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
      }),
    ),
  },
  { ref: 'ServiceNowFieldMappingInput' },
)

export type ServiceNowFieldMappingInput = Static<typeof ServiceNowFieldMappingInputSchema>

export const ServiceNowTableInputSchema = Type.Object(
  {
    display_name: Type.String({
      description:
        'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
    }),
    ci_table_name: Type.String({
      description:
        'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
    }),
    query_filter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
        }),
        Type.Null(),
      ]),
    ),
    field_mappings: Type.Array(ServiceNowFieldMappingInputSchema, {
      minItems: 2,
      maxItems: 20,
      description:
        'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
    }),
  },
  { ref: 'ServiceNowTableInput' },
)

export type ServiceNowTableInput = Static<typeof ServiceNowTableInputSchema>

export const ServiceNowCredentialsInputSchema = Type.Object(
  {
    instance_endpoint: Type.String({
      description:
        'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
    }),
    user: Type.String({
      description:
        'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
    }),
    password: Type.String({
      description:
        'The ServiceNow password. Only accepted in requests and never returned in responses.',
      writeOnly: true,
    }),
  },
  { ref: 'ServiceNowCredentialsInput' },
)

export type ServiceNowCredentialsInput = Static<typeof ServiceNowCredentialsInputSchema>

export const EnrichmentFieldSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 256,
      description: 'The name of the field. Unique within the schema (case-insensitive).',
    }),
    type: Type.Union(
      [Type.Literal('query'), Type.Literal('enriched'), Type.Literal('discriminator')],
      {
        description:
          'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
      },
    ),
  },
  { ref: 'EnrichmentField' },
)

export type EnrichmentField = Static<typeof EnrichmentFieldSchema>

export const EnrichmentSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier for the enrichment schema.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the resource.',
        examples: ['enrichment_schema'],
        readOnly: true,
      }),
    ),
    integration_type: Type.Optional(
      Type.Union([Type.Literal('CSV'), Type.Literal('SERVICENOW')], {
        description:
          'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ maxLength: 50, description: 'Display name of the enrichment schema.' }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2048,
          description: 'Description of this set of enrichment data.',
        }),
        Type.Null(),
      ]),
    ),
    fields: Type.Optional(
      Type.Array(EnrichmentFieldSchema, {
        minItems: 2,
        maxItems: 25,
        description:
          'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the schema was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the schema was last updated.',
        readOnly: true,
      }),
    ),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp when the schema was deleted, or `null` if it has not been deleted.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EnrichmentSchema' },
)

export type EnrichmentSchema = Static<typeof EnrichmentSchemaSchema>

export const EnrichmentRecordSchema = Type.Object(
  {
    record_id: Type.Optional(
      Type.String({ description: 'Unique identifier for this enrichment record.', readOnly: true }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the resource.',
        examples: ['enrichment_record'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the record was created.',
        readOnly: true,
      }),
    ),
    enrichment_data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The enrichment data for this record, as key-value pairs keyed by field name.',
      }),
    ),
  },
  { ref: 'EnrichmentRecord' },
)

export type EnrichmentRecord = Static<typeof EnrichmentRecordSchema>

export const ReferenceSchema = Type.Intersect(
  [Type.Unknown(), Type.Object({}, { required: ['type', 'id'] })],
  { ref: 'Reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const ContactMethodReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('email_contact_method_reference'),
          Type.Literal('phone_contact_method_reference'),
          Type.Literal('push_notification_contact_method_reference'),
          Type.Literal('sms_contact_method_reference'),
          Type.Literal('whatsapp_contact_method_reference'),
        ]),
      ),
    }),
  ],
  { ref: 'ContactMethodReference' },
)

export type ContactMethodReference = Static<typeof ContactMethodReferenceSchema>

export const StatusUpdateNotificationRuleSchema = Type.Object(
  { contact_method: ContactMethodReferenceSchema },
  {
    ref: 'StatusUpdateNotificationRule',
    description: 'A rule for contacting the user for Incident Status Updates.',
    examples: [{ contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' } }],
  },
)

export type StatusUpdateNotificationRule = Static<typeof StatusUpdateNotificationRuleSchema>

export const AnalyticsModelSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object(
        {
          created_at_start: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
              examples: ['2024-01-01T00:00:00+05:00'],
            }),
          ),
          created_at_end: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
              examples: ['2024-02-01T00:00:00Z'],
            }),
          ),
          urgency: Type.Optional(
            Type.Union([Type.Literal('high'), Type.Literal('low')], {
              description:
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              examples: ['high'],
            }),
          ),
          major: Type.Optional(
            Type.Boolean({
              description:
                'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
              examples: [true],
            }),
          ),
          min_ackowledgements: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          min_timeout_escalations: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          min_manual_escalations: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          team_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
            }),
          ),
          service_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
              examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
            }),
          ),
          escalation_policy_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
              examples: [['PDJXDF3', 'PG4EHNS']],
            }),
          ),
          priority_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
            }),
          ),
          priority_names: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['P1', 'P2', 'P3']],
            }),
          ),
          pd_advance_used: Type.Optional(
            Type.Boolean({
              description:
                'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
        },
      ),
    ),
    time_zone: Type.Optional(
      Type.String({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      }),
    ),
    order: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
      }),
    ),
    order_by: Type.Optional(
      Type.String({
        description: 'The column that was used for ordering the results.',
        examples: ['created_at'],
      }),
    ),
    aggregate_unit: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')], {
          description:
            'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
          examples: ['day'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AnalyticsModel' },
)

export type AnalyticsModel = Static<typeof AnalyticsModelSchema>

export const AnalyticsIncidentMetricsSchema = Type.Object(
  {
    mean_assignment_count: Type.Optional(
      Type.Integer({
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      }),
    ),
    mean_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_engaged_user_count: Type.Optional(
      Type.Integer({
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      }),
    ),
    mean_seconds_to_engage: Type.Optional(
      Type.Integer({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_first_ack: Type.Optional(
      Type.Integer({
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    mean_seconds_to_mobilize: Type.Optional(
      Type.Integer({
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_resolve: Type.Optional(
      Type.Integer({
        description: 'Mean time from when an incident was triggered until it was resolved.',
      }),
    ),
    mean_user_defined_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    range_start: Type.Optional(
      Type.String({
        description:
          'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
      }),
    ),
    service_id: Type.Optional(
      Type.String({
        description:
          'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
      }),
    ),
    service_name: Type.Optional(
      Type.String({
        description:
          'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
      }),
    ),
    team_id: Type.Optional(
      Type.String({
        description:
          'ID of the team to which the incident was assigned. Not included when aggregating by all.',
      }),
    ),
    team_name: Type.Optional(
      Type.String({
        description:
          'Name of the team to which the incident was assigned. Not included when aggregating by all.',
      }),
    ),
    total_business_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_escalation_count: Type.Optional(
      Type.Integer({
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      }),
    ),
    total_incident_count: Type.Optional(
      Type.Integer({ description: 'The total number of incidents that were created.' }),
    ),
    total_incidents_acknowledged: Type.Optional(
      Type.Integer({
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_auto_resolved: Type.Optional(
      Type.Any({
        description:
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      }),
    ),
    total_incidents_manual_escalated: Type.Optional(
      Type.Integer({ description: 'The total count of incidents that were manually escalated.' }),
    ),
    total_incidents_reassigned: Type.Optional(
      Type.Integer({ description: 'The total count of incidents that were reassigned.' }),
    ),
    total_incidents_timeout_escalated: Type.Optional(
      Type.Integer({
        description: 'The total count of incidents that were escalated due to timeouts.',
      }),
    ),
    total_interruptions: Type.Optional(
      Type.Integer({ description: 'Total number of unique interruptions.' }),
    ),
    total_notifications: Type.Optional(
      Type.Integer({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_sleep_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_snoozed_seconds: Type.Optional(
      Type.Integer({ description: 'Total number of seconds incidents were snoozed.' }),
    ),
    total_user_defined_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    up_time_pct: Type.Optional(
      Type.Number({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
      }),
    ),
  },
  { ref: 'AnalyticsIncidentMetrics' },
)

export type AnalyticsIncidentMetrics = Static<typeof AnalyticsIncidentMetricsSchema>

export const AnalyticsIncidentMetricsEscalationPolicySchema = Type.Object(
  {
    distinct_responder_count: Type.Optional(
      Type.Integer({
        description:
          'Distinct count of responders who engaged in incidents on the escalation policy',
      }),
    ),
    escalation_policy_id: Type.Optional(
      Type.String({
        description:
          'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      }),
    ),
    escalation_policy_name: Type.Optional(
      Type.String({
        description:
          'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      }),
    ),
    mean_assignment_count: Type.Optional(
      Type.Integer({
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      }),
    ),
    mean_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_engaged_user_count: Type.Optional(
      Type.Integer({
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      }),
    ),
    mean_seconds_to_engage: Type.Optional(
      Type.Integer({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_first_ack: Type.Optional(
      Type.Integer({
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    mean_seconds_to_mobilize: Type.Optional(
      Type.Integer({
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_resolve: Type.Optional(
      Type.Integer({
        description: 'Mean time from when an incident was triggered until it was resolved.',
      }),
    ),
    mean_user_defined_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    range_start: Type.Optional(
      Type.String({
        description:
          'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
      }),
    ),
    team_id: Type.Optional(
      Type.String({
        description:
          'ID of the team the incident was assigned to. Not included when aggregating by all.',
      }),
    ),
    team_name: Type.Optional(
      Type.String({
        description:
          'Name of the team the incident was assigned to. Not included when aggregating by all.',
      }),
    ),
    total_business_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_escalation_count: Type.Optional(
      Type.Integer({
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      }),
    ),
    total_incident_count: Type.Optional(
      Type.Integer({ description: 'The total number of incidents that were created.' }),
    ),
    total_incidents_acknowledged: Type.Optional(
      Type.Integer({
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_auto_resolved: Type.Optional(
      Type.Any({
        description:
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      }),
    ),
    total_incidents_manual_escalated: Type.Optional(
      Type.Integer({ description: 'The total count of incidents that were manually escalated.' }),
    ),
    total_incidents_reassigned: Type.Optional(
      Type.Integer({ description: 'The total count of incidents that were reassigned.' }),
    ),
    total_incidents_timeout_escalated: Type.Optional(
      Type.Integer({
        description: 'The total count of incidents that were escalated due to timeouts.',
      }),
    ),
    total_interruptions: Type.Optional(
      Type.Integer({ description: 'Total number of unique interruptions.' }),
    ),
    total_notifications: Type.Optional(
      Type.Integer({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_sleep_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_snoozed_seconds: Type.Optional(
      Type.Integer({ description: 'Total number of seconds incidents were snoozed.' }),
    ),
    total_user_defined_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    up_time_pct: Type.Optional(
      Type.Number({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
      }),
    ),
  },
  { ref: 'AnalyticsIncidentMetricsEscalationPolicy' },
)

export type AnalyticsIncidentMetricsEscalationPolicy = Static<
  typeof AnalyticsIncidentMetricsEscalationPolicySchema
>

export const AnalyticsPdAdvanceUsageFilterSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object(
        {
          created_at_start: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
              examples: ['2024-01-01T00:00:00+05:00'],
            }),
          ),
          created_at_end: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
              examples: ['2024-02-01T00:00:00Z'],
            }),
          ),
          incident_created_at_start: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
              examples: ['2024-01-01T00:00:00+05:00'],
            }),
          ),
          incident_created_at_end: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
              examples: ['2024-02-01T00:00:00Z'],
            }),
          ),
          urgency: Type.Optional(
            Type.Union([Type.Literal('high'), Type.Literal('low')], {
              description:
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              examples: ['high'],
            }),
          ),
          major: Type.Optional(
            Type.Boolean({
              description:
                'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
              examples: [true],
            }),
          ),
          min_ackowledgements: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          min_timeout_escalations: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          min_manual_escalations: Type.Optional(
            Type.Integer({
              description:
                'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
              examples: [1],
            }),
          ),
          team_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
            }),
          ),
          service_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
              examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
            }),
          ),
          escalation_policy_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
              examples: [['PDJXDF3', 'PG4EHNS']],
            }),
          ),
          priority_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
            }),
          ),
          priority_names: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['P1', 'P2', 'P3']],
            }),
          ),
        },
        {
          description:
            'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
        },
      ),
    ),
    time_zone: Type.Optional(
      Type.String({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      }),
    ),
  },
  { ref: 'AnalyticsPdAdvanceUsageFilter' },
)

export type AnalyticsPdAdvanceUsageFilter = Static<typeof AnalyticsPdAdvanceUsageFilterSchema>

export const AnalyticsResponderFilterSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object(
        {
          date_range_start: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
              examples: ['2023-10-01T00:00:00+05:00'],
            }),
          ),
          date_range_end: Type.Optional(
            Type.String({
              description:
                'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
              examples: ['2023-10-01T00:00:00Z'],
            }),
          ),
          urgency: Type.Optional(
            Type.Union([Type.Literal('high'), Type.Literal('low')], {
              description:
                'Any incidents whose urgency does not match the provided string will be omitted from the results.',
              examples: ['high'],
            }),
          ),
          team_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
              examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
            }),
          ),
          responder_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
              examples: [['PDJXDF3', 'PG4EHNS']],
            }),
          ),
          priority_ids: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
            }),
          ),
          priority_names: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
              examples: [['P1', 'P2', 'P3']],
            }),
          ),
        },
        {
          description:
            'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
        },
      ),
    ),
    time_zone: Type.Optional(
      Type.String({
        description: 'The time zone to use for the results and grouping.',
        examples: ['Etc/UTC'],
      }),
    ),
    order: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
      }),
    ),
    order_by: Type.Optional(
      Type.String({
        description: 'The column that was used for ordering the results.',
        examples: ['user_id'],
      }),
    ),
  },
  { ref: 'AnalyticsResponderFilter' },
)

export type AnalyticsResponderFilter = Static<typeof AnalyticsResponderFilterSchema>

export const AnalyticsResponderMetricsSchema = Type.Object(
  {
    mean_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_time_to_acknowledge_seconds: Type.Optional(
      Type.Integer({
        description:
          'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    responder_id: Type.Optional(
      Type.Integer({
        description: 'ID of the responder (user). Not included when aggregating by all responders.',
      }),
    ),
    responder_name: Type.Optional(
      Type.String({
        description:
          'Name of the responder (user). Not included when aggregating by all responders.',
      }),
    ),
    team_id: Type.Optional(
      Type.String({
        description:
          'ID of the team associated with the responder. Not included when aggregating by all responders.',
      }),
    ),
    team_name: Type.Optional(
      Type.String({
        description:
          'Name of the team associated with the responder. Not included when aggregating by all responders.',
      }),
    ),
    total_business_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_incident_count: Type.Optional(
      Type.Integer({ description: 'The total number of incidents that were created.' }),
    ),
    total_incidents_acknowledged: Type.Optional(
      Type.Integer({
        description:
          'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_manual_escalated_from: Type.Optional(
      Type.Integer({
        description:
          'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
      }),
    ),
    total_incidents_manual_escalated_to: Type.Optional(
      Type.Integer({
        description: 'The total count of incidents the user was manually escalated to.',
      }),
    ),
    total_incidents_reassigned_from: Type.Optional(
      Type.Integer({
        description:
          "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
      }),
    ),
    total_incidents_reassigned_to: Type.Optional(
      Type.Integer({ description: 'The total count of incidents the user was reassigned to.' }),
    ),
    total_incidents_timeout_escalated_from: Type.Optional(
      Type.Integer({
        description:
          'The total count of the user’s assigned incidents that were escalated due to timeouts.',
      }),
    ),
    total_incidents_timeout_escalated_to: Type.Optional(
      Type.Integer({
        description: 'The total count of incidents the user was escalated to due to timeouts.',
      }),
    ),
    total_interruptions: Type.Optional(
      Type.Integer({ description: 'Total number of unique interruptions.' }),
    ),
    total_notifications: Type.Optional(
      Type.Integer({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_seconds_on_call: Type.Optional(
      Type.Integer({ description: 'Total seconds the responder was on call.' }),
    ),
    total_seconds_on_call_level_1: Type.Optional(
      Type.Integer({
        description:
          'Total seconds the responder was on call at level 1 of their escalation policy.',
      }),
    ),
    total_seconds_on_call_level_2_plus: Type.Optional(
      Type.Integer({
        description:
          'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
      }),
    ),
    total_sleep_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
  },
  { ref: 'AnalyticsResponderMetrics' },
)

export type AnalyticsResponderMetrics = Static<typeof AnalyticsResponderMetricsSchema>

export const AnalyticsRawIncidentSchema = Type.Object(
  {
    acknowledged_user_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the users who acknowledged the incident.',
      }),
    ),
    acknowledged_user_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The names of the users who acknowledged the incident.',
      }),
    ),
    acknowledgement_count: Type.Optional(
      Type.Integer({ description: 'Total count of acknowledgements in the incident.' }),
    ),
    active_user_count: Type.Optional(
      Type.Integer({
        description:
          'Total number of responders who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    assigned_user_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the users who were assigned the incident.',
      }),
    ),
    assigned_user_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The names of the users who were assigned the incident.',
      }),
    ),
    assignment_count: Type.Optional(
      Type.Integer({
        description:
          'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
      }),
    ),
    auto_resolved: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      }),
    ),
    business_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the incident was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The incident description' })),
    engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
      }),
    ),
    engaged_user_count: Type.Optional(
      Type.Integer({
        description:
          'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
      }),
    ),
    escalation_count: Type.Optional(
      Type.Integer({
        description:
          'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
      }),
    ),
    escalation_policy_id: Type.Optional(
      Type.String({ description: 'ID of the escalation policy the incident was assigned to.' }),
    ),
    escalation_policy_name: Type.Optional(
      Type.String({ description: 'Name of the escalation policy the incident was assigned to.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Incident ID' })),
    incident_number: Type.Optional(Type.Integer({ description: 'The PagerDuty incident number.' })),
    incident_type_id: Type.Optional(Type.String({ description: 'ID of the Incident Type.' })),
    incident_type_name: Type.Optional(
      Type.String({ description: 'The name of the Incident Type.' }),
    ),
    joined_user_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of the users who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    joined_user_names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the users who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    major: Type.Optional(
      Type.Boolean({
        description:
          'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
      }),
    ),
    manual_escalation_count: Type.Optional(
      Type.Integer({ description: 'Total count of manual escalations in the incident.' }),
    ),
    off_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    priority_id: Type.Optional(
      Type.Union([
        Type.String({ description: "ID of the incident's priority level." }),
        Type.Null(),
      ]),
    ),
    priority_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The user-provided short name of the priority.' }),
        Type.Null(),
      ]),
    ),
    priority_order: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The numerical value used to sort priorities. Higher values are higher priority.',
        }),
        Type.Null(),
      ]),
    ),
    reassignment_count: Type.Optional(
      Type.Integer({ description: 'Total count of reassignments in the incident.' }),
    ),
    resolved_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the incident was resolved.' }),
    ),
    resolved_by_user_id: Type.Optional(
      Type.String({ description: 'ID of the user who resolved the incident.' }),
    ),
    resolved_by_user_name: Type.Optional(
      Type.String({ description: 'Name of the user who resolved the incident.' }),
    ),
    seconds_to_engage: Type.Optional(
      Type.Integer({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    seconds_to_first_ack: Type.Optional(
      Type.Integer({
        description:
          'Time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    seconds_to_mobilize: Type.Optional(
      Type.Integer({
        description:
          'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
      }),
    ),
    seconds_to_resolve: Type.Optional(
      Type.Integer({
        description: 'Time from when an incident was triggered until it was resolved.',
      }),
    ),
    service_id: Type.Optional(
      Type.String({ description: 'ID of the service that the incident triggered on.' }),
    ),
    service_name: Type.Optional(
      Type.String({ description: 'Name of the service that the incident triggered on.' }),
    ),
    sleep_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    snoozed_seconds: Type.Optional(
      Type.Integer({ description: 'Total seconds the incident has been snoozed for.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
      }),
    ),
    team_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of the team the incident was assigned to.' }),
        Type.Null(),
      ]),
    ),
    team_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the team the incident was assigned to.' }),
        Type.Null(),
      ]),
    ),
    timeout_escalation_count: Type.Optional(
      Type.Integer({ description: 'Total count of timeout escalations in the incident.' }),
    ),
    total_interruptions: Type.Optional(
      Type.Integer({ description: 'Total number of unique interruptions in the incident.' }),
    ),
    total_notifications: Type.Optional(
      Type.Integer({ description: 'Total number of notifications sent for the incident.' }),
    ),
    urgency: Type.Optional(Type.String({ description: 'Notification level' })),
    user_defined_effort_seconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AnalyticsRawIncident' },
)

export type AnalyticsRawIncident = Static<typeof AnalyticsRawIncidentSchema>

export const AnalyticsRawIncidentResponsesSchema = Type.Object(
  {
    responder_name: Type.Optional(
      Type.String({ description: 'Name of the user associated with the Incident Response.' }),
    ),
    responder_id: Type.Optional(
      Type.String({ description: 'ID of the user associated with the Incident Response.' }),
    ),
    response_status: Type.Optional(
      Type.Union([Type.Literal('joined'), Type.Literal('pending'), Type.Literal('declined')], {
        description: "Status of the user's interaction with the Incident notification.",
      }),
    ),
    responder_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('assigned'),
          Type.Literal('reassigned'),
          Type.Literal('escalated'),
          Type.Literal('added_responder'),
        ],
        {
          description:
            'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
        },
      ),
    ),
    requested_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the user was requested.' }),
    ),
    responded_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the user responded to the request.' }),
    ),
    time_to_respond_seconds: Type.Optional(
      Type.Integer({
        description:
          'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
      }),
    ),
  },
  { ref: 'AnalyticsRawIncidentResponses' },
)

export type AnalyticsRawIncidentResponses = Static<typeof AnalyticsRawIncidentResponsesSchema>

export const AnalyticsRawResponderIncidentsSchema = Type.Object(
  {
    incident_created_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the incident was created.' }),
    ),
    incident_description: Type.Optional(Type.String({ description: 'The incident description.' })),
    incident_id: Type.Optional(Type.String({ description: 'Incident ID' })),
    incident_number: Type.Optional(Type.Integer({ description: 'The PagerDuty incident number.' })),
    incident_priority_id: Type.Optional(
      Type.Union([
        Type.String({ description: "ID of the incident's priority level." }),
        Type.Null(),
      ]),
    ),
    incident_priority_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The user-provided short name of the priority.' }),
        Type.Null(),
      ]),
    ),
    incident_priority_order: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The numerical value used to sort priorities. Higher values are higher priority.',
        }),
        Type.Null(),
      ]),
    ),
    incident_urgency: Type.Optional(Type.String({ description: 'Notification level' })),
    mean_time_to_acknowledge_seconds: Type.Optional(
      Type.Integer({
        description:
          'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
      }),
    ),
    responder_id: Type.Optional(Type.String({ description: 'ID of the responder.' })),
    responder_name: Type.Optional(Type.String({ description: 'Name of the responder.' })),
    service_id: Type.Optional(
      Type.String({ description: 'ID of the service that the incident triggered on.' }),
    ),
    service_name: Type.Optional(
      Type.String({ description: 'Name of the service that the incident triggered on.' }),
    ),
    service_team_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of the team that owns the related service.' }),
        Type.Null(),
      ]),
    ),
    service_team_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the team that owns the related service.' }),
        Type.Null(),
      ]),
    ),
    total_acknowledgements: Type.Optional(
      Type.Integer({ description: 'Total acknowledgements from the responder on the incident.' }),
    ),
    total_business_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: Type.Optional(
      Type.Integer({
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_interruptions: Type.Optional(
      Type.Integer({
        description: 'Total number of unique interruptions for the responder during the incident.',
      }),
    ),
    total_manual_escalations_from: Type.Optional(
      Type.Integer({
        description: 'Total times the responder was manually escalated away from the incident.',
      }),
    ),
    total_manual_escalations_to: Type.Optional(
      Type.Integer({
        description: 'Total times the responder was manually escalated to the incident.',
      }),
    ),
    total_off_hour_interruptions: Type.Optional(
      Type.String({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_reassignments_from: Type.Optional(
      Type.Integer({
        description: 'Total times the responder was reassigned away from the incident.',
      }),
    ),
    total_reassignments_to: Type.Optional(
      Type.Integer({ description: 'Total times the responder was reassigned to the incident.' }),
    ),
    total_sleep_hour_interruptions: Type.Optional(
      Type.Integer({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_timeout_escalations_from: Type.Optional(
      Type.Integer({
        description:
          'Total times the responder was escalated away from the incident due to timeout.',
      }),
    ),
    total_timeout_escalations_to: Type.Optional(
      Type.Integer({
        description: 'Total times the responder was escalated to the incident due to timeout.',
      }),
    ),
  },
  { ref: 'AnalyticsRawResponderIncidents' },
)

export type AnalyticsRawResponderIncidents = Static<typeof AnalyticsRawResponderIncidentsSchema>

export const AnalyticsRawUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Obfuscated ID of the user.' })),
    user_name: Type.Optional(Type.String({ description: 'Name of the user.' })),
    email: Type.Optional(Type.String({ description: 'Email of the user.' })),
    account_id: Type.Optional(Type.Integer({ description: 'Account ID the user belongs to.' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'User description, if available.' }), Type.Null()]),
    ),
    time_zone: Type.Optional(
      Type.Union([Type.String({ description: "User's configured time zone." }), Type.Null()]),
    ),
    role: Type.Optional(Type.String({ description: "User's role in the account." })),
    team_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID of the team the user belongs to, if any.' }),
        Type.Null(),
      ]),
    ),
    team_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the team the user belongs to, if any.' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the user was created.',
      }),
    ),
    last_sign_in_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: "Timestamp of the user's last sign-in, if available.",
        }),
        Type.Null(),
      ]),
    ),
    default_notification_channel_count: Type.Optional(
      Type.Integer({ description: 'Number of notification channels configured for this user.' }),
    ),
    escalation_policies_count: Type.Optional(
      Type.Integer({ description: 'Number of escalation policies this user is part of.' }),
    ),
    schedules_count: Type.Optional(
      Type.Integer({ description: 'Number of schedules this user is part of.' }),
    ),
    channel_types_configured: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of notification channel types configured for this user.',
      }),
    ),
    team_count: Type.Optional(
      Type.Integer({ description: 'Number of teams this user belongs to.' }),
    ),
    downloaded_mobile_app: Type.Optional(
      Type.Boolean({ description: 'Whether the user has downloaded the mobile app.' }),
    ),
    notification_methods: Type.Optional(
      Type.Boolean({ description: 'Whether the user has notification methods configured.' }),
    ),
    on_escalation_policy: Type.Optional(
      Type.Boolean({ description: 'Whether the user is part of any escalation policy.' }),
    ),
    on_schedule: Type.Optional(
      Type.Boolean({ description: 'Whether the user is part of any schedule.' }),
    ),
    signed_up: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has signed up (based on last_sign_in_at not being null).',
      }),
    ),
  },
  { ref: 'AnalyticsRawUser' },
)

export type AnalyticsRawUser = Static<typeof AnalyticsRawUserSchema>

export const AnalyticsUserFilterConditionsSchema = Type.Object(
  {
    created_at_start: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start of the date range to search' }),
    ),
    created_at_end: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end of the date range to search' }),
    ),
    team_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of team IDs. Only users belonging to these teams will be included in results.',
      }),
    ),
    user_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of user IDs. Only these users will be included in results.',
      }),
    ),
    role_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of role IDs. Only users with these roles will be included in results.',
      }),
    ),
  },
  { ref: 'AnalyticsUserFilterConditions' },
)

export type AnalyticsUserFilterConditions = Static<typeof AnalyticsUserFilterConditionsSchema>

export const AnalyticsUserFilterSchema = Type.Object(
  {
    filters: Type.Optional(AnalyticsUserFilterConditionsSchema),
    time_zone: Type.Optional(
      Type.String({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      }),
    ),
    order: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        default: 'desc',
      }),
    ),
    order_by: Type.Optional(
      Type.String({
        description: 'The column that was used for ordering the results.',
        examples: ['user_id'],
        default: 'user_id',
      }),
    ),
    aggregate_unit: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')], {
          description:
            'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
          examples: ['day'],
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
        default: 1000,
      }),
    ),
    starting_after: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
        }),
        Type.Null(),
      ]),
    ),
    ending_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AnalyticsUserFilter' },
)

export type AnalyticsUserFilter = Static<typeof AnalyticsUserFilterSchema>

export const AnalyticsUserMetricsSchema = Type.Object(
  {
    total_downloaded_mobile_app_count: Type.Optional(
      Type.Integer({ description: 'The number of users who have downloaded the mobile app.' }),
    ),
    total_downloaded_mobile_app_percentage: Type.Optional(
      Type.Number({ description: 'The percentage of users who have downloaded the mobile app.' }),
    ),
    total_on_escalation_policy_count: Type.Optional(
      Type.Integer({
        description: 'The number of users who are on at least one escalation policy.',
      }),
    ),
    total_on_escalation_policy_percentage: Type.Optional(
      Type.Number({
        description: 'The percentage of users who are on at least one escalation policy.',
      }),
    ),
    total_signed_up_count: Type.Optional(
      Type.Integer({
        description: 'The number of users who have signed up (completed onboarding).',
      }),
    ),
    total_signed_up_percentage: Type.Optional(
      Type.Number({ description: 'The percentage of users who have signed up.' }),
    ),
    total_user_count: Type.Optional(
      Type.Integer({
        description: 'The total number of users in the account that match the filters.',
      }),
    ),
    total_with_notification_methods_count: Type.Optional(
      Type.Integer({
        description: 'The number of users who have at least one notification method configured.',
      }),
    ),
    total_with_notification_methods_percentage: Type.Optional(
      Type.Number({
        description:
          'The percentage of users who have at least one notification method configured.',
      }),
    ),
  },
  { ref: 'AnalyticsUserMetrics' },
)

export type AnalyticsUserMetrics = Static<typeof AnalyticsUserMetricsSchema>

export const UserReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('user_reference')) })],
  { ref: 'UserReference' },
)

export type UserReference = Static<typeof UserReferenceSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('sms_notification'),
          Type.Literal('email_notification'),
          Type.Literal('phone_notification'),
          Type.Literal('push_notification'),
        ],
        { description: 'The type of notification.', readOnly: true },
      ),
    ),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the notification was sent',
        readOnly: true,
      }),
    ),
    address: Type.Optional(
      Type.String({
        description:
          'The address where the notification was sent. This will be null for notification type `push_notification`.',
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserReferenceSchema),
    conferenceAddress: Type.Optional(
      Type.String({ description: 'The address of the conference bridge' }),
    ),
    status: Type.Optional(Type.String()),
    '': Type.Optional(Type.String()),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const ChannelSchema = Type.Union(
  [
    Type.Object({
      type: Type.Optional(Type.String({ description: 'Will be `nagios`' })),
      summary: Type.Optional(Type.String({ description: 'Same as `host`' })),
      host: Type.Optional(Type.String({ description: 'Nagios host' })),
      service: Type.Optional(
        Type.String({ description: 'Nagios service that created the event, if applicable' }),
      ),
      state: Type.Optional(Type.String({ description: 'State that caused the event' })),
      details: Type.Optional(
        Type.Object({}, { description: 'Additional details of the incident' }),
      ),
    }),
    Type.Object({
      type: Type.Optional(Type.String({ description: 'Will be `api`' })),
      summary: Type.Optional(Type.String({ description: 'Same as `description`' })),
      service_key: Type.Optional(Type.String({ description: 'API service key' })),
      description: Type.Optional(Type.String({ description: 'Description of the event' })),
      incident_key: Type.Optional(Type.String({ description: 'Incident deduping string' })),
      details: Type.Optional(
        Type.Object({}, { description: 'Additional details of the incident' }),
      ),
    }),
    Type.Object({
      type: Type.Optional(Type.String({ description: 'Will be `email`' })),
      summary: Type.Optional(Type.String({ description: 'Same as `subject`' })),
      to: Type.Optional(Type.String({ description: 'To address of the email' })),
      from: Type.Optional(Type.String({ description: 'From address of the email' })),
      subject: Type.Optional(Type.String({ description: 'Subject of the email' })),
      body: Type.Optional(Type.String({ description: 'Body of the email' })),
      body_content_type: Type.Optional(
        Type.String({
          description: 'Content type of the email body. Will be `text/plain` or `text/html`',
        }),
      ),
      raw_url: Type.Optional(Type.String({ description: 'URL for raw text of email' })),
      html_url: Type.Optional(
        Type.String({
          description:
            'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
        }),
      ),
    }),
    Type.Object({
      type: Type.Optional(Type.String({ description: 'Will be `web_trigger`' })),
      summary: Type.Optional(Type.String({ description: 'Same as `subject`' })),
      subject: Type.Optional(Type.String({ description: 'Subject of the web trigger' })),
      details: Type.Optional(Type.String({ description: 'Details about the web trigger' })),
    }),
    Type.Object({
      type: Type.String({ description: 'Will be `website`' }),
      duration: Type.Optional(
        Type.Integer({
          description:
            'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
        }),
      ),
    }),
  ],
  {
    ref: 'Channel',
    description:
      'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const AgentReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([
            Type.Literal('user_reference'),
            Type.Literal('service_reference'),
            Type.Literal('integration_reference'),
          ]),
        ),
      },
      {
        description:
          'The agent (user, service or integration) that created or modified the Incident Log Entry.',
        readOnly: true,
      },
    ),
  ],
  { ref: 'AgentReference' },
)

export type AgentReference = Static<typeof AgentReferenceSchema>

export const ContextSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('link'), Type.Literal('image')], {
      description: 'The type of context being attached to the incident.',
    }),
    href: Type.Optional(Type.String({ description: "The link's target url" })),
    src: Type.Optional(Type.String({ description: "The image's source url" })),
    text: Type.Optional(Type.String({ description: 'The alternate display for an image' })),
  },
  { ref: 'Context' },
)

export type Context = Static<typeof ContextSchema>

export const ServiceReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('service_reference')) })],
  { ref: 'ServiceReference' },
)

export type ServiceReference = Static<typeof ServiceReferenceSchema>

export const IncidentReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('incident_reference')) })],
  { ref: 'IncidentReference' },
)

export type IncidentReference = Static<typeof IncidentReferenceSchema>

export const TeamReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('team_reference')) })],
  { ref: 'TeamReference' },
)

export type TeamReference = Static<typeof TeamReferenceSchema>

export const LogEntrySchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('acknowledge_log_entry'),
          Type.Literal('annotate_log_entry'),
          Type.Literal('assign_log_entry'),
          Type.Literal('delegate_log_entry'),
          Type.Literal('escalate_log_entry'),
          Type.Literal('exhaust_escalation_path_log_entry'),
          Type.Literal('notify_log_entry'),
          Type.Literal('reach_ack_limit_log_entry'),
          Type.Literal('reach_trigger_limit_log_entry'),
          Type.Literal('repeat_escalation_path_log_entry'),
          Type.Literal('resolve_log_entry'),
          Type.Literal('snooze_log_entry'),
          Type.Literal('trigger_log_entry'),
          Type.Literal('unacknowledge_log_entry'),
          Type.Literal('urgency_change_log_entry'),
          Type.Literal('field_value_change_log_entry'),
          Type.Literal('custom_field_value_change_log_entry'),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Time at which the log entry was created.',
          readOnly: true,
        }),
      ),
      channel: Type.Optional(ChannelSchema),
      agent: Type.Optional(AgentReferenceSchema),
      note: Type.Optional(
        Type.String({
          description: 'Optional field containing a note, if one was included with the log entry.',
          readOnly: true,
        }),
      ),
      contexts: Type.Optional(
        Type.Array(ContextSchema, {
          description:
            'Contexts to be included with the trigger such as links to graphs or images.',
          readOnly: true,
        }),
      ),
      service: Type.Optional(ServiceReferenceSchema),
      incident: Type.Optional(IncidentReferenceSchema),
      teams: Type.Optional(
        Type.Array(TeamReferenceSchema, {
          description: 'Will consist of references unless included',
          readOnly: true,
        }),
      ),
      event_details: Type.Optional(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ description: 'Additional details about the event.' }),
            ),
          },
          { readOnly: true },
        ),
      ),
      changeset: Type.Optional(
        Type.Array(Type.String(), {
          description: 'String record of custom field updates',
          examples: [['Updated serial_number to 123', 'Updated affected_room to ["Queen West"]']],
        }),
      ),
    }),
  ],
  { ref: 'LogEntry' },
)

export type LogEntry = Static<typeof LogEntrySchema>

export const FieldValueChangeLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({ type: Type.Optional(Type.Literal('field_value_change_log_entry')) }),
  ],
  { ref: 'FieldValueChangeLogEntry' },
)

export type FieldValueChangeLogEntry = Static<typeof FieldValueChangeLogEntrySchema>

export const CustomFieldValueChangeLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({ type: Type.Optional(Type.Literal('custom_field_value_change_log_entry')) }),
  ],
  { ref: 'CustomFieldValueChangeLogEntry' },
)

export type CustomFieldValueChangeLogEntry = Static<typeof CustomFieldValueChangeLogEntrySchema>

export const AuditRecordSchema = Type.Object(
  {
    id: Type.String(),
    self: Type.Optional(Type.Union([Type.String({ description: 'Record URL.' }), Type.Null()])),
    execution_time: Type.String({
      format: 'date-time',
      description:
        'The date/time the action executed, in ISO8601 format and millisecond precision.',
    }),
    execution_context: Type.Optional(
      Type.Union([
        Type.Object(
          {
            request_id: Type.Optional(
              Type.Union([Type.String({ description: 'Request Id' }), Type.Null()]),
            ),
            remote_address: Type.Optional(
              Type.Union([Type.String({ description: 'remote address' }), Type.Null()]),
            ),
          },
          { description: 'Action execution context' },
        ),
        Type.Null(),
      ]),
    ),
    actors: Type.Optional(Type.Union([Type.Array(ReferenceSchema), Type.Null()])),
    method: Type.Object(
      {
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        truncated_token: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Truncated token containing the last 4 chars of the token's actual value.",
              examples: ['3xyz'],
            }),
            Type.Null(),
          ]),
        ),
        type: AuditMethodTypeSchemaParamsSchema,
      },
      { description: 'The method information' },
    ),
    root_resource: ReferenceSchema,
    action: Type.String({ examples: ['create'] }),
    details: Type.Optional(
      Type.Union([
        Type.Object(
          {
            resource: ReferenceSchema,
            fields: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      name: Type.String({
                        description: 'Name of the resource field',
                        examples: ['name'],
                      }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'Human readable description of the resource field',
                            examples: ['First and Last name'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      value: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'new or updated value of the field',
                            examples: ['Jonathan'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      before_value: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'previous or deleted value of the field',
                            examples: ['John'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    {
                      description:
                        "Information about the affected field.\nWhen available, field's before and after values are returned:\n  \n#### Resource creation\n- `value` MAY be returned\n\n#### Resource update\n- `value` MAY be returned\n- `before_value` MAY be returned\n\n#### Resource deletion\n- `before_value` MAY be returned\n",
                    },
                  ),
                  {
                    description:
                      'A set of fields that have been affected.\nThe fields that have not been affected MAY be returned.\n',
                  },
                ),
                Type.Null(),
              ]),
            ),
            references: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    name: Type.String({
                      description: 'Name of the reference field',
                      examples: ['team_members'],
                    }),
                    description: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Human readable description of the references field',
                          examples: ['First and Last name'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    added: Type.Optional(Type.Union([Type.Array(ReferenceSchema), Type.Null()])),
                    removed: Type.Optional(Type.Union([Type.Array(ReferenceSchema), Type.Null()])),
                  }),
                  { description: 'A set of references that have been affected.' },
                ),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AuditRecord', description: 'An Audit Trail record', readOnly: true },
)

export type AuditRecord = Static<typeof AuditRecordSchema>

export const AuditMetadataSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ examples: ['Message about the result'] })),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AuditMetadata' },
)

export type AuditMetadata = Static<typeof AuditMetadataSchema>

export const CursorPaginationSchema = Type.Object(
  {
    limit: Type.Integer({
      description:
        'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
      readOnly: true,
    }),
    next_cursor: Type.Union([
      Type.String({
        description:
          'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
        examples: ['dXNlcjaVMzc5V0ZYTlo='],
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'CursorPagination' },
)

export type CursorPagination = Static<typeof CursorPaginationSchema>

export const AuditRecordResponseSchemaSchema = Type.Intersect(
  [
    Type.Object({
      records: Type.Array(AuditRecordSchema),
      response_metadata: Type.Optional(
        Type.Union([Type.Union([AuditMetadataSchema]), Type.Null()]),
      ),
    }),
    CursorPaginationSchema,
  ],
  { ref: 'AuditRecordResponseSchema' },
)

export type AuditRecordResponseSchema = Static<typeof AuditRecordResponseSchemaSchema>

export const AutoPauseNotificationsParametersSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether alerts should be automatically suspended when identified as transient',
        default: false,
      }),
    ),
    timeout: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(120),
          Type.Literal(180),
          Type.Literal(300),
          Type.Literal(600),
          Type.Literal(900),
        ],
        {
          description:
            'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
        },
      ),
    ),
    recommended_timeout: Type.Optional(
      Type.Union(
        [
          Type.Literal(120),
          Type.Literal(180),
          Type.Literal(300),
          Type.Literal(600),
          Type.Literal(900),
        ],
        {
          description:
            'The recommended timeout setting for this service based on prior alert patterns.',
        },
      ),
    ),
  },
  {
    ref: 'AutoPauseNotificationsParameters',
    description:
      'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
    examples: [{ enabled: true, timeout: 300 }],
  },
)

export type AutoPauseNotificationsParameters = Static<typeof AutoPauseNotificationsParametersSchema>

export const AutomationActionsRunnerTypeEnumSchema = Type.Union(
  [Type.Literal('sidecar'), Type.Literal('runbook')],
  {
    ref: 'AutomationActionsRunnerTypeEnum',
    description:
      'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
    examples: ['runbook'],
  },
)

export type AutomationActionsRunnerTypeEnum = Static<typeof AutomationActionsRunnerTypeEnumSchema>

export const AutomationActionsRunbookBaseURISchema = Type.String({
  ref: 'AutomationActionsRunbookBaseURI',
  maxLength: 255,
  description:
    'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
  examples: ['subdomain'],
})

export type AutomationActionsRunbookBaseURI = Static<typeof AutomationActionsRunbookBaseURISchema>

export const AutomationActionsRunnerStatusEnumSchema = Type.Union(
  [Type.Literal('Configured'), Type.Literal('NotConfigured')],
  {
    ref: 'AutomationActionsRunnerStatusEnum',
    description:
      'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
    examples: ['Configured'],
  },
)

export type AutomationActionsRunnerStatusEnum = Static<
  typeof AutomationActionsRunnerStatusEnumSchema
>

export const AutomationActionsUserPermissionsSchema = Type.Object(
  {
    permissions: Type.Array(
      Type.Union([
        Type.Literal('create'),
        Type.Literal('update'),
        Type.Literal('delete'),
        Type.Literal('invoke'),
      ]),
      { examples: [['update', 'delete']] },
    ),
  },
  { ref: 'AutomationActionsUserPermissions' },
)

export type AutomationActionsUserPermissions = Static<typeof AutomationActionsUserPermissionsSchema>

export const AutomationActionsRunnerSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        runner_type: AutomationActionsRunnerTypeEnumSchema,
        name: Type.String({ examples: ['us-west-2 prod runner'] }),
        description: Type.Optional(
          Type.String({
            examples: [
              'us-west-2 runner provisioned in the production environment by the SRE team',
            ],
          }),
        ),
        last_seen: Type.Optional(Type.String({ format: 'date-time' })),
        status: AutomationActionsRunnerStatusEnumSchema,
        creation_time: Type.String({ format: 'date-time' }),
        runbook_base_uri: Type.Optional(AutomationActionsRunbookBaseURISchema),
        teams: Type.Optional(
          Type.Array(TeamReferenceSchema, {
            description: 'The list of teams associated with the Runner',
            readOnly: true,
          }),
        ),
        privileges: Type.Optional(AutomationActionsUserPermissionsSchema),
        associated_actions: Type.Optional(
          Type.Intersect(
            [
              Type.Object({
                actions: Type.Array(
                  Type.Intersect([
                    ReferenceSchema,
                    Type.Object({ type: Type.Optional(Type.Literal('action_reference')) }),
                  ]),
                ),
              }),
              Type.Object({
                more: Type.Boolean({
                  description: 'Indicates whether more actions exist for the Runner.',
                }),
              }),
            ],
            {
              description:
                'References to at most 3 actions associated with the Runner. Use appropriate endpoints to retrieve the full list of associated actions.',
            },
          ),
        ),
        metadata: Type.Optional(Type.Object({}, { description: 'Additional metadata' })),
        id: Type.Unknown(),
        type: Type.Unknown(),
      },
      {
        description:
          'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
      },
    ),
  ],
  { ref: 'AutomationActionsRunner' },
)

export type AutomationActionsRunner = Static<typeof AutomationActionsRunnerSchema>

export const AutomationActionsRunnerRunbookBodySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ maxLength: 255, examples: ['us-west-2 prod runner'] })),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    ),
    runbook_base_uri: Type.Optional(AutomationActionsRunbookBaseURISchema),
    runbook_api_key: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
      }),
    ),
  },
  { ref: 'AutomationActionsRunnerRunbookBody' },
)

export type AutomationActionsRunnerRunbookBody = Static<
  typeof AutomationActionsRunnerRunbookBodySchema
>

export const AutomationActionsRunnerRunbookPostBodySchema = Type.Object(
  {
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: Type.String({ maxLength: 255, examples: ['us-west-2 prod runner'] }),
    description: Type.String({
      maxLength: 1024,
      examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
    }),
    runbook_base_uri: AutomationActionsRunbookBaseURISchema,
    runbook_api_key: Type.String({
      maxLength: 64,
      description:
        'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
    }),
    teams: Type.Optional(
      Type.Array(TeamReferenceSchema, {
        description: 'The list of teams associated with the Runner',
      }),
    ),
  },
  { ref: 'AutomationActionsRunnerRunbookPostBody' },
)

export type AutomationActionsRunnerRunbookPostBody = Static<
  typeof AutomationActionsRunnerRunbookPostBodySchema
>

export const AutomationActionsRunnerSidecarBodySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ maxLength: 255, examples: ['us-west-2 prod runner'] })),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    ),
  },
  { ref: 'AutomationActionsRunnerSidecarBody' },
)

export type AutomationActionsRunnerSidecarBody = Static<
  typeof AutomationActionsRunnerSidecarBodySchema
>

export const AutomationActionsRunnerSidecarPostBodySchema = Type.Object(
  {
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: Type.String({ maxLength: 255, examples: ['us-west-2 prod runner'] }),
    description: Type.String({
      maxLength: 1024,
      examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
    }),
    teams: Type.Optional(
      Type.Array(TeamReferenceSchema, {
        description: 'The list of teams associated with the Runner',
      }),
    ),
  },
  { ref: 'AutomationActionsRunnerSidecarPostBody' },
)

export type AutomationActionsRunnerSidecarPostBody = Static<
  typeof AutomationActionsRunnerSidecarPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = Type.Object(
  {
    process_automation_job_id: Type.String({
      maxLength: 36,
      examples: ['79c199bba1aff6e519f198457f5ec0fc'],
    }),
    process_automation_job_arguments: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
        examples: ['-env production'],
      }),
    ),
    process_automation_node_filter: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
        examples: ['mynode1 !nodename: mynode2'],
      }),
    ),
  },
  { ref: 'AutomationActionsProcessAutomationJobActionDataReference' },
)

export type AutomationActionsProcessAutomationJobActionDataReference = Static<
  typeof AutomationActionsProcessAutomationJobActionDataReferenceSchema
>

export const AutomationActionsScriptActionDataReferenceSchema = Type.Object(
  {
    script: Type.String({
      maxLength: 16777215,
      description:
        'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
      examples: ['print("Hello from a Python script!")'],
    }),
    invocation_command: Type.Optional(
      Type.String({
        maxLength: 65535,
        description:
          'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
        examples: ['/usr/local/bin/python3'],
      }),
    ),
  },
  { ref: 'AutomationActionsScriptActionDataReference' },
)

export type AutomationActionsScriptActionDataReference = Static<
  typeof AutomationActionsScriptActionDataReferenceSchema
>

export const AutomationActionsInvocationSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      action_snapshot: Type.Intersect([
        Type.Object({
          name: Type.String({ examples: ['Restart apache'] }),
          action_type: AutomationActionsActionTypeSchemaParamsSchema,
        }),
        Type.Object({
          action_data_reference: Type.Optional(
            Type.Union([
              AutomationActionsProcessAutomationJobActionDataReferenceSchema,
              AutomationActionsScriptActionDataReferenceSchema,
            ]),
          ),
        }),
      ]),
      runner_id: Type.String(),
      timing: Type.Array(
        Type.Object({
          timestamp: Type.String({ format: 'date-time', description: 'The date/time' }),
          state: AutomationActionsInvocationStateSchemaParamsSchema,
        }),
        {
          description:
            "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
        },
      ),
      duration: Type.Optional(
        Type.Integer({
          description: "The duration of the invocation's execution time.",
          examples: [23],
        }),
      ),
      state: AutomationActionsInvocationStateSchemaParamsSchema,
      action_id: Type.String(),
      metadata: Type.Object({
        agent: Type.Union([
          UserReferenceSchema,
          Type.Unknown(),
          Type.Unknown(),
          Type.Object({
            id: Type.String({ examples: ['PT4KHRS'] }),
            type: Type.String({ examples: ['incident_workflow_reference'] }),
          }),
        ]),
        incident: Type.Optional(IncidentReferenceSchema),
      }),
      id: Type.Unknown(),
      type: Type.Unknown(),
    }),
  ],
  { ref: 'AutomationActionsInvocation' },
)

export type AutomationActionsInvocation = Static<typeof AutomationActionsInvocationSchema>

export const AutomationActionsActionClassificationEnumSchema = Type.Union([
  Type.Union([Type.Literal('diagnostic'), Type.Literal('remediation')], {
    ref: 'AutomationActionsActionClassificationEnum',
  }),
  Type.Null(),
])

export type AutomationActionsActionClassificationEnum = Static<
  typeof AutomationActionsActionClassificationEnumSchema
>

export const AutomationActionsAbstractActionSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        name: Type.String({ examples: ['Restart apache'] }),
        description: Type.Optional(
          Type.String({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
        ),
        action_type: AutomationActionsActionTypeSchemaParamsSchema,
        action_classification: Type.Optional(AutomationActionsActionClassificationEnumSchema),
        runner: Type.Optional(Type.String({ maxLength: 36 })),
        runner_type: Type.Optional(AutomationActionsRunnerTypeEnumSchema),
        services: Type.Optional(Type.Array(ServiceReferenceSchema)),
        privileges: Type.Optional(AutomationActionsUserPermissionsSchema),
        metadata: Type.Optional(Type.Object({})),
        creation_time: Type.String({ format: 'date-time', description: 'The date/time' }),
        modify_time: Type.String({ format: 'date-time', description: 'The date/time' }),
        last_run: Type.Optional(Type.String({ format: 'date-time', description: 'The date/time' })),
        last_run_by: Type.Optional(
          Type.Union([
            UserReferenceSchema,
            Type.Object({
              id: Type.String({
                examples: ['/5471da24-eecd-42e2-ac38-a32b2d907406/service/P000000'],
              }),
              type: Type.String({ examples: ['event_orchestration_reference'] }),
            }),
            Type.Unknown(),
          ]),
        ),
        only_invocable_on_unresolved_incidents: Type.Optional(
          Type.Boolean({
            description: 'If true, the action can only be invoked against an unresolved incident.',
            examples: [false],
            default: false,
          }),
        ),
        allow_invocation_manually: Type.Optional(
          Type.Boolean({
            description: 'If true, the action can only be invoked manually by a user.',
            examples: [true],
            default: true,
          }),
        ),
        allow_invocation_from_event_orchestration: Type.Optional(
          Type.Boolean({
            description:
              'If true, the action can only be invoked automatically by an Event Orchestration.',
            examples: [true],
            default: true,
          }),
        ),
        map_to_all_services: Type.Optional(
          Type.Boolean({
            description: 'If true, the action will be associated with every service.',
            examples: [false],
            default: false,
          }),
        ),
        id: Type.Unknown(),
        type: Type.Unknown(),
      },
      {
        description:
          'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
      },
    ),
  ],
  { ref: 'AutomationActionsAbstractAction' },
)

export type AutomationActionsAbstractAction = Static<typeof AutomationActionsAbstractActionSchema>

export const AutomationActionsAbstractActionPostBodySchema = Type.Object(
  {
    name: Type.String({ maxLength: 255, examples: ['Restart apache'] }),
    description: Type.String({
      maxLength: 1024,
      examples: ['Restarts apache on the us-west-2-shopping-cart host'],
    }),
    action_classification: Type.Optional(AutomationActionsActionClassificationEnumSchema),
    action_type: AutomationActionsActionTypeSchemaParamsSchema,
    runner: Type.Optional(
      Type.String({ maxLength: 36, examples: ['1a6763bd-b1ad-458f-a347-6c8a9bea2d70'] }),
    ),
    services: Type.Optional(Type.Array(ServiceReferenceSchema)),
    teams: Type.Optional(Type.Array(TeamReferenceSchema)),
    only_invocable_on_unresolved_incidents: Type.Optional(
      Type.Boolean({
        description: 'If true, the action can only be invoked against an unresolved incident.',
        examples: [false],
        default: false,
      }),
    ),
    allow_invocation_manually: Type.Optional(
      Type.Boolean({
        description: 'If true, the action can only be invoked manually by a user.',
        examples: [true],
        default: true,
      }),
    ),
    allow_invocation_from_event_orchestration: Type.Optional(
      Type.Boolean({
        description:
          'If true, the action can only be invoked automatically by an Event Orchestration.',
        examples: [true],
        default: true,
      }),
    ),
    map_to_all_services: Type.Optional(
      Type.Boolean({
        description: 'If true, the action will be associated with every service.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'AutomationActionsAbstractActionPostBody' },
)

export type AutomationActionsAbstractActionPostBody = Static<
  typeof AutomationActionsAbstractActionPostBodySchema
>

export const AutomationActionsAbstractActionPutBodySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ maxLength: 255, examples: ['Restart apache'] })),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        examples: ['Restarts apache on the us-west-2-shopping-cart host'],
      }),
    ),
    action_classification: Type.Optional(AutomationActionsActionClassificationEnumSchema),
    action_type: Type.Optional(AutomationActionsActionTypeSchemaParamsSchema),
    runner: Type.Optional(Type.String({ maxLength: 36 })),
    only_invocable_on_unresolved_incidents: Type.Optional(
      Type.Boolean({
        description: 'If true, the action can only be invoked against an unresolved incident.',
        examples: [false],
        default: false,
      }),
    ),
    allow_invocation_manually: Type.Optional(
      Type.Boolean({
        description: 'If true, the action can only be invoked manually by a user.',
        examples: [true],
        default: true,
      }),
    ),
    allow_invocation_from_event_orchestration: Type.Optional(
      Type.Boolean({
        description:
          'If true, the action can only be invoked automatically by an Event Orchestration.',
        examples: [true],
        default: true,
      }),
    ),
    map_to_all_services: Type.Optional(
      Type.Boolean({
        description: 'If true, the action will be associated with every service.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'AutomationActionsAbstractActionPutBody' },
)

export type AutomationActionsAbstractActionPutBody = Static<
  typeof AutomationActionsAbstractActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionSchema = Type.Intersect(
  [
    AutomationActionsAbstractActionSchema,
    Type.Object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  ],
  { ref: 'AutomationActionsProcessAutomationJobAction' },
)

export type AutomationActionsProcessAutomationJobAction = Static<
  typeof AutomationActionsProcessAutomationJobActionSchema
>

export const AutomationActionsProcessAutomationJobActionPostBodySchema = Type.Intersect(
  [
    AutomationActionsAbstractActionPostBodySchema,
    Type.Object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  ],
  { ref: 'AutomationActionsProcessAutomationJobActionPostBody' },
)

export type AutomationActionsProcessAutomationJobActionPostBody = Static<
  typeof AutomationActionsProcessAutomationJobActionPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionPutBodySchema = Type.Intersect(
  [
    AutomationActionsAbstractActionPutBodySchema,
    Type.Object({
      action_data_reference: Type.Optional(
        AutomationActionsProcessAutomationJobActionDataReferenceSchema,
      ),
    }),
  ],
  { ref: 'AutomationActionsProcessAutomationJobActionPutBody' },
)

export type AutomationActionsProcessAutomationJobActionPutBody = Static<
  typeof AutomationActionsProcessAutomationJobActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = Type.Intersect(
  [
    AutomationActionsProcessAutomationJobActionSchema,
    Type.Object({ teams: Type.Optional(Type.Array(TeamReferenceSchema)) }),
  ],
  { ref: 'AutomationActionsProcessAutomationJobActionWithTeams' },
)

export type AutomationActionsProcessAutomationJobActionWithTeams = Static<
  typeof AutomationActionsProcessAutomationJobActionWithTeamsSchema
>

export const AutomationActionsScriptActionSchema = Type.Intersect(
  [
    AutomationActionsAbstractActionSchema,
    Type.Object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  ],
  { ref: 'AutomationActionsScriptAction' },
)

export type AutomationActionsScriptAction = Static<typeof AutomationActionsScriptActionSchema>

export const AutomationActionsScriptActionPostBodySchema = Type.Intersect(
  [
    AutomationActionsAbstractActionPostBodySchema,
    Type.Object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  ],
  { ref: 'AutomationActionsScriptActionPostBody' },
)

export type AutomationActionsScriptActionPostBody = Static<
  typeof AutomationActionsScriptActionPostBodySchema
>

export const AutomationActionsScriptActionPutBodySchema = Type.Intersect(
  [
    AutomationActionsAbstractActionPutBodySchema,
    Type.Object({
      action_data_reference: Type.Optional(AutomationActionsScriptActionDataReferenceSchema),
    }),
  ],
  { ref: 'AutomationActionsScriptActionPutBody' },
)

export type AutomationActionsScriptActionPutBody = Static<
  typeof AutomationActionsScriptActionPutBodySchema
>

export const AutomationActionsScriptActionWithTeamsSchema = Type.Intersect(
  [
    AutomationActionsScriptActionSchema,
    Type.Object({ teams: Type.Optional(Type.Array(TeamReferenceSchema)) }),
  ],
  { ref: 'AutomationActionsScriptActionWithTeams' },
)

export type AutomationActionsScriptActionWithTeams = Static<
  typeof AutomationActionsScriptActionWithTeamsSchema
>

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = Type.Object(
  {
    aggregate: Type.Optional(
      Type.Literal('all, any', {
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      }),
    ),
    time_window: Type.Optional(
      Type.Integer({
        minimum: 300,
        maximum: 3600,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
      }),
    ),
    recommended_time_window: Type.Optional(
      Type.Integer({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ContentBasedIntelligentAlertGroupingConfiguration',
    description: 'The configuration for Content Based Intelligent Alert Grouping',
  },
)

export type ContentBasedIntelligentAlertGroupingConfiguration = Static<
  typeof ContentBasedIntelligentAlertGroupingConfigurationSchema
>

export const EventRuleActionsCommonSchema = Type.Object(
  {
    annotate: Type.Optional(
      Type.Union([
        Type.Object(
          { value: Type.String({ description: 'The content of the note.' }) },
          { description: 'Set a note on the resulting incident.' },
        ),
        Type.Null(),
      ]),
    ),
    event_action: Type.Optional(
      Type.Union([
        Type.Object(
          { value: Type.Union([Type.Literal('trigger'), Type.Literal('resolve')]) },
          { description: 'Set whether the resulting alert status is trigger or resolve.' },
        ),
        Type.Null(),
      ]),
    ),
    extractions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            target: Type.String({
              description: 'The PD-CEF field that will be set with the value from the regex.',
            }),
            source: Type.String({
              description:
                'The path to the event field where the regex will be applied to extract a value.',
            }),
            regex: Type.String({
              description:
                'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
            }),
          }),
          Type.Object({
            target: Type.String({
              description: 'The PD-CEF field that will be set with the value from the regex.',
            }),
            template: Type.String({
              description:
                'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
              examples: ['Error number {{count}} on host {{host}}'],
            }),
          }),
        ]),
        {
          description:
            'Dynamically extract values to set and modify new and existing PD-CEF fields.',
        },
      ),
    ),
    priority: Type.Optional(
      Type.Union([
        Type.Object(
          { value: Type.String({ description: 'The priority ID.' }) },
          {
            description:
              'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
          },
        ),
        Type.Null(),
      ]),
    ),
    severity: Type.Optional(
      Type.Union([
        Type.Object(
          {
            value: Type.Union([
              Type.Literal('info'),
              Type.Literal('warning'),
              Type.Literal('error'),
              Type.Literal('critical'),
            ]),
          },
          { description: 'Set the severity of the resulting alert.' },
        ),
        Type.Null(),
      ]),
    ),
    suppress: Type.Optional(
      Type.Object(
        {
          value: Type.Boolean(),
          threshold_value: Type.Optional(
            Type.Integer({
              description:
                'The number of occurences needed during the window of time to trigger the theshold.',
            }),
          ),
          threshold_time_unit: Type.Optional(
            Type.Union([Type.Literal('seconds'), Type.Literal('minutes'), Type.Literal('hours')], {
              description: 'The time unit for the window of time.',
            }),
          ),
          threshold_time_amount: Type.Optional(
            Type.Integer({ description: 'The amount of time units for the window of time.' }),
          ),
        },
        {
          description:
            'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
        },
      ),
    ),
    suspend: Type.Optional(
      Type.Union([
        Type.Object(
          {
            value: Type.Integer({
              description: 'The amount of time to suspend the alert in seconds.',
            }),
          },
          {
            description:
              'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EventRuleActionsCommon',
    description:
      'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
  },
)

export type EventRuleActionsCommon = Static<typeof EventRuleActionsCommonSchema>

export const ServiceEventRuleSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      position: Type.Optional(
        Type.Integer({
          description:
            'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
        }),
      ),
      actions: Type.Optional(EventRuleActionsCommonSchema),
    }),
  ],
  { ref: 'ServiceEventRule' },
)

export type ServiceEventRule = Static<typeof ServiceEventRuleSchema>

export const EventEnrichmentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the Event Enrichment.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the Event Enrichment.' })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: "A description of this Event Enrichment's purpose." }),
        Type.Null(),
      ]),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this Event Enrichment is the account default.',
        readOnly: true,
      }),
    ),
    associated_services: Type.Optional(
      Type.Integer({
        description: 'The number of Services associated with this Event Enrichment.',
        readOnly: true,
      }),
    ),
    associated_event_orchestrations: Type.Optional(
      Type.Integer({
        description: 'The number of Event Orchestrations associated with this Event Enrichment.',
        readOnly: true,
      }),
    ),
    team: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ description: 'The ID of the team.' })),
            type: Type.Optional(
              Type.String({
                description: 'A string that determines the schema of the object.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.String({
                description: 'The API show URL at which the object is accessible.',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the team that owns this Event Enrichment.' },
        ),
        Type.Null(),
      ]),
    ),
    privileges: Type.Optional(
      Type.Union([
        Type.Object(
          {
            permissions: Type.Optional(
              Type.Array(
                Type.Union([Type.Literal('read'), Type.Literal('update'), Type.Literal('delete')]),
                {
                  description:
                    'The list of permissions the current user has for this Event Enrichment.',
                },
              ),
            ),
          },
          {
            description:
              'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the Event Enrichment was created.',
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.String({
                description: 'A string that determines the schema of the object.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.String({
                description: 'The API show URL at which the object is accessible.',
                readOnly: true,
              }),
            ),
          },
          {
            description: 'Reference to the user that created the Event Enrichment.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the Event Enrichment was last updated.',
        readOnly: true,
      }),
    ),
    updated_by: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.String({
                description: 'A string that determines the schema of the object.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.String({
                description: 'The API show URL at which the object is accessible.',
                readOnly: true,
              }),
            ),
          },
          {
            description: 'Reference to the user that last updated the Event Enrichment.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    self: Type.Optional(
      Type.String({
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'EventEnrichment' },
)

export type EventEnrichment = Static<typeof EventEnrichmentSchema>

export const EventEnrichmentAssociationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('service_reference'), Type.Literal('event_orchestration_reference')],
        { description: 'The type of the associated resource.' },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the associated Service or Event Orchestration.' }),
    ),
    summary: Type.Optional(
      Type.String({
        description: 'The name of the associated Service or Event Orchestration.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        description: 'The API show URL at which the associated resource is accessible.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EventEnrichmentAssociation',
    description: 'An association between an Event Enrichment and a Service or Event Orchestration.',
  },
)

export type EventEnrichmentAssociation = Static<typeof EventEnrichmentAssociationSchema>

export const EventEnrichmentReferenceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the Event Enrichment.' })),
    type: Type.Optional(
      Type.Literal('event_enrichment_reference', {
        description: 'A string that determines the schema of the object.',
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'EventEnrichmentReference', description: 'A reference to an Event Enrichment object.' },
)

export type EventEnrichmentReference = Static<typeof EventEnrichmentReferenceSchema>

export const EventEnrichmentDefaultSchema = Type.Object(
  {
    default: Type.Optional(Type.Union([EventEnrichmentReferenceSchema, Type.Null()])),
    previous_default: Type.Optional(Type.Union([EventEnrichmentReferenceSchema, Type.Null()])),
  },
  {
    ref: 'EventEnrichmentDefault',
    description:
      'The account default Event Enrichment, along with the previous default if one was replaced.',
  },
)

export type EventEnrichmentDefault = Static<typeof EventEnrichmentDefaultSchema>

export const EventEnrichmentRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of this rule.', readOnly: true })),
    label: Type.Optional(Type.String({ description: "A description of this rule's purpose." })),
    conditions: Type.Optional(
      Type.Array(
        Type.Object({
          expression: Type.Optional(
            Type.String({
              description: 'A PCL condition expression.',
              examples: ["event.summary matches part 'my service error'"],
            }),
          ),
        }),
        { description: "Conditions that must be satisfied for this rule's actions to execute." },
      ),
    ),
    actions: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              extractions: Type.Array(
                Type.Object({
                  target: Type.Optional(
                    Type.String({
                      description: 'The PD-CEF field to set with the extracted value.',
                    }),
                  ),
                  template: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  source: Type.Optional(
                    Type.String({
                      description:
                        'The path to the event field where the regex will be applied. Used for regex-based extraction.',
                    }),
                  ),
                  regex: Type.Optional(
                    Type.String({
                      description:
                        'A RE2 regular expression. If it contains capture groups, their values are extracted and appended. If no capture groups, the whole match is used. Used for regex-based extraction.',
                    }),
                  ),
                }),
                {
                  description:
                    'Modify the event payload using regex-based extraction or template-based composition. Maximum 25 extractions per rule.',
                },
              ),
            },
            {
              description:
                'Modify the event payload using regex-based extraction or template-based composition.',
            },
          ),
          Type.Object(
            {
              enrichments: Type.Array(
                Type.Object({
                  schema_to_search: Type.Optional(
                    Type.String({ description: 'The ID of the Enrichment Schema to query.' }),
                  ),
                  search_values: Type.Optional(
                    Type.Array(
                      Type.Object({
                        path: Type.Optional(
                          Type.String({
                            description:
                              'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                          }),
                        ),
                        template: Type.Optional(
                          Type.String({
                            description:
                              'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                          }),
                        ),
                        query_field_name: Type.Optional(
                          Type.String({
                            description:
                              'The name of the Enrichment Schema field to search against. Must be a field of type `query`.',
                          }),
                        ),
                      }),
                      {
                        description:
                          'Configurations that specify how to read values from the event to query the Enrichment Schema.',
                      },
                    ),
                  ),
                  target: Type.Optional(
                    Type.String({
                      description:
                        'The PD-CEF field to set with the data retrieved from the Enrichment Schema.',
                    }),
                  ),
                }),
                {
                  description:
                    'Query a CDP enrichment schema using event values and write results back into the event payload. Maximum 1 enrichment action per rule; maximum 5 enrichment actions applied per event per Event Enrichment.',
                },
              ),
            },
            {
              description:
                'Query a CDP enrichment schema using event values and write results back into the event payload.',
            },
          ),
        ],
        {
          description:
            'Actions to perform when the rule conditions are met. Must be one of `extractions` or `enrichments`.',
        },
      ),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the rule is disabled and would therefore not be evaluated.',
      }),
    ),
  },
  { ref: 'EventEnrichmentRule' },
)

export type EventEnrichmentRule = Static<typeof EventEnrichmentRuleSchema>

export const EventEnrichmentOrchestrationPathSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('event_enrichment', {
        description: 'The type of this orchestration path.',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(EventEnrichmentReferenceSchema),
    self: Type.Optional(
      Type.String({
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
    sets: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({ description: 'The ID of this set. The first set must have id `start`.' }),
          ),
          rules: Type.Optional(
            Type.Array(EventEnrichmentRuleSchema, { description: 'The rules in this set.' }),
          ),
        }),
        { description: 'An array of sets of rules. Must contain a set with id `start`.' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the rules were created.',
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(Type.String({ readOnly: true })),
            self: Type.Optional(Type.String({ readOnly: true })),
          },
          { description: 'Reference to the user that created the rules.', readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the rules were last updated.',
        readOnly: true,
      }),
    ),
    updated_by: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(Type.String({ readOnly: true })),
            self: Type.Optional(Type.String({ readOnly: true })),
          },
          { description: 'Reference to the user that last updated the rules.', readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(
      Type.String({ description: 'Version of the rules configuration.', readOnly: true }),
    ),
  },
  {
    ref: 'EventEnrichmentOrchestrationPath',
    description:
      'The rules configuration for an Event Enrichment, represented as an orchestration path.',
  },
)

export type EventEnrichmentOrchestrationPath = Static<typeof EventEnrichmentOrchestrationPathSchema>

export const EventEnrichmentsSchema = Type.Object(
  {
    event_enrichments: Type.Optional(
      Type.Array(EventEnrichmentSchema, { description: 'The list of Event Enrichments.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
      }),
    ),
    offset: Type.Optional(Type.Integer({ description: 'Echoes offset pagination property.' })),
    more: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are additional records to return.' }),
    ),
    total: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The total number of records matching the given query.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventEnrichments' },
)

export type EventEnrichments = Static<typeof EventEnrichmentsSchema>

export const EventRuleSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(Type.String({ description: 'ID of the Event Rule.', readOnly: true })),
      self: Type.Optional(
        Type.String({
          description: 'the API show URL at which the object is accessible.',
          readOnly: true,
        }),
      ),
      disabled: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
        }),
      ),
      conditions: Type.Optional(
        Type.Object(
          {
            operator: Type.Union([Type.Literal('and'), Type.Literal('or')], {
              description: 'Operator to combine sub-conditions.',
            }),
            subconditions: Type.Array(
              Type.Object({
                operator: Type.Union(
                  [
                    Type.Literal('exists'),
                    Type.Literal('nexists'),
                    Type.Literal('equals'),
                    Type.Literal('nequals'),
                    Type.Literal('contains'),
                    Type.Literal('ncontains'),
                    Type.Literal('matches'),
                    Type.Literal('nmatches'),
                  ],
                  { description: 'The type of operator to apply.' },
                ),
                parameters: Type.Object({
                  path: Type.String({
                    description:
                      'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
                  }),
                  value: Type.String({ description: 'Value to apply to the operator.' }),
                  options: Type.Optional(
                    Type.Object({}, { description: 'Options to configure the operator.' }),
                  ),
                }),
              }),
              { description: 'Array of sub-conditions.' },
            ),
          },
          {
            description:
              'Conditions evaluated to check if an event matches this Event Rule. Is always empty for the catch_all rule, though.',
          },
        ),
      ),
      time_frame: Type.Optional(
        Type.Object(
          {
            active_between: Type.Optional(
              Type.Object(
                {
                  start_time: Type.Integer({ description: 'The start time in milliseconds.' }),
                  end_time: Type.Integer({ description: 'End time in milliseconds.' }),
                },
                { description: 'A fixed window of time during which the rule is active.' },
              ),
            ),
            scheduled_weekly: Type.Optional(
              Type.Object(
                {
                  start_time: Type.Integer({
                    description:
                      'The amount of milliseconds into the day at which the window starts.',
                  }),
                  duration: Type.Integer({
                    description: 'The duration of the window in milliseconds.',
                  }),
                  timezone: Type.String({ description: 'The timezone.' }),
                  weekdays: Type.Array(Type.Integer(), {
                    description:
                      'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
                  }),
                },
                {
                  description:
                    'A reccuring window of time based on the day of the week, during which the rule is active.',
                },
              ),
            ),
          },
          { description: 'Time-based conditions for limiting when the rule is active.' },
        ),
      ),
      variables: Type.Optional(
        Type.Array(
          Type.Object({
            type: Type.Literal('regex', {
              description: 'The type of operation to populate the variable.',
            }),
            name: Type.String({ description: 'The name of the variable.' }),
            parameters: Type.Object(
              {
                value: Type.String({
                  description:
                    'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
                }),
                path: Type.String({
                  description:
                    'Path to a field in an event, in dot-notation. For Event Rules on a Service, this will have to be a PD-CEF field.',
                }),
              },
              { description: 'The parameters for performing the operation to populate the' },
            ),
          }),
          {
            description:
              '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
          },
        ),
      ),
    }),
    Type.Object({
      position: Type.Optional(
        Type.Integer({
          description:
            'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
        }),
      ),
      catch_all: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
          readOnly: true,
        }),
      ),
      actions: Type.Optional(
        Type.Intersect(
          [
            EventRuleActionsCommonSchema,
            Type.Object({
              route: Type.Optional(
                Type.Union([
                  Type.Object(
                    { value: Type.String({ description: "The target service's ID." }) },
                    {
                      description:
                        'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
                    },
                  ),
                  Type.Null(),
                ]),
              ),
            }),
          ],
          {
            description:
              'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
          },
        ),
      ),
    }),
  ],
  { ref: 'EventRule' },
)

export type EventRule = Static<typeof EventRuleSchema>

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = Type.Object(
  {
    time_window: Type.Optional(
      Type.Integer({
        minimum: 300,
        maximum: 3600,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
      }),
    ),
    recommended_time_window: Type.Optional(
      Type.Integer({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FlexibleTimeWindowIntelligentAlertGroupingConfig',
    description:
      'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
  },
)

export type FlexibleTimeWindowIntelligentAlertGroupingConfig = Static<
  typeof FlexibleTimeWindowIntelligentAlertGroupingConfigSchema
>

export const RecommendedRuleSchema = Type.Object(
  {
    recommendation_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this recommendation (rule instance hash).',
        examples: ['a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4'],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Literal('service', {
        description: 'The type of resource this recommendation applies to.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Literal('available', {
        description: 'The availability status of the recommendation.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of what the recommended rule does.',
        examples: ["Suppress alerts where event.summary matches 'disk usage'"],
      }),
    ),
    pcl_expr: Type.Optional(
      Type.String({
        description:
          "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
        examples: ["event.summary matches part 'disk usage'"],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the recommendation was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the recommendation was last updated.',
        readOnly: true,
      }),
    ),
    metrics: Type.Optional(
      Type.Object(
        {
          num_events_matching_rule: Type.Optional(
            Type.Integer({
              description: "Total number of events that match the rule's condition.",
            }),
          ),
          num_events_with_action: Type.Optional(
            Type.Integer({
              description: 'Total number of events that had the recommended action applied.',
            }),
          ),
          num_events_with_action_matching_rule: Type.Optional(
            Type.Integer({
              description:
                'Number of events that both match the condition and had the action applied.',
            }),
          ),
          precision_metric: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
            }),
          ),
          recall: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'Fraction of events with the action applied that also match the rule condition. Value between 0 and 1.',
            }),
          ),
        },
        {
          description:
            "Performance metrics describing the recommendation's historical match rate and effectiveness.",
          readOnly: true,
        },
      ),
    ),
    actions: Type.Optional(
      Type.Object(
        {
          suppress: Type.Optional(
            Type.Boolean({ description: 'If true, matching events will be suppressed.' }),
          ),
          severity: Type.Optional(
            Type.Union(
              [
                Type.Literal('critical'),
                Type.Literal('high'),
                Type.Literal('warning'),
                Type.Literal('info'),
                Type.Literal('low'),
              ],
              { description: 'Normalize the severity of matching events to this value.' },
            ),
          ),
          priority: Type.Optional(
            Type.String({ description: 'The ID of the priority to assign to matching incidents.' }),
          ),
        },
        {
          description:
            'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
        },
      ),
    ),
    parent: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The obfuscated ID of the service.',
              examples: ['P1ABC23'],
            }),
          ),
          type: Type.Optional(
            Type.Literal('service_reference', { description: 'The type of the parent resource.' }),
          ),
        },
        { description: 'The service this recommendation applies to.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'RecommendedRule',
    description: 'An AI-generated recommended rule for a Service Event Orchestration.',
  },
)

export type RecommendedRule = Static<typeof RecommendedRuleSchema>

export const RecommendedRuleDecisionSchema = Type.Object(
  {
    decision: Type.Object({
      feedback: Type.Union([Type.Literal('positive'), Type.Literal('negative')], {
        description:
          'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
      }),
    }),
  },
  {
    ref: 'RecommendedRuleDecision',
    description: 'A decision to dismiss a recommended rule, including feedback on its usefulness.',
  },
)

export type RecommendedRuleDecision = Static<typeof RecommendedRuleDecisionSchema>

export const RulesetSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the Ruleset.', readOnly: true })),
    self: Type.Optional(
      Type.String({
        description: 'the API show URL at which the object is accessible',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('global'), Type.Literal('default_global')], { readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the Ruleset.' })),
    routing_keys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Routing keys routed to this Ruleset.',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the Ruleset was created at.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ readOnly: true })),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the user that has created the Ruleset.', readOnly: true },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the Ruleset was last updated.',
        readOnly: true,
      }),
    ),
    updater: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ readOnly: true })),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the user that has updated the Ruleset last.', readOnly: true },
      ),
    ),
    team: Type.Optional(
      Type.Object(
        {
          id: Type.String(),
          type: Type.String({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          }),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        {
          description:
            'Reference to the team that owns the Ruleset. If none is specified, only admins have access.',
        },
      ),
    ),
  },
  {
    ref: 'Ruleset',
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
  },
)

export type Ruleset = Static<typeof RulesetSchema>

export const AcknowledgeLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      acknowledgement_timeout: Type.Optional(
        Type.Integer({
          description:
            'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
        }),
      ),
      type: Type.Optional(Type.Literal('acknowledgement_log_entry')),
    }),
  ],
  { ref: 'AcknowledgeLogEntry' },
)

export type AcknowledgeLogEntry = Static<typeof AcknowledgeLogEntrySchema>

export const AnnotateLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('annotate_log_entry')) })],
  { ref: 'AnnotateLogEntry' },
)

export type AnnotateLogEntry = Static<typeof AnnotateLogEntrySchema>

export const AssignLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      assignees: Type.Optional(
        Type.Array(UserReferenceSchema, {
          description: 'An array of assigned Users for this log entry',
          readOnly: true,
        }),
      ),
      type: Type.Optional(Type.Literal('assign_log_entry')),
    }),
  ],
  { ref: 'AssignLogEntry' },
)

export type AssignLogEntry = Static<typeof AssignLogEntrySchema>

export const DelegateLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      assignees: Type.Optional(
        Type.Array(UserReferenceSchema, {
          description: 'An array of assigned Users for this log entry',
          readOnly: true,
        }),
      ),
      type: Type.Optional(Type.Literal('delegate_log_entry')),
    }),
  ],
  { ref: 'DelegateLogEntry' },
)

export type DelegateLogEntry = Static<typeof DelegateLogEntrySchema>

export const EscalateLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      assignees: Type.Optional(
        Type.Array(UserReferenceSchema, {
          description: 'An array of assigned Users for this log entry',
          readOnly: true,
        }),
      ),
      type: Type.Optional(Type.Literal('escalate_log_entry')),
    }),
  ],
  { ref: 'EscalateLogEntry' },
)

export type EscalateLogEntry = Static<typeof EscalateLogEntrySchema>

export const ExhaustEscalationPathLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({ type: Type.Optional(Type.Literal('exhaust_escalation_path_log_entry')) }),
  ],
  { ref: 'ExhaustEscalationPathLogEntry' },
)

export type ExhaustEscalationPathLogEntry = Static<typeof ExhaustEscalationPathLogEntrySchema>

export const LogEntryReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('acknowledge_log_entry_reference'),
          Type.Literal('annotate_log_entry_reference'),
          Type.Literal('assign_log_entry_reference'),
          Type.Literal('escalate_log_entry_reference'),
          Type.Literal('exhaust_escalation_path_log_entry_reference'),
          Type.Literal('notify_log_entry_reference'),
          Type.Literal('reach_trigger_limit_log_entry_reference'),
          Type.Literal('repeat_escalation_path_log_entry_reference'),
          Type.Literal('resolve_log_entry_reference'),
          Type.Literal('snooze_log_entry_reference'),
          Type.Literal('trigger_log_entry_reference'),
          Type.Literal('unacknowledge_log_entry_reference'),
        ]),
      ),
    }),
  ],
  { ref: 'LogEntryReference' },
)

export type LogEntryReference = Static<typeof LogEntryReferenceSchema>

export const NotifyLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Time at which the log entry was created',
          readOnly: true,
        }),
      ),
      user: Type.Optional(UserReferenceSchema),
      type: Type.Optional(Type.Literal('notify_log_entry')),
    }),
  ],
  { ref: 'NotifyLogEntry' },
)

export type NotifyLogEntry = Static<typeof NotifyLogEntrySchema>

export const ReachAckLimitLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('reach_ack_limit_log_entry')) })],
  { ref: 'ReachAckLimitLogEntry' },
)

export type ReachAckLimitLogEntry = Static<typeof ReachAckLimitLogEntrySchema>

export const ReachTriggerLimitLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({ type: Type.Optional(Type.Literal('reach_trigger_limit_log_entry')) }),
  ],
  { ref: 'ReachTriggerLimitLogEntry' },
)

export type ReachTriggerLimitLogEntry = Static<typeof ReachTriggerLimitLogEntrySchema>

export const RepeatEscalationPathLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({ type: Type.Optional(Type.Literal('repeat_escalation_path_log_entry')) }),
  ],
  { ref: 'RepeatEscalationPathLogEntry' },
)

export type RepeatEscalationPathLogEntry = Static<typeof RepeatEscalationPathLogEntrySchema>

export const ResolveLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('resolve_log_entry')) })],
  { ref: 'ResolveLogEntry' },
)

export type ResolveLogEntry = Static<typeof ResolveLogEntrySchema>

export const IncidentActionSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('unacknowledge'),
      Type.Literal('escalate'),
      Type.Literal('resolve'),
      Type.Literal('urgency_change'),
    ]),
    at: Type.String({ format: 'date-time' }),
    to: Type.Optional(
      Type.Literal('high', {
        description:
          'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
      }),
    ),
  },
  {
    ref: 'IncidentAction',
    description:
      'An incident action is a pending change to an incident that will automatically happen at some future time.',
  },
)

export type IncidentAction = Static<typeof IncidentActionSchema>

export const SnoozeLogEntrySchema = Type.Intersect(
  [
    LogEntrySchema,
    Type.Object({
      changed_actions: Type.Optional(Type.Array(IncidentActionSchema)),
      type: Type.Optional(Type.Literal('snooze_log_entry')),
    }),
  ],
  { ref: 'SnoozeLogEntry' },
)

export type SnoozeLogEntry = Static<typeof SnoozeLogEntrySchema>

export const TriggerLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('trigger_log_entry')) })],
  { ref: 'TriggerLogEntry' },
)

export type TriggerLogEntry = Static<typeof TriggerLogEntrySchema>

export const UnacknowledgeLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('unacknowledge_log_entry')) })],
  { ref: 'UnacknowledgeLogEntry' },
)

export type UnacknowledgeLogEntry = Static<typeof UnacknowledgeLogEntrySchema>

export const UrgencyChangeLogEntrySchema = Type.Intersect(
  [LogEntrySchema, Type.Object({ type: Type.Optional(Type.Literal('urgency_change_log_entry')) })],
  { ref: 'UrgencyChangeLogEntry' },
)

export type UrgencyChangeLogEntry = Static<typeof UrgencyChangeLogEntrySchema>

export const AddonReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({
      src: Type.Optional(Type.String({ description: 'The URL source of the Addon' })),
      name: Type.Optional(Type.String({ description: 'The user entered name of the Addon.' })),
      type: Type.Optional(
        Type.Union([
          Type.Literal('full_page_addon_reference'),
          Type.Literal('incident_show_addon_reference'),
        ]),
      ),
    }),
  ],
  { ref: 'AddonReference' },
)

export type AddonReference = Static<typeof AddonReferenceSchema>

export const AddonSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Union([Type.Literal('full_page_addon'), Type.Literal('incident_show_addon')], {
          description: 'The type of Add-on.',
        }),
        name: Type.String({ maxLength: 100, description: 'The name of the Add-on.' }),
        src: Type.String({
          description:
            'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
        }),
      },
      {
        examples: [
          {
            type: 'full_page_addon',
            name: 'Internal Status Page',
            src: 'https://intranet.example.com/status',
          },
        ],
      },
    ),
  ],
  { ref: 'Addon' },
)

export type Addon = Static<typeof AddonSchema>

export const BusinessServiceSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'The name of the business service.' })),
        description: Type.Optional(
          Type.String({ description: 'The user-provided description of the business service.' }),
        ),
        point_of_contact: Type.Optional(
          Type.String({ description: 'The point of contact assigned to this service.' }),
        ),
        team: Type.Optional(
          Type.Union([
            Type.Object(
              {
                id: Type.String(),
                type: Type.Optional(
                  Type.String({
                    description: 'A string that determines the schema of the object.',
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'The API show URL at which the object is accessible.',
                    readOnly: true,
                  }),
                ),
              },
              { description: 'Reference to the team that owns the business service.' },
            ),
            Type.Null(),
          ]),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'BusinessService' },
)

export type BusinessService = Static<typeof BusinessServiceSchema>

export const BusinessServiceReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('business_service_reference')) }),
  ],
  { ref: 'BusinessServiceReference' },
)

export type BusinessServiceReference = Static<typeof BusinessServiceReferenceSchema>

export const IntegrationReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('aws_cloudwatch_inbound_integration_reference'),
          Type.Literal('cloudkick_inbound_integration_reference'),
          Type.Literal('event_transformer_api_inbound_integration_reference'),
          Type.Literal('generic_email_inbound_integration_reference'),
          Type.Literal('generic_events_api_inbound_integration_reference'),
          Type.Literal('keynote_inbound_integration_reference'),
          Type.Literal('nagios_inbound_integration_reference'),
          Type.Literal('pingdom_inbound_integration_reference'),
          Type.Literal('sql_monitor_inbound_integration_reference'),
          Type.Literal('events_api_v2_inbound_integration_reference'),
          Type.Literal('inbound_integration_reference'),
        ]),
      ),
    }),
  ],
  { ref: 'IntegrationReference' },
)

export type IntegrationReference = Static<typeof IntegrationReferenceSchema>

export const ChangeEventSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        timestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time at which the emitting tool detected or generated the event.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Literal('change_event', {
            description: 'The type of object being created.',
            readOnly: true,
            default: 'change_event',
          }),
        ),
        services: Type.Optional(
          Type.Array(ServiceReferenceSchema, {
            description:
              'An array containing Service objects that this change event is associated with.',
            readOnly: true,
          }),
        ),
        integration: Type.Optional(
          Type.Intersect([Type.Any({ readOnly: true }), IntegrationReferenceSchema]),
        ),
        routing_key: Type.Optional(
          Type.String({
            description:
              'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
            readOnly: true,
          }),
        ),
        summary: Type.Optional(
          Type.String({
            description:
              'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
          }),
        ),
        source: Type.Optional(
          Type.String({
            description: 'The unique name of the location where the Change Event occurred.',
            readOnly: true,
          }),
        ),
        links: Type.Optional(
          Type.Array(
            Type.Object({ href: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
            { description: 'List of links to include.', readOnly: true },
          ),
        ),
        images: Type.Optional(
          Type.Array(
            Type.Object({
              src: Type.Optional(Type.String()),
              href: Type.Optional(Type.String()),
              alt: Type.Optional(Type.String()),
            }),
            { readOnly: true },
          ),
        ),
        custom_details: Type.Optional(
          Type.Object({}, { description: 'Additional details about the change event.' }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'ChangeEvent' },
)

export type ChangeEvent = Static<typeof ChangeEventSchema>

export const TagSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      summary: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
          readOnly: true,
        }),
      ),
      self: Type.Optional(
        Type.Union([
          Type.String({
            description: 'the API show URL at which the object is accessible',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      html_url: Type.Optional(
        Type.Union([
          Type.String({
            description: 'a URL at which the entity is uniquely displayed in the Web app',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
    }),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('tag', { description: 'The type of object being created.', default: 'tag' }),
        ),
        label: Type.String({ maxLength: 191, description: 'The label of the tag.' }),
      },
      { examples: [{ type: 'tag', label: 'Batman' }] },
    ),
  ],
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('tag_reference')) })],
  { ref: 'TagReference' },
)

export type TagReference = Static<typeof TagReferenceSchema>

export const EntityReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('user_reference'),
          Type.Literal('team_reference'),
          Type.Literal('escalation_policy_reference'),
        ]),
      ),
    }),
  ],
  { ref: 'EntityReference' },
)

export type EntityReference = Static<typeof EntityReferenceSchema>

export const IncidentAddonSchema = Type.Intersect(
  [
    AddonSchema,
    Type.Object({
      services: Type.Optional(
        Type.Array(ServiceReferenceSchema, {
          description:
            'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
        }),
      ),
      name: Type.Unknown(),
      src: Type.Unknown(),
    }),
  ],
  {
    ref: 'IncidentAddon',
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
  },
)

export type IncidentAddon = Static<typeof IncidentAddonSchema>

export const IncidentUrgencyTypeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('constant'), Type.Literal('use_support_hours')], {
        description:
          "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
        default: 'constant',
      }),
    ),
    urgency: Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('high'), Type.Literal('severity_based')], {
        description: "The incidents' urgency, if type is constant.",
        default: 'high',
      }),
    ),
  },
  { ref: 'IncidentUrgencyType' },
)

export type IncidentUrgencyType = Static<typeof IncidentUrgencyTypeSchema>

export const IncidentUrgencyRuleSchema = Type.Intersect(
  [
    IncidentUrgencyTypeSchema,
    Type.Object({
      during_support_hours: Type.Optional(IncidentUrgencyTypeSchema),
      outside_support_hours: Type.Optional(IncidentUrgencyTypeSchema),
    }),
  ],
  { ref: 'IncidentUrgencyRule' },
)

export type IncidentUrgencyRule = Static<typeof IncidentUrgencyRuleSchema>

export const LicenseWithCountsSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.String({ description: 'Uniquely identifies the resource' }),
      description: Type.String({
        description:
          'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
      }),
      name: Type.String({ description: 'Name of the License.\n' }),
      valid_roles: Type.Array(Type.String(), {
        description: 'The roles a User with this License can have',
      }),
      role_group: Type.Optional(
        Type.Union([Type.Literal('FullUser'), Type.Literal('Stakeholder')], {
          description: 'Indicates whether this License is assignable to full or stakeholder Users',
          examples: ['FullUser'],
        }),
      ),
      type: Type.Optional(Type.String({ description: 'Type of object' })),
      self: Type.Optional(Type.String({ description: 'API URL to access the License' })),
      html_url: Type.Optional(Type.String({ description: 'HTML URL to access the License' })),
      summary: Type.Optional(Type.String({ description: 'Summary of the License' })),
    }),
    Type.Object({
      current_value: Type.Optional(
        Type.Integer({
          description: 'How many of these Licenses are currently allocated to Users',
        }),
      ),
      allocations_available: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'LicenseWithCounts' },
)

export type LicenseWithCounts = Static<typeof LicenseWithCountsSchema>

export const LicenseReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('license_reference')) })],
  { ref: 'LicenseReference' },
)

export type LicenseReference = Static<typeof LicenseReferenceSchema>

export const SupportHoursSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('fixed_time_per_day', {
        description: 'The type of support hours',
        default: 'fixed_time_per_day',
      }),
    ),
    time_zone: Type.Optional(Type.String({ description: 'The time zone for the support hours' })),
    days_of_week: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'The days of the week (1 through 7, for Monday through Sunday)',
          readOnly: true,
        }),
        { readOnly: true },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'time',
        description: "The support hours' starting time of day (date portion is ignored)",
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        format: 'time',
        description: "The support hours' ending time of day (date portion is ignored)",
      }),
    ),
  },
  { ref: 'SupportHours' },
)

export type SupportHours = Static<typeof SupportHoursSchema>

export const IncidentNoteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    user: Type.Optional(
      Type.Intersect([
        ReferenceSchema,
        Type.Object(
          {
            type: Type.Optional(
              Type.Union([Type.Literal('user_reference'), Type.Literal('bot_user_reference')]),
            ),
          },
          {
            description:
              'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
          },
        ),
      ]),
    ),
    channel: Type.Optional(
      Type.Object(
        {
          summary: Type.String({
            description: 'A string describing the source of the Note.',
            readOnly: true,
          }),
          id: Type.Optional(Type.String({ readOnly: true })),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
          html_url: Type.Optional(
            Type.String({
              description: 'a URL at which the entity is uniquely displayed in the Web app',
              readOnly: true,
            }),
          ),
        },
        {
          description:
            'The means by which this Note was created. Has different formats depending on type.',
          readOnly: true,
        },
      ),
    ),
    content: Type.String({ description: 'The note content' }),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the note was submitted',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the note was last updated',
        readOnly: true,
      }),
    ),
  },
  { ref: 'IncidentNote', examples: [{ content: 'Firefighters are on the scene.' }] },
)

export type IncidentNote = Static<typeof IncidentNoteSchema>

export const OAuthDelegationSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the delegation',
      examples: ['e53326c6-a713-409c-8f7e-ps1xczid'],
    }),
    status: Type.Union([Type.Literal('issued'), Type.Literal('revoked')], {
      description: 'The current status of the delegation',
      examples: ['issued'],
    }),
    client_id: Type.String({ description: 'The OAuth client ID', examples: ['PagerDutyLogin'] }),
    delegation_type: Type.Union(
      [Type.Literal('web'), Type.Literal('mobile'), Type.Literal('integration')],
      { description: 'The type of delegation', examples: ['web'] },
    ),
    scope: Type.String({ description: 'The OAuth scopes granted', examples: ['openid'] }),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the delegation was created (ISO 8601 format)',
      examples: ['2025-10-30T15:45:02Z'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the delegation expires (ISO 8601 format)',
      examples: ['2025-12-29T15:45:02Z'],
    }),
    self: Type.String({
      format: 'uri',
      description: 'URL to retrieve this delegation in detail',
      examples: [
        'https://api.pagerduty.com/users/PBGVC7B/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
      ],
    }),
  },
  { ref: 'OAuthDelegation' },
)

export type OAuthDelegation = Static<typeof OAuthDelegationSchema>

export const UserOAuthDelegationsSchema = Type.Object(
  {
    oauth_delegations: Type.Array(OAuthDelegationSchema, {
      description: 'Array of OAuth delegation objects',
    }),
    limit: Type.Integer({ description: 'Number of results per page', examples: [25] }),
    more: Type.Boolean({
      description: 'Whether there are more results available',
      examples: [true],
    }),
    next_cursor: Type.Optional(
      Type.String({
        description: 'Cursor for retrieving the next page (only present when more is true)',
        examples: [
          'eyJsYXN0RXZhbHVhdGVkS2V5Ijp7ImlkIjoiNzg5MWRkNzktZWIwZi00ZjIzLWE4YzQtcGdmeG0wOSJ9fQ==',
        ],
      }),
    ),
  },
  { ref: 'UserOAuthDelegations' },
)

export type UserOAuthDelegations = Static<typeof UserOAuthDelegationsSchema>

export const ScheduledActionSchema = Type.Object(
  {
    type: Type.Literal('urgency_change', {
      description: 'The type of schedule action. Must be set to urgency_change.',
    }),
    at: Type.Object(
      {
        type: Type.Literal('named_time', { description: 'Must be set to named_time.' }),
        name: Type.Union([Type.Literal('support_hours_start'), Type.Literal('support_hours_end')], {
          description: 'Designates either the start or the end of support hours.',
        }),
      },
      { description: 'Represents when scheduled action will occur.' },
    ),
    to_urgency: Type.Literal('high', { description: 'Urgency level. Must be set to high.' }),
  },
  { ref: 'ScheduledAction' },
)

export type ScheduledAction = Static<typeof ScheduledActionSchema>

export const NotificationRuleReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('assignment_notification_rule_reference')) }),
  ],
  { ref: 'NotificationRuleReference' },
)

export type NotificationRuleReference = Static<typeof NotificationRuleReferenceSchema>

export const NotificationRuleSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('assignment_notification_rule', {
            description: 'The type of object being created.',
            default: 'assignment_notification_rule',
          }),
        ),
        start_delay_in_minutes: Type.Integer({
          minimum: 0,
          description: 'The delay before firing the rule, in minutes.',
        }),
        contact_method: ContactMethodReferenceSchema,
        urgency: Type.Union([Type.Literal('high'), Type.Literal('low')], {
          description:
            'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
        }),
      },
      {
        description: 'A rule for contacting the user.',
        examples: [
          {
            type: 'assignment_notification_rule',
            start_delay_in_minutes: 0,
            contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
            urgency: 'high',
          },
        ],
      },
    ),
  ],
  { ref: 'NotificationRule' },
)

export type NotificationRule = Static<typeof NotificationRuleSchema>

export const ContactMethodSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Union(
          [
            Type.Literal('email_contact_method'),
            Type.Literal('phone_contact_method'),
            Type.Literal('push_notification_contact_method'),
            Type.Literal('sms_contact_method'),
            Type.Literal('whatsapp_contact_method'),
          ],
          { description: 'The type of contact method being created.' },
        ),
        label: Type.String({ description: 'The label (e.g., "Work", "Mobile", etc.).' }),
        address: Type.String({
          description:
            'The "address" to deliver to: email, phone number, etc., depending on the type.',
        }),
      },
      { description: 'The method to contact a user.' },
    ),
  ],
  { ref: 'ContactMethod' },
)

export type ContactMethod = Static<typeof ContactMethodSchema>

export const EmailContactMethodSchema = Type.Intersect(
  [
    ContactMethodSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('email_contact_method')),
        send_short_email: Type.Optional(
          Type.Boolean({
            description:
              'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
            default: false,
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'If true, this email address is capable of receiving email notifications.',
            readOnly: true,
          }),
        ),
      },
      {
        examples: [
          {
            type: 'email_contact_method',
            label: 'work',
            address: 'grady.haylie.126@hickle.net',
            send_short_email: false,
            enabled: true,
          },
        ],
      },
    ),
  ],
  { ref: 'EmailContactMethod', description: 'The Email Contact Method of the User.' },
)

export type EmailContactMethod = Static<typeof EmailContactMethodSchema>

export const PhoneContactMethodSchema = Type.Intersect(
  [
    ContactMethodSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([Type.Literal('phone_contact_method'), Type.Literal('sms_contact_method')]),
        ),
        country_code: Type.Integer({
          minimum: 1,
          maximum: 1999,
          description: 'The 1-to-3 digit country calling code.',
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'If true, this phone is capable of receiving notifications.',
            readOnly: true,
          }),
        ),
        blacklisted: Type.Optional(
          Type.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        examples: [
          { type: 'phone_contact_method', label: 'work', country_code: 123, address: '1234567' },
        ],
      },
    ),
  ],
  {
    ref: 'PhoneContactMethod',
    description: 'The Phone Contact Method of the User, used for Voice or SMS.',
  },
)

export type PhoneContactMethod = Static<typeof PhoneContactMethodSchema>

export const WhatsAppContactMethodSchema = Type.Intersect(
  [
    ContactMethodSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('whatsapp_contact_method')),
        country_code: Type.Integer({
          minimum: 1,
          maximum: 1999,
          description: 'The 1-to-3 digit country calling code.',
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'If true, this phone is capable of receiving WhatsApp messages.',
            readOnly: true,
          }),
        ),
        blacklisted: Type.Optional(
          Type.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        examples: [
          {
            type: 'whatsapp_contact_method',
            label: 'work',
            country_code: 1,
            address: '5555555555',
          },
        ],
      },
    ),
  ],
  {
    ref: 'WhatsAppContactMethod',
    description:
      'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
  },
)

export type WhatsAppContactMethod = Static<typeof WhatsAppContactMethodSchema>

export const PushContactMethodSoundSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('alert_high_urgency'), Type.Literal('alert_low_urgency')], {
        description: 'The type of sound.',
      }),
    ),
    file: Type.Optional(Type.String({ description: 'The sound file name.' })),
  },
  { ref: 'PushContactMethodSound' },
)

export type PushContactMethodSound = Static<typeof PushContactMethodSoundSchema>

export const PushContactMethodSchema = Type.Intersect(
  [
    ContactMethodSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('push_notification_contact_method')),
        device_type: Type.Union([Type.Literal('android'), Type.Literal('ios')], {
          description: 'The type of device.',
          readOnly: true,
        }),
        sounds: Type.Optional(Type.Array(PushContactMethodSoundSchema)),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Time at which the contact method was created.',
          }),
        ),
        blacklisted: Type.Optional(
          Type.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        examples: [
          {
            type: 'push_notification_contact_method',
            label: 'work',
            device_type: 'android',
            address: '12341234',
          },
        ],
      },
    ),
  ],
  { ref: 'PushContactMethod', description: 'The Push Contact Method of the User.' },
)

export type PushContactMethod = Static<typeof PushContactMethodSchema>

export const UserRoleSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([Type.Literal('observer'), Type.Literal('responder'), Type.Literal('manager')], {
        description: 'The role of the user for a set of resources.',
        examples: ['observer'],
      }),
    ),
    resources: Type.Optional(Type.Array(ReferenceSchema)),
  },
  {
    ref: 'UserRole',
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
  },
)

export type UserRole = Static<typeof UserRoleSchema>

export const UserSessionSchema = Type.Object(
  {
    id: Type.String({ readOnly: true }),
    user_id: Type.String({ readOnly: true }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date/time the user session was first created.',
      readOnly: true,
    }),
    type: Type.Union([Type.Literal('browser'), Type.Literal('oauth')], {
      description: 'The type of the session',
      readOnly: true,
    }),
    summary: Type.String({ description: 'The summary of the session', readOnly: true }),
  },
  {
    ref: 'UserSession',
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
  },
)

export type UserSession = Static<typeof UserSessionSchema>

export const UserSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        name: Type.String({ maxLength: 100, description: 'The name of the user.' }),
        type: Type.Optional(
          Type.Literal('user', {
            description: 'The type of object being created.',
            default: 'user',
          }),
        ),
        email: Type.String({
          format: 'email',
          minLength: 6,
          maxLength: 100,
          description: "The user's email address.",
        }),
        time_zone: Type.Optional(
          Type.String({
            description:
              "The preferred time zone name. If null, the account's time zone will be used.",
          }),
        ),
        color: Type.Optional(Type.String({ description: 'The schedule color.' })),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('admin'),
              Type.Literal('limited_user'),
              Type.Literal('observer'),
              Type.Literal('owner'),
              Type.Literal('read_only_user'),
              Type.Literal('restricted_access'),
              Type.Literal('read_only_limited_user'),
              Type.Literal('user'),
            ],
            {
              description:
                'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
            },
          ),
        ),
        avatar_url: Type.Optional(
          Type.String({ description: "The URL of the user's avatar.", readOnly: true }),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ description: "The user's bio." }), Type.Null()]),
        ),
        invitation_sent: Type.Optional(
          Type.Boolean({
            description: 'If true, the user has an outstanding invitation.',
            readOnly: true,
          }),
        ),
        job_title: Type.Optional(Type.String({ maxLength: 100, description: "The user's title." })),
        created_via_sso: Type.Optional(
          Type.Boolean({
            description: 'If true, the user was created via Single Sign-On (SSO).',
            readOnly: true,
          }),
        ),
        teams: Type.Optional(
          Type.Array(TeamReferenceSchema, {
            description:
              'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
            readOnly: true,
          }),
        ),
        contact_methods: Type.Optional(
          Type.Array(ContactMethodReferenceSchema, {
            description: 'The list of contact methods for the user.',
            readOnly: true,
          }),
        ),
        notification_rules: Type.Optional(
          Type.Array(NotificationRuleReferenceSchema, {
            description: 'The list of notification rules for the user.',
            readOnly: true,
          }),
        ),
        http_cal_url: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          }),
        ),
        web_cal_url: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const TeamSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('team', {
            description: 'The type of object being created.',
            default: 'team',
          }),
        ),
        name: Type.String({ maxLength: 100, description: 'The name of the team.' }),
        description: Type.Optional(
          Type.String({ maxLength: 1024, description: 'The description of the team.' }),
        ),
        default_role: Type.Optional(
          Type.Union([Type.Literal('manager'), Type.Literal('none')], {
            description:
              'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
            default: 'manager',
          }),
        ),
      },
      { examples: [{ type: 'team', name: 'Engineering', description: 'The engineering team' }] },
    ),
  ],
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const ImpactSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Literal('business_service', {
        description: 'The kind of object that has been impacted',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('impacted'), Type.Literal('not_impacted')], {
        description: 'The current impact status of the object',
      }),
    ),
    additional_fields: Type.Optional(
      Type.Object({
        highest_impacting_priority: Type.Optional(
          Type.Union([
            Type.Object(
              {
                id: Type.Optional(Type.String({ readOnly: true })),
                order: Type.Optional(Type.Integer({ readOnly: true })),
              },
              {
                description:
                  'Priority information for the highest priority level that is affecting the impacted object.',
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'Impact' },
)

export type Impact = Static<typeof ImpactSchema>

export const ImpactorSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Literal('incident', { description: 'The kind of object that is impacting' }),
    ),
  },
  { ref: 'Impactor' },
)

export type Impactor = Static<typeof ImpactorSchema>

export const IncidentReviewSectionSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'The title of the section.',
        examples: ['Summary'],
        readOnly: true,
      }),
    ),
    content: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
          examples: ['{"type":"doc","content":[]}'],
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The display order of the section within the Post-Incident Review. Lower values sort first.',
        examples: [0],
        readOnly: true,
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
        examples: [true],
        readOnly: true,
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The time the section was marked completed, or `null` if it has not been completed.',
          examples: ['2026-09-01T20:00:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IncidentReviewSection',
    description:
      'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
  },
)

export type IncidentReviewSection = Static<typeof IncidentReviewSectionSchema>

export const IncidentReviewSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the Post-Incident Review.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    incident_id: Type.Optional(
      Type.String({
        description: 'The ID of the Incident this Post-Incident Review describes.',
        examples: ['P1234ABC'],
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the Post-Incident Review.',
        examples: ['Database outage review'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('started'), Type.Literal('in_review'), Type.Literal('completed')], {
        description:
          'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
        examples: ['started'],
      }),
    ),
    sections: Type.Optional(
      Type.Array(IncidentReviewSectionSchema, {
        description: 'The sections of the Post-Incident Review, ordered by `priority`.',
        readOnly: true,
      }),
    ),
    generation_status: Type.Optional(
      Type.Union([Type.Literal('idle'), Type.Literal('generating')], {
        description:
          'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
        examples: ['idle'],
        readOnly: true,
      }),
    ),
    ai_generated: Type.Optional(
      Type.Boolean({
        description: 'Whether this Post-Incident Review has been through the AI draft flow.',
        examples: [false],
        readOnly: true,
      }),
    ),
    template_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
          examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    has_events: Type.Optional(
      Type.Boolean({
        description: 'Whether the Post-Incident Review has at least one event on its timeline.',
        examples: [true],
        readOnly: true,
      }),
    ),
    action_item_count: Type.Optional(
      Type.Integer({
        description: 'The total number of action items on this Post-Incident Review.',
        examples: [5],
        readOnly: true,
      }),
    ),
    completed_action_item_count: Type.Optional(
      Type.Integer({
        description: 'The number of completed action items on this Post-Incident Review.',
        examples: [3],
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
          examples: ['PUSER123'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Post-Incident Review was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Post-Incident Review was last modified.',
        examples: ['2026-09-01T21:02:00Z'],
        readOnly: true,
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          examples: ['2026-09-02T14:30:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IncidentReview',
    description:
      'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
  },
)

export type IncidentReview = Static<typeof IncidentReviewSchema>

export const IncidentReviewListItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the Post-Incident Review.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    incident_id: Type.Optional(
      Type.String({
        description: 'The ID of the Incident this Post-Incident Review describes.',
        examples: ['P1234ABC'],
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the Post-Incident Review.',
        examples: ['Database outage review'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('started'), Type.Literal('in_review'), Type.Literal('completed')], {
        description: 'The status of the Post-Incident Review.',
        examples: ['started'],
        readOnly: true,
      }),
    ),
    action_item_count: Type.Optional(
      Type.Integer({
        description: 'The total number of action items on this Post-Incident Review.',
        examples: [5],
        readOnly: true,
      }),
    ),
    completed_action_item_count: Type.Optional(
      Type.Integer({
        description: 'The number of completed action items on this Post-Incident Review.',
        examples: [3],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Post-Incident Review was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Post-Incident Review was last modified.',
        examples: ['2026-09-01T21:02:00Z'],
        readOnly: true,
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          examples: ['2026-09-02T14:30:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IncidentReviewListItem',
    description:
      'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
  },
)

export type IncidentReviewListItem = Static<typeof IncidentReviewListItemSchema>

export const IncidentReviewActionItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the action item.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    incident_id: Type.Optional(
      Type.String({
        description:
          'The ID of the Incident whose Post-Incident Review this action item belongs to.',
        examples: ['P1234ABC'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the action item.', examples: ['Update runbook'] }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A long-form description of the action item.',
          examples: ['Add failover steps to the runbook'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the action item on the Post-Incident Review.',
        examples: ['incomplete'],
      }),
    ),
    priority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority of the action item.', examples: ['high'] }),
        Type.Null(),
      ]),
    ),
    assignee: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
          examples: ['PABC123'],
        }),
        Type.Null(),
      ]),
    ),
    due_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time the action item is due, or `null` if no due date is set.',
          examples: ['2026-09-15T17:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
          examples: ['Jira'],
        }),
        Type.Null(),
      ]),
    ),
    external_url: Type.Optional(
      Type.String({
        description:
          'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
        examples: ['https://example.atlassian.net/browse/PROJ-123'],
      }),
    ),
    ai_generated: Type.Optional(
      Type.Boolean({
        description: 'Whether this action item was generated by AI.',
        examples: [false],
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
          examples: ['PUSER123'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the action item was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The time the action item was completed, or `null` if it has not been completed.',
          examples: ['2026-09-02T14:30:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IncidentReviewActionItem',
    description:
      'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
  },
)

export type IncidentReviewActionItem = Static<typeof IncidentReviewActionItemSchema>

export const IncidentReviewMarkerEventSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the event.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The content of the note.',
        examples: ['Customer confirmed impact started at 10:42 UTC'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the event was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IncidentReviewMarkerEvent',
    description:
      'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
  },
)

export type IncidentReviewMarkerEvent = Static<typeof IncidentReviewMarkerEventSchema>

export const IncidentReviewMarkerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the marker.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    incident_review_id: Type.Optional(
      Type.String({
        description: 'The ID of the Post-Incident Review this marker was added to.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
        examples: ['Key Moment'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the marker.',
        examples: ['Customer-reported timeline update'],
      }),
    ),
    events: Type.Optional(
      Type.Array(IncidentReviewMarkerEventSchema, {
        description: 'The note events attached to this marker.',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the marker was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IncidentReviewMarker',
    description:
      'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
  },
)

export type IncidentReviewMarker = Static<typeof IncidentReviewMarkerSchema>

export const IncidentTypeSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'State of this Incident Type object.' })),
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the Incident Type.' })),
    parent: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.Optional(Type.String({ examples: ['incident_type_reference'] })),
        },
        {
          description:
            'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
        },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A succinct description of the Incident Type.', readOnly: false }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Incident Type was created.',
        examples: ['2019-12-01T20:00:00Z'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the Incident Type was last modified.',
        examples: ['2019-12-01T21:02:00Z'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description:
          'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
        readOnly: false,
      }),
    ),
  },
  { ref: 'IncidentType' },
)

export type IncidentType = Static<typeof IncidentTypeSchema>

export const CustomFieldsEditableFieldOptionSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Union([
        Type.Object({
          data_type: Type.Literal('string', {
            description:
              "The kind of data represented by this option. Must match the Field's `data_type`.",
          }),
          value: Type.String({ maxLength: 100 }),
        }),
      ]),
    ),
    id: Type.String({ description: 'The ID of the resource.', readOnly: true }),
    type: Type.Literal('field_option', { readOnly: true }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date/time the object was last updated.',
      readOnly: true,
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date/time the object was created at.',
      readOnly: true,
    }),
  },
  { ref: 'CustomFieldsEditableFieldOption', description: '' },
)

export type CustomFieldsEditableFieldOption = Static<typeof CustomFieldsEditableFieldOptionSchema>

export const IncidentTypeCustomFieldsSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the custom field is enabled.', readOnly: true }),
    id: Type.String({ description: 'The ID of the resource.', readOnly: true }),
    name: Type.Unknown(),
    type: Type.Literal('field', { readOnly: true }),
    self: Type.Union([
      Type.String({
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    description: Type.Optional(Type.Unknown()),
    field_type: Type.Unknown(),
    data_type: Type.Unknown(),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date/time the custom field was last updated.',
      readOnly: true,
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date/time the custom field was created at.',
      readOnly: true,
    }),
    display_name: Type.Unknown(),
    default_value: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
        ]),
        Type.Null(),
      ]),
    ),
    incident_type: Type.String({
      description: 'The id of the incident type the custom field is associated with.',
      readOnly: true,
    }),
    summary: Type.Union([
      Type.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    field_options: Type.Array(CustomFieldsEditableFieldOptionSchema, {
      description: 'The options for the custom field.',
    }),
  },
  { ref: 'IncidentTypeCustomFields' },
)

export type IncidentTypeCustomFields = Static<typeof IncidentTypeCustomFieldsSchema>

export const IncidentTypeCustomFieldWithOptionsSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the custom field is enabled.', readOnly: true }),
    id: Type.String({ description: 'The ID of the resource.', readOnly: true }),
    name: Type.Unknown(),
    type: Type.Literal('field', { readOnly: true }),
    self: Type.Union([
      Type.String({
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    description: Type.Optional(Type.Unknown()),
    field_type: Type.Unknown(),
    data_type: Type.Unknown(),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date/time the object was last updated.',
      readOnly: true,
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date/time the object was created at.',
      readOnly: true,
    }),
    display_name: Type.Unknown(),
    default_value: Type.Optional(Type.Unknown()),
    incident_type: Type.String({
      description: 'The id of the incident type the custom field is associated with.',
      readOnly: true,
    }),
    summary: Type.Union([
      Type.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    field_options: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String()),
          type: Type.Optional(Type.Literal('field_option')),
          updated_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The date/time the field option was last updated.',
              readOnly: true,
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The date/time the field option was created at.',
              readOnly: true,
            }),
          ),
          data: Type.Optional(
            Type.Object({
              value: Type.Optional(Type.String()),
              data_type: Type.Optional(Type.Literal('string')),
            }),
          ),
        }),
        {
          description:
            'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
        },
      ),
    ),
  },
  { ref: 'IncidentTypeCustomFieldWithOptions' },
)

export type IncidentTypeCustomFieldWithOptions = Static<
  typeof IncidentTypeCustomFieldWithOptionsSchema
>

export const IncidentTypeReferenceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the Incident Type.' })),
  },
  { ref: 'IncidentTypeReference' },
)

export type IncidentTypeReference = Static<typeof IncidentTypeReferenceSchema>

export const EscalationPolicyReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('escalation_policy_reference')) }),
  ],
  { ref: 'EscalationPolicyReference' },
)

export type EscalationPolicyReference = Static<typeof EscalationPolicyReferenceSchema>

export const TimeBasedAlertGroupingConfigurationSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1440,
        description:
          'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
      }),
    ),
  },
  {
    ref: 'TimeBasedAlertGroupingConfiguration',
    description: 'The configuration for Time Based Alert Grouping',
  },
)

export type TimeBasedAlertGroupingConfiguration = Static<
  typeof TimeBasedAlertGroupingConfigurationSchema
>

export const ContentBasedAlertGroupingConfigurationSchema = Type.Object(
  {
    aggregate: Type.Optional(
      Type.Literal('all, any', {
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      }),
    ),
    time_window: Type.Optional(
      Type.Integer({
        minimum: 300,
        maximum: 86400,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
      }),
    ),
    recommended_time_window: Type.Optional(
      Type.Integer({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ContentBasedAlertGroupingConfiguration',
    description: 'The configuration for Content Based Alert Grouping',
  },
)

export type ContentBasedAlertGroupingConfiguration = Static<
  typeof ContentBasedAlertGroupingConfigurationSchema
>

export const AlertGroupingParametersSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('time'),
          Type.Literal('intelligent'),
          Type.Literal('content_based'),
        ]),
        Type.Null(),
      ]),
    ),
    config: Type.Optional(
      Type.Union([
        FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
        TimeBasedAlertGroupingConfigurationSchema,
        ContentBasedAlertGroupingConfigurationSchema,
      ]),
    ),
  },
  {
    ref: 'AlertGroupingParameters',
    description:
      'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
    deprecated: true,
  },
)

export type AlertGroupingParameters = Static<typeof AlertGroupingParametersSchema>

export const ServiceSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('service', {
            description: 'The type of object being created.',
            default: 'service',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the service.' })),
        description: Type.Optional(
          Type.String({ description: 'The user-provided description of the service.' }),
        ),
        auto_resolve_timeout: Type.Optional(
          Type.Integer({
            description:
              'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
            default: 14400,
          }),
        ),
        acknowledgement_timeout: Type.Optional(
          Type.Integer({
            description:
              'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
            default: 1800,
          }),
        ),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date/time when this service was created',
            readOnly: true,
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('warning'),
              Type.Literal('critical'),
              Type.Literal('maintenance'),
              Type.Literal('disabled'),
            ],
            {
              description:
                'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
              default: 'active',
            },
          ),
        ),
        last_incident_timestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date/time when the most recent incident was created for this service.',
            readOnly: true,
          }),
        ),
        escalation_policy: EscalationPolicyReferenceSchema,
        response_play: Type.Optional(
          Type.Any({
            description: 'Response plays associated with this service.',
            deprecated: true,
          }),
        ),
        teams: Type.Optional(
          Type.Array(TeamReferenceSchema, {
            description: 'The set of teams associated with this service.',
            readOnly: true,
          }),
        ),
        integrations: Type.Optional(
          Type.Array(IntegrationReferenceSchema, {
            description:
              'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
            readOnly: true,
          }),
        ),
        incident_urgency_rule: Type.Optional(IncidentUrgencyRuleSchema),
        support_hours: Type.Optional(SupportHoursSchema),
        scheduled_actions: Type.Optional(
          Type.Array(ScheduledActionSchema, {
            description: 'An array containing scheduled actions for the service.',
          }),
        ),
        addons: Type.Optional(
          Type.Array(AddonReferenceSchema, {
            description: 'The array of Add-ons associated with this service.',
            readOnly: true,
          }),
        ),
        alert_creation: Type.Optional(
          Type.Union(
            [Type.Literal('create_incidents'), Type.Literal('create_alerts_and_incidents')],
            {
              description:
                'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
              deprecated: true,
              default: 'create_alerts_and_incidents',
            },
          ),
        ),
        alert_grouping_parameters: Type.Optional(
          Type.Union(
            [
              AlertGroupingParametersSchema,
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'id of the related alert grouping setting',
                      readOnly: true,
                    }),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description: 'type of reference eg. alert_grouping_setting_reference',
                      readOnly: true,
                    }),
                  ),
                  summary: Type.Optional(
                    Type.String({
                      description: 'an explanation of this reference',
                      readOnly: true,
                    }),
                  ),
                  self: Type.Optional(
                    Type.String({
                      description: 'link to api endpoint for this setting',
                      readOnly: true,
                    }),
                  ),
                  html_url: Type.Optional(
                    Type.String({
                      description: 'link to the ui page to edit the setting',
                      readOnly: true,
                    }),
                  ),
                },
                {
                  description:
                    "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
                  deprecated: true,
                },
              ),
            ],
            { description: 'Alert Grouping Parameters', deprecated: true },
          ),
        ),
        alert_grouping: Type.Optional(
          Type.Union([Type.Literal('time'), Type.Literal('intelligent')], {
            description:
              'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            deprecated: true,
          }),
        ),
        alert_grouping_timeout: Type.Optional(
          Type.Integer({
            description:
              'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            deprecated: true,
          }),
        ),
        auto_pause_notifications_parameters: Type.Optional(AutoPauseNotificationsParametersSchema),
      },
      {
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
      },
    ),
  ],
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const AssignmentSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      description: 'Time at which the assignment was created.',
    }),
    assignee: Type.Union([UserReferenceSchema, UserSchema]),
  },
  { ref: 'Assignment' },
)

export type Assignment = Static<typeof AssignmentSchema>

export const AlertCountSchema = Type.Object(
  {
    triggered: Type.Optional(
      Type.Integer({ description: 'The count of triggered alerts grouped into this incident' }),
    ),
    resolved: Type.Optional(
      Type.Integer({ description: 'The count of resolved alerts grouped into this incident' }),
    ),
    all: Type.Optional(
      Type.Integer({ description: 'The total count of alerts grouped into this incident' }),
    ),
  },
  { ref: 'AlertCount' },
)

export type AlertCount = Static<typeof AlertCountSchema>

export const EscalationTargetReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([
            Type.Literal('user'),
            Type.Literal('schedule'),
            Type.Literal('user_reference'),
            Type.Literal('schedule_reference'),
            Type.Literal('schedule_v3_reference'),
          ]),
        ),
      },
      {
        description:
          'The escalation target is the entity that will be assigned an incident upon escalation.',
      },
    ),
  ],
  { ref: 'EscalationTargetReference' },
)

export type EscalationTargetReference = Static<typeof EscalationTargetReferenceSchema>

export const EscalationRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    escalation_delay_in_minutes: Type.Integer({
      description:
        'The number of minutes before an unacknowledged incident escalates away from this rule.',
    }),
    targets: Type.Array(EscalationTargetReferenceSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The targets an incident should be assigned to upon reaching this rule.',
    }),
    escalation_rule_assignment_strategy: Type.Optional(
      Type.Union([Type.Literal('round_robin'), Type.Literal('assign_to_everyone')], {
        description: 'The strategy used to assign the escalation rule to an incident.',
      }),
    ),
  },
  {
    ref: 'EscalationRule',
    examples: [
      {
        escalation_delay_in_minutes: 30,
        targets: [
          { id: 'PAM4FGS', type: 'user_reference' },
          { id: 'PI7DH85', type: 'schedule_reference' },
        ],
      },
    ],
  },
)

export type EscalationRule = Static<typeof EscalationRuleSchema>

export const EscalationPolicySchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('escalation_policy', {
            description: 'The type of object being created.',
            default: 'escalation_policy',
          }),
        ),
        name: Type.String({ description: 'The name of the escalation policy.' }),
        description: Type.Optional(Type.String({ description: 'Escalation policy description.' })),
        num_loops: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              'The number of times the escalation policy will repeat after reaching the end of its escalation.',
            default: 0,
          }),
        ),
        on_call_handoff_notifications: Type.Optional(
          Type.Union([Type.Literal('if_has_services'), Type.Literal('always')], {
            description:
              'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
          }),
        ),
        escalation_rules: Type.Array(EscalationRuleSchema),
        services: Type.Optional(Type.Array(ServiceReferenceSchema, { readOnly: true })),
        teams: Type.Optional(
          Type.Array(TeamReferenceSchema, {
            description:
              'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'EscalationPolicy' },
)

export type EscalationPolicy = Static<typeof EscalationPolicySchema>

export const AcknowledgerReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([Type.Literal('user_reference'), Type.Literal('service_reference')]),
        ),
      },
      {
        description:
          'The acknowledger represents the entity that made the acknowledgement for an incident.',
      },
    ),
  ],
  { ref: 'AcknowledgerReference' },
)

export type AcknowledgerReference = Static<typeof AcknowledgerReferenceSchema>

export const AcknowledgementSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      description: 'Time at which the acknowledgement was created.',
    }),
    acknowledger: Type.Union([AcknowledgerReferenceSchema, UserSchema, ServiceSchema]),
  },
  { ref: 'Acknowledgement' },
)

export type Acknowledgement = Static<typeof AcknowledgementSchema>

export const PrioritySchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The user-provided short name of the priority.' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'The user-provided description of the priority.' }),
      ),
    }),
  ],
  { ref: 'Priority' },
)

export type Priority = Static<typeof PrioritySchema>

export const ResolveReasonSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('merge_resolve_reason', {
        description:
          'The reason the incident was resolved. The only reason currently supported is merge.',
        default: 'merge_resolve_reason',
      }),
    ),
    incident: Type.Optional(IncidentReferenceSchema),
  },
  { ref: 'ResolveReason' },
)

export type ResolveReason = Static<typeof ResolveReasonSchema>

export const ConferenceBridgeSchema = Type.Object(
  {
    conference_number: Type.Optional(
      Type.String({
        description:
          'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
      }),
    ),
    conference_url: Type.Optional(
      Type.String({
        description:
          'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
      }),
    ),
  },
  { ref: 'ConferenceBridge' },
)

export type ConferenceBridge = Static<typeof ConferenceBridgeSchema>

export const IncidentsRespondersReferenceSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('joined'),
          Type.Literal('declined'),
          Type.Literal('user_cancelled'),
        ],
        {
          description: 'The status of the responder being added to the incident',
          examples: ['pending'],
        },
      ),
    ),
    user: Type.Optional(UserReferenceSchema),
    incident: Type.Optional(IncidentReferenceSchema),
    updated_at: Type.Optional(Type.String()),
    message: Type.Optional(
      Type.String({ description: 'The message sent with the responder request' }),
    ),
    requester: Type.Optional(UserReferenceSchema),
    requested_at: Type.Optional(Type.String()),
    escalation_policy_requests: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Names of escalation policies that this responder was requested through, if applicable',
      }),
    ),
  },
  { ref: 'IncidentsRespondersReference' },
)

export type IncidentsRespondersReference = Static<typeof IncidentsRespondersReferenceSchema>

export const ResponderRequestTargetReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of target (either a user or an escalation policy)' }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the user or escalation policy' })),
    summary: Type.Optional(Type.String()),
    incident_responders: Type.Optional(
      Type.Array(IncidentsRespondersReferenceSchema, {
        description: 'An array of responders associated with the specified incident',
      }),
    ),
  },
  { ref: 'ResponderRequestTargetReference' },
)

export type ResponderRequestTargetReference = Static<typeof ResponderRequestTargetReferenceSchema>

export const ResponderRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the responder request' })),
    incident: Type.Optional(IncidentReferenceSchema),
    requester: Type.Optional(UserReferenceSchema),
    requested_at: Type.Optional(Type.String({ description: 'The time the request was made' })),
    message: Type.Optional(
      Type.String({ description: 'The message sent with the responder request' }),
    ),
    responder_request_targets: Type.Optional(
      Type.Array(ResponderRequestTargetReferenceSchema, {
        description: 'The array of targets the responder request is being sent to',
      }),
    ),
  },
  { ref: 'ResponderRequest' },
)

export type ResponderRequest = Static<typeof ResponderRequestSchema>

export const IncidentBodySchema = Type.Object(
  {
    details: Type.Optional(Type.Object({}, { description: 'Additional incident details.' })),
    type: Type.Unknown(),
  },
  { ref: 'IncidentBody' },
)

export type IncidentBody = Static<typeof IncidentBodySchema>

export const IncidentSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      incident_number: Type.Optional(
        Type.Integer({
          description: 'The number of the incident. This is unique across your account.',
          readOnly: true,
        }),
      ),
      title: Type.Optional(
        Type.String({
          description:
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          readOnly: false,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time the incident was first triggered.',
          examples: ['2019-12-01T20:00:00Z'],
          readOnly: true,
        }),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time the incident was last modified.',
          examples: ['2019-12-01T21:02:00Z'],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [Type.Literal('triggered'), Type.Literal('acknowledged'), Type.Literal('resolved')],
          { description: 'The current status of the incident.' },
        ),
      ),
      incident_key: Type.Optional(
        Type.String({ description: "The incident's de-duplication key.", readOnly: true }),
      ),
      service: Type.Optional(
        Type.Union([ServiceReferenceSchema, ServiceSchema], {
          description:
            'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
        }),
      ),
      assignments: Type.Optional(
        Type.Array(AssignmentSchema, {
          description:
            'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
        }),
      ),
      assigned_via: Type.Optional(
        Type.Union([Type.Literal('escalation_policy'), Type.Literal('direct_assignment')], {
          description:
            'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
          readOnly: true,
        }),
      ),
      last_status_change_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
          examples: ['2019-12-01T21:01:00Z'],
          readOnly: true,
        }),
      ),
      resolved_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time the incident became "resolved" or `null` if the incident is not resolved.',
          examples: ['2019-12-01T21:01:00Z'],
        }),
      ),
      first_trigger_log_entry: Type.Optional(
        Type.Union([LogEntryReferenceSchema, TriggerLogEntrySchema], {
          description:
            'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
        }),
      ),
      alert_counts: Type.Optional(AlertCountSchema),
      is_mergeable: Type.Optional(
        Type.Boolean({
          description:
            'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
          readOnly: true,
        }),
      ),
      incident_type: Type.Optional(
        Type.Object(
          { name: Type.Optional(Type.String({ description: 'The name of the Incident Type.' })) },
          { description: 'The incident type of the incident.' },
        ),
      ),
      escalation_policy: Type.Optional(
        Type.Union([EscalationPolicyReferenceSchema, EscalationPolicySchema], {
          description:
            'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
        }),
      ),
      teams: Type.Optional(
        Type.Array(Type.Union([TeamReferenceSchema, TeamSchema]), {
          description:
            'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
        }),
      ),
      pending_actions: Type.Optional(
        Type.Array(IncidentActionSchema, {
          description:
            'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
          readOnly: true,
        }),
      ),
      acknowledgements: Type.Optional(
        Type.Array(AcknowledgementSchema, {
          description:
            'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
        }),
      ),
      alert_grouping: Type.Optional(
        Type.Object(
          {
            grouping_type: Type.Optional(
              Type.Union([Type.Literal('basic'), Type.Literal('advanced'), Type.Literal('rules')]),
            ),
            started_at: Type.Optional(Type.String({ format: 'date-time' })),
            ended_at: Type.Optional(Type.String({ format: 'date-time' })),
            alert_grouping_active: Type.Optional(Type.Boolean()),
          },
          {
            description:
              'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
          },
        ),
      ),
      last_status_change_by: Type.Optional(
        Type.Union([AgentReferenceSchema, UserSchema, ServiceSchema], {
          description:
            'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
        }),
      ),
      priority: Type.Optional(PrioritySchema),
      resolve_reason: Type.Optional(ResolveReasonSchema),
      conference_bridge: Type.Optional(ConferenceBridgeSchema),
      incidents_responders: Type.Optional(
        Type.Array(IncidentsRespondersReferenceSchema, {
          description:
            'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          readOnly: true,
        }),
      ),
      responder_requests: Type.Optional(
        Type.Array(ResponderRequestSchema, {
          description:
            'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          readOnly: true,
        }),
      ),
      urgency: Type.Optional(
        Type.Union([Type.Literal('high'), Type.Literal('low')], {
          description: 'The current urgency of the incident.',
        }),
      ),
      body: Type.Optional(IncidentBodySchema),
    }),
  ],
  { ref: 'Incident' },
)

export type Incident = Static<typeof IncidentSchema>

export const ExtensionReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('extension_reference')) })],
  { ref: 'ExtensionReference' },
)

export type ExtensionReference = Static<typeof ExtensionReferenceSchema>

export const ExtensionSchemaReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('extension_schema_reference')) }),
  ],
  { ref: 'ExtensionSchemaReference' },
)

export type ExtensionSchemaReference = Static<typeof ExtensionSchemaReferenceSchema>

export const ExtensionSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        name: Type.String({ description: 'The name of the extension.' }),
        type: Type.Optional(
          Type.Literal('extension', {
            description: 'The type of object being created.',
            default: 'extension',
          }),
        ),
        endpoint_url: Type.Optional(Type.String({ description: 'The url of the extension.' })),
        extension_objects: Type.Array(ServiceReferenceSchema, {
          description: 'The objects for which the extension applies',
        }),
        extension_schema: ExtensionSchemaReferenceSchema,
        temporarily_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
            readOnly: true,
            default: false,
          }),
        ),
        config: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The object that contains extension configuration values depending on the extension schema specification.',
            },
          ),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'Extension' },
)

export type Extension = Static<typeof ExtensionSchema>

export const ServiceCustomFieldsFieldOptionReadModelSchema = Type.Object(
  {
    created_at: Type.Optional(Type.Unknown()),
    data: Type.Optional(
      Type.Object({
        data_type: Type.Optional(
          Type.Literal('string', {
            description:
              "The kind of data represented by this option. Must match the Field's `data_type`.",
          }),
        ),
        value: Type.Optional(Type.String({ maxLength: 200 })),
      }),
    ),
    id: Type.Optional(Type.Unknown()),
    type: Type.Optional(Type.Literal('field_option')),
    updated_at: Type.Optional(Type.Unknown()),
  },
  { ref: 'ServiceCustomFieldsFieldOptionReadModel' },
)

export type ServiceCustomFieldsFieldOptionReadModel = Static<
  typeof ServiceCustomFieldsFieldOptionReadModelSchema
>

export const ServiceCustomFieldsFieldReadModelSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date/time the object was created at.' }),
    ),
    data_type: Type.Optional(Type.Unknown()),
    description: Type.Optional(Type.Unknown()),
    display_name: Type.Optional(Type.Unknown()),
    enabled: Type.Optional(Type.Unknown()),
    field_options: Type.Optional(
      Type.Array(ServiceCustomFieldsFieldOptionReadModelSchema, {
        description:
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
      }),
    ),
    field_type: Type.Optional(Type.Unknown()),
    id: Type.Optional(Type.String({ description: 'The ID of the resource.' })),
    name: Type.Optional(Type.Unknown()),
    self: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.Literal('field', { readOnly: true })),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date/time the object was updated at.' }),
    ),
  },
  { ref: 'ServiceCustomFieldsFieldReadModel', description: 'Details of the custom field.' },
)

export type ServiceCustomFieldsFieldReadModel = Static<
  typeof ServiceCustomFieldsFieldReadModelSchema
>

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = Type.Object(
  {
    data: Type.Object(
      {
        data_type: Type.Literal('string', {
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
        value: Type.String({
          maxLength: 200,
          description: 'The value of the field option. Must be unique within the field.',
        }),
      },
      { description: 'The data content of the field option.' },
    ),
  },
  {
    ref: 'ServiceCustomFieldsFieldOptionUpdateModel',
    description:
      'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
  },
)

export type ServiceCustomFieldsFieldOptionUpdateModel = Static<
  typeof ServiceCustomFieldsFieldOptionUpdateModelSchema
>

export const ServiceCustomFieldsFieldCreateModelSchema = Type.Object(
  {
    data_type: Type.Unknown(),
    description: Type.Optional(Type.Unknown()),
    display_name: Type.Unknown(),
    enabled: Type.Optional(Type.Unknown()),
    field_options: Type.Optional(Type.Array(ServiceCustomFieldsFieldOptionUpdateModelSchema)),
    field_type: Type.Unknown(),
    name: Type.Unknown(),
  },
  {
    ref: 'ServiceCustomFieldsFieldCreateModel',
    description: 'Details of the custom field to be created.',
  },
)

export type ServiceCustomFieldsFieldCreateModel = Static<
  typeof ServiceCustomFieldsFieldCreateModelSchema
>

export const ServiceCustomFieldsFieldUpdateModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Unknown()),
    display_name: Type.Optional(Type.Unknown()),
    enabled: Type.Optional(Type.Unknown()),
    field_options: Type.Optional(
      Type.Array(
        Type.Intersect([
          ServiceCustomFieldsFieldOptionUpdateModelSchema,
          Type.Object({
            id: Type.Optional(
              Type.String({
                description:
                  'The unique identifier of the field option. How this field is used determines the behavior:\n  - When included with a valid `id`: Updates the corresponding existing field option\n  - When omitted or null: Creates a new field option\n',
              }),
            ),
          }),
        ]),
        {
          description:
            "List of field options to update, insert or delete. This field supports several behaviors:\n  - Empty array: Deletes all field options\n  - Omitting the `field_options` array entirely: Preserves all existing options\n  - Not listing an existing option: Deletes that option (unless it's the current default value)\n",
        },
      ),
    ),
  },
  {
    ref: 'ServiceCustomFieldsFieldUpdateModel',
    description: 'Details of the custom field to be updated.',
  },
)

export type ServiceCustomFieldsFieldUpdateModel = Static<
  typeof ServiceCustomFieldsFieldUpdateModelSchema
>

export const ServiceCustomFieldsFieldValueReadModelSchema = Type.Object(
  {
    data_type: Type.Optional(Type.Unknown()),
    description: Type.Optional(Type.Unknown()),
    display_name: Type.Optional(Type.Unknown()),
    field_type: Type.Optional(Type.Unknown()),
    id: Type.Optional(Type.Unknown()),
    name: Type.Optional(Type.Unknown()),
    type: Type.Optional(
      Type.Literal('field_value', { description: 'Determines the type of the reference.' }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
      ]),
    ),
  },
  { ref: 'ServiceCustomFieldsFieldValueReadModel' },
)

export type ServiceCustomFieldsFieldValueReadModel = Static<
  typeof ServiceCustomFieldsFieldValueReadModelSchema
>

export const ServiceCustomFieldsFieldValueUpdateModelSchema = Type.Union(
  [
    Type.Object({
      id: Type.Unknown(),
      value: Type.Union([
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
      ]),
    }),
    Type.Object({
      name: Type.Unknown(),
      value: Type.Union([
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
      ]),
    }),
  ],
  {
    ref: 'ServiceCustomFieldsFieldValueUpdateModel',
    description:
      'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
  },
)

export type ServiceCustomFieldsFieldValueUpdateModel = Static<
  typeof ServiceCustomFieldsFieldValueUpdateModelSchema
>

export const PriorityReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('priority_reference')) })],
  { ref: 'PriorityReference' },
)

export type PriorityReference = Static<typeof PriorityReferenceSchema>

export const VendorReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('vendor_reference')) })],
  { ref: 'VendorReference' },
)

export type VendorReference = Static<typeof VendorReferenceSchema>

export const MatchPredicateSchema = Type.Cyclic(
  {
    MatchPredicateSchema: Type.Object({
      type: Type.Union([
        Type.Literal('all'),
        Type.Literal('any'),
        Type.Literal('not'),
        Type.Literal('contains'),
        Type.Literal('exactly'),
        Type.Literal('regex'),
      ]),
      matcher: Type.Optional(
        Type.String({
          minLength: 1,
          description: 'Required if the type is `contains`, `exactly` or `regex`.',
        }),
      ),
      part: Type.Union(
        [Type.Literal('body'), Type.Literal('subject'), Type.Literal('from_addresses')],
        {
          description:
            'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
        },
      ),
      children: Type.Array(Type.Ref('MatchPredicateSchema'), {
        description:
          'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
      }),
    }),
  },
  'MatchPredicateSchema',
  { ref: 'MatchPredicate' },
)

export type MatchPredicate = Static<typeof MatchPredicateSchema>

export const EmailParserSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('trigger'), Type.Literal('resolve')]),
    match_predicate: MatchPredicateSchema,
    value_extractors: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Union([
            Type.Literal('entire'),
            Type.Literal('regex'),
            Type.Literal('between'),
          ]),
          part: Type.Union([
            Type.Literal('body'),
            Type.Literal('subject'),
            Type.Literal('from_addresses'),
          ]),
          value_name: Type.String({
            minLength: 1,
            description:
              'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
          }),
          regex: Type.Optional(Type.String()),
          starts_after: Type.Optional(Type.String()),
          ends_with: Type.Optional(Type.String()),
        }),
        {
          minItems: 1,
          uniqueItems: true,
          description:
            'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
        },
      ),
    ),
  },
  { ref: 'EmailParser' },
)

export type EmailParser = Static<typeof EmailParserSchema>

export const IntegrationSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(
        Type.Union([
          Type.Literal('aws_cloudwatch_inbound_integration'),
          Type.Literal('cloudkick_inbound_integration'),
          Type.Literal('event_transformer_api_inbound_integration'),
          Type.Literal('generic_email_inbound_integration'),
          Type.Literal('generic_events_api_inbound_integration'),
          Type.Literal('keynote_inbound_integration'),
          Type.Literal('nagios_inbound_integration'),
          Type.Literal('pingdom_inbound_integration'),
          Type.Literal('sql_monitor_inbound_integration'),
          Type.Literal('events_api_v2_inbound_integration'),
        ]),
      ),
      name: Type.Optional(Type.String({ description: 'The name of this integration.' })),
      service: Type.Optional(ServiceReferenceSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date/time when this integration was created.',
          readOnly: true,
        }),
      ),
      vendor: Type.Optional(VendorReferenceSchema),
      integration_email: Type.Optional(
        Type.String({
          description:
            'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
        }),
      ),
      email_incident_creation: Type.Optional(
        Type.Union(
          [
            Type.Literal('on_new_email'),
            Type.Literal('on_new_email_subject'),
            Type.Literal('only_if_no_open_incidents'),
            Type.Literal('use_rules'),
          ],
          { description: 'Specify for generic_email_inbound_integration' },
        ),
      ),
      email_filter_mode: Type.Optional(
        Type.Union(
          [
            Type.Literal('all-email'),
            Type.Literal('or-rules-email'),
            Type.Literal('and-rules-email'),
          ],
          {
            description:
              'Specify for generic_email_inbound_integration. May override email_incident_creation',
          },
        ),
      ),
      email_parsers: Type.Optional(
        Type.Array(EmailParserSchema, {
          minItems: 1,
          uniqueItems: true,
          description: 'Specify for generic_email_inbound_integration.',
        }),
      ),
      email_parsing_fallback: Type.Optional(
        Type.Union([Type.Literal('open_new_incident'), Type.Literal('discard')], {
          description: 'Specify for generic_email_inbound_integration.',
        }),
      ),
      email_filters: Type.Optional(
        Type.Array(
          Type.Object({
            subject_mode: Type.Union([
              Type.Literal('match'),
              Type.Literal('no-match'),
              Type.Literal('always'),
            ]),
            subject_regex: Type.Optional(
              Type.String({ description: 'Specify if subject_mode is set to match or no-match' }),
            ),
            body_mode: Type.Union([
              Type.Literal('match'),
              Type.Literal('no-match'),
              Type.Literal('always'),
            ]),
            body_regex: Type.Optional(
              Type.String({ description: 'Specify if body_mode is set to match or no-match' }),
            ),
            from_email_mode: Type.Union([
              Type.Literal('match'),
              Type.Literal('no-match'),
              Type.Literal('always'),
            ]),
            from_email_regex: Type.Optional(
              Type.String({
                description: 'Specify if from_email_mode is set to match or no-match',
              }),
            ),
          }),
          {
            minItems: 1,
            uniqueItems: true,
            description: 'Specify for generic_email_inbound_integration.',
          },
        ),
      ),
    }),
  ],
  { ref: 'Integration' },
)

export type Integration = Static<typeof IntegrationSchema>

export const MaintenanceWindowReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('maintenance_window_reference')) }),
  ],
  { ref: 'MaintenanceWindowReference' },
)

export type MaintenanceWindowReference = Static<typeof MaintenanceWindowReferenceSchema>

export const MaintenanceWindowSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('maintenance_window', {
            description: 'The type of object being created.',
            default: 'maintenance_window',
          }),
        ),
        sequence_number: Type.Optional(
          Type.Integer({
            description: 'The order in which the maintenance window was created.',
            readOnly: true,
          }),
        ),
        start_time: Type.String({
          format: 'date-time',
          description:
            "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
        }),
        end_time: Type.String({
          format: 'date-time',
          description:
            "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
        }),
        description: Type.Optional(
          Type.String({ description: 'A description for this maintenance window.' }),
        ),
        created_by: Type.Optional(UserReferenceSchema),
        services: Type.Array(ServiceReferenceSchema),
        teams: Type.Optional(Type.Array(TeamReferenceSchema, { readOnly: true })),
      },
      {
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
      },
    ),
  ],
  { ref: 'MaintenanceWindow' },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const ScheduleReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('schedule_reference')) })],
  { ref: 'ScheduleReference' },
)

export type ScheduleReference = Static<typeof ScheduleReferenceSchema>

export const ScheduleLayerUserSchema = Type.Object(
  { user: UserReferenceSchema },
  { ref: 'ScheduleLayerUser' },
)

export type ScheduleLayerUser = Static<typeof ScheduleLayerUserSchema>

export const RestrictionSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('daily_restriction'), Type.Literal('weekly_restriction')], {
      description: 'Specify the types of `restriction`.',
    }),
    duration_seconds: Type.Integer({ description: 'The duration of the restriction in seconds.' }),
    start_time_of_day: Type.String({ description: 'The start time in HH:mm:ss format.' }),
    start_day_of_week: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 7,
        description:
          'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
      }),
    ),
  },
  { ref: 'Restriction' },
)

export type Restriction = Static<typeof RestrictionSchema>

export const ScheduleLayerEntrySchema = Type.Object(
  {
    user: Type.Optional(UserReferenceSchema),
    start: Type.String({
      format: 'date-time',
      description: 'The start time of this entry.',
      readOnly: true,
    }),
    end: Type.String({
      format: 'date-time',
      description: 'The end time of this entry. If null, the entry does not end.',
      readOnly: true,
    }),
  },
  { ref: 'ScheduleLayerEntry' },
)

export type ScheduleLayerEntry = Static<typeof ScheduleLayerEntrySchema>

export const ScheduleLayerSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    start: Type.String({ format: 'date-time', description: 'The start time of this layer.' }),
    end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end time of this layer. If `null`, the layer does not end.',
      }),
    ),
    users: Type.Array(ScheduleLayerUserSchema, {
      description:
        'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
    }),
    restrictions: Type.Optional(
      Type.Array(RestrictionSchema, {
        description:
          'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
      }),
    ),
    rotation_virtual_start: Type.String({
      format: 'date-time',
      description:
        'The effective start time of the layer. This can be before the start time of the schedule.',
    }),
    rotation_turn_length_seconds: Type.Integer({
      description: 'The duration of each on-call shift in seconds.',
    }),
    name: Type.Optional(Type.String({ description: 'The name of the schedule layer.' })),
    rendered_schedule_entries: Type.Optional(
      Type.Array(ScheduleLayerEntrySchema, {
        description:
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        readOnly: true,
      }),
    ),
    rendered_coverage_percentage: Type.Optional(
      Type.Number({
        description:
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ScheduleLayer' },
)

export type ScheduleLayer = Static<typeof ScheduleLayerSchema>

export const SubScheduleSchema = Type.Object(
  {
    name: Type.Union([Type.Literal('Final Schedule'), Type.Literal('Overrides')], {
      description: 'The name of the subschedule',
      readOnly: true,
    }),
    rendered_schedule_entries: Type.Optional(
      Type.Array(ScheduleLayerEntrySchema, {
        description:
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        readOnly: true,
      }),
    ),
    rendered_coverage_percentage: Type.Optional(
      Type.Number({
        description:
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SubSchedule' },
)

export type SubSchedule = Static<typeof SubScheduleSchema>

export const ScheduleSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('schedule', {
            description: 'The type of object being created.',
            default: 'schedule',
          }),
        ),
        schedule_layers: Type.Optional(
          Type.Array(ScheduleLayerSchema, { description: 'A list of schedule layers.' }),
        ),
        time_zone: Type.String({ description: 'The time zone of the schedule.' }),
        name: Type.Optional(Type.String({ description: 'The name of the schedule' })),
        description: Type.Optional(Type.String({ description: 'The description of the schedule' })),
        final_schedule: Type.Optional(SubScheduleSchema),
        overrides_subschedule: Type.Optional(SubScheduleSchema),
        escalation_policies: Type.Optional(
          Type.Array(EscalationPolicyReferenceSchema, {
            description: 'An array of all of the escalation policies that uses this schedule.',
            readOnly: true,
          }),
        ),
        users: Type.Optional(
          Type.Array(UserReferenceSchema, {
            description: 'An array of all of the users on the schedule.',
            readOnly: true,
          }),
        ),
        teams: Type.Optional(
          Type.Array(TeamReferenceSchema, {
            description: 'An array of all of the teams on the schedule.',
            readOnly: true,
          }),
        ),
        next_oncall_for_user: Type.Optional(
          Type.Object({
            start: Type.Optional(
              Type.String({ description: 'The start date for the User shift', readOnly: true }),
            ),
            end: Type.Optional(
              Type.String({ description: 'The end date for the User shift', readOnly: true }),
            ),
            user: Type.Optional(ReferenceSchema),
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const SREMemorySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this memory.', readOnly: true }),
    ),
    content: Type.String({ description: 'The content of the SRE memory.' }),
    attributes: Type.Optional(
      Type.Object(
        {
          account_id: Type.Optional(
            Type.String({ description: 'The ID of the account this memory is associated with.' }),
          ),
          service_id: Type.Optional(
            Type.String({ description: 'The ID of the service this memory is associated with.' }),
          ),
          incident_id: Type.Optional(
            Type.String({ description: 'The ID of the incident this memory is associated with.' }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('runbook'),
                Type.Literal('service_profile'),
                Type.Literal('incident_playbook'),
                Type.Literal('incident_summary'),
              ],
              { description: 'The type of memory.' },
            ),
          ),
        },
        { description: 'Additional attributes associated with this memory.' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the memory was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the memory was last updated.',
        readOnly: true,
      }),
    ),
    type: Type.Unknown(),
  },
  {
    ref: 'SREMemory',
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
  },
)

export type SREMemory = Static<typeof SREMemorySchema>

export const StandardInclusionExclusionSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('technical_service_reference')),
    id: Type.Optional(Type.String()),
  },
  { ref: 'StandardInclusionExclusion' },
)

export type StandardInclusionExclusion = Static<typeof StandardInclusionExclusionSchema>

export const StandardSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.Literal('technical_service')),
    exclusions: Type.Optional(Type.Array(StandardInclusionExclusionSchema)),
    inclusions: Type.Optional(Type.Array(StandardInclusionExclusionSchema)),
  },
  { ref: 'Standard' },
)

export type Standard = Static<typeof StandardSchema>

export const StatusDashboardSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    url_slug: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'StatusDashboard' },
)

export type StatusDashboard = Static<typeof StatusDashboardSchema>

export const OverrideSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        id: Type.Optional(Type.String({ readOnly: true })),
        start: Type.String({
          format: 'date-time',
          description: 'The start date and time for the override.',
        }),
        end: Type.String({
          format: 'date-time',
          description: 'The end date and time for the override.',
        }),
        user: UserReferenceSchema,
      },
      {
        examples: [
          {
            start: '2012-07-01T00:00:00-04:00',
            end: '2012-07-02T00:00:00-04:00',
            user: { id: 'PEYSGVF', type: 'user_reference' },
          },
        ],
      },
    ),
  ],
  { ref: 'Override' },
)

export type Override = Static<typeof OverrideSchema>

export const WeeklyRestrictionSchema = Type.Intersect(
  [
    RestrictionSchema,
    Type.Object({
      start_day_of_week: Type.Integer({
        minimum: 1,
        maximum: 7,
        description:
          'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
      }),
    }),
  ],
  { ref: 'WeeklyRestriction' },
)

export type WeeklyRestriction = Static<typeof WeeklyRestrictionSchema>

export const PaginationSchema = Type.Object(
  {
    offset: Type.Optional(
      Type.Integer({ description: 'Echoes offset pagination property.', readOnly: true }),
    ),
    limit: Type.Optional(
      Type.Integer({ description: 'Echoes limit pagination property.', readOnly: true }),
    ),
    more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are additional records to return',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The total number of records matching the given query.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const LiveListResponseSchema = Type.Object(
  {
    limit: Type.Optional(
      Type.Integer({ description: 'Echoes limit pagination property.', readOnly: true }),
    ),
    more: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there are additional records to return',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LiveListResponse' },
)

export type LiveListResponse = Static<typeof LiveListResponseSchema>

export const V3ScheduleReferenceSchema = Type.Object(
  {
    id: Type.String({ examples: ['PL5FQHC'] }),
    type: Type.Literal('schedule_v3_reference'),
    summary: Type.String({ description: 'Schedule name', examples: ['Engineering On-Call'] }),
    self: Type.Optional(
      Type.String({ format: 'uri', examples: ['https://api.pagerduty.com/v3/schedules/PL5FQHC'] }),
    ),
    html_url: Type.Optional(
      Type.String({ format: 'uri', examples: ['https://example.pagerduty.com/schedules/PL5FQHC'] }),
    ),
  },
  {
    ref: 'V3ScheduleReference',
    description:
      'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
  },
)

export type V3ScheduleReference = Static<typeof V3ScheduleReferenceSchema>

export const OncallSchema = Type.Object(
  {
    escalation_policy: Type.Optional(EscalationPolicyReferenceSchema),
    user: Type.Optional(UserReferenceSchema),
    schedule: Type.Optional(
      Type.Union([ScheduleReferenceSchema, V3ScheduleReferenceSchema], {
        description:
          'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
      }),
    ),
    escalation_level: Type.Optional(
      Type.Integer({ description: 'The escalation level for the on-call.', readOnly: true }),
    ),
    start: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The start of the on-call. If `null`, the on-call is a permanent user on-call.',
        readOnly: true,
      }),
    ),
    end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end of the on-call. If `null`, the user does not go off-call.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Oncall',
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
  },
)

export type Oncall = Static<typeof OncallSchema>

export const VendorSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The short name of the vendor', readOnly: true }),
        ),
        website_url: Type.Optional(
          Type.String({ description: "URL of the vendor's main website", readOnly: true }),
        ),
        logo_url: Type.Optional(
          Type.String({ description: 'URL of a logo identifying the vendor', readOnly: true }),
        ),
        thumbnail_url: Type.Optional(
          Type.String({
            description: 'URL of a small thumbnail image identifying the vendor',
            readOnly: true,
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A short description of this vendor, and common use-cases of integrations for this vendor.',
            readOnly: true,
          }),
        ),
        integration_guide_url: Type.Optional(
          Type.String({
            description: 'URL of an integration guide for this vendor',
            readOnly: true,
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'Vendor' },
)

export type Vendor = Static<typeof VendorSchema>

export const ExtensionSchemaSchema = Type.Object(
  {
    icon_url: Type.Optional(
      Type.String({ description: 'A small logo, 18-by-18 pixels.', readOnly: true }),
    ),
    logo_url: Type.Optional(
      Type.String({
        description: 'A large logo, 75 pixels high and no more than 300 pixels wide.',
        readOnly: true,
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Human friendly display label', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({ description: 'Machine friendly display label', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The long description for the Extension' }),
    ),
    guide_url: Type.Optional(
      Type.String({ description: "A link to the extension's support guide", readOnly: true }),
    ),
    send_types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('trigger'),
          Type.Literal('acknowledge'),
          Type.Literal('resolve'),
          Type.Literal('delegate'),
          Type.Literal('escalate'),
          Type.Literal('unacknowledge'),
          Type.Literal('assign'),
          Type.Literal('custom'),
        ]),
        {
          uniqueItems: true,
          description: 'The types of PagerDuty incident events that will activate this Extension',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The url that the webhook payload will be sent to for this Extension.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ExtensionSchema',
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
  },
)

export type ExtensionSchema = Static<typeof ExtensionSchemaSchema>

export const AlertSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date/time the alert was first triggered.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Literal('alert', {
            description: 'The type of object being created.',
            default: 'alert',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('triggered'), Type.Literal('resolved')], {
            description: 'The current status of the alert.',
          }),
        ),
        alert_key: Type.Optional(
          Type.String({ description: "The alert's de-duplication key.", readOnly: true }),
        ),
        service: Type.Optional(ServiceReferenceSchema),
        first_trigger_log_entry: Type.Optional(LogEntryReferenceSchema),
        incident: Type.Optional(IncidentReferenceSchema),
        suppressed: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
            readOnly: true,
            default: false,
          }),
        ),
        severity: Type.Optional(
          Type.Union(
            [
              Type.Literal('info'),
              Type.Literal('warning'),
              Type.Literal('error'),
              Type.Literal('critical'),
            ],
            {
              description: 'The magnitude of the problem as reported by the monitoring tool.',
              readOnly: true,
            },
          ),
        ),
        integration: Type.Optional(IntegrationReferenceSchema),
        body: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.Literal('alert_body', { description: 'The type of the body.' }),
              ),
              contexts: Type.Optional(
                Type.Array(ContextSchema, {
                  description:
                    'Contexts to be included with the body such as links to graphs or images.',
                  readOnly: true,
                }),
              ),
              details: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
                    readOnly: true,
                  },
                ),
              ),
            },
            { description: 'A JSON object containing data describing the alert.', readOnly: true },
          ),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('alert_reference')) })],
  { ref: 'AlertReference' },
)

export type AlertReference = Static<typeof AlertReferenceSchema>

export const AlertUpdateIncidentReferenceSchema = Type.Object(
  { id: Type.String(), type: Type.Optional(Type.Literal('incident_reference')) },
  { ref: 'AlertUpdateIncidentReference' },
)

export type AlertUpdateIncidentReference = Static<typeof AlertUpdateIncidentReferenceSchema>

export const AlertUpdateSchema = Type.Object(
  {
    status: Type.Optional(Type.Union([Type.Literal('resolved'), Type.Literal('triggered')])),
    incident: Type.Optional(AlertUpdateIncidentReferenceSchema),
  },
  { ref: 'AlertUpdate' },
)

export type AlertUpdate = Static<typeof AlertUpdateSchema>

export const IncidentPrivilegeSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([
        Type.Literal('admin'),
        Type.Literal('manager'),
        Type.Literal('observer'),
        Type.Literal('owner'),
        Type.Literal('read_only'),
        Type.Literal('responder'),
        Type.Literal('team_responder'),
        Type.Literal('read_only_limited_user'),
        Type.Literal('none'),
      ]),
    ),
    permissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('create'),
          Type.Literal('update'),
          Type.Literal('destroy'),
          Type.Literal('new'),
          Type.Literal('edit'),
          Type.Literal('crud'),
          Type.Literal('delete'),
          Type.Literal('manage'),
          Type.Literal('add'),
          Type.Literal('index'),
          Type.Literal('read'),
          Type.Literal('show'),
          Type.Literal('manage_incidents'),
          Type.Literal('manually_trigger_incident'),
        ]),
      ),
    ),
  },
  { ref: 'IncidentPrivilege' },
)

export type IncidentPrivilege = Static<typeof IncidentPrivilegeSchema>

export const IncidentWorkflowSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(Type.Literal('incident_workflow')),
      name: Type.Optional(
        Type.String({ description: 'A descriptive name for the Incident Workflow' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'A description of what the Incident Workflow does' }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The timestamp this Incident Workflow was created',
          readOnly: true,
        }),
      ),
      team: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.Literal('team_reference', {
                description: 'Type of the referenced object',
                readOnly: true,
              }),
            ),
            id: Type.Optional(
              Type.String({ description: 'Unique identifier for the resource', readOnly: true }),
            ),
          },
          {
            description:
              'If specified then workflow edit permissions will be scoped to members of this team',
            readOnly: false,
          },
        ),
      ),
      is_enabled: Type.Optional(
        Type.Boolean({
          description:
            "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
          default: true,
        }),
      ),
      steps: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Unknown(),
            Type.Object({
              type: Type.Optional(Type.Literal('step')),
              name: Type.String({ description: 'A descriptive name for the Step' }),
              description: Type.Optional(
                Type.String({
                  description: 'A description of the action performed by the Step',
                  readOnly: true,
                }),
              ),
              action_configuration: Type.Object(
                {
                  action_id: Type.String({
                    description: 'The identifier of the Action to execute',
                  }),
                  description: Type.Optional(
                    Type.String({ description: 'Description of the Action', readOnly: true }),
                  ),
                  inputs: Type.Array(
                    Type.Object({
                      name: Type.String({
                        description:
                          'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                      }),
                      parameter_type: Type.Optional(
                        Type.String({ description: 'The data type of this Input', readOnly: true }),
                      ),
                      value: Type.String({ description: 'The configured value of the Input' }),
                    }),
                    {
                      description:
                        'An unordered list of standard inputs used to configure the Action to execute',
                    },
                  ),
                  inline_steps_inputs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.String({
                          description:
                            'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                        }),
                        value: Type.Object(
                          {
                            steps: Type.Optional(
                              Type.Array(
                                Type.Intersect([
                                  Type.Unknown(),
                                  Type.Object({
                                    type: Type.Optional(Type.Literal('step')),
                                    name: Type.String({
                                      description: 'A descriptive name for the Step',
                                    }),
                                    action_configuration: Type.Object(
                                      {
                                        action_id: Type.String({
                                          description: 'The identifier of the Action to execute',
                                        }),
                                        description: Type.Optional(
                                          Type.String({
                                            description: 'Description of the Action',
                                            readOnly: true,
                                          }),
                                        ),
                                        inputs: Type.Array(
                                          Type.Object({
                                            name: Type.String({
                                              description:
                                                'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                            }),
                                            parameter_type: Type.Optional(
                                              Type.String({
                                                description: 'The data type of this Input',
                                                readOnly: true,
                                              }),
                                            ),
                                            value: Type.String({
                                              description: 'The configured value of the Input',
                                            }),
                                          }),
                                          {
                                            description:
                                              'An unordered list of standard inputs used to configure the Action to execute',
                                          },
                                        ),
                                        outputs: Type.Optional(
                                          Type.Array(
                                            Type.Object({
                                              name: Type.String({
                                                description:
                                                  'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                                readOnly: true,
                                              }),
                                              reference_name: Type.Optional(
                                                Type.String({
                                                  description: 'The reference name of the Output',
                                                  readOnly: true,
                                                }),
                                              ),
                                              parameter_type: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The data type produced by this Output',
                                                  readOnly: true,
                                                }),
                                              ),
                                              value: Type.Unknown(),
                                            }),
                                            {
                                              description:
                                                'An unordered list of outputs this action produces',
                                              readOnly: true,
                                            },
                                          ),
                                        ),
                                      },
                                      {
                                        description:
                                          'Configuration of automated action executed by this Step',
                                      },
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                          },
                          { description: 'The configured value of the Inline Steps Input' },
                        ),
                      }),
                      {
                        description:
                          'An unordered list of specialized inputs used to configure a workflow-within-a-workflow',
                      },
                    ),
                  ),
                  outputs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.String({
                          description:
                            'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                          readOnly: true,
                        }),
                        reference_name: Type.Optional(
                          Type.String({
                            description: 'The reference name of the Output',
                            readOnly: true,
                          }),
                        ),
                        parameter_type: Type.Optional(
                          Type.String({
                            description: 'The data type produced by this Output',
                            readOnly: true,
                          }),
                        ),
                        value: Type.Unknown(),
                      }),
                      {
                        description: 'An unordered list of outputs this action produces',
                        readOnly: true,
                      },
                    ),
                  ),
                },
                { description: 'Configuration of automated action executed by this Step' },
              ),
            }),
          ]),
          {
            description:
              'The ordered list of steps that execute sequentially as part of the workflow',
          },
        ),
      ),
    }),
  ],
  { ref: 'IncidentWorkflow' },
)

export type IncidentWorkflow = Static<typeof IncidentWorkflowSchema>

export const IncidentWorkflowActionSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(Type.Literal('action')),
      domain_name: Type.Optional(
        Type.String({ description: 'The Verified Domain of the account that created the action' }),
      ),
      package_name: Type.Optional(
        Type.String({
          description: 'The Package Name corresponding to the broad category of the Action',
        }),
      ),
      function_name: Type.Optional(
        Type.String({
          description: 'The Function Name describing the specific functionality of the Action',
        }),
      ),
      version: Type.Optional(Type.Number({ description: 'The version of the Action' })),
      name: Type.Optional(Type.String({ description: 'The descriptive name of the Action' })),
      description: Type.Optional(Type.String({ description: 'A description of the Action' })),
      action_type: Type.Optional(
        Type.Union([Type.Literal('action'), Type.Literal('trigger')], {
          description: 'The type of Action',
        }),
      ),
      action_tier: Type.Optional(
        Type.Union(
          [
            Type.Literal('basic-action'),
            Type.Literal('standard-action'),
            Type.Literal('premium-action'),
          ],
          { description: 'The tier of the Action' },
        ),
      ),
      trigger_type: Type.Optional(
        Type.Union([Type.Literal('polling'), Type.Literal('subscription'), Type.Literal('web')], {
          description: 'The type of Trigger this Action is, if action_type is trigger',
        }),
      ),
      tags: Type.Optional(
        Type.Array(Type.String(), { description: 'A set of tags to apply to this action.' }),
      ),
      search_keywords: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A set of search keywords to apply to this action.',
        }),
      ),
      metadata: Type.Optional(
        Type.String({ description: 'JSON-formatted string of metadata pertaining to the Action' }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date-time at which this Action was created',
        }),
      ),
      created_by_user_id: Type.Optional(
        Type.String({ description: 'The obfuscated Id of the User who created this Action' }),
      ),
      inputs: Type.Optional(
        Type.Array(
          Type.Object({
            name: Type.Optional(Type.String({ description: 'The name of the Input' })),
            description: Type.Optional(
              Type.String({ description: 'Describes what the purpose of the Input' }),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('text'),
                  Type.Literal('password'),
                  Type.Literal('integer'),
                  Type.Literal('decimal'),
                  Type.Literal('date'),
                  Type.Literal('dateTime'),
                  Type.Literal('boolean'),
                  Type.Literal('singleChoice'),
                  Type.Literal('multipleChoice'),
                  Type.Literal('json'),
                  Type.Literal('connection'),
                  Type.Literal('trigger'),
                ],
                { description: 'The data type of this Input' },
              ),
            ),
            default_value: Type.Optional(
              Type.String({
                description: 'Serialized form of the default value that the input will take',
              }),
            ),
            is_required: Type.Optional(
              Type.Boolean({ description: 'Whether a value must be provided for this input' }),
            ),
            is_hidden: Type.Optional(
              Type.Boolean({
                description:
                  'If true then this input will not be shown to users when configuring this action',
              }),
            ),
            advanced: Type.Optional(Type.Boolean()),
            metadata: Type.Optional(Type.String()),
            connection_type_id: Type.Optional(
              Type.String({ description: 'The configured value of the Input' }),
            ),
          }),
          { description: 'Inputs whose values used during Action execution' },
        ),
      ),
      outputs: Type.Optional(
        Type.Array(
          Type.Object({
            name: Type.Optional(Type.String({ description: 'The name of the Output' })),
            description: Type.Optional(Type.String()),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('text'),
                  Type.Literal('password'),
                  Type.Literal('integer'),
                  Type.Literal('decimal'),
                  Type.Literal('date'),
                  Type.Literal('dateTime'),
                  Type.Literal('boolean'),
                  Type.Literal('singleChoice'),
                  Type.Literal('multipleChoice'),
                  Type.Literal('json'),
                ],
                { description: 'The data type produced by this Output' },
              ),
            ),
          }),
          { description: 'Outputs whose values set during Action execution', readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'IncidentWorkflowAction' },
)

export type IncidentWorkflowAction = Static<typeof IncidentWorkflowActionSchema>

export const IncidentWorkflowInstanceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Literal('incident_workflow_instance', {
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      }),
    ),
    incident: Type.Optional(ReferenceSchema),
  },
  { ref: 'IncidentWorkflowInstance' },
)

export type IncidentWorkflowInstance = Static<typeof IncidentWorkflowInstanceSchema>

export const IncidentWorkflowTriggerInstanceSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(Type.Literal('incident_workflow_instance')),
      name: Type.Optional(
        Type.String({ description: 'A descriptive name for the Incident Workflow Instance' }),
      ),
      description: Type.Optional(
        Type.String({ description: 'A description of what the Incident Workflow does' }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('completed'), Type.Literal('running'), Type.Literal('queued')], {
          description: 'The current status of the Incident Workflow Instance',
        }),
      ),
      started_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The timestamp this Incident Workflow started',
          readOnly: true,
        }),
      ),
      ended_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The timestamp this Incident Workflow ended',
          readOnly: true,
        }),
      ),
      workflow: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
            type: Type.Optional(
              Type.Literal('workflow_reference', {
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'the API show URL at which the object is accessible',
                  readOnly: true,
                }),
                Type.Null(),
              ]),
            ),
            html_url: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                  readOnly: true,
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'A reference to the Incident Workflow of which this is an instance' },
        ),
      ),
    }),
  ],
  { ref: 'IncidentWorkflowTriggerInstance' },
)

export type IncidentWorkflowTriggerInstance = Static<typeof IncidentWorkflowTriggerInstanceSchema>

export const IncidentWorkflowActionInvocationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('action_invocation')),
    action_id: Type.Optional(
      Type.String({ description: 'Reference to the Action that was invoked' }),
    ),
    inputs: Type.Optional(
      Type.Array(
        Type.Intersect([Type.Unknown(), Type.Object({ value: Type.Optional(Type.String()) })]),
      ),
    ),
    outputs: Type.Optional(
      Type.Array(
        Type.Intersect([Type.Unknown(), Type.Object({ value: Type.Optional(Type.String()) })]),
      ),
    ),
  },
  { ref: 'IncidentWorkflowActionInvocation' },
)

export type IncidentWorkflowActionInvocation = Static<typeof IncidentWorkflowActionInvocationSchema>

export const IncidentWorkflowTriggerSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      type: Type.Optional(Type.Literal('workflow_trigger')),
      trigger_type_name: Type.Optional(
        Type.String({ description: 'Human readable name for the trigger type' }),
      ),
      trigger_type: Type.Optional(
        Type.Union([
          Type.Literal('conditional'),
          Type.Literal('manual'),
          Type.Literal('incident_type'),
        ]),
      ),
      condition: Type.Optional(
        Type.String({
          description:
            'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
        }),
      ),
      trigger_url: Type.Optional(Type.String()),
      incident_types: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
        }),
      ),
      workflow: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(Type.String()),
            type: Type.Optional(
              Type.Literal('workflow_reference', {
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'A descriptive name for the Incident Workflow' }),
            ),
            self: Type.Optional(
              Type.Union([
                Type.String({ description: 'the API show URL at which the object is accessible' }),
                Type.Null(),
              ]),
            ),
            html_url: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Workflow to start when this trigger is invoked' },
        ),
      ),
      services: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.String()),
            summary: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
                }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Literal('service', {
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              }),
            ),
            self: Type.Optional(
              Type.Union([
                Type.String({ description: 'the API show URL at which the object is accessible' }),
                Type.Null(),
              ]),
            ),
            html_url: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
          },
        ),
      ),
      is_subscribed_to_all_services: Type.Optional(
        Type.Boolean({
          description: 'Indicates that the Trigger should be associated with All Services',
        }),
      ),
      permissions: Type.Optional(
        Type.Object(
          {
            restricted: Type.Optional(
              Type.Boolean({
                description:
                  'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              }),
            ),
            team_id: Type.Optional(
              Type.String({
                description:
                  'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              }),
            ),
          },
          {
            description:
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
          },
        ),
      ),
      is_disabled: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
          deprecated: true,
        }),
      ),
    }),
  ],
  { ref: 'IncidentWorkflowTrigger' },
)

export type IncidentWorkflowTrigger = Static<typeof IncidentWorkflowTriggerSchema>

export const CidrEntrySchema = Type.Object(
  {
    cidr: Type.String({
      pattern:
        '^((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)/([1-9]|[12]\\d|3[0-2])$',
      description:
        'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
      examples: ['192.168.1.0/24'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 64,
          description:
            'An optional human-readable description for the entry. Limited to 64 characters.',
          examples: ['Office VPN'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CidrEntry', description: 'A single CIDR entry within an IP allow list.' },
)

export type CidrEntry = Static<typeof CidrEntrySchema>

export const IpAllowListTargetSchema = Type.Object(
  {
    type: Type.Literal('surface', { description: 'The kind of target.' }),
    value: Type.Union([Type.Literal('web'), Type.Literal('mobile')], {
      description: 'The surface to enforce the allow list on.',
    }),
  },
  {
    ref: 'IpAllowListTarget',
    description: 'A surface that the IP allow list is enforced on.',
    examples: [{ type: 'surface', value: 'web' }],
  },
)

export type IpAllowListTarget = Static<typeof IpAllowListTargetSchema>

export const IpAllowListSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Literal('ip_allow_list', {
        description: 'A string that determines the schema of the object.',
        readOnly: true,
        default: 'ip_allow_list',
      }),
    ),
    state: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description:
        'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
    }),
    cidr_entries: Type.Array(CidrEntrySchema, {
      maxItems: 100,
      description:
        'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
    }),
    targets: Type.Array(IpAllowListTargetSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
    }),
  },
  {
    ref: 'IpAllowList',
    description:
      "An IP allow list restricts access to a PagerDuty account's subdomain to a set\nof IPv4 CIDR ranges. Enforcement applies to the surfaces listed in\n`targets`.\n",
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
  },
)

export type IpAllowList = Static<typeof IpAllowListSchema>

export const IpAllowListUpdateSchema = Type.Object(
  {
    type: Type.Optional(Type.Unknown()),
    state: Type.Optional(Type.Unknown()),
    cidr_entries: Type.Optional(Type.Unknown()),
    targets: Type.Optional(Type.Unknown()),
  },
  {
    ref: 'IpAllowListUpdate',
    description:
      'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
  },
)

export type IpAllowListUpdate = Static<typeof IpAllowListUpdateSchema>

export const StatusUpdateSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    message: Type.Optional(Type.String({ description: 'The message of the status update.' })),
    created_at: Type.Optional(
      Type.String({ description: 'The date/time when this status update was created.' }),
    ),
    sender: Type.Optional(UserReferenceSchema),
    subject: Type.Optional(
      Type.String({
        description:
          'The subject of the custom html email status update. Present if included in request body.',
      }),
    ),
    html_message: Type.Optional(
      Type.String({
        description:
          'The html content of the custom html email status update. Present if included in request body.',
      }),
    ),
  },
  { ref: 'StatusUpdate' },
)

export type StatusUpdate = Static<typeof StatusUpdateSchema>

export const WebhookObjectSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union([Type.Literal('service'), Type.Literal('service_reference')]),
        ),
      },
      { description: 'The webhook object (service) that the webhook belongs to.' },
    ),
  ],
  { ref: 'WebhookObject' },
)

export type WebhookObject = Static<typeof WebhookObjectSchema>

export const OutboundIntegrationReferenceSchema = Type.Intersect(
  [
    ReferenceSchema,
    Type.Object({ type: Type.Optional(Type.Literal('outbound_integration_reference')) }),
  ],
  { ref: 'OutboundIntegrationReference' },
)

export type OutboundIntegrationReference = Static<typeof OutboundIntegrationReferenceSchema>

export const WebhookSchema = Type.Object(
  {
    endpoint_url: Type.Optional(
      Type.String({ description: 'The url endpoint the webhook payload is sent to.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the webhook.' })),
    webhook_object: Type.Optional(WebhookObjectSchema),
    config: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The object that contains webhook configuration values depending on the webhook type specification.',
        },
      ),
    ),
    outbound_integration: Type.Optional(OutboundIntegrationReferenceSchema),
  },
  {
    ref: 'Webhook',
    description: 'Information about the configured webhook.',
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
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const ActionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      }),
    ),
    triggered_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time when this message was was sent.',
        readOnly: true,
      }),
    ),
    webhook: Type.Optional(WebhookSchema),
  },
  {
    ref: 'Action',
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  },
)

export type Action = Static<typeof ActionSchema>

export const WebhookIncidentActionSchema = Type.Intersect(
  [
    ActionSchema,
    Type.Object(
      {
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('incident.trigger'),
              Type.Literal('incident.acknowledge'),
              Type.Literal('incident.unacknowledge'),
              Type.Literal('incident.resolve'),
              Type.Literal('incident.assign'),
              Type.Literal('incident.escalate'),
              Type.Literal('incident.delegate'),
              Type.Literal('incident.annotate'),
            ],
            {
              description:
                'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
            },
          ),
        ),
        incident: Type.Optional(IncidentSchema),
        log_entries: Type.Optional(
          Type.Array(
            Type.Union([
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
            {
              description:
                'Log Entries that correspond to the action this Webhook is reporting. Includes the channels.',
            },
          ),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'WebhookIncidentAction' },
)

export type WebhookIncidentAction = Static<typeof WebhookIncidentActionSchema>

export const WebhookReferenceSchema = Type.Intersect(
  [ReferenceSchema, Type.Object({ type: Type.Optional(Type.Literal('webhook_reference')) })],
  { ref: 'WebhookReference' },
)

export type WebhookReference = Static<typeof WebhookReferenceSchema>

export const WebhookSubscriptionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    type: Type.Optional(
      Type.Literal('webhook_subscription', {
        description: 'The type indicating the schema of the object.',
        default: 'webhook_subscription',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Determines whether this subscription will produce webhook events.',
        default: true,
      }),
    ),
    delivery_method: Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      secret: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The secret used to sign webhook payloads. Only provided on the initial create response.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      temporarily_disabled: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
        }),
      ),
      type: Type.Optional(
        Type.Literal('http_delivery_method', {
          description: 'Indicates the type of the delivery method.',
          default: 'http_delivery_method',
        }),
      ),
      url: Type.String({ description: 'The destination URL for webhook delivery.' }),
      custom_headers: Type.Optional(
        Type.Array(
          Type.Object({
            name: Type.Optional(Type.String({ description: 'The header name' })),
            value: Type.Optional(Type.String({ description: 'The header value' })),
          }),
          {
            description:
              "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
          },
        ),
      ),
    }),
    description: Type.Optional(
      Type.String({ description: 'A short description of the webhook subscription.' }),
    ),
    events: Type.Array(Type.String(), {
      minItems: 1,
      uniqueItems: true,
      description: 'The set of outbound event types the webhook will receive.',
    }),
    filter: Type.Object({
      id: Type.Optional(
        Type.String({
          description:
            'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
        }),
      ),
      type: Type.Union(
        [
          Type.Literal('account_reference'),
          Type.Literal('service_reference'),
          Type.Literal('team_reference'),
        ],
        { description: 'The type of object being used as the filter.' },
      ),
    }),
    oauth_client: Type.Optional(
      Type.Object(
        {
          id: Type.String({
            description: 'The ID of the OAuth client',
            examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
          }),
          type: Type.Optional(
            Type.Literal('oauth_client_reference', {
              description: 'The type of object being referenced',
              examples: ['oauth_client_reference'],
              default: 'oauth_client_reference',
            }),
          ),
          summary: Type.Optional(
            Type.String({
              description:
                'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
              examples: ['PagerDuty Webhook Integration'],
              readOnly: true,
            }),
          ),
        },
        {
          description:
            'OAuth client details. This field is populated in responses when oauth_client_id is set.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'WebhookSubscription' },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

export const WebhookSubscriptionUpdateSchema = Type.Object(
  {
    webhook_subscription: Type.Optional(
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'A short description of the webhook subscription.' }),
        ),
        events: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            uniqueItems: true,
            description: 'The set of outbound event types the subscription will receive.',
          }),
        ),
        filter: Type.Optional(
          Type.Object({
            id: Type.Optional(
              Type.String({
                description:
                  'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
              }),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('account_reference'),
                  Type.Literal('service_reference'),
                  Type.Literal('team_reference'),
                ],
                { description: 'The type of object being used as the filter.' },
              ),
            ),
          }),
        ),
        active: Type.Optional(
          Type.Boolean({
            description:
              'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
          }),
        ),
        oauth_client_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'WebhookSubscriptionUpdate' },
)

export type WebhookSubscriptionUpdate = Static<typeof WebhookSubscriptionUpdateSchema>

export const OAuthClientSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID of the OAuth client',
        examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Literal('oauth_client', {
        description: 'The type of object being created',
        examples: ['oauth_client'],
        default: 'oauth_client',
      }),
    ),
    name: Type.String({
      maxLength: 255,
      description: 'A human-readable name for the OAuth client',
      examples: ['PagerDuty Webhook Integration'],
    }),
    client_id: Type.String({
      maxLength: 255,
      description: 'The OAuth client ID provided by the OAuth server',
      examples: ['oauth-client-id'],
    }),
    scope: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The OAuth scopes requested for this client',
          examples: ['read write'],
        }),
        Type.Null(),
      ]),
    ),
    token_url: Type.String({
      format: 'uri',
      maxLength: 255,
      description: 'The OAuth token endpoint URL',
      examples: ['https://foo.oauth-server.com/oauth_token.do'],
    }),
    grant_type: Type.Literal('client_credentials', {
      description: 'The OAuth grant type (currently only client_credentials is supported)',
      examples: ['client_credentials'],
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('error')], {
        description: 'The current status of the OAuth client',
        examples: ['active'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'OAuthClient' },
)

export type OAuthClient = Static<typeof OAuthClientSchema>

export const CreateOAuthClientRequestSchema = Type.Object(
  {
    oauth_client: Type.Object({
      name: Type.String({
        maxLength: 255,
        description: 'A human-readable name for the OAuth client',
        examples: ['PagerDuty Webhook Integration'],
      }),
      client_id: Type.String({
        maxLength: 255,
        description: 'The OAuth client ID provided by the OAuth server',
        examples: ['oauth-client-id'],
      }),
      client_secret: Type.String({
        maxLength: 255,
        description: 'The OAuth client secret provided by the OAuth server',
        examples: ['oauth-secret-id'],
      }),
      scope: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The OAuth scopes requested for this client',
          examples: ['read write'],
        }),
      ),
      token_url: Type.String({
        format: 'uri',
        maxLength: 255,
        description: 'The OAuth token endpoint URL',
        examples: ['https://foo.oauth-server.com/oauth_token.do'],
      }),
      grant_type: Type.Literal('client_credentials', {
        description: 'The OAuth grant type (currently only client_credentials is supported)',
        examples: ['client_credentials'],
      }),
    }),
  },
  { ref: 'CreateOAuthClientRequest' },
)

export type CreateOAuthClientRequest = Static<typeof CreateOAuthClientRequestSchema>

export const UpdateOAuthClientRequestSchema = Type.Object(
  {
    oauth_client: Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'A human-readable name for the OAuth client',
          examples: ['Updated ServiceNow Integration'],
        }),
      ),
      client_id: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The OAuth client ID provided by the OAuth server',
          examples: ['oauth-client-id'],
        }),
      ),
      client_secret: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The OAuth client secret provided by the OAuth server',
          examples: ['oauth-secret-id'],
        }),
      ),
      scope: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The OAuth scopes requested for this client',
          examples: ['read write admin'],
        }),
      ),
      token_url: Type.Optional(
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The OAuth token endpoint URL',
          examples: ['https://foo.oauth-server.com/oauth_token.do'],
        }),
      ),
      grant_type: Type.Optional(
        Type.Literal('client_credentials', {
          description: 'The OAuth grant type (currently only client_credentials is supported)',
          examples: ['client_credentials'],
        }),
      ),
    }),
  },
  { ref: 'UpdateOAuthClientRequest' },
)

export type UpdateOAuthClientRequest = Static<typeof UpdateOAuthClientRequestSchema>

export const WebhooksV1ServiceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the service.', readOnly: true })),
    html_url: Type.Optional(Type.String({ readOnly: true })),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the service was deleted, if it has been removed.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the service.', readOnly: true }),
    ),
  },
  { ref: 'WebhooksV1Service', description: 'The service on which the incident occurred.' },
)

export type WebhooksV1Service = Static<typeof WebhooksV1ServiceSchema>

export const WebhooksV1AssignedToUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(Type.String({ description: "The user's name.", readOnly: true })),
    email: Type.Optional(
      Type.String({ format: 'email', description: "The user's email address.", readOnly: true }),
    ),
    html_url: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'WebhooksV1AssignedToUser',
    description: 'The user assigned to the incident.',
    readOnly: true,
  },
)

export type WebhooksV1AssignedToUser = Static<typeof WebhooksV1AssignedToUserSchema>

export const WebhooksV1AssignedToSchema = Type.Object(
  {
    at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time at which the assignment was created.',
      }),
    ),
    object: Type.Optional(
      Type.Intersect([
        WebhooksV1AssignedToUserSchema,
        Type.Object({ type: Type.Optional(Type.Literal('user')) }),
      ]),
    ),
  },
  { ref: 'WebhooksV1AssignedTo', readOnly: true },
)

export type WebhooksV1AssignedTo = Static<typeof WebhooksV1AssignedToSchema>

export const WebhooksV1IncidentDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    incident_number: Type.Optional(
      Type.Integer({
        description: 'The number of the incident. This is unique across the account.',
        readOnly: true,
      }),
    ),
    created_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time the incident was first triggered.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('triggered'), Type.Literal('acknowledged'), Type.Literal('resolved')],
        { description: 'The current status of the incident.', readOnly: true },
      ),
    ),
    html_url: Type.Optional(Type.String({ readOnly: true })),
    incident_key: Type.Optional(
      Type.String({ description: "The incident's de-duplication key.", readOnly: true }),
    ),
    service: Type.Optional(WebhooksV1ServiceSchema),
    assigned_to_user: Type.Optional(WebhooksV1AssignedToUserSchema),
    assigned_to: Type.Optional(Type.Array(WebhooksV1AssignedToSchema, { readOnly: true })),
    trigger_summary_data: Type.Optional(
      Type.Object({ subject: Type.Optional(Type.String({ readOnly: true })) }, { readOnly: true }),
    ),
    trigger_details_html_url: Type.Optional(Type.String({ readOnly: true })),
    last_status_change_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the status of the incident last changed.',
        readOnly: true,
      }),
    ),
    last_status_change_by: Type.Optional(WebhooksV1AssignedToUserSchema),
    number_of_escalations: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Number of times the incident has been escalated.',
        readOnly: true,
      }),
    ),
    urgency: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('low')], { readOnly: true }),
    ),
  },
  {
    ref: 'WebhooksV1IncidentData',
    description: 'The incident details at the time of the state change.',
    readOnly: true,
  },
)

export type WebhooksV1IncidentData = Static<typeof WebhooksV1IncidentDataSchema>

export const WebhooksV1MessageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('incident.trigger'),
          Type.Literal('incident.acknowledge'),
          Type.Literal('incident.unacknowledge'),
          Type.Literal('incident.resolve'),
          Type.Literal('incident.assign'),
          Type.Literal('incident.escalate'),
          Type.Literal('incident.delegate'),
        ],
        { description: 'The type of action being reported by this message.', readOnly: true },
      ),
    ),
    created_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time when the incident changed state.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(Type.Object({ incident: Type.Optional(WebhooksV1IncidentDataSchema) })),
  },
  {
    ref: 'WebhooksV1Message',
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  },
)

export type WebhooksV1Message = Static<typeof WebhooksV1MessageSchema>

export const NotificationSubscriberSchema = Type.Object(
  {
    subscriber_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed' }),
    ),
    subscriber_type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('team')], {
        description: 'The type of the entity being subscribed',
      }),
    ),
  },
  {
    ref: 'NotificationSubscriber',
    description: 'A reference of a subscriber entity.',
    examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  },
)

export type NotificationSubscriber = Static<typeof NotificationSubscriberSchema>

export const NotificationSubscriberWithContextSchema = Type.Object(
  {
    subscriber_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed' }),
    ),
    subscriber_type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('team')], {
        description: 'The type of the entity being subscribed',
      }),
    ),
    has_indirect_subscription: Type.Optional(
      Type.Boolean({
        description:
          'If this subcriber has an indirect subscription to this incident via another object',
      }),
    ),
    subscribed_via: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                description: 'The id of the object this subscriber is subscribed via',
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'The type of the object this subscriber is subscribed via',
              }),
            ),
          }),
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NotificationSubscriberWithContext',
    description: 'A reference of a subscriber entity with additional subscription context.',
    examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  },
)

export type NotificationSubscriberWithContext = Static<
  typeof NotificationSubscriberWithContextSchema
>

export const NotificationSubscribableSchema = Type.Object(
  {
    subscribable_id: Type.Optional(
      Type.String({ description: 'The ID of the entity to subscribe to' }),
    ),
    subscribable_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('business_service')], {
        description: 'The type of the entity being subscribed to',
      }),
    ),
  },
  {
    ref: 'NotificationSubscribable',
    description: 'A reference of a subscribable entity.',
    examples: [{ subscribable_id: 'PD1234', subscribable_type: 'incident' }],
  },
)

export type NotificationSubscribable = Static<typeof NotificationSubscribableSchema>

export const NotificationSubscriptionSchema = Type.Object(
  {
    subscriber_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed' }),
    ),
    subscriber_type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('team')], {
        description: 'The type of the entity being subscribed',
      }),
    ),
    subscribable_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed to' }),
    ),
    subscribable_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('business_service')], {
        description: 'The type of the entity being subscribed to',
      }),
    ),
    account_id: Type.Optional(
      Type.String({ description: 'The ID of the account belonging to the subscriber entity' }),
    ),
  },
  {
    ref: 'NotificationSubscription',
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
  },
)

export type NotificationSubscription = Static<typeof NotificationSubscriptionSchema>

export const NotificationSubscriptionWithContextSchema = Type.Object(
  {
    subscriber_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed' }),
    ),
    subscriber_type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('team')], {
        description: 'The type of the entity being subscribed',
      }),
    ),
    subscribable_id: Type.Optional(
      Type.String({ description: 'The ID of the entity being subscribed to' }),
    ),
    subscribable_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('business_service')], {
        description: 'The type of the entity being subscribed to',
      }),
    ),
    account_id: Type.Optional(
      Type.String({ description: 'The type of the entity being subscribed to' }),
    ),
    result: Type.Optional(
      Type.Union(
        [Type.Literal('success'), Type.Literal('duplicate'), Type.Literal('unauthorized')],
        { description: 'The resulting status of the subscription' },
      ),
    ),
  },
  {
    ref: 'NotificationSubscriptionWithContext',
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
  },
)

export type NotificationSubscriptionWithContext = Static<
  typeof NotificationSubscriptionWithContextSchema
>

export const AlertGroupingSettingSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional description in string that provides more information about an AlertGroupingSetting object.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('content_based'),
        Type.Literal('content_based_intelligent'),
        Type.Literal('intelligent'),
        Type.Literal('time'),
      ]),
    ),
    config: Type.Optional(
      Type.Union([
        ContentBasedAlertGroupingConfigurationSchema,
        ContentBasedIntelligentAlertGroupingConfigurationSchema,
        Type.Object(
          {
            timeout: Type.Optional(
              Type.Integer({
                minimum: 60,
                maximum: 86400,
                description:
                  'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
              }),
            ),
          },
          { description: 'The configuration for Time Based Alert Grouping' },
        ),
        Type.Object(
          {
            time_window: Type.Optional(
              Type.Integer({
                minimum: 300,
                maximum: 3600,
                description:
                  'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
              }),
            ),
            recommended_time_window: Type.Optional(
              Type.Integer({
                description:
                  "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
                readOnly: true,
              }),
            ),
            iag_fields: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'An array of strings which represent the iag fields with which to intelligently group against.',
                default: ['summary'],
              }),
            ),
          },
          { description: 'The configuration for Intelligent Alert Grouping' },
        ),
      ]),
    ),
    services: Type.Optional(
      Type.Array(ServiceReferenceSchema, {
        description:
          'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO8601 date/time an AlertGroupingSetting got created at.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO8601 date/time an AlertGroupingSetting last got updated at.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AlertGroupingSetting',
    description:
      'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
  },
)

export type AlertGroupingSetting = Static<typeof AlertGroupingSettingSchema>

export const RelatedIncidentServiceDependencyBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ID of the Service referenced.', readOnly: true }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('business_service_reference'), Type.Literal('technical_service_reference')],
        { description: 'The type of the related Service.' },
      ),
    ),
    self: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The API show URL at which the object is accessible.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RelatedIncidentServiceDependencyBase' },
)

export type RelatedIncidentServiceDependencyBase = Static<
  typeof RelatedIncidentServiceDependencyBaseSchema
>

export const RelatedIncidentMachineLearningRelationshipSchema = Type.Object(
  {
    grouping_classification: Type.Optional(
      Type.Union([Type.Literal('similar_contents'), Type.Literal('prior_feedback')], {
        description:
          'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
      }),
    ),
    user_feedback: Type.Optional(
      Type.Object(
        {
          positive_feedback_count: Type.Optional(
            Type.Integer({
              description: 'The total number of times Users agreed that the Incidents are related.',
            }),
          ),
          negative_feedback_count: Type.Optional(
            Type.Integer({
              description:
                'The total number of times Users disagreed that the Incidents are related.',
            }),
          ),
        },
        {
          description:
            'The feedback provided from Users to influence the machine learning algorithm for future Related Incidents.',
        },
      ),
    ),
  },
  {
    ref: 'RelatedIncidentMachineLearningRelationship',
    description:
      'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
  },
)

export type RelatedIncidentMachineLearningRelationship = Static<
  typeof RelatedIncidentMachineLearningRelationshipSchema
>

export const RelatedIncidentServiceDependencyRelationshipSchema = Type.Object(
  {
    dependent_services: Type.Optional(Type.Array(RelatedIncidentServiceDependencyBaseSchema)),
    supporting_services: Type.Optional(Type.Array(RelatedIncidentServiceDependencyBaseSchema)),
  },
  {
    ref: 'RelatedIncidentServiceDependencyRelationship',
    description:
      'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
  },
)

export type RelatedIncidentServiceDependencyRelationship = Static<
  typeof RelatedIncidentServiceDependencyRelationshipSchema
>

export const HandoffNotificationRuleSchema = Type.Object(
  {
    id: Type.String({ readOnly: true }),
    notify_advance_in_minutes: Type.Optional(
      Type.Integer({ minimum: 0, description: 'The delay before firing the rule, in minutes.' }),
    ),
    handoff_type: Type.Optional(
      Type.Union([Type.Literal('both'), Type.Literal('oncall'), Type.Literal('offcall')], {
        description: 'The type of handoff being created.',
        default: 'both',
      }),
    ),
    contact_method: ContactMethodReferenceSchema,
  },
  {
    ref: 'HandoffNotificationRule',
    description: 'A rule for contacting the user for Handoff Notifications.',
    examples: [
      {
        id: 'PXPGF42',
        notify_advance_in_minutes: 180,
        handoff_type: 'both',
        contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
      },
    ],
  },
)

export type HandoffNotificationRule = Static<typeof HandoffNotificationRuleSchema>

export const OrchestrationIntegrationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the Integration.', readOnly: true })),
    label: Type.Optional(Type.String({ description: 'Name of the Integration.' })),
    parameters: Type.Optional(
      Type.Object(
        {
          routing_key: Type.Optional(
            Type.String({
              description: 'Routing Key used to send Events to this Orchestration',
              readOnly: true,
            }),
          ),
          type: Type.Optional(Type.String({ readOnly: true, default: 'global' })),
        },
        { readOnly: true },
      ),
    ),
  },
  { ref: 'OrchestrationIntegration' },
)

export type OrchestrationIntegration = Static<typeof OrchestrationIntegrationSchema>

export const OrchestrationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the Orchestration.', readOnly: true })),
    self: Type.Optional(
      Type.String({
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the Orchestration.' })),
    description: Type.Optional(
      Type.String({ description: "A description of this Orchestration's purpose." }),
    ),
    team: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        {
          description:
            'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
        },
      ),
    ),
    integrations: Type.Optional(Type.Array(OrchestrationIntegrationSchema, { readOnly: true })),
    routes: Type.Optional(
      Type.Integer({
        description: 'Number of different Service Orchestration being routed to',
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the Orchestration was created at.',
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ readOnly: true })),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        {
          description: 'Reference to the user that has created the Orchestration.',
          readOnly: true,
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the Orchestration was last updated.',
        readOnly: true,
      }),
    ),
    updated_by: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ readOnly: true })),
          type: Type.Optional(
            Type.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: Type.Optional(
            Type.String({
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        {
          description: 'Reference to the user that has updated the Orchestration last.',
          readOnly: true,
        },
      ),
    ),
    version: Type.Optional(
      Type.String({ description: 'Version of the Orchestration.', readOnly: true }),
    ),
  },
  { ref: 'Orchestration' },
)

export type Orchestration = Static<typeof OrchestrationSchema>

export const OrchestrationCacheVariableTriggerEventCountSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      configuration: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('trigger_event_count', {
              description:
                'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
            }),
          ),
          ttl_seconds: Type.Optional(
            Type.Integer({
              description:
                'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
            }),
          ),
        }),
      ),
      conditions: Type.Optional(
        Type.Array(
          Type.Object({
            expression: Type.Optional(
              Type.String({
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                examples: ["event.summary matches part 'my service error'"],
              }),
            ),
          }),
          {
            description:
              'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
          },
        ),
      ),
    }),
  ],
  { ref: 'OrchestrationCacheVariableTriggerEventCount' },
)

export type OrchestrationCacheVariableTriggerEventCount = Static<
  typeof OrchestrationCacheVariableTriggerEventCountSchema
>

export const OrchestrationCacheVariableRecentValueSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      name: Type.String({ description: 'The name of the Cache Variable' }),
      disabled: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date/time the object was created.',
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.String({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that created the object.', readOnly: true },
        ),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date/time the object was last updated.',
          readOnly: true,
        }),
      ),
      updated_by: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(Type.String({ readOnly: true })),
            type: Type.Optional(
              Type.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: Type.Optional(
              Type.String({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that last updated the object.', readOnly: true },
        ),
      ),
      configuration: Type.Unknown(),
    }),
    Type.Object({
      configuration: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('recent_value', {
              description:
                'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
            }),
          ),
          source: Type.Optional(
            Type.String({
              description:
                'The path to the event field where the regex will be applied to extract a value.',
              examples: ['event.summary'],
            }),
          ),
          regex: Type.Optional(
            Type.String({
              description:
                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
            }),
          ),
        }),
      ),
      conditions: Type.Optional(
        Type.Array(
          Type.Object({
            expression: Type.Optional(
              Type.String({
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                examples: ["event.summary matches part 'my service error'"],
              }),
            ),
          }),
          {
            description:
              'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
          },
        ),
      ),
    }),
  ],
  { ref: 'OrchestrationCacheVariableRecentValue' },
)

export type OrchestrationCacheVariableRecentValue = Static<
  typeof OrchestrationCacheVariableRecentValueSchema
>

export const OrchestrationCacheVariableExternalDataSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      configuration: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('external_data', {
              description:
                'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
            }),
          ),
          data_type: Type.Optional(
            Type.Union([Type.Literal('string'), Type.Literal('number'), Type.Literal('boolean')], {
              description:
                'The type of data that will eventually be set for this cache variable via an API request.\n',
            }),
          ),
          ttl_seconds: Type.Optional(
            Type.Integer({
              description:
                'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
            }),
          ),
        }),
      ),
      data_endpoint: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            'The endpoint that can be used to manage the data for an `external_data` type cache variable',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'OrchestrationCacheVariableExternalData' },
)

export type OrchestrationCacheVariableExternalData = Static<
  typeof OrchestrationCacheVariableExternalDataSchema
>

export const OrchestrationGlobalSchema = Type.Intersect(
  [
    Type.Object({
      orchestration_path: Type.Object({
        type: Type.Optional(Type.String({ readOnly: true, default: 'service' })),
        parent: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'ID of the object these Orchestration Rules belongs to.',
                  readOnly: true,
                }),
              ),
              type: Type.Optional(
                Type.String({
                  description: 'A string that determines the schema of the parent object',
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'The API show URL at which the parent object is accessible',
                  readOnly: true,
                }),
              ),
            },
            { readOnly: true },
          ),
        ),
        sets: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    description:
                      'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
                    default: 'start',
                  }),
                ),
                rules: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'ID of the rule', readOnly: true }),
                      ),
                      label: Type.Optional(
                        Type.String({ description: "A description of this rule's purpose." }),
                      ),
                      conditions: Type.Optional(
                        Type.Array(
                          Type.Object({
                            expression: Type.Optional(
                              Type.String({
                                description: 'A PCL condition string',
                                examples: ["event.summary matches part 'my service error'"],
                              }),
                            ),
                          }),
                          {
                            description:
                              'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                          },
                        ),
                      ),
                      actions: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
                          },
                        ),
                      ),
                      disabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the rule is disabled and would therefore not be evaluated.',
                        }),
                      ),
                    }),
                  ),
                ),
              },
              { description: 'A set of rules' },
            ),
            {
              description:
                'Must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph of rules.',
            },
          ),
        ),
        catch_all: Type.Optional(
          Type.Object(
            {
              actions: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'These are the actions that will be taken to change the resulting alert and incident.',
                  },
                ),
              ),
            },
            {
              description:
                'When none of the Rules in a set match an event, we apply the catch_all actions to the event.',
            },
          ),
        ),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date/time the object was created.',
            readOnly: true,
          }),
        ),
        created_by: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(Type.String({ readOnly: true })),
              type: Type.Optional(
                Type.String({
                  description:
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'The API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            },
            { description: 'Reference to the user that created the object.', readOnly: true },
          ),
        ),
        updated_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date/time the object was last updated.',
            readOnly: true,
          }),
        ),
        updated_by: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(Type.String({ readOnly: true })),
              type: Type.Optional(
                Type.String({
                  description:
                    'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'The API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            },
            { description: 'Reference to the user that last updated the object.', readOnly: true },
          ),
        ),
        version: Type.Optional(
          Type.String({ description: 'Version of these Orchestration Rules', readOnly: true }),
        ),
      }),
    }),
    Type.Object(
      {
        orchestration_path: Type.Optional(
          Type.Object({
            type: Type.Optional(
              Type.Any({
                description: 'Indicates that these are a set of "global" rules.',
                default: 'global',
              }),
            ),
            parent: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.Any({
                    description:
                      'ID of the Global Event Orchestration these Global Rules belongs to.',
                  }),
                ),
                type: Type.Optional(Type.Literal('event_orchestration_reference')),
              }),
            ),
            sets: Type.Optional(
              Type.Any({
                description:
                  'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
              }),
            ),
            catch_all: Type.Optional(
              Type.Object(
                {
                  actions: Type.Optional(
                    Type.Intersect([
                      Type.Object({
                        suppress: Type.Optional(
                          Type.Boolean({
                            description:
                              'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                          }),
                        ),
                        suspend: Type.Optional(
                          Type.Integer({
                            description:
                              "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                          }),
                        ),
                        drop_event: Type.Optional(
                          Type.Boolean({
                            description:
                              'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
                          }),
                        ),
                      }),
                      Type.Object({
                        priority: Type.Optional(
                          Type.String({
                            description:
                              'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                            examples: ['P53ZZH5'],
                          }),
                        ),
                        escalation_policy: Type.Optional(
                          Type.String({
                            description:
                              "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                            examples: ['PQOMK4S'],
                          }),
                        ),
                        annotate: Type.Optional(
                          Type.String({
                            description:
                              'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                          }),
                        ),
                      }),
                      Type.Unknown(),
                      Type.Object({
                        automation_actions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.Optional(
                                Type.String({ description: 'The name of the Webhook.' }),
                              ),
                              url: Type.Optional(
                                Type.String({
                                  description:
                                    "The API endpoint where PagerDuty's servers will send the webhook request.",
                                }),
                              ),
                              auto_send: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                                  default: false,
                                }),
                              ),
                              headers: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.String({
                                        description:
                                          'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the header value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      "Specify custom key/value pairs that'll be sent with the webhook request as request headers.",
                                  },
                                ),
                              ),
                              trigger_types: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('alert_triggered'),
                                    Type.Literal('alert_suppressed'),
                                    Type.Literal('alert_suspended'),
                                  ]),
                                  {
                                    minItems: 1,
                                    maxItems: 1,
                                    uniqueItems: true,
                                    description:
                                      'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                                  },
                                ),
                              ),
                              parameters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.String({
                                        description:
                                          'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the parameter value.',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      "Specify custom key/value pairs that'll be included in the webhook request's JSON payload.",
                                  },
                                ),
                              ),
                            }),
                            {
                              description:
                                'Create a Webhoook associated with the resulting incident.',
                            },
                          ),
                        ),
                      }),
                      Type.Object({
                        incident_type: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                              examples: ['PT10C33'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                      Type.Object({
                        incident_custom_field_updates: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                                  examples: ['PEXCK89'],
                                }),
                              ),
                              value: Type.Optional(
                                Type.String({
                                  description:
                                    'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                  examples: ['High CPU on server'],
                                }),
                              ),
                            }),
                            { description: 'Configure custom field updates for the incident.' },
                          ),
                        ),
                      }),
                    ]),
                  ),
                },
                {
                  description:
                    'When none of the rules match an event, the event will be routed according to the catch_all settings.',
                },
              ),
            ),
          }),
        ),
      },
      { examples: [{ $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse/value' }] },
    ),
  ],
  { ref: 'OrchestrationGlobal' },
)

export type OrchestrationGlobal = Static<typeof OrchestrationGlobalSchema>

export const OrchestrationRouterSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        orchestration_path: Type.Optional(
          Type.Object({
            type: Type.Optional(
              Type.Any({
                description: 'Indicates that these are a "router" type set of rules.',
                default: 'router',
              }),
            ),
            parent: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.Any({
                    description: 'ID of the Global Event Orchestration this Router belongs to.',
                  }),
                ),
                type: Type.Optional(Type.Literal('event_orchestration_reference')),
              }),
            ),
            sets: Type.Optional(
              Type.Any({
                description:
                  'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
              }),
            ),
            catch_all: Type.Optional(
              Type.Object(
                {
                  actions: Type.Optional(
                    Type.Object({
                      route_to: Type.Optional(
                        Type.String({
                          description:
                            "With a value of 'unrouted', all events are sent to the Unrouted Orchestration.",
                          default: 'unrouted',
                        }),
                      ),
                    }),
                  ),
                },
                {
                  description:
                    'When none of the rules match an event, the event will be routed according to the catch_all settings.',
                },
              ),
            ),
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'OrchestrationRouter' },
)

export type OrchestrationRouter = Static<typeof OrchestrationRouterSchema>

export const OrchestrationUnroutedSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        orchestration_path: Type.Optional(
          Type.Object({
            type: Type.Optional(
              Type.Any({
                description: 'Indicates that these are a "unrouted" type set of rules.',
                default: 'unrouted',
              }),
            ),
            parent: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.Any({
                    description:
                      'ID of the Global Event Orchestration this Unrouted Orchestration belongs to.',
                  }),
                ),
                type: Type.Optional(Type.Literal('event_orchestration_reference')),
              }),
            ),
            sets: Type.Optional(
              Type.Any({
                description:
                  'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
              }),
            ),
            catch_all: Type.Optional(
              Type.Object({
                actions: Type.Optional(
                  Type.Object({
                    severity: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('info'),
                          Type.Literal('error'),
                          Type.Literal('warning'),
                          Type.Literal('critical'),
                        ],
                        { description: 'Set the severity of the resulting alert.' },
                      ),
                    ),
                    event_action: Type.Optional(
                      Type.Union([Type.Literal('trigger'), Type.Literal('resolve')], {
                        description:
                          'Set whether the resulting alert status is trigger or resolve.',
                      }),
                    ),
                    variables: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the variable',
                              examples: ['server_name'],
                            }),
                          ),
                          path: Type.Optional(
                            Type.String({
                              description: 'Path to a field in an event, in dot-notation.',
                              examples: ['event.summary'],
                            }),
                          ),
                          type: Type.Optional(
                            Type.Literal('regex', {
                              description:
                                'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              description:
                                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                              examples: ['High CPU on (.*) server'],
                            }),
                          ),
                        }),
                        {
                          description:
                            'Populate variables from event payloads and use those variables in other event actions.',
                        },
                      ),
                    ),
                    extractions: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              target: Type.Optional(
                                Type.String({
                                  description:
                                    'The PD-CEF field that will be set with the value from the template.',
                                  examples: ['event.summary'],
                                }),
                              ),
                              template: Type.Optional(
                                Type.String({
                                  description:
                                    'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                                  examples: ['High CPU on {{hostname}} server'],
                                }),
                              ),
                            },
                            { description: 'Use a template string & variables' },
                          ),
                          Type.Object(
                            {
                              target: Type.Optional(
                                Type.String({
                                  description:
                                    'The PD-CEF field that will be set with the value from the regex.',
                                  examples: ['event.custom_details.server'],
                                }),
                              ),
                              regex: Type.Optional(
                                Type.String({
                                  description:
                                    'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                                  examples: ['High CPU on (.*) server'],
                                }),
                              ),
                              source: Type.Optional(
                                Type.String({
                                  description:
                                    'The path to the event field where the regex will be applied to extract a value.',
                                  examples: ['event.summary'],
                                }),
                              ),
                            },
                            { description: 'Use a regex to extract a value' },
                          ),
                        ]),
                        {
                          description:
                            'Dynamically extract values to set and modify new and existing PD-CEF fields.',
                        },
                      ),
                    ),
                  }),
                ),
              }),
            ),
          }),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'OrchestrationUnrouted' },
)

export type OrchestrationUnrouted = Static<typeof OrchestrationUnroutedSchema>

export const ServiceOrchestrationSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        orchestration_path: Type.Optional(
          Type.Intersect([
            Type.Object({
              migrated_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  readOnly: true,
                }),
              ),
              migrated_by: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.String({ readOnly: true })),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                        readOnly: true,
                      }),
                    ),
                    self: Type.Optional(
                      Type.String({
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      }),
                    ),
                  },
                  {
                    description:
                      "Reference to the user that converted the service's Event Rules to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                    readOnly: true,
                  },
                ),
              ),
              migrated_from: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(Type.String({ readOnly: true })),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                        readOnly: true,
                      }),
                    ),
                    self: Type.Optional(
                      Type.String({
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      }),
                    ),
                  },
                  {
                    description:
                      'Reference to the Service Event Rules that were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.',
                    readOnly: true,
                  },
                ),
              ),
              migrated_status: Type.Optional(
                Type.Literal('completed', {
                  description:
                    "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  readOnly: true,
                }),
              ),
              migrated_via: Type.Optional(
                Type.Union([Type.Literal('API'), Type.Literal('UI')], {
                  description:
                    'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                  readOnly: true,
                }),
              ),
            }),
            Type.Object({
              type: Type.Optional(
                Type.Any({
                  description: 'Indicates that these are sets of rules belonging to a service.',
                  default: 'service',
                }),
              ),
              parent: Type.Optional(
                Type.Object({
                  id: Type.Optional(
                    Type.Any({
                      description: 'The ID of the Service this Orchestration belongs to.',
                    }),
                  ),
                  type: Type.Optional(Type.Literal('service_reference')),
                }),
              ),
              sets: Type.Optional(
                Type.Any({
                  description:
                    'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
                }),
              ),
              catch_all: Type.Optional(
                Type.Object({
                  actions: Type.Optional(
                    Type.Intersect([
                      Type.Object({
                        suppress: Type.Optional(
                          Type.Boolean({
                            description:
                              'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                          }),
                        ),
                        suspend: Type.Optional(
                          Type.Integer({
                            description:
                              "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                          }),
                        ),
                      }),
                      Type.Unknown(),
                      Type.Unknown(),
                      Type.Object({
                        pagerduty_automation_actions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              action_id: Type.Optional(
                                Type.String({ description: 'Automation Action ID' }),
                              ),
                              trigger_types: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('alert_triggered'),
                                    Type.Literal('alert_suppressed'),
                                    Type.Literal('alert_suspended'),
                                  ]),
                                  {
                                    minItems: 1,
                                    maxItems: 1,
                                    uniqueItems: true,
                                    description:
                                      'The Automation Action will be triggered whenever an alert reaches the specified state',
                                  },
                                ),
                              ),
                            }),
                            {
                              description:
                                'Configure an Automation Action to be run for certain alert states.',
                            },
                          ),
                        ),
                      }),
                      Type.Unknown(),
                      Type.Unknown(),
                      Type.Unknown(),
                    ]),
                  ),
                }),
              ),
            }),
          ]),
        ),
      },
      {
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
      },
    ),
  ],
  { ref: 'ServiceOrchestration' },
)

export type ServiceOrchestration = Static<typeof ServiceOrchestrationSchema>

export const OrchestrationWarningIneligibleSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'A description of the warning and any potential side effects.' }),
    ),
    rule_id: Type.Optional(Type.String({ description: 'The ID of the rule using the feature.' })),
    feature: Type.Optional(
      Type.String({
        description:
          'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
      }),
    ),
    feature_type: Type.Optional(
      Type.String({
        description:
          "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
      }),
    ),
    warning_type: Type.Optional(
      Type.Union([Type.Literal('forbidden_feature'), Type.Literal('invalid_routing')], {
        description: 'The type of warning that is being returned for the rule.',
      }),
    ),
  },
  {
    ref: 'OrchestrationWarningIneligible',
    description:
      'This rule is using a feature that is currently unavailable on the current account plan.',
  },
)

export type OrchestrationWarningIneligible = Static<typeof OrchestrationWarningIneligibleSchema>

export const OrchestrationWarningInvalidDataSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'A description of the warning and any potential side effects.' }),
    ),
    rule_id: Type.Optional(Type.String({ description: 'The ID of the rule using the feature.' })),
    feature: Type.Optional(
      Type.String({
        description:
          'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
      }),
    ),
    feature_type: Type.Optional(
      Type.String({
        description:
          'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
      }),
    ),
    warning_type: Type.Optional(
      Type.Literal('invalid_data', {
        description: 'The type of warning that is being returned for the rule.',
      }),
    ),
  },
  {
    ref: 'OrchestrationWarningInvalidData',
    description: 'This rule includes invalid data for a feature item.',
  },
)

export type OrchestrationWarningInvalidData = Static<typeof OrchestrationWarningInvalidDataSchema>

export const EditableTemplateSchema = Type.Object(
  {
    template_type: Type.Optional(
      Type.Literal('status_update', {
        description:
          'The type of template (`status_update` is the only supported template at this time)',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the template' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the template' }), Type.Null()]),
    ),
    templated_fields: Type.Optional(
      Type.Object({
        email_subject: Type.Optional(
          Type.Union([Type.String({ description: 'The subject of the e-mail' }), Type.Null()]),
        ),
        email_body: Type.Optional(
          Type.Union([
            Type.String({ description: 'The HTML body of the e-mail message' }),
            Type.Null(),
          ]),
        ),
        message: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The short-message of the template (SMS, Push notification, Slack,\netc)',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'EditableTemplate' },
)

export type EditableTemplate = Static<typeof EditableTemplateSchema>

export const TemplateSchema = Type.Intersect(
  [
    EditableTemplateSchema,
    Type.Object({
      id: Type.Optional(Type.String({ readOnly: true })),
      summary: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      self: Type.Optional(
        Type.Union([
          Type.String({
            description: 'the API show URL at which the object is accessible',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      html_url: Type.Optional(
        Type.Union([
          Type.String({
            description: 'a URL at which the entity is uniquely displayed in the Web app',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Optional(Type.Literal('template')),
      created_by: Type.Optional(
        Type.Union(
          [
            UserReferenceSchema,
            Type.Intersect([
              ReferenceSchema,
              Type.Object({ type: Type.Optional(Type.Literal('account_reference')) }),
            ]),
          ],
          { description: 'User/Account object reference of the creator' },
        ),
      ),
      updated_by: Type.Optional(
        Type.Union([UserReferenceSchema, Type.Unknown()], {
          description: 'User/Account object reference of the updator',
        }),
      ),
    }),
  ],
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const RenderedTemplateSchema = Type.Object(
  {
    templated_fields: Type.Optional(
      Type.Object({
        email_subject: Type.Optional(Type.String({ description: 'The rendered e-mail subject' })),
        email_body: Type.Optional(Type.String({ description: 'The rendered e-mail body' })),
        message: Type.Optional(
          Type.String({ description: 'The rendered short message (SMS, Push, Slack, etc)' }),
        ),
      }),
    ),
    warnings: Type.Optional(
      Type.Object(
        {
          email_subject: Type.Optional(
            Type.Array(Type.String(), { description: 'List of warnings for email_subject' }),
          ),
          email_body: Type.Optional(
            Type.Array(Type.String(), { description: 'List of warnings for email_body' }),
          ),
          message: Type.Optional(
            Type.Array(Type.String(), { description: 'List of warnings for message field' }),
          ),
        },
        {
          description:
            'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
        },
      ),
    ),
    errors: Type.Optional(Type.Array(Type.String(), { description: 'List of errors' })),
  },
  { ref: 'RenderedTemplate' },
)

export type RenderedTemplate = Static<typeof RenderedTemplateSchema>

export const StatusUpdateTemplateInputSchema = Type.Object(
  {
    incident_id: Type.Optional(
      Type.String({ description: 'The incident id to render the template for' }),
    ),
    status_update: Type.Optional(
      Type.Object({
        message: Type.Optional(
          Type.String({
            description: 'An optional status update message that will be sent to the template',
          }),
        ),
      }),
    ),
    external: Type.Optional(
      Type.Any({
        description: 'An optional object collection that can be referenced in the template.',
      }),
    ),
  },
  { ref: 'StatusUpdateTemplateInput' },
)

export type StatusUpdateTemplateInput = Static<typeof StatusUpdateTemplateInputSchema>

export const CustomFieldsFieldSchema = Type.Object({
  created_at: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The date/time the object was created at.',
      readOnly: true,
    }),
  ),
  data_type: Type.Optional(Type.Unknown()),
  default_value: Type.Optional(Type.Unknown()),
  description: Type.Optional(Type.Unknown()),
  display_name: Type.Optional(Type.Unknown()),
  field_type: Type.Optional(Type.Unknown()),
  id: Type.Optional(Type.String({ description: 'The ID of the resource.', readOnly: true })),
  name: Type.Optional(Type.Unknown()),
  self: Type.Optional(
    Type.Union([
      Type.String({
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  ),
  summary: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  ),
  type: Type.Optional(Type.Literal('field', { readOnly: true })),
  updated_at: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The date/time the object was last updated.',
      readOnly: true,
    }),
  ),
})

export type CustomFieldsField = Static<typeof CustomFieldsFieldSchema>

export const CustomFieldsEditableFieldSchema = Type.Object(
  {
    display_name: Type.Optional(Type.Unknown()),
    description: Type.Optional(Type.Unknown()),
    default_value: Type.Optional(Type.Unknown()),
    enabled: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether the field is enabled.',
      }),
    ),
  },
  { ref: 'CustomFieldsEditableField' },
)

export type CustomFieldsEditableField = Static<typeof CustomFieldsEditableFieldSchema>

export const CustomFieldsFieldOptionSchema = Type.Intersect(
  [
    CustomFieldsEditableFieldOptionSchema,
    Type.Object({}, { required: ['id', 'data', 'created_at', 'updated_at'] }),
  ],
  { ref: 'CustomFieldsFieldOption' },
)

export type CustomFieldsFieldOption = Static<typeof CustomFieldsFieldOptionSchema>

export const CustomFieldsFieldWithOptionsSchema = Type.Object({
  created_at: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The date/time the object was created at.',
      readOnly: true,
    }),
  ),
  data_type: Type.Optional(Type.Unknown()),
  default_value: Type.Optional(Type.Unknown()),
  description: Type.Optional(Type.Unknown()),
  display_name: Type.Optional(Type.Unknown()),
  field_options: Type.Optional(
    Type.Union([
      Type.Array(CustomFieldsFieldOptionSchema, {
        description: 'The fixed list of value options that may be stored in this field.',
      }),
      Type.Null(),
    ]),
  ),
  field_type: Type.Optional(Type.Unknown()),
  id: Type.Optional(Type.String({ description: 'The ID of the resource.', readOnly: true })),
  name: Type.Optional(Type.Unknown()),
  self: Type.Optional(
    Type.Union([
      Type.String({
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  ),
  summary: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  ),
  type: Type.Optional(Type.Literal('field', { readOnly: true })),
  updated_at: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The date/time the object was last updated.',
      readOnly: true,
    }),
  ),
})

export type CustomFieldsFieldWithOptions = Static<typeof CustomFieldsFieldWithOptionsSchema>

export const CustomFieldsFieldValueSchema = Type.Object(
  {
    id: Type.String({ description: 'Id of the field.' }),
    name: Type.String({
      maxLength: 50,
      description:
        'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
    }),
    type: Type.Literal('field_value', { description: 'Determines the type of the reference.' }),
    display_name: Type.String({
      maxLength: 50,
      description: 'The human-readable name of the field. This must be unique across an account.',
    }),
    field_type: Type.Union(
      [
        Type.Literal('single_value'),
        Type.Literal('single_value_fixed'),
        Type.Literal('multi_value'),
        Type.Literal('multi_value_fixed'),
      ],
      {
        description:
          'The type of data this field contains. In combination with the `data_type` field.',
      },
    ),
    data_type: Type.Union(
      [
        Type.Literal('boolean'),
        Type.Literal('integer'),
        Type.Literal('float'),
        Type.Literal('string'),
        Type.Literal('datetime'),
        Type.Literal('url'),
      ],
      { description: 'The kind of data the custom field is allowed to contain.' },
    ),
    description: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'A description of the data this field contains.',
      }),
      Type.Null(),
    ]),
    value: Type.Union([
      Type.Object({ value: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])) }),
      Type.Object({ value: Type.Optional(Type.Union([Type.Number(), Type.Null()])) }),
      Type.Object({ value: Type.Optional(Type.Union([Type.Integer(), Type.Null()])) }),
      Type.Object({
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String({ maxLength: 200 }), Type.Null()]),
            Type.Union([
              Type.Array(Type.String({ maxLength: 200 }), { maxItems: 10, uniqueItems: true }),
              Type.Null(),
            ]),
          ]),
        ),
      }),
      Type.Object({
        value: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
      Type.Object({
        value: Type.Optional(
          Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
        ),
      }),
    ]),
  },
  { ref: 'CustomFieldsFieldValue' },
)

export type CustomFieldsFieldValue = Static<typeof CustomFieldsFieldValueSchema>

export const CustomFieldsEditableFieldValueSchema = Type.Union(
  [
    Type.Object({
      name: Type.Optional(Type.Unknown()),
      value: Type.Optional(
        Type.Union([
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
        ]),
      ),
    }),
    Type.Object({
      id: Type.Optional(Type.String({ description: 'The ID of the Field.' })),
      value: Type.Optional(
        Type.Union([
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
          Type.Unknown(),
        ]),
      ),
    }),
  ],
  { ref: 'CustomFieldsEditableFieldValue' },
)

export type CustomFieldsEditableFieldValue = Static<typeof CustomFieldsEditableFieldValueSchema>

export const FeatureEnablementSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.String({
        description:
          'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
        examples: ['aiops'],
        readOnly: true,
      }),
    ),
    enabled: Type.Boolean({
      description:
        'A boolean value indicating whether the specified product addon is enabled or disabled.',
    }),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the feature enablement was last updated.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(
        Type.Object({
          message: Type.Optional(Type.String({ description: 'The warning message.' })),
        }),
        {
          description:
            'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'FeatureEnablement' },
)

export type FeatureEnablement = Static<typeof FeatureEnablementSchema>

export const StandardAppliedSchema = Type.Object(
  {
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.Literal('technical_service')),
    score: Type.Optional(
      Type.Object({ passing: Type.Optional(Type.Integer()), total: Type.Optional(Type.Integer()) }),
    ),
    standards: Type.Optional(
      Type.Array(
        Type.Object({
          active: Type.Optional(Type.Boolean()),
          description: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          pass: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
  },
  { ref: 'StandardApplied' },
)

export type StandardApplied = Static<typeof StandardAppliedSchema>

export const StatusPageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An unique identifier within Status Page scope that defines a Status Page entry.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 125,
        description:
          'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
      }),
    ),
    published_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date time moment when a Status Page was published to be publicly available.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    status_page_type: Type.Optional(
      Type.Union(
        [Type.Literal('public'), Type.Literal('private'), Type.Literal('audience_specific')],
        {
          description:
            'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
      }),
    ),
  },
  {
    ref: 'StatusPage',
    description:
      'A Status Page with all the configuration needed to present the system status in a public or private manner.',
  },
)

export type StatusPage = Static<typeof StatusPageSchema>

export const StatusPageImpactSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'An unique identifier within Status Page scope that defines a Impact entry.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Impact.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description is a human-readable text that describes the Impact level.',
      }),
    ),
    post_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
        description: 'The type of the Post.',
      }),
    ),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Impact.',
      }),
    ),
  },
  {
    ref: 'StatusPageImpact',
    description:
      'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
  },
)

export type StatusPageImpact = Static<typeof StatusPageImpactSchema>

export const StatusPagePostUpdateSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the Post Update.', readOnly: true })),
    self: Type.Optional(
      Type.String({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      }),
    ),
    post: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page post unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Post' },
      ),
    ),
    message: Type.Optional(Type.String({ description: 'The message of the Post Update.' })),
    reviewed_status: Type.Optional(
      Type.Union([Type.Literal('approved'), Type.Literal('not_reviewed')], {
        description: 'The status of the Post Updates to retrieve.',
      }),
    ),
    status: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page Status unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Status' },
      ),
    ),
    severity: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page Severity unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Severity' },
      ),
    ),
    impacted_services: Type.Optional(
      Type.Array(
        Type.Object(
          {
            service: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description:
                        'An unique identifier within Status Page scope that defines a Service entry.',
                      readOnly: true,
                    }),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description:
                        'The type of the object returned by the API - in this case, a Status Page Service.',
                    }),
                  ),
                },
                { description: 'Status Page Service' },
              ),
            ),
            impact: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description:
                        'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                      readOnly: true,
                    }),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description:
                        'The type of the object returned by the API - in this case, a Status Page Impact.',
                    }),
                  ),
                },
                { description: 'Status Page Impact' },
              ),
            ),
          },
          { description: 'Status Page Post Update Impact' },
        ),
        {
          minItems: 0,
          description:
            'Impacted services represent the status page services affected by a post update, and its impact.',
        },
      ),
    ),
    update_frequency_ms: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The frequency of the next Post Update in milliseconds.' }),
        Type.Null(),
      ]),
    ),
    notify_subscribers: Type.Optional(
      Type.Boolean({
        description: 'Determines if the subscribers should be notified of the Post Update.',
      }),
    ),
    reported_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the Post Update was reported.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
      }),
    ),
  },
  { ref: 'StatusPagePostUpdate', description: 'An update for a Post.' },
)

export type StatusPagePostUpdate = Static<typeof StatusPagePostUpdateSchema>

export const StatusPagePostSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An unique identifier within Status Page scope that defines a single Post resource.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Post.', readOnly: true }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post.',
        readOnly: true,
        default: 'status_page_post',
      }),
    ),
    post_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
        description: 'The type of the Post.',
      }),
    ),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    linked_resource: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Linked resource unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Linked resource' },
      ),
    ),
    postmortem: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Postmortem unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Postmortem' },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'The title given to a Post.' })),
    starts_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time the Post intent becomes effective - only for maintenance post type.',
        }),
        Type.Null(),
      ]),
    ),
    ends_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time the Post intent is concluded - only for maintenance post type.',
        }),
        Type.Null(),
      ]),
    ),
    updates: Type.Optional(
      Type.Array(
        Type.Union([StatusPagePostUpdateSchema], {
          description:
            'Post Update associated to a given Post as a referenced or included resource',
        }),
        {
          minItems: 1,
          maxItems: 50,
          description: 'List of status_page_post_update references associated to a Post.',
        },
      ),
    ),
  },
  {
    ref: 'StatusPagePost',
    description:
      'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
  },
)

export type StatusPagePost = Static<typeof StatusPagePostSchema>

export const StatusPagePostPostRequestSchema = Type.Object(
  {
    type: Type.Literal('status_page_post', {
      description: 'The type of the object returned by the API - in this case, a Status Page Post.',
    }),
    title: Type.String({ minLength: 1, maxLength: 128, description: 'The title given to a Post.' }),
    post_type: Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
      description: 'The type of the Post.',
    }),
    starts_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
      Type.Null(),
    ]),
    ends_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
      Type.Null(),
    ]),
    updates: Type.Array(
      Type.Object(
        {
          self: Type.Optional(
            Type.String({
              description: 'The path to which the Post Update resource is accessible.',
              readOnly: true,
            }),
          ),
          message: Type.String({ maxLength: 7500, description: 'The message of the Post Update.' }),
          status: Type.Object(
            {
              id: Type.String({ description: 'Status page Status unique identifier' }),
              type: Type.String({
                description: 'A string that determines the schema of the object.',
              }),
            },
            { description: 'Status Page Status' },
          ),
          severity: Type.Object(
            {
              id: Type.String({ description: 'Status page Severity unique identifier' }),
              type: Type.String({
                description: 'A string that determines the schema of the object.',
              }),
            },
            { description: 'Status Page Severity' },
          ),
          impacted_services: Type.Array(Type.Unknown(), {
            minItems: 0,
            description:
              'Impacted services represent the status page services affected by a post update, and its impact.',
          }),
          update_frequency_ms: Type.Union([
            Type.Integer({ description: 'The frequency of the next Post Update in milliseconds.' }),
            Type.Null(),
          ]),
          notify_subscribers: Type.Boolean({
            description: 'Determines if the subscribers should be notified of the Post Update.',
          }),
          reported_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The date and time the Post Update was reported.',
              }),
              Type.Null(),
            ]),
          ),
          type: Type.String({
            description:
              'The type of the object returned by the API - in this case, a Status Page Post Update.',
          }),
        },
        {
          description:
            'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
        },
      ),
      { minItems: 1, maxItems: 50, description: 'Post Updates to be associated with a Post' },
    ),
    status_page: Type.Object(
      {
        id: Type.String({ description: 'Status page unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page' },
    ),
  },
  {
    ref: 'StatusPagePostPostRequest',
    description: 'Request schema for creating/updating a given Status Page Post resource.',
  },
)

export type StatusPagePostPostRequest = Static<typeof StatusPagePostPostRequestSchema>

export const StatusPagePostPutRequestSchema = Type.Object(
  {
    type: Type.Literal('status_page_post', {
      description: 'The type of the object returned by the API - in this case, a Status Page Post.',
    }),
    title: Type.String({ minLength: 1, maxLength: 128, description: 'The title given to a Post.' }),
    post_type: Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
      description: 'The type of the Post.',
    }),
    starts_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
      Type.Null(),
    ]),
    ends_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
      Type.Null(),
    ]),
    status_page: Type.Object(
      {
        id: Type.String({ description: 'Status page unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page' },
    ),
  },
  {
    ref: 'StatusPagePostPutRequest',
    description: 'Request schema for creating a given Status Page Post resource.',
  },
)

export type StatusPagePostPutRequest = Static<typeof StatusPagePostPutRequestSchema>

export const StatusPagePostUpdateRequestSchema = Type.Object(
  {
    self: Type.Optional(
      Type.String({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      }),
    ),
    post: Type.Object(
      {
        id: Type.String({ description: 'Status page post unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Post' },
    ),
    message: Type.String({ maxLength: 7500, description: 'The message of the Post Update.' }),
    status: Type.Object(
      {
        id: Type.String({ description: 'Status page Status unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Status' },
    ),
    severity: Type.Object(
      {
        id: Type.String({ description: 'Status page Severity unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Severity' },
    ),
    impacted_services: Type.Array(
      Type.Object(
        {
          service: Type.Object(
            {
              id: Type.String({
                description:
                  'An unique identifier within Status Page scope that defines a Service entry.',
              }),
              type: Type.String({
                description: 'The type of the object - in this case, a Status Page Service.',
              }),
            },
            { description: 'Status Page Service' },
          ),
          impact: Type.Object(
            {
              id: Type.String({
                description:
                  'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
              }),
              type: Type.String({
                description: 'The type of the object - in this case, a Status Page Impact.',
              }),
            },
            { description: 'Status Page Impact' },
          ),
        },
        {
          description:
            'A Status Page Service and the Impact it has in a Post Update, as sent in a request.',
        },
      ),
      {
        minItems: 0,
        description:
          'Impacted services represent the status page services affected by a post update, and its impact.',
      },
    ),
    update_frequency_ms: Type.Union([
      Type.Integer({ description: 'The frequency of the next Post Update in milliseconds.' }),
      Type.Null(),
    ]),
    notify_subscribers: Type.Boolean({
      description: 'Determines if the subscribers should be notified of the Post Update.',
    }),
    reported_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the Post Update was reported.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.String({
      description:
        'The type of the object returned by the API - in this case, a Status Page Post Update.',
    }),
  },
  { ref: 'StatusPagePostUpdateRequest', description: 'Attributes for Post Update creation/update' },
)

export type StatusPagePostUpdateRequest = Static<typeof StatusPagePostUpdateRequestSchema>

export const StatusPagePostmortemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An unique identifier within Status Page scope that defines a single Postmortem resource.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Postmortem.', readOnly: true }),
    ),
    post: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'The id of the status page post.' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Post' },
      ),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 10000,
        description: 'The message of the Postmortem (supports Rich-Text).',
      }),
    ),
    notify_subscribers: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
      }),
    ),
    reported_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the Postmortem was reported.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
      }),
    ),
  },
  {
    ref: 'StatusPagePostmortem',
    description:
      'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
  },
)

export type StatusPagePostmortem = Static<typeof StatusPagePostmortemSchema>

export const StatusPagePostmortemRequestSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('status_page_post_postmortem', {
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
        readOnly: true,
        default: 'status_page_post_postmortem',
      }),
    ),
    post: Type.Object(
      {
        id: Type.String({ description: 'Status page post unique identifier' }),
        type: Type.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Post' },
    ),
    message: Type.String({
      maxLength: 10000,
      description: 'The message of the Postmortem (supports Rich-Text).',
    }),
    notify_subscribers: Type.Boolean({
      description:
        'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
    }),
  },
  {
    ref: 'StatusPagePostmortemRequest',
    description: 'Request to create/update a given Postmortem resource.',
  },
)

export type StatusPagePostmortemRequest = Static<typeof StatusPagePostmortemRequestSchema>

export const StatusPageServiceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'An unique identifier within Status Page scope that defines a Service entry.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Service.', readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the Service.' })),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    business_service: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Business Service unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Business Service' },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'A string that determines the schema of the object.' }),
    ),
  },
  {
    ref: 'StatusPageService',
    description: 'A Service represents a PagerDuty service that is linked to a Status Page.',
  },
)

export type StatusPageService = Static<typeof StatusPageServiceSchema>

export const StatusPageSeveritySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'An unique identifier within Status Page scope that defines a Severity entry.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Severity.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description is a human-readable text that describes the Severity level.',
      }),
    ),
    post_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
        description: 'The type of the Post.',
      }),
    ),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Severity.',
      }),
    ),
  },
  {
    ref: 'StatusPageSeverity',
    description: 'A Severity represents a level of impact for a given Status Page post.',
  },
)

export type StatusPageSeverity = Static<typeof StatusPageSeveritySchema>

export const StatusPageSubscriptionSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union([Type.Literal('webhook'), Type.Literal('email'), Type.Literal('slack')], {
        description: 'The channel of the subscription.',
      }),
    ),
    contact: Type.Optional(
      Type.String({ description: "The subscriber's contact - email address, webhook URL, etc..." }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the Subscription.' })),
    self: Type.Optional(
      Type.String({ description: 'The path in which the Subscription resource is accessible.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('pending'), Type.Literal('suspended')], {
        description: 'The status of the Subscription.',
      }),
    ),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    subscribable_object: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ description: 'The ID of the subscribed entity.' })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('status_page'),
                Type.Literal('status_page_service'),
                Type.Literal('status_page_post'),
              ],
              { description: 'The type of the subscribed entity.' },
            ),
          ),
        },
        { description: 'The subscribed entity for a given subscription.' },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'A string that determines the schema of the object.' }),
    ),
  },
  {
    ref: 'StatusPageSubscription',
    description:
      'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
  },
)

export type StatusPageSubscription = Static<typeof StatusPageSubscriptionSchema>

export const StatusPageStatusSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'An unique identifier within Status Page scope that defines a Status entry.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The API resource URL of the Status.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description is a human-readable text that describes the Status level.',
      }),
    ),
    post_type: Type.Optional(
      Type.Union([Type.Literal('incident'), Type.Literal('maintenance')], {
        description: 'The type of the Post.',
      }),
    ),
    status_page: Type.Optional(
      Type.Object(
        {
          id: Type.String({ description: 'Status page unique identifier' }),
          type: Type.Optional(
            Type.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Status.',
      }),
    ),
  },
  {
    ref: 'StatusPageStatus',
    description:
      'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
  },
)

export type StatusPageStatus = Static<typeof StatusPageStatusSchema>

export const WorkflowIntegrationSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object(
      {
        id: Type.Optional(
          Type.String({ description: 'The ID of the integration', readOnly: true }),
        ),
        type: Type.Optional(
          Type.String({ description: 'The type of the resource', readOnly: true }),
        ),
        domain_name: Type.Optional(Type.String({ description: 'Will be pagerduty.com' })),
        package_name: Type.Optional(
          Type.String({ description: 'The package that the integration is part of' }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the integration' })),
        description: Type.Optional(
          Type.String({ description: 'The description of the integration' }),
        ),
        icon_svg: Type.Optional(
          Type.String({ description: 'The svg string of the icon for the integration' }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), { description: 'A list of tags applied to the integration' }),
        ),
        search_keywords: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A list of keywords that match this integration',
          }),
        ),
        is_deprecated: Type.Optional(
          Type.Boolean({ description: 'Whether or not the integration is deprecated' }),
        ),
        entitled: Type.Optional(
          Type.Boolean({ description: 'Whether or not the integration is entitled' }),
        ),
        application: Type.Optional(
          Type.String({ description: 'The application that this integration is associated with' }),
        ),
        configuration_schema: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
            },
          ),
        ),
        secrets_schema: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
            },
          ),
        ),
        created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
        created_by: Type.Optional(
          Type.Union([
            Type.Object(
              {
                type: Type.Optional(
                  Type.Literal('user_reference', {
                    description: 'Type of the referenced object',
                    readOnly: true,
                  }),
                ),
                id: Type.Optional(
                  Type.String({ description: 'Unique identifier of the user', readOnly: true }),
                ),
                summary: Type.Optional(
                  Type.String({ description: "The user's name", readOnly: true }),
                ),
                html_url: Type.Optional(
                  Type.String({
                    description: 'a URL at which the entity is uniquely displayed in the Web app',
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'the API show URL at which the object is accessible',
                    readOnly: true,
                  }),
                ),
              },
              { description: 'Reference to the user who created this connection', readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
      },
      { description: 'An Integration that can be used in a Workflow' },
    ),
  ],
  { ref: 'WorkflowIntegration' },
)

export type WorkflowIntegration = Static<typeof WorkflowIntegrationSchema>

export const WorkflowIntegrationConnectionSchema = Type.Intersect(
  [
    Type.Unknown(),
    Type.Object({
      id: Type.Optional(Type.String({ description: 'The ID of the connection', readOnly: true })),
      type: Type.Optional(
        Type.String({ description: 'The type of the connection', readOnly: true }),
      ),
      integration_id: Type.Optional(
        Type.String({
          description: 'The integration ID that this connection is associated with',
          readOnly: true,
        }),
      ),
      name: Type.Optional(Type.String({ description: 'The name given to the connection' })),
      service_url: Type.Optional(
        Type.String({
          description: 'The URL of the service that this connection is associated with',
        }),
      ),
      external_id: Type.Optional(
        Type.String({
          description: 'The ID of the external system that this connection is used to connect to',
        }),
      ),
      external_id_label: Type.Optional(
        Type.String({
          description:
            'The label of the external system that this connection is used to connect to',
        }),
      ),
      scopes: Type.Optional(
        Type.Array(Type.String({ description: 'The scopes that this connection has access to' })),
      ),
      is_default: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not this connection is the default connection for this integration',
        }),
      ),
      health: Type.Optional(
        Type.Object(
          {
            is_healthy: Type.Optional(
              Type.Boolean({
                description: 'Whether or not the connection is healthy',
                readOnly: true,
              }),
            ),
            health_message: Type.Optional(
              Type.String({
                description: 'A message describing the health of the connection',
                readOnly: true,
              }),
            ),
            last_checked_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The timestamp of the last health check',
                readOnly: true,
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
      configuration: Type.Optional(
        Type.Object({}, { description: 'The configuration for this connection' }),
      ),
      secrets: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
          },
        ),
      ),
      teams: Type.Optional(
        Type.Array(
          Type.Object({
            team_id: Type.Optional(Type.String({ description: 'The ID of the team' })),
            type: Type.Optional(Type.Literal('team_reference')),
          }),
          { description: 'The teams whose managers are allowed to use or edit this connection' },
        ),
      ),
      apps: Type.Optional(
        Type.Array(
          Type.Object({
            app_id: Type.Optional(Type.String({ description: 'The ID of the app' })),
            type: Type.Optional(Type.Literal('pd_app_reference')),
          }),
          { description: 'The app IDs for this connection' },
        ),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The timestamp of when the connection was created',
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.Literal('user_reference', {
                  description: 'Type of the referenced object',
                  readOnly: true,
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'Unique identifier of the user', readOnly: true }),
              ),
              summary: Type.Optional(
                Type.String({ description: "The user's name", readOnly: true }),
              ),
              html_url: Type.Optional(
                Type.String({
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'the API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            },
            { description: 'Reference to the user who created this connection', readOnly: true },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'WorkflowIntegrationConnection' },
)

export type WorkflowIntegrationConnection = Static<typeof WorkflowIntegrationConnectionSchema>

export const V3ErrorResponseSchema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({ examples: ['Invalid request'] }),
      code: Type.Integer({ examples: [2001] }),
      errors: Type.Optional(
        Type.Record(Type.String(), Type.Array(Type.String()), {
          description:
            'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
          examples: [
            { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
          ],
        }),
      ),
    }),
  },
  { ref: 'V3ErrorResponse' },
)

export type V3ErrorResponse = Static<typeof V3ErrorResponseSchema>

export const CreateScheduleRequestSchema = Type.Object(
  {
    schedule: Type.Object({
      name: Type.String({ minLength: 1, maxLength: 255, examples: ['Engineering On-Call'] }),
      time_zone: Type.String({
        description: 'IANA timezone identifier',
        examples: ['America/New_York'],
      }),
      description: Type.Optional(
        Type.String({ maxLength: 1024, examples: ['Primary engineering on-call rotation'] }),
      ),
      teams: Type.Optional(
        Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('team_reference') }), {
          description: 'Teams to associate with this schedule',
        }),
      ),
    }),
  },
  { ref: 'CreateScheduleRequest' },
)

export type CreateScheduleRequest = Static<typeof CreateScheduleRequestSchema>

export const UpdateScheduleRequestSchema = Type.Object(
  {
    schedule: Type.Object(
      {
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, examples: ['Updated Schedule Name'] }),
        ),
        time_zone: Type.String({ examples: ['America/Los_Angeles'] }),
        description: Type.Optional(
          Type.String({ maxLength: 1024, examples: ['Updated description'] }),
        ),
        teams: Type.Optional(
          Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('team_reference') }), {
            description: 'Teams to associate with this schedule',
          }),
        ),
      },
      {
        description:
          '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
      },
    ),
  },
  { ref: 'UpdateScheduleRequest' },
)

export type UpdateScheduleRequest = Static<typeof UpdateScheduleRequestSchema>

export const ZonedDateTimeSchema = Type.Object(
  {
    date_time: Type.String({
      format: 'date-time',
      description: 'The date and time',
      examples: ['2025-03-03T09:00:00Z'],
    }),
    time_zone: Type.String({
      description: 'IANA timezone identifier',
      examples: ['America/New_York'],
    }),
  },
  {
    ref: 'ZonedDateTime',
    description:
      'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
  },
)

export type ZonedDateTime = Static<typeof ZonedDateTimeSchema>

export const ShiftMemberSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user_member'), Type.Literal('empty_member')], {
      description:
        '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
    }),
    user_id: Type.Optional(
      Type.String({
        description: 'The ID of the user. Required when type is `user_member`.',
        examples: ['PUSER123'],
      }),
    ),
  },
  { ref: 'ShiftMember', description: 'A member (user) assigned to a shift or rotation slot' },
)

export type ShiftMember = Static<typeof ShiftMemberSchema>

export const EventAssignmentStrategySchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('rotating_member_assignment_strategy'),
      Type.Literal('every_member_assignment_strategy'),
    ]),
    shifts_per_member: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
        examples: [1],
      }),
    ),
    members: Type.Array(ShiftMemberSchema, { minItems: 1, maxItems: 60 }),
  },
  {
    ref: 'EventAssignmentStrategy',
    description:
      "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
  },
)

export type EventAssignmentStrategy = Static<typeof EventAssignmentStrategySchema>

export const EventSchema = Type.Object(
  {
    id: Type.String({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
    type: Type.Literal('schedule_event'),
    name: Type.String({ description: 'Display name for this event', examples: ['Weekly On-Call'] }),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: Type.String({
      format: 'date-time',
      description: 'When this event starts producing shifts (UTC)',
      examples: ['2025-03-03T00:00:00Z'],
    }),
    effective_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this event stops producing shifts (UTC). Null means indefinite.',
          examples: ['2025-09-01T00:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    recurrence: Type.Array(Type.String(), {
      description:
        'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
      examples: [['RRULE:FREQ=WEEKLY']],
    }),
    assignment_strategy: EventAssignmentStrategySchema,
    self: Type.Optional(Type.String({ format: 'uri' })),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    ref: 'Event',
    description:
      'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
  },
)

export type Event = Static<typeof EventSchema>

export const RotationSchema = Type.Object(
  {
    id: Type.String({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
    type: Type.Literal('schedule_rotation'),
    events: Type.Optional(Type.Array(EventSchema, { description: 'Events in this rotation' })),
    self: Type.Optional(Type.String({ format: 'uri' })),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    ref: 'Rotation',
    description:
      "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
  },
)

export type Rotation = Static<typeof RotationSchema>

export const ShiftSourceSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('schedule_rotation'),
      Type.Literal('custom_shift'),
      Type.Literal('schedule_rotation_override'),
      Type.Literal('custom_shift_override'),
    ]),
    rotation_id: Type.Optional(
      Type.String({
        description: 'Present for schedule_rotation and schedule_rotation_override sources',
        examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
      }),
    ),
    shift_id: Type.Optional(
      Type.String({ description: 'Present for custom_shift and custom_shift_override sources' }),
    ),
    override_id: Type.Optional(
      Type.String({
        description: 'Present for schedule_rotation_override and custom_shift_override sources',
      }),
    ),
  },
  { ref: 'ShiftSource', description: 'Where a computed shift assignment originated' },
)

export type ShiftSource = Static<typeof ShiftSourceSchema>

export const ComputedShiftAssignmentSchema = Type.Object(
  {
    type: Type.Literal('computed_shift_assignment'),
    start_time: Type.String({ format: 'date-time', examples: ['2025-01-06T09:00:00Z'] }),
    end_time: Type.String({ format: 'date-time', examples: ['2025-01-13T09:00:00Z'] }),
    member: ShiftMemberSchema,
    source: ShiftSourceSchema,
  },
  {
    ref: 'ComputedShiftAssignment',
    description: 'A single computed on-call assignment within the final schedule',
  },
)

export type ComputedShiftAssignment = Static<typeof ComputedShiftAssignmentSchema>

export const FinalScheduleSchema = Type.Object(
  {
    type: Type.Literal('final_schedule'),
    rendered_coverage_percentage: Type.Number({
      description: 'Percentage of the requested time range that has on-call coverage (0–100)',
      examples: [100],
    }),
    computed_shift_assignments: Type.Array(ComputedShiftAssignmentSchema),
  },
  {
    ref: 'FinalSchedule',
    description:
      'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
  },
)

export type FinalSchedule = Static<typeof FinalScheduleSchema>

export const ScheduleResponseSchema = Type.Object(
  {
    schedule: Type.Object({
      id: Type.String({ examples: ['PL5FQHC'] }),
      type: Type.Literal('schedule_v3', {
        description:
          'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
      }),
      name: Type.String({ examples: ['Engineering On-Call'] }),
      time_zone: Type.String({ examples: ['America/New_York'] }),
      description: Type.Optional(
        Type.String({ examples: ['Primary engineering on-call rotation'] }),
      ),
      teams: Type.Optional(Type.Array(TeamReferenceSchema)),
      escalation_policies: Type.Optional(
        Type.Array(EscalationPolicyReferenceSchema, {
          description: 'Escalation policies that reference this schedule',
        }),
      ),
      users: Type.Optional(
        Type.Array(UserReferenceSchema, {
          description: 'All users referenced in this schedule (only present when include[]=users)',
        }),
      ),
      rotations: Type.Optional(
        Type.Array(RotationSchema, { description: 'Rotations in this schedule' }),
      ),
      final_schedule: Type.Optional(FinalScheduleSchema),
      http_cal_url: Type.Optional(
        Type.String({ format: 'uri', description: 'iCal HTTP feed URL for this schedule' }),
      ),
      web_cal_url: Type.Optional(
        Type.String({ format: 'uri', description: 'iCal webcal URL for this schedule' }),
      ),
      self: Type.Optional(Type.String({ format: 'uri' })),
      html_url: Type.Optional(Type.String({ format: 'uri' })),
    }),
  },
  { ref: 'ScheduleResponse' },
)

export type ScheduleResponse = Static<typeof ScheduleResponseSchema>

export const RotationResponseSchema = Type.Object(
  { rotation: RotationSchema },
  { ref: 'RotationResponse' },
)

export type RotationResponse = Static<typeof RotationResponseSchema>

export const CreateEventRequestSchema = Type.Object(
  {
    event: Type.Object({
      name: Type.String({ maxLength: 255 }),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: Type.String({
        format: 'date-time',
        description:
          'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
      }),
      effective_until: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this event stops producing shifts. Omit or null for indefinite.',
          }),
          Type.Null(),
        ]),
      ),
      recurrence: Type.Array(Type.String(), {
        description:
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
      }),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  },
  { ref: 'CreateEventRequest' },
)

export type CreateEventRequest = Static<typeof CreateEventRequestSchema>

export const UpdateEventRequestSchema = Type.Object(
  {
    event: Type.Object({
      name: Type.String({ maxLength: 255 }),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: Type.String({
        format: 'date-time',
        description: 'Can be at most 12 months in the future.\n',
      }),
      effective_until: Type.Optional(
        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
      ),
      recurrence: Type.Array(Type.String(), {
        description:
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
      }),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  },
  {
    ref: 'UpdateEventRequest',
    description:
      "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
  },
)

export type UpdateEventRequest = Static<typeof UpdateEventRequestSchema>

export const EventResponseSchema = Type.Object({ event: EventSchema }, { ref: 'EventResponse' })

export type EventResponse = Static<typeof EventResponseSchema>

export const ShiftAssignmentSchema = Type.Object(
  {
    id: Type.String({ description: 'Assignment ID' }),
    type: Type.Literal('shift_assignment'),
    member: ShiftMemberSchema,
  },
  { ref: 'ShiftAssignment', description: 'Assigns a member to a shift' },
)

export type ShiftAssignment = Static<typeof ShiftAssignmentSchema>

export const CustomShiftSchema = Type.Object(
  {
    id: Type.String(),
    type: Type.Literal('custom_shift'),
    start_time: Type.String({ format: 'date-time', examples: ['2025-03-15T09:00:00Z'] }),
    end_time: Type.String({ format: 'date-time', examples: ['2025-03-15T17:00:00Z'] }),
    assignments: Type.Array(ShiftAssignmentSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'Exactly one assignment per custom shift',
    }),
    self: Type.Optional(Type.String({ format: 'uri' })),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'CustomShift', description: 'An ad-hoc one-off shift outside of rotation events' },
)

export type CustomShift = Static<typeof CustomShiftSchema>

export const CreateCustomShiftsRequestSchema = Type.Object(
  {
    custom_shifts: Type.Array(
      Type.Object({
        type: Type.Literal('custom_shift'),
        start_time: Type.String({ format: 'date-time' }),
        end_time: Type.String({ format: 'date-time' }),
        assignments: Type.Array(
          Type.Object({ type: Type.Literal('shift_assignment'), member: ShiftMemberSchema }),
          { minItems: 1, maxItems: 1 },
        ),
      }),
      { minItems: 1 },
    ),
  },
  { ref: 'CreateCustomShiftsRequest' },
)

export type CreateCustomShiftsRequest = Static<typeof CreateCustomShiftsRequestSchema>

export const UpdateCustomShiftRequestSchema = Type.Object(
  {
    custom_shift: Type.Object(
      {
        type: Type.Literal('custom_shift'),
        start_time: Type.String({ format: 'date-time' }),
        end_time: Type.String({ format: 'date-time' }),
        assignments: Type.Array(
          Type.Object({ type: Type.Literal('shift_assignment'), member: ShiftMemberSchema }),
          { minItems: 1, maxItems: 1 },
        ),
      },
      {
        description:
          'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
      },
    ),
  },
  { ref: 'UpdateCustomShiftRequest' },
)

export type UpdateCustomShiftRequest = Static<typeof UpdateCustomShiftRequestSchema>

export const OverrideShiftSchema = Type.Object(
  {
    id: Type.String(),
    type: Type.Literal('override_shift'),
    rotation_id: Type.Optional(
      Type.String({
        description:
          'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
        examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
      }),
    ),
    custom_shift_id: Type.Optional(
      Type.String({
        description:
          'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
      }),
    ),
    start_time: Type.String({ format: 'date-time', examples: ['2025-03-15T09:00:00Z'] }),
    end_time: Type.String({ format: 'date-time', examples: ['2025-03-15T17:00:00Z'] }),
    overridden_member: ShiftMemberSchema,
    overriding_member: ShiftMemberSchema,
    self: Type.Optional(Type.String({ format: 'uri' })),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    ref: 'OverrideShift',
    description:
      'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
  },
)

export type OverrideShift = Static<typeof OverrideShiftSchema>

export const CreateOverridesRequestSchema = Type.Object(
  {
    overrides: Type.Array(
      Type.Object({
        type: Type.Optional(Type.Literal('override_shift', { description: 'Optional.' })),
        rotation_id: Type.Optional(
          Type.String({ description: 'Mutually exclusive with custom_shift_id' }),
        ),
        custom_shift_id: Type.Optional(
          Type.String({ description: 'Mutually exclusive with rotation_id' }),
        ),
        start_time: Type.String({
          format: 'date-time',
          description:
            'Must be within one year from now. A value in the past is set\nto the current time.\n',
        }),
        end_time: Type.String({ format: 'date-time' }),
        overridden_member: ShiftMemberSchema,
        overriding_member: ShiftMemberSchema,
      }),
      { minItems: 1 },
    ),
  },
  { ref: 'CreateOverridesRequest' },
)

export type CreateOverridesRequest = Static<typeof CreateOverridesRequestSchema>

export const UpdateOverrideRequestSchema = Type.Object(
  {
    override: Type.Object({
      type: Type.Literal('override_shift'),
      start_time: Type.String({ format: 'date-time' }),
      end_time: Type.String({ format: 'date-time' }),
      overridden_member: Type.Optional(ShiftMemberSchema),
      overriding_member: ShiftMemberSchema,
    }),
  },
  {
    ref: 'UpdateOverrideRequest',
    description:
      'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
  },
)

export type UpdateOverrideRequest = Static<typeof UpdateOverrideRequestSchema>

export const HeaderAcceptParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
  ),
)
export const HeaderContentTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Literal('application/json', { default: 'application/json' })),
  ),
)
export const HeaderAuthorizationParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^Bearer [A-Za-z0-9\\-._~+/]+=*$' })),
)
export const HeaderMCPAcceptParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('application/json, text/event-stream')),
)
export const AuditSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AuditUntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AuditRootResourceTypesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('users'),
        Type.Literal('teams'),
        Type.Literal('schedules'),
        Type.Literal('escalation_policies'),
        Type.Literal('services'),
        Type.Literal('ip_allow_lists'),
      ],
      { examples: ['users'] },
    ),
  ),
)
export const AuditActorTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('user_reference'),
        Type.Literal('api_key_reference'),
        Type.Literal('app_reference'),
      ],
      { examples: ['user_reference'] },
    ),
  ),
)
export const AuditActorIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['P123456'] })),
)
export const AuditMethodTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('browser'),
        Type.Literal('oauth'),
        Type.Literal('api_token'),
        Type.Literal('identity_provider'),
        Type.Literal('other'),
      ],
      {
        description:
          'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
      },
    ),
  ),
)
export const AuditMethodTruncatedTokenParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['3xyz'] })),
)
export const AuditActionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')], {
      description: 'The action executed on the aggregate\n',
    }),
  ),
)
export const OffsetLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OffsetOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OffsetTotalParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const StatusPageLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StatusPageOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const AutomationActionsNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AutomationActionsRunnersIncludeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('associated_actions', { examples: ['associated_actions'] }), {
      uniqueItems: true,
    }),
  ),
)
export const AutomationActionsRunnerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AutomationActionsClassificationParamsSchema = resolver(
  toStandardSchemaV1(AutomationActionsActionClassificationEnumSchema),
)
export const AutomationActionsActionTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('script'), Type.Literal('process_automation')], {
      examples: ['process_automation'],
    }),
  ),
)
export const AutomationActionsTeamIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AutomationActionsServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AutomationActionsInvocationStateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('prepared'),
        Type.Literal('created'),
        Type.Literal('sent'),
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('aborted'),
        Type.Literal('completed'),
        Type.Literal('error'),
        Type.Literal('unknown'),
      ],
      {
        description:
          'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
        examples: ['sent'],
      },
    ),
  ),
)
export const AutomationActionsNotInvocationStateParamsSchema = resolver(
  toStandardSchemaV1(AutomationActionsInvocationStateSchemaParamsSchema),
)
export const AutomationActionsIncidentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Q2LAR4ADCXC8IB'] })),
)
export const AutomationActionsActionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
)
export const IncidentListLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IncidentTypeIdOrNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncidentTypeIdOrNameDubParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncidentTypeListFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('all')], {
        default: 'enabled',
      }),
    ),
  ),
)
export const IncidentReviewsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const IncidentReviewsCreatedSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const IncidentReviewsCreatedUntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const IncidentReviewsStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('started'), Type.Literal('in_review'), Type.Literal('completed')]),
    ),
  ),
)
export const IncidentReviewsStatusNotParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('started'), Type.Literal('in_review'), Type.Literal('completed')]),
    ),
  ),
)
export const IncidentReviewsStatusNotEmptyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncidentReviewsHasOpenActionItemsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncidentReviewActionItemsAssigneeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IncidentReviewActionItemsAssigneeNotParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncidentReviewActionItemsStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IncidentReviewActionItemsStatusNotParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PastIncidentsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 999,
          () => 'must be <= 999',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PastIncidentsTotalParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const CursorLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CursorCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EarlyAccessAnalyticsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Literal('analytics-v2', { default: 'analytics-v2' }))),
)
export const EarlyAccessBisParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'business-impact-early-access' }))),
)
export const EarlyAccessStatusDashboardsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'status-dashboards' }))),
)
export const WebhooksFilterTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('account'), Type.Literal('service'), Type.Literal('team')]),
  ),
)
export const WebhooksFilterIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthDelegationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthDelegationStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('issued'), Type.Literal('revoked')])),
)
export const OauthDelegationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('mobile'), Type.Literal('web')])),
)
export const OauthDelegationFilterTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('mobile'), Type.Literal('web'), Type.Literal('integration')]),
  ),
)
export const OauthDelegationUserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthDelegationRequestedAtEndParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const OauthClientIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'] })),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResponderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EntityTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('users'), Type.Literal('teams'), Type.Literal('escalation_policies')]),
  ),
)
export const BusinessServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamUserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamEscalationPolicyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EscalationPolicyEscalationRuleIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ImpactsAdditionalFieldsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('services.highest_impacting_priority'),
      Type.Literal('total_impacted_count'),
    ]),
  ),
)
export const IncludeAddonParamsSchema = resolver(toStandardSchemaV1(Type.Literal('services')))
export const IncludeEscalationPolicyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('services'),
      Type.Literal('teams'),
      Type.Literal('targets'),
      Type.Literal('escalation_rule_assignment_strategies'),
    ]),
  ),
)
export const IncludeDeprecatedParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IncludeLogEntryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('incidents'),
      Type.Literal('services'),
      Type.Literal('channels'),
      Type.Literal('teams'),
    ]),
  ),
)
export const IncludeUserParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('contact_methods'),
      Type.Literal('notification_rules'),
      Type.Literal('teams'),
      Type.Literal('subdomains'),
    ]),
  ),
)
export const IncludeUserDetailParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('contact_methods'),
      Type.Literal('notification_rules'),
      Type.Literal('teams'),
      Type.Literal('subdomains'),
      Type.Literal('calendar_urls'),
    ]),
  ),
)
export const IncludeMaintenanceWindowParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('teams'), Type.Literal('services'), Type.Literal('users')]),
  ),
)
export const IncludeTeamsParamsSchema = resolver(toStandardSchemaV1(Type.Literal('privileges')))
export const IncludeTeamsMembersParamsSchema = resolver(toStandardSchemaV1(Type.Literal('users')))
export const IncludeTriggersParamsSchema = resolver(toStandardSchemaV1(Type.Literal('triggers')))
export const SortByEscalationPolicyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('name'), Type.Literal('name:asc'), Type.Literal('name:desc')], {
        default: 'name',
      }),
    ),
  ),
)
export const SortByServiceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('name'), Type.Literal('name:asc'), Type.Literal('name:desc')], {
        default: 'name',
      }),
    ),
  ),
)
export const ScheduleOverflowParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ScheduleOverrideIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamIdsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const TimeZoneParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncidentListTimeZoneParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleTimeZoneParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleListTimeZoneParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SessionConfigurationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('mobile'), Type.Literal('web')])),
)
export const OptionalSessionConfigurationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('mobile'), Type.Literal('web')])),
)
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServicesParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const IntegrationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IntegrationIdsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const LogEntryIsOverviewParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const SinceParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const UntilParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const UrlSlugParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateRangeParamsSchema = resolver(toStandardSchemaV1(Type.Literal('all')))
export const IncidentKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncidentServicesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const IncidentAssignedToUserParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const IncidentUrgenciesParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('high'), Type.Literal('low')])),
)
export const FromHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'email' })))
export const OptionalFromHeaderParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'email' })),
)
export const UserContactMethodIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserNotificationRuleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserStatusUpdateNotificationRuleIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const OncallHandoffNotificationRuleIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const SessionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AlertKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResponsePlayIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AddonServicesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const AddonFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('full_page_addon'), Type.Literal('incident_show_addon')]),
  ),
)
export const ChangeSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' })),
)
export const ChangeUntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' })),
)
export const UserIdsEscalationPoliciesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const ExtensionObjectIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExtensionSchemaIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeExtensionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('extension_objects'), Type.Literal('extension_schemas')]),
  ),
)
export const IncludeExtensionsIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('extension_schemas'),
      Type.Literal('extension_objects'),
      Type.Literal('temporarily_disabled'),
    ]),
  ),
)
export const IncludeIncidentWorkflowChildrenParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('steps'), Type.Literal('team')])),
)
export const StatusesIncidentsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('triggered'), Type.Literal('acknowledged'), Type.Literal('resolved')]),
  ),
)
export const SortByIncidentsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { maxItems: 2, uniqueItems: true })),
)
export const IncludeIncidentsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('acknowledgers'),
      Type.Literal('agents'),
      Type.Literal('assignees'),
      Type.Literal('conference_bridge'),
      Type.Literal('escalation_policies'),
      Type.Literal('first_trigger_log_entries'),
      Type.Literal('priorities'),
      Type.Literal('services'),
      Type.Literal('teams'),
      Type.Literal('users'),
    ]),
  ),
)
export const IncludeIncidentParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('acknowledgers'),
      Type.Literal('agents'),
      Type.Literal('assignees'),
      Type.Literal('conference_bridge'),
      Type.Literal('custom_fields'),
      Type.Literal('escalation_policies'),
      Type.Literal('first_trigger_log_entries'),
      Type.Literal('priorities'),
      Type.Literal('services'),
      Type.Literal('teams'),
      Type.Literal('users'),
    ]),
  ),
)
export const SinceIncidentsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UntilIncidentsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusesIncidentAlertsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('triggered'), Type.Literal('resolved')])),
)
export const SortByIncidentAlertsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('created_at'),
      Type.Literal('resolved_at'),
      Type.Literal('created_at:asc'),
      Type.Literal('created_at:desc'),
      Type.Literal('resolved_at:asc'),
      Type.Literal('resolved_at:desc'),
    ]),
  ),
)
export const IncludeIncidentAlertsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('services'),
      Type.Literal('first_trigger_log_entries'),
      Type.Literal('incidents'),
    ]),
  ),
)
export const AlertIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusesIncidentCountParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('triggered'),
      Type.Literal('acknowledged'),
      Type.Literal('resolved'),
      Type.Literal('any'),
      Type.Literal('all'),
    ]),
  ),
)
export const FilterMaintenanceWindowsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('past'),
      Type.Literal('future'),
      Type.Literal('ongoing'),
      Type.Literal('open'),
      Type.Literal('all'),
    ]),
  ),
)
export const SinceNotificationsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const UntilNotificationsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FilterNotificationsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('sms_notification'),
      Type.Literal('email_notification'),
      Type.Literal('phone_notification'),
      Type.Literal('push_notification'),
    ]),
  ),
)
export const IncludeNotificationsParamsSchema = resolver(toStandardSchemaV1(Type.Literal('users')))
export const IncludeOncallsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('escalation_policies'),
      Type.Literal('users'),
      Type.Literal('schedules'),
    ]),
  ),
)
export const UserIdsOncallsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const EscalationPolicyIdsOncallsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const ScheduleIdsOncallsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const SinceOncallsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const UntilOncallsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const EarliestOncallsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const FilterForManualRunParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const RuleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SinceSchedulesParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const UntilSchedulesParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const EditableSchedulesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const OverflowSchedulesParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncludeServicesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('escalation_policies'),
      Type.Literal('teams'),
      Type.Literal('integrations'),
      Type.Literal('auto_pause_notifications_parameters'),
    ]),
  ),
)
export const ServiceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeServicesIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('escalation_policies'),
      Type.Literal('teams'),
      Type.Literal('auto_pause_notifications_parameters'),
      Type.Literal('integrations'),
    ]),
  ),
)
export const IncludeServicesIntegrationsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('services'), Type.Literal('vendors')])),
)
export const ReassignmentTeamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeNotificationRulesParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('contact_methods')),
)
export const AdditionalDetailsParamsSchema = resolver(toStandardSchemaV1(Type.Literal('incident')))
export const IncludeSchedulesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('schedule_layers'),
      Type.Literal('overrides_subschedule'),
      Type.Literal('final_schedule'),
    ]),
  ),
)
export const IncludeNextOncallForUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortByEventOrchestrationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('name:asc'),
          Type.Literal('name:desc'),
          Type.Literal('routes:asc'),
          Type.Literal('routes:desc'),
          Type.Literal('created_at:asc'),
          Type.Literal('created_at:desc'),
        ],
        { default: 'name:asc' },
      ),
    ),
  ),
)
export const EventOrchestrationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventOrchestrationIntegrationIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const EventOrchestrationCacheVariableIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const UrgencyParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('high'), Type.Literal('low'), Type.Literal('all')])),
)
export const TemplateQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TemplateTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'status_update' }))),
)
export const SortByTemplateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('name'),
          Type.Literal('name:asc'),
          Type.Literal('name:desc'),
          Type.Literal('created_at'),
          Type.Literal('created_at:asc'),
          Type.Literal('created_at:desc'),
        ],
        { default: 'created_at:asc' },
      ),
    ),
  ),
)
export const ScheduleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ScheduleUntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const PausedIncidentReportsServiceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['P123456'] })),
)
export const PausedIncidentReportsSuspendedByParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('auto_pause'), Type.Literal('rules')])),
)
export const TriggersFilterWorkflowIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['P4RG7YW'] })),
)
export const TriggersFilterWorkflowNameContainsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['High Priority'] })),
)
export const TriggersFilterIncidentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Q2LAR4ADCXC8IB'] })),
)
export const TriggersFilterServiceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['P4RG7YW'] })),
)
export const TriggersFilterTriggerTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('manual'),
      Type.Literal('conditional'),
      Type.Literal('incident_type'),
    ]),
  ),
)
export const TriggersFilterIsDisabledParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TriggersPathTriggerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TriggersPathServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TriggersPathTriggerTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('manual'), Type.Literal('conditional')])),
)
export const TriggersSortByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('workflow_id'),
      Type.Literal('workflow_id asc'),
      Type.Literal('workflow_id desc'),
      Type.Literal('workflow_name'),
      Type.Literal('workflow_name asc'),
      Type.Literal('workflow_name desc'),
    ]),
  ),
)
export const ActionsFilterKeywordParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['slack'] })),
)
export const NoteIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnablementFeatureNameParamsSchema = resolver(toStandardSchemaV1(Type.Literal('aiops')))
export const IncludeCustomfieldsFieldParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('field_options')),
)
export const IncludeCustomfieldsFieldConfigurationParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('fields')),
)
export const FieldIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldOptionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldConfigurationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeRulesetMigratedMetadataParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('migrated_metadata')),
)
export const ActiveStandardParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ResourceIdStandardParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResourceTypeStandardParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('technical_services')),
)
export const ResourceIdsStandardParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IdStandardParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryResourceTypeStandardParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('technical_service')),
)
export const OffsetAfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetBeforeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('public'),
      Type.Literal('private'),
      Type.Literal('audience_specific'),
    ]),
  ),
)
export const StatusPageImpactIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageImpactPostTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('incident'), Type.Literal('maintenance')])),
)
export const StatusPagePostUpdateIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPagePostUpdateReviewedStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('approved'), Type.Literal('not_reviewed')])),
)
export const StatusPagePostIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPagePostTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('incident'), Type.Literal('maintenance')])),
)
export const StatusPagePostReviewedStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('approved'), Type.Literal('not_reviewed')])),
)
export const StatusPagePostStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const StatusPagePostIncludeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('status_page_post_update'))),
)
export const StatusPageServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageSeverityIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageSeverityPostTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('incident'), Type.Literal('maintenance')])),
)
export const StatusPageStatusIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageStatusPostTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('incident'), Type.Literal('maintenance')])),
)
export const StatusPageSubscriptionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPageSubscriptionStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('active'), Type.Literal('pending'), Type.Literal('suspended')]),
  ),
)
export const StatusPageSubscriptionChannelParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('webhook'), Type.Literal('email'), Type.Literal('slack')]),
  ),
)
export const ApplicationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String({ examples: ['incident_workflows'] }), { uniqueItems: true }),
  ),
)
export const WorkflowIntegrationsIntegrationIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const NameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['PagerDuty'] })),
)
export const SreMemoriesServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SreMemoriesIncidentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SreMemoriesTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('runbook'),
      Type.Literal('service_profile'),
      Type.Literal('incident_playbook'),
    ]),
  ),
)
export const SreMemoriesLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 100,
        () => 'must be <= 100',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ScheduleV3IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3RotationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3EventIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3CustomShiftIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3OverrideIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3SinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ScheduleV3UntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ScheduleV3TimeZoneParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3OverflowParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ScheduleV3IncludeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('final_schedule'), Type.Literal('users')])),
  ),
)
export const ScheduleV3LimitRotationsEventsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ScheduleV3LimitSchedulesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ScheduleV3UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScheduleV3OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ScheduleV3SinceRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ScheduleV3UntilRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const RecommendationActionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('suppress'), Type.Literal('severity'), Type.Literal('priority')]),
      { uniqueItems: true },
    ),
  ),
)
export const RecommendationLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 50,
          () => 'must be <= 50',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const RecommendationServiceIdQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RecommendationServiceIdsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { uniqueItems: true })),
)
export const RecommendationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RecommendationRuleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventEnrichmentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnrichmentAssociationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('service'), Type.Literal('event_orchestration')])),
)
export const EnrichmentIncludeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('privileges'))),
)
export const EnrichmentSchemaIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const EnrichmentRecordIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnrichmentCsvFilenameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnrichmentRecordsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const EnrichmentRecordsCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServicenowIntegrationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServicenowTableIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServicenowCredentialsIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScribeTranscriptFormatParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('enhanced'), Type.Literal('raw')], { default: 'enhanced' }),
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
        toStandardSchemaV1(
          Type.Object({
            cache_variable: Type.Union([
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
        toStandardSchemaV1(
          Type.Object({
            cache_variable: Type.Union([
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
        toStandardSchemaV1(
          Type.Union([
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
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
        toStandardSchemaV1(
          Type.Union([
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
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
        toStandardSchemaV1(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The ID of the connection', readOnly: true }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type of the connection', readOnly: true }),
              ),
              integration_id: Type.Optional(
                Type.String({
                  description: 'The integration ID that this connection is associated with',
                  readOnly: true,
                }),
              ),
              name: Type.String({ description: 'The name given to the connection' }),
              service_url: Type.Optional(
                Type.String({
                  description: 'The URL of the service that this connection is associated with',
                }),
              ),
              external_id: Type.Optional(
                Type.String({
                  description:
                    'The ID of the external system that this connection is used to connect to',
                }),
              ),
              external_id_label: Type.Optional(
                Type.String({
                  description:
                    'The label of the external system that this connection is used to connect to',
                }),
              ),
              scopes: Type.Optional(
                Type.Array(
                  Type.String({ description: 'The scopes that this connection has access to' }),
                ),
              ),
              is_default: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this connection is the default connection for this integration',
                }),
              ),
              health: Type.Optional(
                Type.Object(
                  {
                    is_healthy: Type.Optional(
                      Type.Boolean({
                        description: 'Whether or not the connection is healthy',
                        readOnly: true,
                      }),
                    ),
                    health_message: Type.Optional(
                      Type.String({
                        description: 'A message describing the health of the connection',
                        readOnly: true,
                      }),
                    ),
                    last_checked_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The timestamp of the last health check',
                        readOnly: true,
                      }),
                    ),
                  },
                  { readOnly: true },
                ),
              ),
              configuration: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
                  },
                ),
              ),
              secrets: Type.Object(
                {},
                {
                  description:
                    "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
                },
              ),
              teams: Type.Optional(
                Type.Array(
                  Type.Object({
                    team_id: Type.Optional(Type.String({ description: 'The ID of the team' })),
                    type: Type.Optional(Type.Literal('team_reference')),
                  }),
                  {
                    description:
                      'The teams whose managers are allowed to use or edit this connection',
                  },
                ),
              ),
              apps: Type.Optional(
                Type.Array(
                  Type.Object({
                    app_id: Type.Optional(Type.String({ description: 'The ID of the app' })),
                    type: Type.Optional(Type.Literal('pd_app_reference')),
                  }),
                  { description: 'The app IDs for this connection' },
                ),
              ),
            },
            { description: 'Create a new connection for a Workflow Integration' },
          ),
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
        toStandardSchemaV1(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The ID of the connection', readOnly: true }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type of the connection', readOnly: true }),
              ),
              integration_id: Type.Optional(
                Type.String({
                  description: 'The integration ID that this connection is associated with',
                  readOnly: true,
                }),
              ),
              name: Type.String({ description: 'The name given to the connection' }),
              service_url: Type.Optional(
                Type.String({
                  description: 'The URL of the service that this connection is associated with',
                }),
              ),
              external_id: Type.Optional(
                Type.String({
                  description:
                    'The ID of the external system that this connection is used to connect to',
                }),
              ),
              external_id_label: Type.Optional(
                Type.String({
                  description:
                    'The label of the external system that this connection is used to connect to',
                }),
              ),
              scopes: Type.Optional(
                Type.Array(
                  Type.String({ description: 'The scopes that this connection has access to' }),
                ),
              ),
              is_default: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this connection is the default connection for this integration',
                }),
              ),
              health: Type.Optional(
                Type.Object(
                  {
                    is_healthy: Type.Optional(
                      Type.Boolean({
                        description: 'Whether or not the connection is healthy',
                        readOnly: true,
                      }),
                    ),
                    health_message: Type.Optional(
                      Type.String({
                        description: 'A message describing the health of the connection',
                        readOnly: true,
                      }),
                    ),
                    last_checked_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The timestamp of the last health check',
                        readOnly: true,
                      }),
                    ),
                  },
                  { readOnly: true },
                ),
              ),
              configuration: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
                  },
                ),
              ),
              secrets: Type.Object(
                {},
                {
                  description:
                    "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
                },
              ),
              teams: Type.Optional(
                Type.Array(
                  Type.Object({
                    team_id: Type.Optional(Type.String({ description: 'The ID of the team' })),
                    type: Type.Optional(Type.Literal('team_reference')),
                  }),
                  {
                    description:
                      'The teams whose managers are allowed to use or edit this connection',
                  },
                ),
              ),
              apps: Type.Optional(
                Type.Array(
                  Type.Object({
                    app_id: Type.Optional(Type.String({ description: 'The ID of the app' })),
                    type: Type.Optional(Type.Literal('pd_app_reference')),
                  }),
                  { description: 'The app IDs for this connection' },
                ),
              ),
            },
            { description: 'Update a connection for a Workflow Integration' },
          ),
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
      schema: resolver(toStandardSchemaV1(RecommendedRuleDecisionSchema)),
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
        toStandardSchemaV1(Type.Object({ event_enrichment: EventEnrichmentSchema })),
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
        toStandardSchemaV1(Type.Object({ event_enrichment: EventEnrichmentSchema })),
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
        toStandardSchemaV1(
          Type.Object({
            default: Type.Optional(Type.Union([EventEnrichmentReferenceSchema, Type.Null()])),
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
        toStandardSchemaV1(
          Type.Object({ orchestration_path: EventEnrichmentOrchestrationPathSchema }),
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
        toStandardSchemaV1(
          Type.Object({ associations: Type.Array(EventEnrichmentAssociationSchema) }),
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
        toStandardSchemaV1(
          Type.Object({ associations: Type.Array(EventEnrichmentAssociationSchema) }),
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
        toStandardSchemaV1(
          Type.Object({
            integration_type: Type.Optional(
              Type.Literal('CSV', {
                description:
                  'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
              }),
            ),
            name: Type.String({
              maxLength: 50,
              description: 'Display name of the enrichment schema.',
            }),
            description: Type.Optional(
              Type.String({
                maxLength: 2048,
                description: 'Description of this set of enrichment data.',
              }),
            ),
            fields: Type.Array(
              Type.Object({
                name: Type.String({
                  maxLength: 256,
                  description:
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                }),
                type: Type.Union([Type.Literal('query'), Type.Literal('enriched')], {
                  description:
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                }),
              }),
              {
                minItems: 2,
                maxItems: 25,
                description:
                  'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
              },
            ),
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
        toStandardSchemaV1(
          Type.Object({
            file: Type.String({
              description:
                'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
            }),
          }),
        ),
      ),
    },
    'text/csv': {
      schema: resolver(
        toStandardSchemaV1(
          Type.String({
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
        toStandardSchemaV1(
          Type.Object({
            schema: Type.Object({
              name: Type.Optional(
                Type.String({
                  maxLength: 50,
                  description: 'Display name of the enrichment schema.',
                }),
              ),
              description: Type.Optional(
                Type.String({
                  maxLength: 2048,
                  description: 'Description of this set of enrichment data.',
                }),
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
        toStandardSchemaV1(
          Type.Object({
            file: Type.String({ description: 'The CSV file to upload (max 10 MB).' }),
          }),
        ),
      ),
    },
    'text/csv': {
      schema: resolver(
        toStandardSchemaV1(
          Type.String({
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
        toStandardSchemaV1(
          Type.Object({
            schema_id: Type.String({
              format: 'uuid',
              description: 'The ID of the enrichment schema to query.',
            }),
            query: Type.Array(
              Type.Object({
                field: Type.String({ description: 'The query field name.' }),
                value: Type.String({ description: 'The value to match for this field.' }),
              }),
              {
                minItems: 1,
                maxItems: 3,
                description:
                  'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
              },
            ),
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
        toStandardSchemaV1(
          Type.Object({
            name: Type.String({ maxLength: 100, description: 'The name of the integration.' }),
            description: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'An optional description of the integration.',
              }),
            ),
            cmdb_tables: Type.Array(ServiceNowTableInputSchema, {
              minItems: 1,
              maxItems: 8,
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
      schema: resolver(toStandardSchemaV1(Type.Object({ cmdb_table: ServiceNowTableInputSchema }))),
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
      schema: resolver(toStandardSchemaV1(Type.Object({ cmdb_table: ServiceNowTableInputSchema }))),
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
        toStandardSchemaV1(Type.Object({ credentials: ServiceNowCredentialsInputSchema })),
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
        toStandardSchemaV1(Type.Object({ credentials: ServiceNowCredentialsSchema })),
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
      schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)),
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
        toStandardSchemaV1(
          Type.Object(
            {
              error: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.Integer({ readOnly: true })),
                    message: Type.Optional(
                      Type.String({ description: 'Error message string', readOnly: true }),
                    ),
                    errors: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'Human-readable error details',
                          readOnly: true,
                        }),
                        { readOnly: true },
                      ),
                    ),
                  },
                  { examples: [{ message: 'Not Found', code: 2100 }] },
                ),
              ),
            },
            { description: 'Generic error response from the PagerDuty API' },
          ),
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
        toStandardSchemaV1(
          Type.Object({
            cache_variables: Type.Optional(
              Type.Array(
                Type.Union([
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
        toStandardSchemaV1(
          Type.Object({
            cache_variable: Type.Optional(
              Type.Union([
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              cache_variable_data: Type.String({
                description:
                  'The string value to set on an external data cache variable configured with `data_type: string`.',
                examples: ['Hello World!'],
              }),
              updated_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The date/time the cache variable data was last updated.',
                  readOnly: true,
                }),
              ),
            }),
            Type.Object({
              cache_variable_data: Type.Number({
                description:
                  'The number value to set on an external data cache variable configured with `data_type: number`.',
                examples: [45.678],
              }),
              updated_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The date/time the cache variable data was last updated.',
                  readOnly: true,
                }),
              ),
            }),
            Type.Object({
              cache_variable_data: Type.Boolean({
                description:
                  'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
                examples: [true],
              }),
              updated_at: Type.Optional(
                Type.String({
                  format: 'date-time',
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
        toStandardSchemaV1(
          Type.Object({
            cache_variable: Type.Optional(
              Type.Union([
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
        toStandardSchemaV1(
          Type.Object({
            cache_variable: Type.Optional(
              Type.Union([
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
      schema: resolver(toStandardSchemaV1(OrchestrationRouterSchema)),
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
      schema: resolver(toStandardSchemaV1(ServiceOrchestrationSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            active: Type.Optional(
              Type.Boolean({ description: 'The status of the service orchestration.' }),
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
      schema: resolver(toStandardSchemaV1(OrchestrationUnroutedSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            recommended_rules: Type.Optional(Type.Array(RecommendedRuleSchema)),
            next_cursor: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Cursor to retrieve the next page of results. Null if there are no more results.',
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('ok')) })),
      ),
      examples: { response: { summary: 'Response Example', value: { status: 'ok' } } },
    },
  },
}
export const EventEnrichmentListResponseResponse = {
  description: 'A list of Event Enrichments for the account.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(EventEnrichmentsSchema)),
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
        toStandardSchemaV1(Type.Object({ event_enrichment: Type.Optional(EventEnrichmentSchema) })),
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
        toStandardSchemaV1(Type.Object({ event_enrichment: Type.Optional(EventEnrichmentSchema) })),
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
        toStandardSchemaV1(Type.Object({ event_enrichment: Type.Optional(EventEnrichmentSchema) })),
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
      schema: resolver(toStandardSchemaV1(EventEnrichmentDefaultSchema)),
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
      schema: resolver(toStandardSchemaV1(EventEnrichmentDefaultSchema)),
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
        toStandardSchemaV1(
          Type.Object({
            orchestration_path: Type.Optional(EventEnrichmentOrchestrationPathSchema),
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
        toStandardSchemaV1(
          Type.Object({
            orchestration_path: Type.Optional(EventEnrichmentOrchestrationPathSchema),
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
        toStandardSchemaV1(
          Type.Object({
            associations: Type.Optional(Type.Array(EventEnrichmentAssociationSchema)),
            limit: Type.Optional(Type.Integer()),
            offset: Type.Optional(Type.Integer()),
            more: Type.Optional(Type.Boolean()),
            total: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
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
        toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('created')) })),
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
        toStandardSchemaV1(
          Type.Object({
            associations: Type.Optional(
              Type.Array(
                Type.Object({
                  status: Type.Optional(
                    Type.Integer({
                      description: 'The HTTP status code for this individual association attempt.',
                    }),
                  ),
                  errors: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'Error messages for this association attempt, if any.',
                    }),
                  ),
                  association: Type.Optional(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('service_reference'),
                          Type.Literal('event_orchestration_reference'),
                        ]),
                      ),
                      id: Type.Optional(Type.String()),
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
        toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('ok')) })),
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
        toStandardSchemaV1(Type.Object({ schema: Type.Optional(EnrichmentSchemaSchema) })),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
        toStandardSchemaV1(Type.Object({ schema: Type.Optional(EnrichmentSchemaSchema) })),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Auto generated schema from CSV upload' }),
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
        toStandardSchemaV1(Type.Object({ schema: Type.Optional(EnrichmentSchemaSchema) })),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
        toStandardSchemaV1(
          Type.Object({
            schemas: Type.Optional(
              Type.Array(EnrichmentSchemaSchema, {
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
        toStandardSchemaV1(Type.Object({ schema: Type.Optional(EnrichmentSchemaSchema) })),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Attaches SME and Runbook URLs to incidents' }),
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
        toStandardSchemaV1(Type.Object({ schema: Type.Optional(EnrichmentSchemaSchema) })),
      ),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              toStandardSchemaV1(
                Type.Any({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
        toStandardSchemaV1(
          Type.Object({
            upload_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Unique identifier for the CSV upload operation.',
              }),
            ),
            schema_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'The schema the CSV data is being uploaded to.',
              }),
            ),
            filename: Type.Optional(
              Type.Union([
                Type.String({ description: 'Original filename of the uploaded CSV file.' }),
                Type.Null(),
              ]),
            ),
            size_bytes: Type.Optional(
              Type.Integer({ description: 'Size of the uploaded file in bytes.' }),
            ),
            status: Type.Optional(Type.String({ description: 'Status of the upload operation.' })),
            accepted_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp when the upload was accepted.',
              }),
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
        toStandardSchemaV1(
          Type.Object({
            schema_id: Type.Optional(
              Type.String({ format: 'uuid', description: 'The schema the records belong to.' }),
            ),
            records: Type.Optional(
              Type.Array(EnrichmentRecordSchema, {
                description: 'The page of enrichment records.',
              }),
            ),
            next_cursor: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Cursor for fetching the next page, or `null` if there are no more pages.',
                }),
                Type.Null(),
              ]),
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
        toStandardSchemaV1(Type.Object({ record: Type.Optional(EnrichmentRecordSchema) })),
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
        toStandardSchemaV1(
          Type.Object({
            records: Type.Optional(
              Type.Array(EnrichmentRecordSchema, {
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
        toStandardSchemaV1(
          Type.Object({ integration: Type.Optional(ServiceNowIntegrationSchema) }),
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
        toStandardSchemaV1(
          Type.Object({ integration: Type.Optional(ServiceNowIntegrationSchema) }),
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
        toStandardSchemaV1(
          Type.Object({
            integrations: Type.Optional(
              Type.Array(ServiceNowIntegrationSchema, {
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
        toStandardSchemaV1(Type.Object({ cmdb_table: Type.Optional(ServiceNowTableSchema) })),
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
        toStandardSchemaV1(Type.Object({ cmdb_table: Type.Optional(ServiceNowTableSchema) })),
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
        toStandardSchemaV1(
          Type.Object({
            status: Type.Optional(
              Type.String({ description: 'The outcome of the enable operation.' }),
            ),
            message: Type.Optional(
              Type.String({ description: 'A human-readable message describing the result.' }),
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
        toStandardSchemaV1(
          Type.Object({
            enrichment_data: Type.Optional(
              Type.Array(Type.Record(Type.String(), Type.String()), {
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
        toStandardSchemaV1(
          Type.Object({ credentials: Type.Optional(ServiceNowCredentialsSchema) }),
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
        toStandardSchemaV1(
          Type.Object({ credentials: Type.Optional(ServiceNowCredentialsSchema) }),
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
        toStandardSchemaV1(
          Type.Object({ credentials: Type.Optional(ServiceNowCredentialsSchema) }),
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
