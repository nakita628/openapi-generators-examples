import { t } from 'elysia'

export const ServiceNowFieldMappingSchema = t.Object({
  servicenow_field: t.String({
    description:
      'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  }),
  event_field: t.String({ description: 'The event field that the ServiceNow value is mapped to.' }),
  type: t.Optional(
    t.UnionEnum(['query', 'enriched', 'discriminator'], {
      description:
        "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
      default: undefined,
    }),
  ),
})

export const ServiceNowTableSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
      readOnly: true,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description:
        'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
    }),
  ),
  ci_table_name: t.Optional(
    t.String({
      description:
        'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
    }),
  ),
  query_filter: t.Optional(
    t.Union([
      t.String({
        description:
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
      }),
      t.Null(),
    ]),
  ),
  field_mappings: t.Optional(
    t.Array(ServiceNowFieldMappingSchema, {
      description:
        'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['disabled', 'syncing', 'active', 'error'], {
      description:
        'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
      readOnly: true,
      default: undefined,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the table configuration was created.', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({
      description: 'The date/time the table configuration was last updated.',
      readOnly: true,
    }),
  ),
  deleted_at: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const ServiceNowCredentialsSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
      readOnly: true,
    }),
  ),
  instance_endpoint: t.Optional(
    t.String({
      description:
        'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
    }),
  ),
  user: t.Optional(
    t.String({
      description:
        'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
    }),
  ),
  password: t.Optional(
    t.String({
      description:
        'The ServiceNow password. Only accepted in requests and never returned in responses.',
      writeOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the credentials were created.', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the credentials were last updated.', readOnly: true }),
  ),
  deleted_at: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'The date/time the credentials were deleted, or `null` if they have not been deleted.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const ServiceNowIntegrationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      description:
        'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the integration.' })),
  description: t.Optional(
    t.Union([t.String({ description: 'An optional description of the integration.' }), t.Null()]),
  ),
  cmdb_tables: t.Optional(
    t.Array(ServiceNowTableSchema, {
      description:
        'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
    }),
  ),
  credentials: t.ReadonlyOptional(t.Union([ServiceNowCredentialsSchema, t.Null()])),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the integration was created.', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the integration was last updated.', readOnly: true }),
  ),
})

export const ServiceNowFieldMappingInputSchema = t.Object({
  servicenow_field: t.String({
    description:
      'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
  }),
  event_field: t.String({ description: 'The event field that the ServiceNow value is mapped to.' }),
  type: t.Optional(
    t.Literal('query', {
      description:
        'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
    }),
  ),
})

export const ServiceNowTableInputSchema = t.Object({
  display_name: t.String({
    description:
      'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
  }),
  ci_table_name: t.String({
    description:
      'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
  }),
  query_filter: t.Optional(
    t.Union([
      t.String({
        description:
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
      }),
      t.Null(),
    ]),
  ),
  field_mappings: t.Array(ServiceNowFieldMappingInputSchema, {
    minItems: 2,
    maxItems: 20,
    description:
      'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
  }),
})

export const ServiceNowCredentialsInputSchema = t.Object({
  instance_endpoint: t.String({
    description:
      'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
  }),
  user: t.String({
    description:
      'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
  }),
  password: t.String({
    description:
      'The ServiceNow password. Only accepted in requests and never returned in responses.',
    writeOnly: true,
  }),
})

export const EnrichmentFieldSchema = t.Object({
  name: t.String({
    maxLength: 256,
    description: 'The name of the field. Unique within the schema (case-insensitive).',
  }),
  type: t.UnionEnum(['query', 'enriched', 'discriminator'], {
    description:
      'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
    default: undefined,
  }),
})

export const EnrichmentSchemaSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      format: 'uuid',
      description: 'Unique identifier for the enrichment schema.',
      readOnly: true,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      example: 'enrichment_schema',
      description: 'The type of the resource.',
      readOnly: true,
    }),
  ),
  integration_type: t.ReadonlyOptional(
    t.UnionEnum(['CSV', 'SERVICENOW'], {
      description:
        'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
      readOnly: true,
      default: undefined,
    }),
  ),
  name: t.Optional(
    t.String({ maxLength: 50, description: 'Display name of the enrichment schema.' }),
  ),
  description: t.Optional(
    t.Union([
      t.String({ maxLength: 2048, description: 'Description of this set of enrichment data.' }),
      t.Null(),
    ]),
  ),
  fields: t.Optional(
    t.Array(EnrichmentFieldSchema, {
      minItems: 2,
      maxItems: 25,
      description:
        'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'Timestamp when the schema was created.', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'Timestamp when the schema was last updated.', readOnly: true }),
  ),
  deleted_at: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description: 'Timestamp when the schema was deleted, or `null` if it has not been deleted.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const EnrichmentRecordSchema = t.Object({
  record_id: t.ReadonlyOptional(
    t.String({ description: 'Unique identifier for this enrichment record.', readOnly: true }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      example: 'enrichment_record',
      description: 'The type of the resource.',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'Timestamp when the record was created.', readOnly: true }),
  ),
  enrichment_data: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'The enrichment data for this record, as key-value pairs keyed by field name.',
    }),
  ),
})

export const ReferenceSchema = t.Intersect([t.Unknown(), t.Object({})])

export const ContactMethodReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
          'email_contact_method_reference',
          'phone_contact_method_reference',
          'push_notification_contact_method_reference',
          'sms_contact_method_reference',
          'whatsapp_contact_method_reference',
        ],
        { default: undefined },
      ),
    ),
  }),
])

export const StatusUpdateNotificationRuleSchema = t.Object(
  { contact_method: ContactMethodReferenceSchema },
  {
    example: { contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' } },
    description: 'A rule for contacting the user for Incident Status Updates.',
  },
)

export const AnalyticsModelSchema = t.Object({
  filters: t.Optional(
    t.Object(
      {
        created_at_start: t.Optional(
          t.String({
            example: '2024-01-01T00:00:00+05:00',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
          }),
        ),
        created_at_end: t.Optional(
          t.String({
            example: '2024-02-01T00:00:00Z',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
          }),
        ),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            example: 'high',
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            default: undefined,
          }),
        ),
        major: t.Optional(
          t.Boolean({
            example: true,
            description:
              'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
          }),
        ),
        min_ackowledgements: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
          }),
        ),
        min_timeout_escalations: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
          }),
        ),
        min_manual_escalations: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
          }),
        ),
        team_ids: t.Optional(
          t.Array(t.String(), {
            example: ['P373JQQ', 'PAECHJV', 'P7SYGW6'],
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          }),
        ),
        service_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PSEJLIN', 'PSLWBL8', 'PT4KHLX'],
            description:
              'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
          }),
        ),
        escalation_policy_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PDJXDF3', 'PG4EHNS'],
            description:
              'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
          }),
        ),
        priority_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PC8O0L3', 'PX01HJD', 'P5FK83M'],
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
        priority_names: t.Optional(
          t.Array(t.String(), {
            example: ['P1', 'P2', 'P3'],
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
        pd_advance_used: t.Optional(
          t.Boolean({
            example: true,
            description:
              'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
          }),
        ),
      },
      {
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
      },
    ),
  ),
  time_zone: t.Optional(
    t.String({
      example: 'Etc/UTC',
      description:
        'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    }),
  ),
  order: t.Optional(
    t.UnionEnum(['asc', 'desc'], {
      description:
        'The order in which the results were sorted; asc for ascending, desc for descending.',
      default: undefined,
    }),
  ),
  order_by: t.Optional(
    t.String({
      example: 'created_at',
      description: 'The column that was used for ordering the results.',
    }),
  ),
  aggregate_unit: t.Optional(
    t.Union([
      t.UnionEnum(['day', 'week', 'month'], {
        example: 'day',
        description:
          'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const AnalyticsIncidentMetricsSchema = t.Object(
  {
    mean_assignment_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      }),
    ),
    mean_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_engaged_user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      }),
    ),
    mean_seconds_to_engage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_first_ack: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    mean_seconds_to_mobilize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_resolve: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Mean time from when an incident was triggered until it was resolved.',
      }),
    ),
    mean_user_defined_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    range_start: t.Optional(
      t.String({
        description:
          'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
      }),
    ),
    service_id: t.Optional(
      t.String({
        description:
          'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
      }),
    ),
    service_name: t.Optional(
      t.String({
        description:
          'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
      }),
    ),
    team_id: t.Optional(
      t.String({
        description:
          'ID of the team to which the incident was assigned. Not included when aggregating by all.',
      }),
    ),
    team_name: t.Optional(
      t.String({
        description:
          'Name of the team to which the incident was assigned. Not included when aggregating by all.',
      }),
    ),
    total_business_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_escalation_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      }),
    ),
    total_incident_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of incidents that were created.',
      }),
    ),
    total_incidents_acknowledged: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_auto_resolved: t.Optional(t.Unknown()),
    total_incidents_manual_escalated: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were manually escalated.',
      }),
    ),
    total_incidents_reassigned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were reassigned.',
      }),
    ),
    total_incidents_timeout_escalated: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were escalated due to timeouts.',
      }),
    ),
    total_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unique interruptions.',
      }),
    ),
    total_notifications: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_sleep_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_snoozed_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of seconds incidents were snoozed.',
      }),
    ),
    total_user_defined_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    up_time_pct: t.Optional(
      t.Number({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
      }),
    ),
  },
  { title: 'Analytics Incident Metrics' },
)

export const AnalyticsIncidentMetricsEscalationPolicySchema = t.Object(
  {
    distinct_responder_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Distinct count of responders who engaged in incidents on the escalation policy',
      }),
    ),
    escalation_policy_id: t.Optional(
      t.String({
        description:
          'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      }),
    ),
    escalation_policy_name: t.Optional(
      t.String({
        description:
          'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      }),
    ),
    mean_assignment_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      }),
    ),
    mean_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_engaged_user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      }),
    ),
    mean_seconds_to_engage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_first_ack: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    mean_seconds_to_mobilize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      }),
    ),
    mean_seconds_to_resolve: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Mean time from when an incident was triggered until it was resolved.',
      }),
    ),
    mean_user_defined_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    range_start: t.Optional(
      t.String({
        description:
          'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
      }),
    ),
    team_id: t.Optional(
      t.String({
        description:
          'ID of the team the incident was assigned to. Not included when aggregating by all.',
      }),
    ),
    team_name: t.Optional(
      t.String({
        description:
          'Name of the team the incident was assigned to. Not included when aggregating by all.',
      }),
    ),
    total_business_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_escalation_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      }),
    ),
    total_incident_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of incidents that were created.',
      }),
    ),
    total_incidents_acknowledged: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_auto_resolved: t.Optional(t.Unknown()),
    total_incidents_manual_escalated: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were manually escalated.',
      }),
    ),
    total_incidents_reassigned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were reassigned.',
      }),
    ),
    total_incidents_timeout_escalated: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents that were escalated due to timeouts.',
      }),
    ),
    total_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unique interruptions.',
      }),
    ),
    total_notifications: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_sleep_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_snoozed_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of seconds incidents were snoozed.',
      }),
    ),
    total_user_defined_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      }),
    ),
    up_time_pct: t.Optional(
      t.Number({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
      }),
    ),
  },
  { title: 'Analytics Incident Metrics Escalation Policy' },
)

export const AnalyticsPdAdvanceUsageFilterSchema = t.Object({
  filters: t.Optional(
    t.Object(
      {
        created_at_start: t.Optional(
          t.String({
            example: '2024-01-01T00:00:00+05:00',
            description:
              'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
          }),
        ),
        created_at_end: t.Optional(
          t.String({
            example: '2024-02-01T00:00:00Z',
            description:
              'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
          }),
        ),
        incident_created_at_start: t.Optional(
          t.String({
            example: '2024-01-01T00:00:00+05:00',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
          }),
        ),
        incident_created_at_end: t.Optional(
          t.String({
            example: '2024-02-01T00:00:00Z',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
          }),
        ),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            example: 'high',
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            default: undefined,
          }),
        ),
        major: t.Optional(
          t.Boolean({
            example: true,
            description:
              'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
          }),
        ),
        min_ackowledgements: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
          }),
        ),
        min_timeout_escalations: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
          }),
        ),
        min_manual_escalations: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
          }),
        ),
        team_ids: t.Optional(
          t.Array(t.String(), {
            example: ['P373JQQ', 'PAECHJV', 'P7SYGW6'],
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          }),
        ),
        service_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PSEJLIN', 'PSLWBL8', 'PT4KHLX'],
            description:
              'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
          }),
        ),
        escalation_policy_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PDJXDF3', 'PG4EHNS'],
            description:
              'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
          }),
        ),
        priority_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PC8O0L3', 'PX01HJD', 'P5FK83M'],
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
        priority_names: t.Optional(
          t.Array(t.String(), {
            example: ['P1', 'P2', 'P3'],
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
      },
      {
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
      },
    ),
  ),
  time_zone: t.Optional(
    t.String({
      example: 'Etc/UTC',
      description:
        'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
    }),
  ),
})

export const AnalyticsResponderFilterSchema = t.Object({
  filters: t.Optional(
    t.Object(
      {
        date_range_start: t.Optional(
          t.String({
            example: '2023-10-01T00:00:00+05:00',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
          }),
        ),
        date_range_end: t.Optional(
          t.String({
            example: '2023-10-01T00:00:00Z',
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
          }),
        ),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            example: 'high',
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            default: undefined,
          }),
        ),
        team_ids: t.Optional(
          t.Array(t.String(), {
            example: ['P373JQQ', 'PAECHJV', 'P7SYGW6'],
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
          }),
        ),
        responder_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PDJXDF3', 'PG4EHNS'],
            description:
              'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
          }),
        ),
        priority_ids: t.Optional(
          t.Array(t.String(), {
            example: ['PC8O0L3', 'PX01HJD', 'P5FK83M'],
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
        priority_names: t.Optional(
          t.Array(t.String(), {
            example: ['P1', 'P2', 'P3'],
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
          }),
        ),
      },
      {
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
      },
    ),
  ),
  time_zone: t.Optional(
    t.String({
      example: 'Etc/UTC',
      description: 'The time zone to use for the results and grouping.',
    }),
  ),
  order: t.Optional(
    t.UnionEnum(['asc', 'desc'], {
      description:
        'The order in which the results were sorted; asc for ascending, desc for descending.',
      default: undefined,
    }),
  ),
  order_by: t.Optional(
    t.String({
      example: 'user_id',
      description: 'The column that was used for ordering the results.',
    }),
  ),
})

export const AnalyticsResponderMetricsSchema = t.Object(
  {
    mean_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      }),
    ),
    mean_time_to_acknowledge_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    responder_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the responder (user). Not included when aggregating by all responders.',
      }),
    ),
    responder_name: t.Optional(
      t.String({
        description:
          'Name of the responder (user). Not included when aggregating by all responders.',
      }),
    ),
    team_id: t.Optional(
      t.String({
        description:
          'ID of the team associated with the responder. Not included when aggregating by all responders.',
      }),
    ),
    team_name: t.Optional(
      t.String({
        description:
          'Name of the team associated with the responder. Not included when aggregating by all responders.',
      }),
    ),
    total_business_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_incident_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of incidents that were created.',
      }),
    ),
    total_incidents_acknowledged: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      }),
    ),
    total_incidents_manual_escalated_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
      }),
    ),
    total_incidents_manual_escalated_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents the user was manually escalated to.',
      }),
    ),
    total_incidents_reassigned_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
      }),
    ),
    total_incidents_reassigned_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents the user was reassigned to.',
      }),
    ),
    total_incidents_timeout_escalated_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of the user’s assigned incidents that were escalated due to timeouts.',
      }),
    ),
    total_incidents_timeout_escalated_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total count of incidents the user was escalated to due to timeouts.',
      }),
    ),
    total_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unique interruptions.',
      }),
    ),
    total_notifications: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      }),
    ),
    total_off_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_seconds_on_call: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total seconds the responder was on call.',
      }),
    ),
    total_seconds_on_call_level_1: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total seconds the responder was on call at level 1 of their escalation policy.',
      }),
    ),
    total_seconds_on_call_level_2_plus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
      }),
    ),
    total_sleep_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
  },
  { title: 'Analytics Responder Metrics' },
)

export const AnalyticsRawIncidentSchema = t.Object(
  {
    acknowledged_user_ids: t.Optional(
      t.Array(t.String(), { description: 'The IDs of the users who acknowledged the incident.' }),
    ),
    acknowledged_user_names: t.Optional(
      t.Array(t.String(), { description: 'The names of the users who acknowledged the incident.' }),
    ),
    acknowledgement_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of acknowledgements in the incident.',
      }),
    ),
    active_user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of responders who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    assigned_user_ids: t.Optional(
      t.Array(t.String(), { description: 'The IDs of the users who were assigned the incident.' }),
    ),
    assigned_user_names: t.Optional(
      t.Array(t.String(), {
        description: 'The names of the users who were assigned the incident.',
      }),
    ),
    assignment_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
      }),
    ),
    auto_resolved: t.Optional(
      t.Boolean({
        description:
          'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      }),
    ),
    business_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    created_at: t.Optional(
      t.String({ description: 'Timestamp of when the incident was created.' }),
    ),
    updated_at: t.Optional(
      t.String({
        description:
          'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The incident description' })),
    engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
      }),
    ),
    engaged_user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
      }),
    ),
    escalation_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
      }),
    ),
    escalation_policy_id: t.Optional(
      t.String({ description: 'ID of the escalation policy the incident was assigned to.' }),
    ),
    escalation_policy_name: t.Optional(
      t.String({ description: 'Name of the escalation policy the incident was assigned to.' }),
    ),
    id: t.Optional(t.String({ description: 'Incident ID' })),
    incident_number: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The PagerDuty incident number.' }),
    ),
    incident_type_id: t.Optional(t.String({ description: 'ID of the Incident Type.' })),
    incident_type_name: t.Optional(t.String({ description: 'The name of the Incident Type.' })),
    joined_user_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of the users who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    joined_user_names: t.Optional(
      t.Array(t.String(), {
        description:
          'The names of the users who either acknowledged the incident or accepted a responder request.',
      }),
    ),
    major: t.Optional(
      t.Boolean({
        description:
          'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
      }),
    ),
    manual_escalation_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of manual escalations in the incident.',
      }),
    ),
    off_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    priority_id: t.Optional(
      t.Union([t.String({ description: "ID of the incident's priority level." }), t.Null()]),
    ),
    priority_name: t.Optional(
      t.Union([
        t.String({ description: 'The user-provided short name of the priority.' }),
        t.Null(),
      ]),
    ),
    priority_order: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The numerical value used to sort priorities. Higher values are higher priority.',
        }),
        t.Null(),
      ]),
    ),
    reassignment_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of reassignments in the incident.',
      }),
    ),
    resolved_at: t.Optional(
      t.String({ description: 'Timestamp of when the incident was resolved.' }),
    ),
    resolved_by_user_id: t.Optional(
      t.String({ description: 'ID of the user who resolved the incident.' }),
    ),
    resolved_by_user_name: t.Optional(
      t.String({ description: 'Name of the user who resolved the incident.' }),
    ),
    seconds_to_engage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      }),
    ),
    seconds_to_first_ack: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time between the start of an incident, and the first responder to acknowledge.',
      }),
    ),
    seconds_to_mobilize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
      }),
    ),
    seconds_to_resolve: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time from when an incident was triggered until it was resolved.',
      }),
    ),
    service_id: t.Optional(
      t.String({ description: 'ID of the service that the incident triggered on.' }),
    ),
    service_name: t.Optional(
      t.String({ description: 'Name of the service that the incident triggered on.' }),
    ),
    sleep_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    snoozed_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total seconds the incident has been snoozed for.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
      }),
    ),
    team_id: t.Optional(
      t.Union([
        t.String({ description: 'ID of the team the incident was assigned to.' }),
        t.Null(),
      ]),
    ),
    team_name: t.Optional(
      t.Union([
        t.String({ description: 'Name of the team the incident was assigned to.' }),
        t.Null(),
      ]),
    ),
    timeout_escalation_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of timeout escalations in the incident.',
      }),
    ),
    total_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unique interruptions in the incident.',
      }),
    ),
    total_notifications: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of notifications sent for the incident.',
      }),
    ),
    urgency: t.Optional(t.String({ description: 'Notification level' })),
    user_defined_effort_seconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Analytics Raw Incident' },
)

export const AnalyticsRawIncidentResponsesSchema = t.Object(
  {
    responder_name: t.Optional(
      t.String({ description: 'Name of the user associated with the Incident Response.' }),
    ),
    responder_id: t.Optional(
      t.String({ description: 'ID of the user associated with the Incident Response.' }),
    ),
    response_status: t.Optional(
      t.UnionEnum(['joined', 'pending', 'declined'], {
        description: "Status of the user's interaction with the Incident notification.",
        default: undefined,
      }),
    ),
    responder_type: t.Optional(
      t.UnionEnum(['assigned', 'reassigned', 'escalated', 'added_responder'], {
        description:
          'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
        default: undefined,
      }),
    ),
    requested_at: t.Optional(
      t.String({ description: 'Timestamp of when the user was requested.' }),
    ),
    responded_at: t.Optional(
      t.String({ description: 'Timestamp of when the user responded to the request.' }),
    ),
    time_to_respond_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
      }),
    ),
  },
  { title: 'Analytics Raw Incident Responses' },
)

export const AnalyticsRawResponderIncidentsSchema = t.Object(
  {
    incident_created_at: t.Optional(
      t.String({ description: 'Timestamp of when the incident was created.' }),
    ),
    incident_description: t.Optional(t.String({ description: 'The incident description.' })),
    incident_id: t.Optional(t.String({ description: 'Incident ID' })),
    incident_number: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The PagerDuty incident number.' }),
    ),
    incident_priority_id: t.Optional(
      t.Union([t.String({ description: "ID of the incident's priority level." }), t.Null()]),
    ),
    incident_priority_name: t.Optional(
      t.Union([
        t.String({ description: 'The user-provided short name of the priority.' }),
        t.Null(),
      ]),
    ),
    incident_priority_order: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The numerical value used to sort priorities. Higher values are higher priority.',
        }),
        t.Null(),
      ]),
    ),
    incident_urgency: t.Optional(t.String({ description: 'Notification level' })),
    mean_time_to_acknowledge_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
      }),
    ),
    responder_id: t.Optional(t.String({ description: 'ID of the responder.' })),
    responder_name: t.Optional(t.String({ description: 'Name of the responder.' })),
    service_id: t.Optional(
      t.String({ description: 'ID of the service that the incident triggered on.' }),
    ),
    service_name: t.Optional(
      t.String({ description: 'Name of the service that the incident triggered on.' }),
    ),
    service_team_id: t.Optional(
      t.Union([
        t.String({ description: 'ID of the team that owns the related service.' }),
        t.Null(),
      ]),
    ),
    service_team_name: t.Optional(
      t.Union([
        t.String({ description: 'Name of the team that owns the related service.' }),
        t.Null(),
      ]),
    ),
    total_acknowledgements: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total acknowledgements from the responder on the incident.',
      }),
    ),
    total_business_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      }),
    ),
    total_engaged_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      }),
    ),
    total_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of unique interruptions for the responder during the incident.',
      }),
    ),
    total_manual_escalations_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total times the responder was manually escalated away from the incident.',
      }),
    ),
    total_manual_escalations_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total times the responder was manually escalated to the incident.',
      }),
    ),
    total_off_hour_interruptions: t.Optional(
      t.String({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      }),
    ),
    total_reassignments_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total times the responder was reassigned away from the incident.',
      }),
    ),
    total_reassignments_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total times the responder was reassigned to the incident.',
      }),
    ),
    total_sleep_hour_interruptions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      }),
    ),
    total_timeout_escalations_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total times the responder was escalated away from the incident due to timeout.',
      }),
    ),
    total_timeout_escalations_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total times the responder was escalated to the incident due to timeout.',
      }),
    ),
  },
  { title: 'Analytics Raw Responder Incidents' },
)

export const AnalyticsRawUserSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Obfuscated ID of the user.' })),
    user_name: t.Optional(t.String({ description: 'Name of the user.' })),
    email: t.Optional(t.String({ description: 'Email of the user.' })),
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Account ID the user belongs to.' }),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'User description, if available.' }), t.Null()]),
    ),
    time_zone: t.Optional(
      t.Union([t.String({ description: "User's configured time zone." }), t.Null()]),
    ),
    role: t.Optional(t.String({ description: "User's role in the account." })),
    team_id: t.Optional(
      t.Union([t.String({ description: 'ID of the team the user belongs to, if any.' }), t.Null()]),
    ),
    team_name: t.Optional(
      t.Union([
        t.String({ description: 'Name of the team the user belongs to, if any.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({ description: 'Timestamp indicating when the user was created.' }),
    ),
    last_sign_in_at: t.Optional(
      t.Union([
        t.Date({ description: "Timestamp of the user's last sign-in, if available." }),
        t.Null(),
      ]),
    ),
    default_notification_channel_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of notification channels configured for this user.',
      }),
    ),
    escalation_policies_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of escalation policies this user is part of.',
      }),
    ),
    schedules_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of schedules this user is part of.',
      }),
    ),
    channel_types_configured: t.Optional(
      t.Array(t.String(), {
        description: 'List of notification channel types configured for this user.',
      }),
    ),
    team_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of teams this user belongs to.',
      }),
    ),
    downloaded_mobile_app: t.Optional(
      t.Boolean({ description: 'Whether the user has downloaded the mobile app.' }),
    ),
    notification_methods: t.Optional(
      t.Boolean({ description: 'Whether the user has notification methods configured.' }),
    ),
    on_escalation_policy: t.Optional(
      t.Boolean({ description: 'Whether the user is part of any escalation policy.' }),
    ),
    on_schedule: t.Optional(
      t.Boolean({ description: 'Whether the user is part of any schedule.' }),
    ),
    signed_up: t.Optional(
      t.Boolean({
        description: 'Whether the user has signed up (based on last_sign_in_at not being null).',
      }),
    ),
  },
  { title: 'Analytics Raw User' },
)

export const AnalyticsUserFilterConditionsSchema = t.Object(
  {
    created_at_start: t.Optional(t.Date({ description: 'The start of the date range to search' })),
    created_at_end: t.Optional(t.Date({ description: 'The end of the date range to search' })),
    team_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of team IDs. Only users belonging to these teams will be included in results.',
      }),
    ),
    user_ids: t.Optional(
      t.Array(t.String(), {
        description: 'An array of user IDs. Only these users will be included in results.',
      }),
    ),
    role_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of role IDs. Only users with these roles will be included in results.',
      }),
    ),
  },
  { title: 'Analytics User Filter Conditions' },
)

export const AnalyticsUserFilterSchema = t.Object(
  {
    filters: t.Optional(AnalyticsUserFilterConditionsSchema),
    time_zone: t.Optional(
      t.String({
        example: 'Etc/UTC',
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        default: 'desc',
      }),
    ),
    order_by: t.Optional(
      t.String({
        example: 'user_id',
        description: 'The column that was used for ordering the results.',
        default: 'user_id',
      }),
    ),
    aggregate_unit: t.Optional(
      t.Union([
        t.UnionEnum(['day', 'week', 'month'], {
          example: 'day',
          description:
            'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
        default: 1000,
      }),
    ),
    starting_after: t.Optional(
      t.Union([
        t.String({
          description:
            'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
        }),
        t.Null(),
      ]),
    ),
    ending_before: t.Optional(
      t.Union([
        t.String({
          description:
            'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Analytics User Filter' },
)

export const AnalyticsUserMetricsSchema = t.Object(
  {
    total_downloaded_mobile_app_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of users who have downloaded the mobile app.',
      }),
    ),
    total_downloaded_mobile_app_percentage: t.Optional(
      t.Number({
        format: 'float',
        description: 'The percentage of users who have downloaded the mobile app.',
      }),
    ),
    total_on_escalation_policy_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of users who are on at least one escalation policy.',
      }),
    ),
    total_on_escalation_policy_percentage: t.Optional(
      t.Number({
        format: 'float',
        description: 'The percentage of users who are on at least one escalation policy.',
      }),
    ),
    total_signed_up_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of users who have signed up (completed onboarding).',
      }),
    ),
    total_signed_up_percentage: t.Optional(
      t.Number({ format: 'float', description: 'The percentage of users who have signed up.' }),
    ),
    total_user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of users in the account that match the filters.',
      }),
    ),
    total_with_notification_methods_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of users who have at least one notification method configured.',
      }),
    ),
    total_with_notification_methods_percentage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The percentage of users who have at least one notification method configured.',
      }),
    ),
  },
  { title: 'Analytics User Metrics' },
)

export const UserReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('user_reference')) }),
])

export const NotificationSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.ReadonlyOptional(
    t.UnionEnum(
      ['sms_notification', 'email_notification', 'phone_notification', 'push_notification'],
      { description: 'The type of notification.', readOnly: true, default: undefined },
    ),
  ),
  started_at: t.ReadonlyOptional(
    t.Date({ description: 'The time at which the notification was sent', readOnly: true }),
  ),
  address: t.ReadonlyOptional(
    t.String({
      description:
        'The address where the notification was sent. This will be null for notification type `push_notification`.',
      readOnly: true,
    }),
  ),
  user: t.Optional(UserReferenceSchema),
  conferenceAddress: t.Optional(t.String({ description: 'The address of the conference bridge' })),
  status: t.Optional(t.String()),
  '': t.Optional(t.String()),
})

export const ChannelSchema = t.Union(
  [
    t.Object(
      {
        type: t.Optional(t.String({ description: 'Will be `nagios`' })),
        summary: t.Optional(t.String({ description: 'Same as `host`' })),
        host: t.Optional(t.String({ description: 'Nagios host' })),
        service: t.Optional(
          t.String({ description: 'Nagios service that created the event, if applicable' }),
        ),
        state: t.Optional(t.String({ description: 'State that caused the event' })),
        details: t.Optional(t.Object({}, { description: 'Additional details of the incident' })),
      },
      { title: 'NagiosChannel' },
    ),
    t.Object(
      {
        type: t.Optional(t.String({ description: 'Will be `api`' })),
        summary: t.Optional(t.String({ description: 'Same as `description`' })),
        service_key: t.Optional(t.String({ description: 'API service key' })),
        description: t.Optional(t.String({ description: 'Description of the event' })),
        incident_key: t.Optional(t.String({ description: 'Incident deduping string' })),
        details: t.Optional(t.Object({}, { description: 'Additional details of the incident' })),
      },
      { title: 'APIChannel' },
    ),
    t.Object(
      {
        type: t.Optional(t.String({ description: 'Will be `email`' })),
        summary: t.Optional(t.String({ description: 'Same as `subject`' })),
        to: t.Optional(t.String({ description: 'To address of the email' })),
        from: t.Optional(t.String({ description: 'From address of the email' })),
        subject: t.Optional(t.String({ description: 'Subject of the email' })),
        body: t.Optional(t.String({ description: 'Body of the email' })),
        body_content_type: t.Optional(
          t.String({
            description: 'Content type of the email body. Will be `text/plain` or `text/html`',
          }),
        ),
        raw_url: t.Optional(t.String({ description: 'URL for raw text of email' })),
        html_url: t.Optional(
          t.String({
            description:
              'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
          }),
        ),
      },
      { title: 'EmailChannel' },
    ),
    t.Object(
      {
        type: t.Optional(t.String({ description: 'Will be `web_trigger`' })),
        summary: t.Optional(t.String({ description: 'Same as `subject`' })),
        subject: t.Optional(t.String({ description: 'Subject of the web trigger' })),
        details: t.Optional(t.String({ description: 'Details about the web trigger' })),
      },
      { title: 'WebTriggerChannel' },
    ),
    t.Object(
      {
        type: t.String({ description: 'Will be `website`' }),
        duration: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
          }),
        ),
      },
      { title: 'WebsiteChannel' },
    ),
  ],
  {
    description:
      'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
  },
)

export const AgentReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['user_reference', 'service_reference', 'integration_reference'], {
          default: undefined,
        }),
      ),
    },
    {
      description:
        'The agent (user, service or integration) that created or modified the Incident Log Entry.',
      readOnly: true,
    },
  ),
])

export const ContextSchema = t.Object({
  type: t.UnionEnum(['link', 'image'], {
    description: 'The type of context being attached to the incident.',
    default: undefined,
  }),
  href: t.Optional(t.String({ description: "The link's target url" })),
  src: t.Optional(t.String({ description: "The image's source url" })),
  text: t.Optional(t.String({ description: 'The alternate display for an image' })),
})

export const ServiceReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('service_reference')) }),
])

export const IncidentReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('incident_reference')) }),
])

export const TeamReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('team_reference')) }),
])

export const LogEntrySchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'Time at which the log entry was created.', readOnly: true }),
    ),
    channel: t.Optional(ChannelSchema),
    agent: t.Optional(AgentReferenceSchema),
    note: t.ReadonlyOptional(
      t.String({
        description: 'Optional field containing a note, if one was included with the log entry.',
        readOnly: true,
      }),
    ),
    contexts: t.ReadonlyOptional(
      t.Array(ContextSchema, {
        description: 'Contexts to be included with the trigger such as links to graphs or images.',
        readOnly: true,
      }),
    ),
    service: t.Optional(ServiceReferenceSchema),
    incident: t.Optional(IncidentReferenceSchema),
    teams: t.ReadonlyOptional(
      t.Array(TeamReferenceSchema, {
        description: 'Will consist of references unless included',
        readOnly: true,
      }),
    ),
    event_details: t.ReadonlyOptional(
      t.Object(
        {
          description: t.Optional(t.String({ description: 'Additional details about the event.' })),
        },
        { readOnly: true },
      ),
    ),
    changeset: t.Optional(
      t.Array(t.String(), {
        example: ['Updated serial_number to 123', 'Updated affected_room to ["Queen West"]'],
        description: 'String record of custom field updates',
      }),
    ),
  }),
])

export const FieldValueChangeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('field_value_change_log_entry')) }),
])

export const CustomFieldValueChangeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('custom_field_value_change_log_entry')) }),
])

export const AuditRecordSchema = t.Object(
  {
    id: t.String(),
    self: t.Optional(t.Union([t.String({ description: 'Record URL.' }), t.Null()])),
    execution_time: t.Date({
      description:
        'The date/time the action executed, in ISO8601 format and millisecond precision.',
    }),
    execution_context: t.Optional(
      t.Union([
        t.Object(
          {
            request_id: t.Optional(t.Union([t.String({ description: 'Request Id' }), t.Null()])),
            remote_address: t.Optional(
              t.Union([t.String({ description: 'remote address' }), t.Null()]),
            ),
          },
          { description: 'Action execution context' },
        ),
        t.Null(),
      ]),
    ),
    actors: t.Optional(t.Union([t.Array(ReferenceSchema), t.Null()])),
    method: t.Object(
      {
        description: t.Optional(t.Union([t.String(), t.Null()])),
        truncated_token: t.Optional(
          t.Union([
            t.String({
              example: '3xyz',
              description:
                "Truncated token containing the last 4 chars of the token's actual value.",
            }),
            t.Null(),
          ]),
        ),
        type: t.Unknown(),
      },
      { description: 'The method information' },
    ),
    root_resource: ReferenceSchema,
    action: t.String({ example: 'create' }),
    details: t.Optional(
      t.Union([
        t.Object(
          {
            resource: ReferenceSchema,
            fields: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      name: t.String({
                        example: 'name',
                        description: 'Name of the resource field',
                      }),
                      description: t.Optional(
                        t.Union([
                          t.String({
                            example: 'First and Last name',
                            description: 'Human readable description of the resource field',
                          }),
                          t.Null(),
                        ]),
                      ),
                      value: t.Optional(
                        t.Union([
                          t.String({
                            example: 'Jonathan',
                            description: 'new or updated value of the field',
                          }),
                          t.Null(),
                        ]),
                      ),
                      before_value: t.Optional(
                        t.Union([
                          t.String({
                            example: 'John',
                            description: 'previous or deleted value of the field',
                          }),
                          t.Null(),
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
                t.Null(),
              ]),
            ),
            references: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    name: t.String({
                      example: 'team_members',
                      description: 'Name of the reference field',
                    }),
                    description: t.Optional(
                      t.Union([
                        t.String({
                          example: 'First and Last name',
                          description: 'Human readable description of the references field',
                        }),
                        t.Null(),
                      ]),
                    ),
                    added: t.Optional(t.Union([t.Array(ReferenceSchema), t.Null()])),
                    removed: t.Optional(t.Union([t.Array(ReferenceSchema), t.Null()])),
                  }),
                  { description: 'A set of references that have been affected.' },
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'An Audit Trail record', readOnly: true },
)

export const AuditMetadataSchema = t.Object({
  messages: t.Optional(
    t.Union([t.Array(t.String({ example: 'Message about the result' })), t.Null()]),
  ),
})

export const CursorPaginationSchema = t.Object({
  limit: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
      readOnly: true,
    }),
  ),
  next_cursor: t.Readonly(
    t.Union([
      t.String({
        example: 'dXNlcjaVMzc5V0ZYTlo=',
        description:
          'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const AuditRecordResponseSchemaSchema = t.Intersect([
  t.Object({
    records: t.Array(AuditRecordSchema),
    response_metadata: t.Optional(t.Union([AuditMetadataSchema, t.Null()])),
  }),
  CursorPaginationSchema,
])

export const AutoPauseNotificationsParametersSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether alerts should be automatically suspended when identified as transient',
        default: false,
      }),
    ),
    timeout: t.Optional(
      t.UnionEnum([0, 120, 180, 300, 600, 900], {
        description:
          'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
        default: undefined,
      }),
    ),
    recommended_timeout: t.Optional(
      t.UnionEnum([120, 180, 300, 600, 900], {
        description:
          'The recommended timeout setting for this service based on prior alert patterns.',
        default: undefined,
      }),
    ),
  },
  {
    example: { enabled: true, timeout: 300 },
    title: 'AutoPauseNotificationsParameters',
    description:
      'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
  },
)

export const AutomationActionsRunnerTypeEnumSchema = t.UnionEnum(['sidecar', 'runbook'], {
  example: 'runbook',
  description:
    'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
  default: undefined,
})

export const AutomationActionsRunbookBaseURISchema = t.String({
  maxLength: 255,
  example: 'subdomain',
  description:
    'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
})

export const AutomationActionsRunnerStatusEnumSchema = t.UnionEnum(
  ['Configured', 'NotConfigured'],
  {
    example: 'Configured',
    description:
      'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
    default: undefined,
  },
)

export const AutomationActionsUserPermissionsSchema = t.Object({
  permissions: t.Array(
    t.UnionEnum(['create', 'update', 'delete', 'invoke'], { default: undefined }),
    { example: ['update', 'delete'] },
  ),
})

export const AutomationActionsRunnerSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      runner_type: AutomationActionsRunnerTypeEnumSchema,
      name: t.String({ example: 'us-west-2 prod runner' }),
      description: t.Optional(
        t.String({
          example: 'us-west-2 runner provisioned in the production environment by the SRE team',
        }),
      ),
      last_seen: t.Optional(t.Date()),
      status: AutomationActionsRunnerStatusEnumSchema,
      creation_time: t.Date(),
      runbook_base_uri: t.Optional(AutomationActionsRunbookBaseURISchema),
      teams: t.ReadonlyOptional(
        t.Array(TeamReferenceSchema, {
          description: 'The list of teams associated with the Runner',
          readOnly: true,
        }),
      ),
      privileges: t.Optional(AutomationActionsUserPermissionsSchema),
      associated_actions: t.Optional(
        t.Intersect(
          [
            t.Object({
              actions: t.Array(
                t.Intersect([
                  ReferenceSchema,
                  t.Object({ type: t.Optional(t.Literal('action_reference')) }),
                ]),
              ),
            }),
            t.Object({
              more: t.Boolean({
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
      metadata: t.Optional(t.Object({}, { description: 'Additional metadata' })),
    },
    {
      description:
        'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
    },
  ),
])

export const AutomationActionsRunnerRunbookBodySchema = t.Object(
  {
    name: t.Optional(t.String({ maxLength: 255, example: 'us-west-2 prod runner' })),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        example: 'us-west-2 runner provisioned in the production environment by the SRE team',
      }),
    ),
    runbook_base_uri: t.Optional(AutomationActionsRunbookBaseURISchema),
    runbook_api_key: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
      }),
    ),
  },
  { title: 'RunnerRunbookBody' },
)

export const AutomationActionsRunnerRunbookPostBodySchema = t.Object(
  {
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: t.String({ maxLength: 255, example: 'us-west-2 prod runner' }),
    description: t.String({
      maxLength: 1024,
      example: 'us-west-2 runner provisioned in the production environment by the SRE team',
    }),
    runbook_base_uri: AutomationActionsRunbookBaseURISchema,
    runbook_api_key: t.String({
      maxLength: 64,
      description:
        'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
    }),
    teams: t.Optional(
      t.Array(TeamReferenceSchema, { description: 'The list of teams associated with the Runner' }),
    ),
  },
  { title: 'RunnerRunbookPostBody' },
)

export const AutomationActionsRunnerSidecarBodySchema = t.Object(
  {
    name: t.Optional(t.String({ maxLength: 255, example: 'us-west-2 prod runner' })),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        example: 'us-west-2 runner provisioned in the production environment by the SRE team',
      }),
    ),
  },
  { title: 'RunnerSidecarBody' },
)

export const AutomationActionsRunnerSidecarPostBodySchema = t.Object(
  {
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: t.String({ maxLength: 255, example: 'us-west-2 prod runner' }),
    description: t.String({
      maxLength: 1024,
      example: 'us-west-2 runner provisioned in the production environment by the SRE team',
    }),
    teams: t.Optional(
      t.Array(TeamReferenceSchema, { description: 'The list of teams associated with the Runner' }),
    ),
  },
  { title: 'RunnerSidecarPostBody' },
)

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = t.Object({
  process_automation_job_id: t.String({
    maxLength: 36,
    example: '79c199bba1aff6e519f198457f5ec0fc',
  }),
  process_automation_job_arguments: t.Optional(
    t.String({
      maxLength: 1024,
      example: '-env production',
      description:
        'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
    }),
  ),
  process_automation_node_filter: t.Optional(
    t.String({
      maxLength: 1024,
      example: 'mynode1 !nodename: mynode2',
      description:
        'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
    }),
  ),
})

export const AutomationActionsScriptActionDataReferenceSchema = t.Object({
  script: t.String({
    maxLength: 16777215,
    example: 'print("Hello from a Python script!")',
    description:
      'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
  }),
  invocation_command: t.Optional(
    t.String({
      maxLength: 65535,
      example: '/usr/local/bin/python3',
      description:
        'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
    }),
  ),
})

export const AutomationActionsInvocationSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    action_snapshot: t.Intersect([
      t.Object({ name: t.String({ example: 'Restart apache' }), action_type: t.Unknown() }),
      t.Object({
        action_data_reference: t.Optional(
          t.Union([
            AutomationActionsProcessAutomationJobActionDataReferenceSchema,
            AutomationActionsScriptActionDataReferenceSchema,
          ]),
        ),
      }),
    ]),
    runner_id: t.String(),
    timing: t.Array(
      t.Object({ timestamp: t.Date({ description: 'The date/time' }), state: t.Unknown() }),
      {
        description:
          "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
      },
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 23,
        description: "The duration of the invocation's execution time.",
      }),
    ),
    state: t.Unknown(),
    action_id: t.String(),
    metadata: t.Object({
      agent: t.Union([
        UserReferenceSchema,
        t.Unknown(),
        t.Unknown(),
        t.Object({
          id: t.String({ example: 'PT4KHRS' }),
          type: t.String({ example: 'incident_workflow_reference' }),
        }),
      ]),
      incident: t.Optional(IncidentReferenceSchema),
    }),
  }),
])

export const AutomationActionsActionClassificationEnumSchema = t.Union([
  t.UnionEnum(['diagnostic', 'remediation'], { default: undefined }),
  t.Null(),
])

export const AutomationActionsAbstractActionSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      name: t.String({ example: 'Restart apache' }),
      description: t.Optional(
        t.String({ example: 'Restarts apache on the us-west-2-shopping-cart host' }),
      ),
      action_type: t.Unknown(),
      action_classification: t.Optional(AutomationActionsActionClassificationEnumSchema),
      runner: t.Optional(t.String({ maxLength: 36 })),
      runner_type: t.Optional(AutomationActionsRunnerTypeEnumSchema),
      services: t.Optional(t.Array(ServiceReferenceSchema)),
      privileges: t.Optional(AutomationActionsUserPermissionsSchema),
      metadata: t.Optional(t.Object({})),
      creation_time: t.Date({ description: 'The date/time' }),
      modify_time: t.Date({ description: 'The date/time' }),
      last_run: t.Optional(t.Date({ description: 'The date/time' })),
      last_run_by: t.Optional(
        t.Union([
          UserReferenceSchema,
          t.Object({
            id: t.String({ example: '/5471da24-eecd-42e2-ac38-a32b2d907406/service/P000000' }),
            type: t.String({ example: 'event_orchestration_reference' }),
          }),
          t.Unknown(),
        ]),
      ),
      only_invocable_on_unresolved_incidents: t.Optional(
        t.Boolean({
          example: false,
          description: 'If true, the action can only be invoked against an unresolved incident.',
          default: false,
        }),
      ),
      allow_invocation_manually: t.Optional(
        t.Boolean({
          example: true,
          description: 'If true, the action can only be invoked manually by a user.',
          default: true,
        }),
      ),
      allow_invocation_from_event_orchestration: t.Optional(
        t.Boolean({
          example: true,
          description:
            'If true, the action can only be invoked automatically by an Event Orchestration.',
          default: true,
        }),
      ),
      map_to_all_services: t.Optional(
        t.Boolean({
          example: false,
          description: 'If true, the action will be associated with every service.',
          default: false,
        }),
      ),
    },
    {
      description:
        'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
    },
  ),
])

export const AutomationActionsAbstractActionPostBodySchema = t.Object({
  name: t.String({ maxLength: 255, example: 'Restart apache' }),
  description: t.String({
    maxLength: 1024,
    example: 'Restarts apache on the us-west-2-shopping-cart host',
  }),
  action_classification: t.Optional(AutomationActionsActionClassificationEnumSchema),
  action_type: t.Unknown(),
  runner: t.Optional(t.String({ maxLength: 36, example: '1a6763bd-b1ad-458f-a347-6c8a9bea2d70' })),
  services: t.Optional(t.Array(ServiceReferenceSchema)),
  teams: t.Optional(t.Array(TeamReferenceSchema)),
  only_invocable_on_unresolved_incidents: t.Optional(
    t.Boolean({
      example: false,
      description: 'If true, the action can only be invoked against an unresolved incident.',
      default: false,
    }),
  ),
  allow_invocation_manually: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, the action can only be invoked manually by a user.',
      default: true,
    }),
  ),
  allow_invocation_from_event_orchestration: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If true, the action can only be invoked automatically by an Event Orchestration.',
      default: true,
    }),
  ),
  map_to_all_services: t.Optional(
    t.Boolean({
      example: false,
      description: 'If true, the action will be associated with every service.',
      default: false,
    }),
  ),
})

export const AutomationActionsAbstractActionPutBodySchema = t.Object({
  name: t.Optional(t.String({ maxLength: 255, example: 'Restart apache' })),
  description: t.Optional(
    t.String({ maxLength: 1024, example: 'Restarts apache on the us-west-2-shopping-cart host' }),
  ),
  action_classification: t.Optional(AutomationActionsActionClassificationEnumSchema),
  action_type: t.Optional(t.Unknown()),
  runner: t.Optional(t.String({ maxLength: 36 })),
  only_invocable_on_unresolved_incidents: t.Optional(
    t.Boolean({
      example: false,
      description: 'If true, the action can only be invoked against an unresolved incident.',
      default: false,
    }),
  ),
  allow_invocation_manually: t.Optional(
    t.Boolean({
      example: true,
      description: 'If true, the action can only be invoked manually by a user.',
      default: true,
    }),
  ),
  allow_invocation_from_event_orchestration: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If true, the action can only be invoked automatically by an Event Orchestration.',
      default: true,
    }),
  ),
  map_to_all_services: t.Optional(
    t.Boolean({
      example: false,
      description: 'If true, the action will be associated with every service.',
      default: false,
    }),
  ),
})

export const AutomationActionsProcessAutomationJobActionSchema = t.Intersect([
  AutomationActionsAbstractActionSchema,
  t.Object({
    action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
  }),
])

export const AutomationActionsProcessAutomationJobActionPostBodySchema = t.Intersect([
  AutomationActionsAbstractActionPostBodySchema,
  t.Object({
    action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
  }),
])

export const AutomationActionsProcessAutomationJobActionPutBodySchema = t.Intersect([
  AutomationActionsAbstractActionPutBodySchema,
  t.Object({
    action_data_reference: t.Optional(
      AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    ),
  }),
])

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = t.Intersect([
  AutomationActionsProcessAutomationJobActionSchema,
  t.Object({ teams: t.Optional(t.Array(TeamReferenceSchema)) }),
])

export const AutomationActionsScriptActionSchema = t.Intersect([
  AutomationActionsAbstractActionSchema,
  t.Object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
])

export const AutomationActionsScriptActionPostBodySchema = t.Intersect([
  AutomationActionsAbstractActionPostBodySchema,
  t.Object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
])

export const AutomationActionsScriptActionPutBodySchema = t.Intersect([
  AutomationActionsAbstractActionPutBodySchema,
  t.Object({ action_data_reference: t.Optional(AutomationActionsScriptActionDataReferenceSchema) }),
])

export const AutomationActionsScriptActionWithTeamsSchema = t.Intersect([
  AutomationActionsScriptActionSchema,
  t.Object({ teams: t.Optional(t.Array(TeamReferenceSchema)) }),
])

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = t.Object(
  {
    aggregate: t.Optional(
      t.Literal('all, any', {
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      }),
    ),
    time_window: t.Optional(
      t.Integer({
        minimum: 300,
        maximum: 3600,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
      }),
    ),
    recommended_time_window: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Content and Intelligent Grouping',
    description: 'The configuration for Content Based Intelligent Alert Grouping',
  },
)

export const EventRuleActionsCommonSchema = t.Object(
  {
    annotate: t.Optional(
      t.Union([
        t.Object(
          { value: t.String({ description: 'The content of the note.' }) },
          { description: 'Set a note on the resulting incident.' },
        ),
        t.Null(),
      ]),
    ),
    event_action: t.Optional(
      t.Union([
        t.Object(
          { value: t.UnionEnum(['trigger', 'resolve'], { default: undefined }) },
          { description: 'Set whether the resulting alert status is trigger or resolve.' },
        ),
        t.Null(),
      ]),
    ),
    extractions: t.Optional(
      t.Array(
        t.Union([
          t.Object({
            target: t.String({
              description: 'The PD-CEF field that will be set with the value from the regex.',
            }),
            source: t.String({
              description:
                'The path to the event field where the regex will be applied to extract a value.',
            }),
            regex: t.String({
              description:
                'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
            }),
          }),
          t.Object({
            target: t.String({
              description: 'The PD-CEF field that will be set with the value from the regex.',
            }),
            template: t.String({
              example: 'Error number {{count}} on host {{host}}',
              description:
                'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
            }),
          }),
        ]),
        {
          description:
            'Dynamically extract values to set and modify new and existing PD-CEF fields.',
        },
      ),
    ),
    priority: t.Optional(
      t.Union([
        t.Object(
          { value: t.String({ description: 'The priority ID.' }) },
          {
            description:
              'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
          },
        ),
        t.Null(),
      ]),
    ),
    severity: t.Optional(
      t.Union([
        t.Object(
          { value: t.UnionEnum(['info', 'warning', 'error', 'critical'], { default: undefined }) },
          { description: 'Set the severity of the resulting alert.' },
        ),
        t.Null(),
      ]),
    ),
    suppress: t.Optional(
      t.Object(
        {
          value: t.Boolean(),
          threshold_value: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The number of occurences needed during the window of time to trigger the theshold.',
            }),
          ),
          threshold_time_unit: t.Optional(
            t.UnionEnum(['seconds', 'minutes', 'hours'], {
              description: 'The time unit for the window of time.',
              default: undefined,
            }),
          ),
          threshold_time_amount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The amount of time units for the window of time.',
            }),
          ),
        },
        {
          description:
            'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
        },
      ),
    ),
    suspend: t.Optional(
      t.Union([
        t.Object(
          {
            value: t.Integer({
              maximum: 9007199254740991,
              description: 'The amount of time to suspend the alert in seconds.',
            }),
          },
          {
            description:
              'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
  },
)

export const ServiceEventRuleSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
      }),
    ),
    actions: t.Optional(EventRuleActionsCommonSchema),
  }),
])

export const EventEnrichmentSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ description: 'ID of the Event Enrichment.', readOnly: true })),
  name: t.Optional(t.String({ description: 'The name of the Event Enrichment.' })),
  description: t.Optional(
    t.Union([
      t.String({ description: "A description of this Event Enrichment's purpose." }),
      t.Null(),
    ]),
  ),
  is_default: t.ReadonlyOptional(
    t.Boolean({
      description: 'Indicates whether this Event Enrichment is the account default.',
      readOnly: true,
    }),
  ),
  associated_services: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of Services associated with this Event Enrichment.',
      readOnly: true,
    }),
  ),
  associated_event_orchestrations: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of Event Orchestrations associated with this Event Enrichment.',
      readOnly: true,
    }),
  ),
  team: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the team.' })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object.',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
              description: 'The API show URL at which the object is accessible.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the team that owns this Event Enrichment.' },
      ),
      t.Null(),
    ]),
  ),
  privileges: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          permissions: t.Optional(
            t.Array(t.UnionEnum(['read', 'update', 'delete'], { default: undefined }), {
              description:
                'The list of permissions the current user has for this Event Enrichment.',
            }),
          ),
        },
        {
          description:
            'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the Event Enrichment was created.', readOnly: true }),
  ),
  created_by: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object.',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
              description: 'The API show URL at which the object is accessible.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the user that created the Event Enrichment.', readOnly: true },
      ),
      t.Null(),
    ]),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the Event Enrichment was last updated.', readOnly: true }),
  ),
  updated_by: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object.',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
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
      t.Null(),
    ]),
  ),
  self: t.ReadonlyOptional(
    t.String({
      format: 'url',
      description: 'The API show URL at which the object is accessible.',
      readOnly: true,
    }),
  ),
})

export const EventEnrichmentAssociationSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['service_reference', 'event_orchestration_reference'], {
        description: 'The type of the associated resource.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({ description: 'The ID of the associated Service or Event Orchestration.' }),
    ),
    summary: t.ReadonlyOptional(
      t.String({
        description: 'The name of the associated Service or Event Orchestration.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'The API show URL at which the associated resource is accessible.',
        readOnly: true,
      }),
    ),
  },
  {
    description: 'An association between an Event Enrichment and a Service or Event Orchestration.',
  },
)

export const EventEnrichmentReferenceSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the Event Enrichment.' })),
    type: t.Optional(
      t.Literal('event_enrichment_reference', {
        description: 'A string that determines the schema of the object.',
      }),
    ),
    summary: t.ReadonlyOptional(
      t.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A reference to an Event Enrichment object.' },
)

export const EventEnrichmentDefaultSchema = t.Object(
  {
    default: t.Optional(t.Union([EventEnrichmentReferenceSchema, t.Null()])),
    previous_default: t.Optional(t.Union([EventEnrichmentReferenceSchema, t.Null()])),
  },
  {
    description:
      'The account default Event Enrichment, along with the previous default if one was replaced.',
  },
)

export const EventEnrichmentRuleSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ description: 'The ID of this rule.', readOnly: true })),
  label: t.Optional(t.String({ description: "A description of this rule's purpose." })),
  conditions: t.Optional(
    t.Array(
      t.Object({
        expression: t.Optional(
          t.String({
            example: "event.summary matches part 'my service error'",
            description: 'A PCL condition expression.',
          }),
        ),
      }),
      { description: "Conditions that must be satisfied for this rule's actions to execute." },
    ),
  ),
  actions: t.Optional(
    t.Union(
      [
        t.Object(
          {
            extractions: t.Array(
              t.Object({
                target: t.Optional(
                  t.String({ description: 'The PD-CEF field to set with the extracted value.' }),
                ),
                template: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
                    }),
                    t.Null(),
                  ]),
                ),
                source: t.Optional(
                  t.String({
                    description:
                      'The path to the event field where the regex will be applied. Used for regex-based extraction.',
                  }),
                ),
                regex: t.Optional(
                  t.String({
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
            title: 'Extractions',
            description:
              'Modify the event payload using regex-based extraction or template-based composition.',
          },
        ),
        t.Object(
          {
            enrichments: t.Array(
              t.Object({
                schema_to_search: t.Optional(
                  t.String({ description: 'The ID of the Enrichment Schema to query.' }),
                ),
                search_values: t.Optional(
                  t.Array(
                    t.Object({
                      path: t.Optional(
                        t.String({
                          description:
                            'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                        }),
                      ),
                      template: t.Optional(
                        t.String({
                          description:
                            'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                        }),
                      ),
                      query_field_name: t.Optional(
                        t.String({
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
                target: t.Optional(
                  t.String({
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
            title: 'Enrichments',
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
  disabled: t.Optional(
    t.Boolean({
      description: 'Indicates whether the rule is disabled and would therefore not be evaluated.',
    }),
  ),
})

export const EventEnrichmentOrchestrationPathSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.Literal('event_enrichment', {
        description: 'The type of this orchestration path.',
        readOnly: true,
      }),
    ),
    parent: t.ReadonlyOptional(EventEnrichmentReferenceSchema),
    self: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
    sets: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({ description: 'The ID of this set. The first set must have id `start`.' }),
          ),
          rules: t.Optional(
            t.Array(EventEnrichmentRuleSchema, { description: 'The rules in this set.' }),
          ),
        }),
        { description: 'An array of sets of rules. Must contain a set with id `start`.' },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time the rules were created.', readOnly: true }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(t.String({ readOnly: true })),
            self: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
          },
          { description: 'Reference to the user that created the rules.', readOnly: true },
        ),
        t.Null(),
      ]),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time the rules were last updated.', readOnly: true }),
    ),
    updated_by: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(t.String({ readOnly: true })),
            self: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
          },
          { description: 'Reference to the user that last updated the rules.', readOnly: true },
        ),
        t.Null(),
      ]),
    ),
    version: t.ReadonlyOptional(
      t.String({ description: 'Version of the rules configuration.', readOnly: true }),
    ),
  },
  {
    description:
      'The rules configuration for an Event Enrichment, represented as an orchestration path.',
  },
)

export const EventEnrichmentsSchema = t.Object({
  event_enrichments: t.Optional(
    t.Array(EventEnrichmentSchema, { description: 'The list of Event Enrichments.' }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
    }),
  ),
  offset: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Echoes offset pagination property.' }),
  ),
  more: t.Optional(
    t.Boolean({ description: 'Indicates if there are additional records to return.' }),
  ),
  total: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records matching the given query.',
      }),
      t.Null(),
    ]),
  ),
})

export const EventRuleSchema = t.Intersect([
  t.Object({
    id: t.ReadonlyOptional(t.String({ description: 'ID of the Event Rule.', readOnly: true })),
    self: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'the API show URL at which the object is accessible.',
        readOnly: true,
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
      }),
    ),
    conditions: t.Optional(
      t.Object(
        {
          operator: t.UnionEnum(['and', 'or'], {
            description: 'Operator to combine sub-conditions.',
            default: undefined,
          }),
          subconditions: t.Array(
            t.Object({
              operator: t.UnionEnum(
                [
                  'exists',
                  'nexists',
                  'equals',
                  'nequals',
                  'contains',
                  'ncontains',
                  'matches',
                  'nmatches',
                ],
                { description: 'The type of operator to apply.', default: undefined },
              ),
              parameters: t.Object({
                path: t.String({
                  description:
                    'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
                }),
                value: t.String({ description: 'Value to apply to the operator.' }),
                options: t.Optional(
                  t.Object({}, { description: 'Options to configure the operator.' }),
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
    time_frame: t.Optional(
      t.Object(
        {
          active_between: t.Optional(
            t.Object(
              {
                start_time: t.Integer({
                  maximum: 9007199254740991,
                  description: 'The start time in milliseconds.',
                }),
                end_time: t.Integer({
                  maximum: 9007199254740991,
                  description: 'End time in milliseconds.',
                }),
              },
              { description: 'A fixed window of time during which the rule is active.' },
            ),
          ),
          scheduled_weekly: t.Optional(
            t.Object(
              {
                start_time: t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The amount of milliseconds into the day at which the window starts.',
                }),
                duration: t.Integer({
                  maximum: 9007199254740991,
                  description: 'The duration of the window in milliseconds.',
                }),
                timezone: t.String({ description: 'The timezone.' }),
                weekdays: t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description: 'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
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
    variables: t.Optional(
      t.Array(
        t.Object({
          type: t.Literal('regex', {
            description: 'The type of operation to populate the variable.',
          }),
          name: t.String({ description: 'The name of the variable.' }),
          parameters: t.Object(
            {
              value: t.String({
                description:
                  'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
              }),
              path: t.String({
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
  t.Object({
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
      }),
    ),
    catch_all: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
        readOnly: true,
      }),
    ),
    actions: t.Optional(
      t.Intersect(
        [
          EventRuleActionsCommonSchema,
          t.Object({
            route: t.Optional(
              t.Union([
                t.Object(
                  { value: t.String({ description: "The target service's ID." }) },
                  {
                    description:
                      'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
                  },
                ),
                t.Null(),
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
])

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = t.Object(
  {
    time_window: t.Optional(
      t.Integer({
        minimum: 300,
        maximum: 3600,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
      }),
    ),
    recommended_time_window: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Intelligent Alert Grouping',
    description:
      'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
  },
)

export const RecommendedRuleSchema = t.Object(
  {
    recommendation_id: t.ReadonlyOptional(
      t.String({
        example: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
        description: 'The unique identifier for this recommendation (rule instance hash).',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.Literal('service', {
        description: 'The type of resource this recommendation applies to.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.Literal('available', {
        description: 'The availability status of the recommendation.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        example: "Suppress alerts where event.summary matches 'disk usage'",
        description: 'A human-readable description of what the recommended rule does.',
      }),
    ),
    pcl_expr: t.Optional(
      t.String({
        example: "event.summary matches part 'disk usage'",
        description:
          "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time the recommendation was created.', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time the recommendation was last updated.', readOnly: true }),
    ),
    metrics: t.ReadonlyOptional(
      t.Object(
        {
          num_events_matching_rule: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: "Total number of events that match the rule's condition.",
            }),
          ),
          num_events_with_action: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total number of events that had the recommended action applied.',
            }),
          ),
          num_events_with_action_matching_rule: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Number of events that both match the condition and had the action applied.',
            }),
          ),
          precision_metric: t.Optional(
            t.Number({
              format: 'float',
              minimum: 0,
              maximum: 1,
              description:
                'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
            }),
          ),
          recall: t.Optional(
            t.Number({
              format: 'float',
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
    actions: t.Optional(
      t.Object(
        {
          suppress: t.Optional(
            t.Boolean({ description: 'If true, matching events will be suppressed.' }),
          ),
          severity: t.Optional(
            t.UnionEnum(['critical', 'high', 'warning', 'info', 'low'], {
              description: 'Normalize the severity of matching events to this value.',
              default: undefined,
            }),
          ),
          priority: t.Optional(
            t.String({ description: 'The ID of the priority to assign to matching incidents.' }),
          ),
        },
        {
          description:
            'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
        },
      ),
    ),
    parent: t.ReadonlyOptional(
      t.Object(
        {
          id: t.Optional(
            t.String({ example: 'P1ABC23', description: 'The obfuscated ID of the service.' }),
          ),
          type: t.Optional(
            t.Literal('service_reference', { description: 'The type of the parent resource.' }),
          ),
        },
        { description: 'The service this recommendation applies to.', readOnly: true },
      ),
    ),
  },
  { description: 'An AI-generated recommended rule for a Service Event Orchestration.' },
)

export const RecommendedRuleDecisionSchema = t.Object(
  {
    decision: t.Object({
      feedback: t.UnionEnum(['positive', 'negative'], {
        description:
          'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
        default: undefined,
      }),
    }),
  },
  {
    description: 'A decision to dismiss a recommended rule, including feedback on its usefulness.',
  },
)

export const RulesetSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'ID of the Ruleset.', readOnly: true })),
    self: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'the API show URL at which the object is accessible',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['global', 'default_global'], { readOnly: true, default: undefined }),
    ),
    name: t.Optional(t.String({ description: 'Name of the Ruleset.' })),
    routing_keys: t.ReadonlyOptional(
      t.Array(t.String(), { description: 'Routing keys routed to this Ruleset.', readOnly: true }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The date the Ruleset was created at.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(
      t.Object(
        {
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the user that has created the Ruleset.', readOnly: true },
      ),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ description: 'The date the Ruleset was last updated.', readOnly: true }),
    ),
    updater: t.ReadonlyOptional(
      t.Object(
        {
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
        },
        { description: 'Reference to the user that has updated the Ruleset last.', readOnly: true },
      ),
    ),
    team: t.Optional(
      t.Object(
        {
          id: t.String(),
          type: t.Readonly(
            t.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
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
    example: {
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
  },
)

export const AcknowledgeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    acknowledgement_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
      }),
    ),
    type: t.Optional(t.Literal('acknowledgement_log_entry')),
  }),
])

export const AnnotateLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('annotate_log_entry')) }),
])

export const AssignLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    assignees: t.ReadonlyOptional(
      t.Array(UserReferenceSchema, {
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Literal('assign_log_entry')),
  }),
])

export const DelegateLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    assignees: t.ReadonlyOptional(
      t.Array(UserReferenceSchema, {
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Literal('delegate_log_entry')),
  }),
])

export const EscalateLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    assignees: t.ReadonlyOptional(
      t.Array(UserReferenceSchema, {
        description: 'An array of assigned Users for this log entry',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Literal('escalate_log_entry')),
  }),
])

export const ExhaustEscalationPathLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('exhaust_escalation_path_log_entry')) }),
])

export const LogEntryReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
])

export const NotifyLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'Time at which the log entry was created', readOnly: true }),
    ),
    user: t.Optional(UserReferenceSchema),
    type: t.Optional(t.Literal('notify_log_entry')),
  }),
])

export const ReachAckLimitLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('reach_ack_limit_log_entry')) }),
])

export const ReachTriggerLimitLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('reach_trigger_limit_log_entry')) }),
])

export const RepeatEscalationPathLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('repeat_escalation_path_log_entry')) }),
])

export const ResolveLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('resolve_log_entry')) }),
])

export const IncidentActionSchema = t.Object(
  {
    type: t.UnionEnum(['unacknowledge', 'escalate', 'resolve', 'urgency_change'], {
      default: undefined,
    }),
    at: t.Date(),
    to: t.Optional(
      t.Literal('high', {
        description:
          'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
      }),
    ),
  },
  {
    description:
      'An incident action is a pending change to an incident that will automatically happen at some future time.',
  },
)

export const SnoozeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({
    changed_actions: t.Optional(t.Array(IncidentActionSchema)),
    type: t.Optional(t.Literal('snooze_log_entry')),
  }),
])

export const TriggerLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('trigger_log_entry')) }),
])

export const UnacknowledgeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('unacknowledge_log_entry')) }),
])

export const UrgencyChangeLogEntrySchema = t.Intersect([
  LogEntrySchema,
  t.Object({ type: t.Optional(t.Literal('urgency_change_log_entry')) }),
])

export const AddonReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({
    src: t.Optional(t.String({ format: 'url', description: 'The URL source of the Addon' })),
    name: t.Optional(t.String({ description: 'The user entered name of the Addon.' })),
    type: t.Optional(
      t.UnionEnum(['full_page_addon_reference', 'incident_show_addon_reference'], {
        default: undefined,
      }),
    ),
  }),
])

export const AddonSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.UnionEnum(['full_page_addon', 'incident_show_addon'], {
        description: 'The type of Add-on.',
        default: undefined,
      }),
      name: t.String({ maxLength: 100, description: 'The name of the Add-on.' }),
      src: t.String({
        format: 'url',
        description: 'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
      }),
    },
    {
      example: {
        type: 'full_page_addon',
        name: 'Internal Status Page',
        src: 'https://intranet.example.com/status',
      },
    },
  ),
])

export const BusinessServiceSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the business service.' })),
      description: t.Optional(
        t.String({ description: 'The user-provided description of the business service.' }),
      ),
      point_of_contact: t.Optional(
        t.String({ description: 'The point of contact assigned to this service.' }),
      ),
      team: t.Optional(
        t.Union([
          t.Object(
            {
              id: t.String(),
              type: t.ReadonlyOptional(
                t.String({
                  description: 'A string that determines the schema of the object.',
                  readOnly: true,
                }),
              ),
              self: t.ReadonlyOptional(
                t.String({
                  format: 'url',
                  description: 'The API show URL at which the object is accessible.',
                  readOnly: true,
                }),
              ),
            },
            { title: 'Team', description: 'Reference to the team that owns the business service.' },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      example: {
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
    },
  ),
])

export const BusinessServiceReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('business_service_reference')) }),
])

export const IntegrationReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
])

export const ChangeEventSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      timestamp: t.ReadonlyOptional(
        t.Date({
          description: 'The time at which the emitting tool detected or generated the event.',
          readOnly: true,
        }),
      ),
      type: t.ReadonlyOptional(
        t.Literal('change_event', {
          description: 'The type of object being created.',
          default: 'change_event',
          readOnly: true,
        }),
      ),
      services: t.ReadonlyOptional(
        t.Array(ServiceReferenceSchema, {
          description:
            'An array containing Service objects that this change event is associated with.',
          readOnly: true,
        }),
      ),
      integration: t.Optional(t.Intersect([t.Unknown(), IntegrationReferenceSchema])),
      routing_key: t.ReadonlyOptional(
        t.String({
          title: 'Routing Key',
          description:
            'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
          readOnly: true,
        }),
      ),
      summary: t.Optional(
        t.String({
          description:
            'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
        }),
      ),
      source: t.ReadonlyOptional(
        t.String({
          description: 'The unique name of the location where the Change Event occurred.',
          readOnly: true,
        }),
      ),
      links: t.ReadonlyOptional(
        t.Array(t.Object({ href: t.Optional(t.String()), text: t.Optional(t.String()) }), {
          description: 'List of links to include.',
          readOnly: true,
        }),
      ),
      images: t.ReadonlyOptional(
        t.Array(
          t.Object({
            src: t.Optional(t.String()),
            href: t.Optional(t.String()),
            alt: t.Optional(t.String()),
          }),
          { readOnly: true },
        ),
      ),
      custom_details: t.Optional(
        t.Object(
          {},
          { title: 'Custom Details', description: 'Additional details about the change event.' },
        ),
      ),
    },
    {
      example: {
        summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
        timestamp: '2020-07-17T08:42:58Z',
        type: 'change_event',
        source: 'acme-build-pipeline-tool-default-i-9999',
        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
        custom_details: { build_state: 'passed', build_number: '2', run_time: '1236s' },
        links: [{ href: 'https://acme.pagerduty.dev/build/2', text: 'View more details in Acme!' }],
      },
    },
  ),
])

export const TagSchema = t.Intersect([
  t.Object({
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    summary: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'url',
          description: 'the API show URL at which the object is accessible',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    html_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'url',
          description: 'a URL at which the entity is uniquely displayed in the Web app',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Object(
    {
      type: t.Literal('tag', { description: 'The type of object being created.', default: 'tag' }),
      label: t.String({ maxLength: 191, description: 'The label of the tag.' }),
    },
    { example: { type: 'tag', label: 'Batman' } },
  ),
])

export const TagReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('tag_reference')) }),
])

export const EntityReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({
    type: t.Optional(
      t.UnionEnum(['user_reference', 'team_reference', 'escalation_policy_reference'], {
        default: undefined,
      }),
    ),
  }),
])

export const IncidentAddonSchema = t.Intersect(
  [
    AddonSchema,
    t.Object({
      services: t.Optional(
        t.Array(ServiceReferenceSchema, {
          description:
            'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const IncidentUrgencyTypeSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['constant', 'use_support_hours'], {
      description:
        "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
      default: 'constant',
    }),
  ),
  urgency: t.Optional(
    t.UnionEnum(['low', 'high', 'severity_based'], {
      description: "The incidents' urgency, if type is constant.",
      default: 'high',
    }),
  ),
})

export const IncidentUrgencyRuleSchema = t.Intersect([
  IncidentUrgencyTypeSchema,
  t.Object({
    during_support_hours: t.Optional(IncidentUrgencyTypeSchema),
    outside_support_hours: t.Optional(IncidentUrgencyTypeSchema),
  }),
])

export const LicenseWithCountsSchema = t.Intersect([
  t.Object({
    id: t.String({ description: 'Uniquely identifies the resource' }),
    description: t.String({
      description:
        'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
    }),
    name: t.String({ description: 'Name of the License.\n' }),
    valid_roles: t.Array(t.String(), {
      description: 'The roles a User with this License can have',
    }),
    role_group: t.Optional(
      t.UnionEnum(['FullUser', 'Stakeholder'], {
        example: 'FullUser',
        description: 'Indicates whether this License is assignable to full or stakeholder Users',
        default: undefined,
      }),
    ),
    type: t.Optional(t.String({ description: 'Type of object' })),
    self: t.Optional(t.String({ description: 'API URL to access the License' })),
    html_url: t.Optional(t.String({ description: 'HTML URL to access the License' })),
    summary: t.Optional(t.String({ description: 'Summary of the License' })),
  }),
  t.Object({
    current_value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many of these Licenses are currently allocated to Users',
      }),
    ),
    allocations_available: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const LicenseReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('license_reference')) }),
])

export const SupportHoursSchema = t.Object({
  type: t.Optional(
    t.Literal('fixed_time_per_day', {
      description: 'The type of support hours',
      default: 'fixed_time_per_day',
    }),
  ),
  time_zone: t.Optional(t.String({ description: 'The time zone for the support hours' })),
  days_of_week: t.ReadonlyOptional(
    t.Array(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The days of the week (1 through 7, for Monday through Sunday)',
        readOnly: true,
      }),
      { readOnly: true },
    ),
  ),
  start_time: t.Optional(
    t.String({
      format: 'time',
      description: "The support hours' starting time of day (date portion is ignored)",
    }),
  ),
  end_time: t.Optional(
    t.String({
      format: 'time',
      description: "The support hours' ending time of day (date portion is ignored)",
    }),
  ),
})

export const IncidentNoteSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    user: t.Optional(
      t.Intersect([
        ReferenceSchema,
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(['user_reference', 'bot_user_reference'], { default: undefined }),
            ),
          },
          {
            description:
              'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
          },
        ),
      ]),
    ),
    channel: t.ReadonlyOptional(
      t.Object(
        {
          summary: t.Readonly(
            t.String({
              description: 'A string describing the source of the Note.',
              readOnly: true,
            }),
          ),
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          type: t.ReadonlyOptional(
            t.String({
              description: 'A string that determines the schema of the object',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.String({
              format: 'url',
              description: 'The API show URL at which the object is accessible',
              readOnly: true,
            }),
          ),
          html_url: t.ReadonlyOptional(
            t.String({
              format: 'url',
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
    content: t.String({ description: 'The note content' }),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The time at which the note was submitted', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ description: 'The time at which the note was last updated', readOnly: true }),
    ),
  },
  { example: { content: 'Firefighters are on the scene.' } },
)

export const OAuthDelegationSchema = t.Object({
  id: t.String({
    example: 'e53326c6-a713-409c-8f7e-ps1xczid',
    description: 'The unique identifier for the delegation',
  }),
  status: t.UnionEnum(['issued', 'revoked'], {
    example: 'issued',
    description: 'The current status of the delegation',
    default: undefined,
  }),
  client_id: t.String({ example: 'PagerDutyLogin', description: 'The OAuth client ID' }),
  delegation_type: t.UnionEnum(['web', 'mobile', 'integration'], {
    example: 'web',
    description: 'The type of delegation',
    default: undefined,
  }),
  scope: t.String({ example: 'openid', description: 'The OAuth scopes granted' }),
  created_at: t.Date({
    example: '2025-10-30T15:45:02Z',
    description: 'When the delegation was created (ISO 8601 format)',
  }),
  expires_at: t.Date({
    example: '2025-12-29T15:45:02Z',
    description: 'When the delegation expires (ISO 8601 format)',
  }),
  self: t.String({
    format: 'uri',
    example:
      'https://api.pagerduty.com/users/PBGVC7B/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
    description: 'URL to retrieve this delegation in detail',
  }),
})

export const UserOAuthDelegationsSchema = t.Object({
  oauth_delegations: t.Array(OAuthDelegationSchema, {
    description: 'Array of OAuth delegation objects',
  }),
  limit: t.Integer({
    maximum: 9007199254740991,
    example: 25,
    description: 'Number of results per page',
  }),
  more: t.Boolean({ example: true, description: 'Whether there are more results available' }),
  next_cursor: t.Optional(
    t.String({
      example:
        'eyJsYXN0RXZhbHVhdGVkS2V5Ijp7ImlkIjoiNzg5MWRkNzktZWIwZi00ZjIzLWE4YzQtcGdmeG0wOSJ9fQ==',
      description: 'Cursor for retrieving the next page (only present when more is true)',
    }),
  ),
})

export const ScheduledActionSchema = t.Object({
  type: t.Literal('urgency_change', {
    description: 'The type of schedule action. Must be set to urgency_change.',
  }),
  at: t.Object(
    {
      type: t.Literal('named_time', { description: 'Must be set to named_time.' }),
      name: t.UnionEnum(['support_hours_start', 'support_hours_end'], {
        description: 'Designates either the start or the end of support hours.',
        default: undefined,
      }),
    },
    { description: 'Represents when scheduled action will occur.' },
  ),
  to_urgency: t.Literal('high', { description: 'Urgency level. Must be set to high.' }),
})

export const NotificationRuleReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('assignment_notification_rule_reference')) }),
])

export const NotificationRuleSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('assignment_notification_rule', {
        description: 'The type of object being created.',
        default: 'assignment_notification_rule',
      }),
      start_delay_in_minutes: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The delay before firing the rule, in minutes.',
      }),
      contact_method: ContactMethodReferenceSchema,
      urgency: t.UnionEnum(['high', 'low'], {
        description:
          'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
        default: undefined,
      }),
    },
    {
      example: {
        type: 'assignment_notification_rule',
        start_delay_in_minutes: 0,
        contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
        urgency: 'high',
      },
      description: 'A rule for contacting the user.',
    },
  ),
])

export const ContactMethodSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.UnionEnum(
        [
          'email_contact_method',
          'phone_contact_method',
          'push_notification_contact_method',
          'sms_contact_method',
          'whatsapp_contact_method',
        ],
        { description: 'The type of contact method being created.', default: undefined },
      ),
      label: t.String({ description: 'The label (e.g., "Work", "Mobile", etc.).' }),
      address: t.String({
        description:
          'The "address" to deliver to: email, phone number, etc., depending on the type.',
      }),
    },
    { description: 'The method to contact a user.' },
  ),
])

export const EmailContactMethodSchema = t.Intersect(
  [
    ContactMethodSchema,
    t.Object(
      {
        type: t.Optional(t.Literal('email_contact_method')),
        send_short_email: t.Optional(
          t.Boolean({
            description:
              'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
            default: false,
          }),
        ),
        enabled: t.ReadonlyOptional(
          t.Boolean({
            description: 'If true, this email address is capable of receiving email notifications.',
            readOnly: true,
          }),
        ),
      },
      {
        example: {
          type: 'email_contact_method',
          label: 'work',
          address: 'grady.haylie.126@hickle.net',
          send_short_email: false,
          enabled: true,
        },
      },
    ),
  ],
  { description: 'The Email Contact Method of the User.' },
)

export const PhoneContactMethodSchema = t.Intersect(
  [
    ContactMethodSchema,
    t.Object(
      {
        type: t.Optional(
          t.UnionEnum(['phone_contact_method', 'sms_contact_method'], { default: undefined }),
        ),
        country_code: t.Integer({
          minimum: 1,
          maximum: 1999,
          description: 'The 1-to-3 digit country calling code.',
        }),
        enabled: t.ReadonlyOptional(
          t.Boolean({
            description: 'If true, this phone is capable of receiving notifications.',
            readOnly: true,
          }),
        ),
        blacklisted: t.ReadonlyOptional(
          t.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        example: {
          type: 'phone_contact_method',
          label: 'work',
          country_code: 123,
          address: '1234567',
        },
      },
    ),
  ],
  { description: 'The Phone Contact Method of the User, used for Voice or SMS.' },
)

export const WhatsAppContactMethodSchema = t.Intersect(
  [
    ContactMethodSchema,
    t.Object(
      {
        type: t.Optional(t.Literal('whatsapp_contact_method')),
        country_code: t.Integer({
          minimum: 1,
          maximum: 1999,
          description: 'The 1-to-3 digit country calling code.',
        }),
        enabled: t.ReadonlyOptional(
          t.Boolean({
            description: 'If true, this phone is capable of receiving WhatsApp messages.',
            readOnly: true,
          }),
        ),
        blacklisted: t.ReadonlyOptional(
          t.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        example: {
          type: 'whatsapp_contact_method',
          label: 'work',
          country_code: 1,
          address: '5555555555',
        },
      },
    ),
  ],
  {
    description:
      'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
  },
)

export const PushContactMethodSoundSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['alert_high_urgency', 'alert_low_urgency'], {
      description: 'The type of sound.',
      default: undefined,
    }),
  ),
  file: t.Optional(t.String({ description: 'The sound file name.' })),
})

export const PushContactMethodSchema = t.Intersect(
  [
    ContactMethodSchema,
    t.Object(
      {
        type: t.Optional(t.Literal('push_notification_contact_method')),
        device_type: t.Readonly(
          t.UnionEnum(['android', 'ios'], {
            description: 'The type of device.',
            readOnly: true,
            default: undefined,
          }),
        ),
        sounds: t.Optional(t.Array(PushContactMethodSoundSchema)),
        created_at: t.Optional(
          t.Date({ description: 'Time at which the contact method was created.' }),
        ),
        blacklisted: t.ReadonlyOptional(
          t.Boolean({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          }),
        ),
      },
      {
        example: {
          type: 'push_notification_contact_method',
          label: 'work',
          device_type: 'android',
          address: '12341234',
        },
      },
    ),
  ],
  { description: 'The Push Contact Method of the User.' },
)

export const UserRoleSchema = t.Object(
  {
    role: t.Optional(
      t.UnionEnum(['observer', 'responder', 'manager'], {
        example: 'observer',
        description: 'The role of the user for a set of resources.',
        default: undefined,
      }),
    ),
    resources: t.Optional(t.Array(ReferenceSchema)),
  },
  {
    example: {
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
  },
)

export const UserSessionSchema = t.Object(
  {
    id: t.Readonly(t.String({ readOnly: true })),
    user_id: t.Readonly(t.String({ readOnly: true })),
    created_at: t.Readonly(
      t.Date({ description: 'The date/time the user session was first created.', readOnly: true }),
    ),
    type: t.Readonly(
      t.UnionEnum(['browser', 'oauth'], {
        description: 'The type of the session',
        readOnly: true,
        default: undefined,
      }),
    ),
    summary: t.Readonly(t.String({ description: 'The summary of the session', readOnly: true })),
  },
  {
    example: {
      id: 'PXPGF42',
      user_id: 'PXPGF42',
      created_at: '2018-10-06T21:30:42Z',
      summary:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.131 Safari/537.36',
      type: 'browser',
    },
  },
)

export const UserSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      name: t.String({ maxLength: 100, description: 'The name of the user.' }),
      type: t.Literal('user', {
        description: 'The type of object being created.',
        default: 'user',
      }),
      email: t.String({
        format: 'email',
        minLength: 6,
        maxLength: 100,
        description: "The user's email address.",
      }),
      time_zone: t.Optional(
        t.String({
          description:
            "The preferred time zone name. If null, the account's time zone will be used.",
        }),
      ),
      color: t.Optional(t.String({ description: 'The schedule color.' })),
      role: t.Optional(
        t.UnionEnum(
          [
            'admin',
            'limited_user',
            'observer',
            'owner',
            'read_only_user',
            'restricted_access',
            'read_only_limited_user',
            'user',
          ],
          {
            description:
              'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
            default: undefined,
          },
        ),
      ),
      avatar_url: t.ReadonlyOptional(
        t.String({ format: 'url', description: "The URL of the user's avatar.", readOnly: true }),
      ),
      description: t.Optional(t.Union([t.String({ description: "The user's bio." }), t.Null()])),
      invitation_sent: t.ReadonlyOptional(
        t.Boolean({
          description: 'If true, the user has an outstanding invitation.',
          readOnly: true,
        }),
      ),
      job_title: t.Optional(t.String({ maxLength: 100, description: "The user's title." })),
      created_via_sso: t.ReadonlyOptional(
        t.Boolean({
          description: 'If true, the user was created via Single Sign-On (SSO).',
          readOnly: true,
        }),
      ),
      teams: t.ReadonlyOptional(
        t.Array(TeamReferenceSchema, {
          description:
            'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
          readOnly: true,
        }),
      ),
      contact_methods: t.ReadonlyOptional(
        t.Array(ContactMethodReferenceSchema, {
          description: 'The list of contact methods for the user.',
          readOnly: true,
        }),
      ),
      notification_rules: t.ReadonlyOptional(
        t.Array(NotificationRuleReferenceSchema, {
          description: 'The list of notification rules for the user.',
          readOnly: true,
        }),
      ),
      http_cal_url: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          description:
            "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
          readOnly: true,
        }),
      ),
      web_cal_url: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          description:
            "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
          readOnly: true,
        }),
      ),
    },
    {
      example: {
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
    },
  ),
])

export const TeamSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('team', {
        description: 'The type of object being created.',
        default: 'team',
      }),
      name: t.String({ maxLength: 100, description: 'The name of the team.' }),
      description: t.Optional(
        t.String({ maxLength: 1024, description: 'The description of the team.' }),
      ),
      default_role: t.Optional(
        t.UnionEnum(['manager', 'none'], {
          description:
            'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
          default: 'manager',
        }),
      ),
    },
    { example: { type: 'team', name: 'Engineering', description: 'The engineering team' } },
  ),
])

export const ImpactSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    type: t.Optional(
      t.Literal('business_service', { description: 'The kind of object that has been impacted' }),
    ),
    status: t.Optional(
      t.UnionEnum(['impacted', 'not_impacted'], {
        description: 'The current impact status of the object',
        default: undefined,
      }),
    ),
    additional_fields: t.Optional(
      t.Object({
        highest_impacting_priority: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.ReadonlyOptional(t.String({ readOnly: true })),
                order: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
              },
              {
                description:
                  'Priority information for the highest priority level that is affecting the impacted object.',
              },
            ),
            t.Null(),
          ]),
        ),
      }),
    ),
  },
  { title: 'Impact' },
)

export const ImpactorSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    type: t.Optional(
      t.Literal('incident', { description: 'The kind of object that is impacting' }),
    ),
  },
  { title: 'Impactor' },
)

export const IncidentReviewSectionSchema = t.Object(
  {
    title: t.ReadonlyOptional(
      t.String({ example: 'Summary', description: 'The title of the section.', readOnly: true }),
    ),
    content: t.Optional(
      t.Union([
        t.String({
          example: '{"type":"doc","content":[]}',
          description:
            "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
        }),
        t.Null(),
      ]),
    ),
    priority: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'The display order of the section within the Post-Incident Review. Lower values sort first.',
        readOnly: true,
      }),
    ),
    required: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-09-01T20:00:00Z',
          description:
            'The time the section was marked completed, or `null` if it has not been completed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
  },
)

export const IncidentReviewSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The unique identifier of the Post-Incident Review.',
        readOnly: true,
      }),
    ),
    incident_id: t.ReadonlyOptional(
      t.String({
        example: 'P1234ABC',
        description: 'The ID of the Incident this Post-Incident Review describes.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Database outage review',
        description: 'The title of the Post-Incident Review.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['started', 'in_review', 'completed'], {
        example: 'started',
        description:
          'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
        default: undefined,
      }),
    ),
    sections: t.ReadonlyOptional(
      t.Array(IncidentReviewSectionSchema, {
        description: 'The sections of the Post-Incident Review, ordered by `priority`.',
        readOnly: true,
      }),
    ),
    generation_status: t.ReadonlyOptional(
      t.UnionEnum(['idle', 'generating'], {
        example: 'idle',
        description:
          'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
        readOnly: true,
        default: undefined,
      }),
    ),
    ai_generated: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'Whether this Post-Incident Review has been through the AI draft flow.',
        readOnly: true,
      }),
    ),
    template_id: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
          description:
            'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    has_events: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'Whether the Post-Incident Review has at least one event on its timeline.',
        readOnly: true,
      }),
    ),
    action_item_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The total number of action items on this Post-Incident Review.',
        readOnly: true,
      }),
    ),
    completed_action_item_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of completed action items on this Post-Incident Review.',
        readOnly: true,
      }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'PUSER123',
          description:
            'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T20:00:00Z',
        description: 'The time the Post-Incident Review was created.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T21:02:00Z',
        description: 'The time the Post-Incident Review was last modified.',
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-09-02T14:30:00Z',
          description:
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
  },
)

export const IncidentReviewListItemSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The unique identifier of the Post-Incident Review.',
        readOnly: true,
      }),
    ),
    incident_id: t.ReadonlyOptional(
      t.String({
        example: 'P1234ABC',
        description: 'The ID of the Incident this Post-Incident Review describes.',
        readOnly: true,
      }),
    ),
    title: t.ReadonlyOptional(
      t.String({
        example: 'Database outage review',
        description: 'The title of the Post-Incident Review.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['started', 'in_review', 'completed'], {
        example: 'started',
        description: 'The status of the Post-Incident Review.',
        readOnly: true,
        default: undefined,
      }),
    ),
    action_item_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The total number of action items on this Post-Incident Review.',
        readOnly: true,
      }),
    ),
    completed_action_item_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of completed action items on this Post-Incident Review.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T20:00:00Z',
        description: 'The time the Post-Incident Review was created.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T21:02:00Z',
        description: 'The time the Post-Incident Review was last modified.',
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-09-02T14:30:00Z',
          description:
            'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
  },
)

export const IncidentReviewActionItemSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The unique identifier of the action item.',
        readOnly: true,
      }),
    ),
    incident_id: t.ReadonlyOptional(
      t.String({
        example: 'P1234ABC',
        description:
          'The ID of the Incident whose Post-Incident Review this action item belongs to.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Update runbook', description: 'The name of the action item.' }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Add failover steps to the runbook',
          description: 'A long-form description of the action item.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.String({
        example: 'incomplete',
        description: 'The status of the action item on the Post-Incident Review.',
      }),
    ),
    priority: t.Optional(
      t.Union([
        t.String({ example: 'high', description: 'The priority of the action item.' }),
        t.Null(),
      ]),
    ),
    assignee: t.Optional(
      t.Union([
        t.String({
          example: 'PABC123',
          description:
            'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
        }),
        t.Null(),
      ]),
    ),
    due_at: t.Optional(
      t.Union([
        t.Date({
          example: '2026-09-15T17:00:00Z',
          description: 'The time the action item is due, or `null` if no due date is set.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.String({
          example: 'Jira',
          description:
            'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
        }),
        t.Null(),
      ]),
    ),
    external_url: t.Optional(
      t.String({
        example: 'https://example.atlassian.net/browse/PROJ-123',
        description:
          'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
      }),
    ),
    ai_generated: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'Whether this action item was generated by AI.',
        readOnly: true,
      }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'PUSER123',
          description:
            'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T20:00:00Z',
        description: 'The time the action item was created.',
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-09-02T14:30:00Z',
          description:
            'The time the action item was completed, or `null` if it has not been completed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
  },
)

export const IncidentReviewMarkerEventSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The unique identifier of the event.',
        readOnly: true,
      }),
    ),
    body: t.Optional(
      t.String({
        example: 'Customer confirmed impact started at 10:42 UTC',
        description: 'The content of the note.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T20:00:00Z',
        description: 'The time the event was created.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
  },
)

export const IncidentReviewMarkerSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The unique identifier of the marker.',
        readOnly: true,
      }),
    ),
    incident_review_id: t.ReadonlyOptional(
      t.String({
        example: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
        description: 'The ID of the Post-Incident Review this marker was added to.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'Key Moment',
        description:
          'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Customer-reported timeline update',
        description: 'The title of the marker.',
      }),
    ),
    events: t.ReadonlyOptional(
      t.Array(IncidentReviewMarkerEventSchema, {
        description: 'The note events attached to this marker.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2026-09-01T20:00:00Z',
        description: 'The time the marker was created.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
  },
)

export const IncidentTypeSchema = t.Object({
  enabled: t.Optional(t.Boolean({ description: 'State of this Incident Type object.' })),
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.Optional(t.String({ description: 'The name of the Incident Type.' })),
  parent: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String()),
        type: t.Optional(t.String({ example: 'incident_type_reference' })),
      },
      {
        description:
          'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
      },
    ),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      readOnly: true,
    }),
  ),
  description: t.Optional(
    t.String({ description: 'A succinct description of the Incident Type.', readOnly: false }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({
      example: '2019-12-01T20:00:00Z',
      description: 'The time the Incident Type was created.',
      readOnly: true,
    }),
  ),
  updated_at: t.Optional(
    t.Date({
      example: '2019-12-01T21:02:00Z',
      description: 'The time the Incident Type was last modified.',
    }),
  ),
  display_name: t.Optional(
    t.String({
      description:
        'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
      readOnly: false,
    }),
  ),
})

export const CustomFieldsEditableFieldOptionSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        data_type: t.Literal('string', {
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
        value: t.String({ maxLength: 100 }),
      }),
    ),
    id: t.Readonly(t.String({ description: 'The ID of the resource.', readOnly: true })),
    type: t.Readonly(t.Literal('field_option', { readOnly: true })),
    updated_at: t.Readonly(
      t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
    ),
    created_at: t.Readonly(
      t.Date({ description: 'The date/time the object was created at.', readOnly: true }),
    ),
  },
  { description: '' },
)

export const IncidentTypeCustomFieldsSchema = t.Object({
  enabled: t.Readonly(
    t.Boolean({ description: 'Whether the custom field is enabled.', readOnly: true }),
  ),
  id: t.Readonly(t.String({ description: 'The ID of the resource.', readOnly: true })),
  name: t.Unknown(),
  type: t.Readonly(t.Literal('field', { readOnly: true })),
  self: t.Readonly(
    t.Union([
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.Unknown()),
  field_type: t.Unknown(),
  data_type: t.Unknown(),
  updated_at: t.Readonly(
    t.Date({ description: 'The date/time the custom field was last updated.', readOnly: true }),
  ),
  created_at: t.Readonly(
    t.Date({ description: 'The date/time the custom field was created at.', readOnly: true }),
  ),
  display_name: t.Unknown(),
  default_value: t.Optional(
    t.Union([
      t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
      t.Null(),
    ]),
  ),
  incident_type: t.Readonly(
    t.String({
      description: 'The id of the incident type the custom field is associated with.',
      readOnly: true,
    }),
  ),
  summary: t.Readonly(
    t.Union([
      t.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  field_options: t.Array(CustomFieldsEditableFieldOptionSchema, {
    description: 'The options for the custom field.',
  }),
})

export const IncidentTypeCustomFieldWithOptionsSchema = t.Object({
  enabled: t.Readonly(
    t.Boolean({ description: 'Whether the custom field is enabled.', readOnly: true }),
  ),
  id: t.Readonly(t.String({ description: 'The ID of the resource.', readOnly: true })),
  name: t.Unknown(),
  type: t.Readonly(t.Literal('field', { readOnly: true })),
  self: t.Readonly(
    t.Union([
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.Unknown()),
  field_type: t.Unknown(),
  data_type: t.Unknown(),
  updated_at: t.Readonly(
    t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
  ),
  created_at: t.Readonly(
    t.Date({ description: 'The date/time the object was created at.', readOnly: true }),
  ),
  display_name: t.Unknown(),
  default_value: t.Optional(t.Unknown()),
  incident_type: t.Readonly(
    t.String({
      description: 'The id of the incident type the custom field is associated with.',
      readOnly: true,
    }),
  ),
  summary: t.Readonly(
    t.Union([
      t.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  field_options: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        type: t.Optional(t.Literal('field_option')),
        updated_at: t.ReadonlyOptional(
          t.Date({
            description: 'The date/time the field option was last updated.',
            readOnly: true,
          }),
        ),
        created_at: t.ReadonlyOptional(
          t.Date({ description: 'The date/time the field option was created at.', readOnly: true }),
        ),
        data: t.Optional(
          t.Object({ value: t.Optional(t.String()), data_type: t.Optional(t.Literal('string')) }),
        ),
      }),
      {
        description:
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
      },
    ),
  ),
})

export const IncidentTypeReferenceSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  name: t.Optional(t.String({ description: 'The name of the Incident Type.' })),
})

export const EscalationPolicyReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('escalation_policy_reference')) }),
])

export const TimeBasedAlertGroupingConfigurationSchema = t.Object(
  {
    timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1440,
        description:
          'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
      }),
    ),
  },
  { title: 'Time Grouping', description: 'The configuration for Time Based Alert Grouping' },
)

export const ContentBasedAlertGroupingConfigurationSchema = t.Object(
  {
    aggregate: t.Optional(
      t.Literal('all, any', {
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      }),
    ),
    time_window: t.Optional(
      t.Integer({
        minimum: 300,
        maximum: 86400,
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
      }),
    ),
    recommended_time_window: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Content Only Grouping',
    description: 'The configuration for Content Based Alert Grouping',
  },
)

export const AlertGroupingParametersSchema = t.Object(
  {
    type: t.Optional(
      t.Union([
        t.Union([
          t.Literal('time'),
          t.Literal('intelligent'),
          t.Literal('content_based'),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    config: t.Optional(
      t.Union([
        FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
        TimeBasedAlertGroupingConfigurationSchema,
        ContentBasedAlertGroupingConfigurationSchema,
      ]),
    ),
  },
  {
    title: 'Alert Grouping Parameters',
    description:
      'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
    deprecated: true,
  },
)

export const ServiceSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('service', {
        description: 'The type of object being created.',
        default: 'service',
      }),
      name: t.Optional(t.String({ description: 'The name of the service.' })),
      description: t.Optional(
        t.String({ description: 'The user-provided description of the service.' }),
      ),
      auto_resolve_timeout: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          default: 14400,
        }),
      ),
      acknowledgement_timeout: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          default: 1800,
        }),
      ),
      created_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time when this service was created', readOnly: true }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'warning', 'critical', 'maintenance', 'disabled'], {
          description:
            'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
          default: 'active',
        }),
      ),
      last_incident_timestamp: t.ReadonlyOptional(
        t.Date({
          description: 'The date/time when the most recent incident was created for this service.',
          readOnly: true,
        }),
      ),
      escalation_policy: EscalationPolicyReferenceSchema,
      response_play: t.Optional(t.Unknown()),
      teams: t.ReadonlyOptional(
        t.Array(TeamReferenceSchema, {
          description: 'The set of teams associated with this service.',
          readOnly: true,
        }),
      ),
      integrations: t.ReadonlyOptional(
        t.Array(IntegrationReferenceSchema, {
          description:
            'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
          readOnly: true,
        }),
      ),
      incident_urgency_rule: t.Optional(IncidentUrgencyRuleSchema),
      support_hours: t.Optional(SupportHoursSchema),
      scheduled_actions: t.Optional(
        t.Array(ScheduledActionSchema, {
          description: 'An array containing scheduled actions for the service.',
        }),
      ),
      addons: t.ReadonlyOptional(
        t.Array(AddonReferenceSchema, {
          description: 'The array of Add-ons associated with this service.',
          readOnly: true,
        }),
      ),
      alert_creation: t.Optional(
        t.UnionEnum(['create_incidents', 'create_alerts_and_incidents'], {
          description:
            'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
          default: 'create_alerts_and_incidents',
          deprecated: true,
        }),
      ),
      alert_grouping_parameters: t.Optional(
        t.Union(
          [
            AlertGroupingParametersSchema,
            t.Object(
              {
                id: t.ReadonlyOptional(
                  t.String({
                    description: 'id of the related alert grouping setting',
                    readOnly: true,
                  }),
                ),
                type: t.ReadonlyOptional(
                  t.String({
                    description: 'type of reference eg. alert_grouping_setting_reference',
                    readOnly: true,
                  }),
                ),
                summary: t.ReadonlyOptional(
                  t.String({ description: 'an explanation of this reference', readOnly: true }),
                ),
                self: t.ReadonlyOptional(
                  t.String({
                    description: 'link to api endpoint for this setting',
                    readOnly: true,
                  }),
                ),
                html_url: t.ReadonlyOptional(
                  t.String({
                    description: 'link to the ui page to edit the setting',
                    readOnly: true,
                  }),
                ),
              },
              {
                title: 'Alert Grouping Settings Reference',
                description:
                  "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
                deprecated: true,
              },
            ),
          ],
          { description: 'Alert Grouping Parameters', deprecated: true },
        ),
      ),
      alert_grouping: t.Optional(
        t.UnionEnum(['time', 'intelligent'], {
          description:
            'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
          deprecated: true,
          default: undefined,
        }),
      ),
      alert_grouping_timeout: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
          deprecated: true,
        }),
      ),
      auto_pause_notifications_parameters: t.Optional(AutoPauseNotificationsParametersSchema),
    },
    {
      example: {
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
    },
  ),
])

export const AssignmentSchema = t.Object({
  at: t.Date({ description: 'Time at which the assignment was created.' }),
  assignee: t.Union([UserReferenceSchema, UserSchema]),
})

export const AlertCountSchema = t.Object({
  triggered: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The count of triggered alerts grouped into this incident',
    }),
  ),
  resolved: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The count of resolved alerts grouped into this incident',
    }),
  ),
  all: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total count of alerts grouped into this incident',
    }),
  ),
})

export const EscalationTargetReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(
          ['user', 'schedule', 'user_reference', 'schedule_reference', 'schedule_v3_reference'],
          { default: undefined },
        ),
      ),
    },
    {
      description:
        'The escalation target is the entity that will be assigned an incident upon escalation.',
    },
  ),
])

export const EscalationRuleSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    escalation_delay_in_minutes: t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of minutes before an unacknowledged incident escalates away from this rule.',
    }),
    targets: t.Array(EscalationTargetReferenceSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The targets an incident should be assigned to upon reaching this rule.',
    }),
    escalation_rule_assignment_strategy: t.Optional(
      t.UnionEnum(['round_robin', 'assign_to_everyone'], {
        description: 'The strategy used to assign the escalation rule to an incident.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      escalation_delay_in_minutes: 30,
      targets: [
        { id: 'PAM4FGS', type: 'user_reference' },
        { id: 'PI7DH85', type: 'schedule_reference' },
      ],
    },
  },
)

export const EscalationPolicySchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('escalation_policy', {
        description: 'The type of object being created.',
        default: 'escalation_policy',
      }),
      name: t.String({ description: 'The name of the escalation policy.' }),
      description: t.Optional(t.String({ description: 'Escalation policy description.' })),
      num_loops: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of times the escalation policy will repeat after reaching the end of its escalation.',
          default: 0,
        }),
      ),
      on_call_handoff_notifications: t.Optional(
        t.UnionEnum(['if_has_services', 'always'], {
          description:
            'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
          default: undefined,
        }),
      ),
      escalation_rules: t.Array(EscalationRuleSchema),
      services: t.ReadonlyOptional(t.Array(ServiceReferenceSchema, { readOnly: true })),
      teams: t.Optional(
        t.Array(TeamReferenceSchema, {
          description:
            'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
])

export const AcknowledgerReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['user_reference', 'service_reference'], { default: undefined }),
      ),
    },
    {
      description:
        'The acknowledger represents the entity that made the acknowledgement for an incident.',
    },
  ),
])

export const AcknowledgementSchema = t.Object({
  at: t.Date({ description: 'Time at which the acknowledgement was created.' }),
  acknowledger: t.Union([AcknowledgerReferenceSchema, UserSchema, ServiceSchema]),
})

export const PrioritySchema = t.Intersect([
  t.Unknown(),
  t.Object({
    name: t.Optional(t.String({ description: 'The user-provided short name of the priority.' })),
    description: t.Optional(
      t.String({ description: 'The user-provided description of the priority.' }),
    ),
  }),
])

export const ResolveReasonSchema = t.Object({
  type: t.Optional(
    t.Literal('merge_resolve_reason', {
      description:
        'The reason the incident was resolved. The only reason currently supported is merge.',
      default: 'merge_resolve_reason',
    }),
  ),
  incident: t.Optional(IncidentReferenceSchema),
})

export const ConferenceBridgeSchema = t.Object({
  conference_number: t.Optional(
    t.String({
      description:
        'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
    }),
  ),
  conference_url: t.Optional(
    t.String({
      format: 'url',
      description:
        'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
    }),
  ),
})

export const IncidentsRespondersReferenceSchema = t.Object({
  state: t.Optional(
    t.UnionEnum(['pending', 'joined', 'declined', 'user_cancelled'], {
      example: 'pending',
      description: 'The status of the responder being added to the incident',
      default: undefined,
    }),
  ),
  user: t.Optional(UserReferenceSchema),
  incident: t.Optional(IncidentReferenceSchema),
  updated_at: t.Optional(t.String()),
  message: t.Optional(t.String({ description: 'The message sent with the responder request' })),
  requester: t.Optional(UserReferenceSchema),
  requested_at: t.Optional(t.String()),
  escalation_policy_requests: t.Optional(
    t.Array(t.String(), {
      description:
        'Names of escalation policies that this responder was requested through, if applicable',
    }),
  ),
})

export const ResponderRequestTargetReferenceSchema = t.Object({
  type: t.Optional(
    t.String({ description: 'The type of target (either a user or an escalation policy)' }),
  ),
  id: t.Optional(t.String({ description: 'The id of the user or escalation policy' })),
  summary: t.Optional(t.String()),
  incident_responders: t.Optional(
    t.Array(IncidentsRespondersReferenceSchema, {
      description: 'An array of responders associated with the specified incident',
    }),
  ),
})

export const ResponderRequestSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the responder request' })),
  incident: t.Optional(IncidentReferenceSchema),
  requester: t.Optional(UserReferenceSchema),
  requested_at: t.Optional(t.String({ description: 'The time the request was made' })),
  message: t.Optional(t.String({ description: 'The message sent with the responder request' })),
  responder_request_targets: t.Optional(
    t.Array(ResponderRequestTargetReferenceSchema, {
      description: 'The array of targets the responder request is being sent to',
    }),
  ),
})

export const IncidentBodySchema = t.Object({
  details: t.Optional(t.Object({}, { description: 'Additional incident details.' })),
})

export const IncidentSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    incident_number: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of the incident. This is unique across your account.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'A succinct description of the nature, symptoms, cause, or effect of the incident.',
        readOnly: false,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-12-01T20:00:00Z',
        description: 'The time the incident was first triggered.',
        readOnly: true,
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2019-12-01T21:02:00Z',
        description: 'The time the incident was last modified.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['triggered', 'acknowledged', 'resolved'], {
        description: 'The current status of the incident.',
        default: undefined,
      }),
    ),
    incident_key: t.ReadonlyOptional(
      t.String({ description: "The incident's de-duplication key.", readOnly: true }),
    ),
    service: t.Optional(
      t.Union([ServiceReferenceSchema, ServiceSchema], {
        description:
          'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
      }),
    ),
    assignments: t.Optional(
      t.Array(AssignmentSchema, {
        description:
          'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
      }),
    ),
    assigned_via: t.ReadonlyOptional(
      t.UnionEnum(['escalation_policy', 'direct_assignment'], {
        description:
          'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
        readOnly: true,
        default: undefined,
      }),
    ),
    last_status_change_at: t.ReadonlyOptional(
      t.Date({
        example: '2019-12-01T21:01:00Z',
        description:
          "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
        readOnly: true,
      }),
    ),
    resolved_at: t.Optional(
      t.Date({
        example: '2019-12-01T21:01:00Z',
        description:
          'The time the incident became "resolved" or `null` if the incident is not resolved.',
      }),
    ),
    first_trigger_log_entry: t.Optional(
      t.Union([LogEntryReferenceSchema, TriggerLogEntrySchema], {
        description:
          'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
      }),
    ),
    alert_counts: t.Optional(AlertCountSchema),
    is_mergeable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
        readOnly: true,
      }),
    ),
    incident_type: t.Optional(
      t.Object(
        { name: t.Optional(t.String({ description: 'The name of the Incident Type.' })) },
        { description: 'The incident type of the incident.' },
      ),
    ),
    escalation_policy: t.Optional(
      t.Union([EscalationPolicyReferenceSchema, EscalationPolicySchema], {
        description:
          'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
      }),
    ),
    teams: t.Optional(
      t.Array(t.Union([TeamReferenceSchema, TeamSchema]), {
        description:
          'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
      }),
    ),
    pending_actions: t.ReadonlyOptional(
      t.Array(IncidentActionSchema, {
        description:
          'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
        readOnly: true,
      }),
    ),
    acknowledgements: t.Optional(
      t.Array(AcknowledgementSchema, {
        description:
          'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
      }),
    ),
    alert_grouping: t.Optional(
      t.Object(
        {
          grouping_type: t.Optional(
            t.UnionEnum(['basic', 'advanced', 'rules'], { default: undefined }),
          ),
          started_at: t.Optional(t.Date()),
          ended_at: t.Optional(t.Date()),
          alert_grouping_active: t.Optional(t.Boolean()),
        },
        {
          description:
            'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
        },
      ),
    ),
    last_status_change_by: t.Optional(
      t.Union([AgentReferenceSchema, UserSchema, ServiceSchema], {
        description:
          'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
      }),
    ),
    priority: t.Optional(PrioritySchema),
    resolve_reason: t.Optional(ResolveReasonSchema),
    conference_bridge: t.Optional(ConferenceBridgeSchema),
    incidents_responders: t.ReadonlyOptional(
      t.Array(IncidentsRespondersReferenceSchema, {
        description:
          'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
        readOnly: true,
      }),
    ),
    responder_requests: t.ReadonlyOptional(
      t.Array(ResponderRequestSchema, {
        description:
          'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
        readOnly: true,
      }),
    ),
    urgency: t.Optional(
      t.UnionEnum(['high', 'low'], {
        description: 'The current urgency of the incident.',
        default: undefined,
      }),
    ),
    body: t.Optional(IncidentBodySchema),
  }),
])

export const ExtensionReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('extension_reference')) }),
])

export const ExtensionSchemaReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('extension_schema_reference')) }),
])

export const ExtensionSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      name: t.String({ description: 'The name of the extension.' }),
      type: t.Optional(
        t.Literal('extension', {
          description: 'The type of object being created.',
          default: 'extension',
        }),
      ),
      endpoint_url: t.Optional(
        t.String({ format: 'url', description: 'The url of the extension.' }),
      ),
      extension_objects: t.Array(ServiceReferenceSchema, {
        description: 'The objects for which the extension applies',
      }),
      extension_schema: ExtensionSchemaReferenceSchema,
      temporarily_disabled: t.ReadonlyOptional(
        t.Boolean({
          description:
            'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
          default: false,
          readOnly: true,
        }),
      ),
      config: t.Optional(
        t.Object(
          {},
          {
            description:
              'The object that contains extension configuration values depending on the extension schema specification.',
          },
        ),
      ),
    },
    {
      example: {
        id: 'PJU23I3',
        endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
        name: 'My Webhook',
        summary: 'My Webhook',
        type: 'extension',
        extension_schema: { id: 'PJFWPEP', type: 'extension_schema_reference' },
        extension_objects: [{ id: 'PIJ90N7', type: 'service_reference' }],
        config: { anykey: 'anyvalue' },
      },
    },
  ),
])

export const ServiceCustomFieldsFieldOptionReadModelSchema = t.Object({
  created_at: t.Optional(t.Unknown()),
  data: t.Optional(
    t.Object({
      data_type: t.Optional(
        t.Literal('string', {
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
      ),
      value: t.Optional(t.String({ maxLength: 200 })),
    }),
  ),
  id: t.Optional(t.Unknown()),
  type: t.Optional(t.Literal('field_option')),
  updated_at: t.Optional(t.Unknown()),
})

export const ServiceCustomFieldsFieldReadModelSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ title: 'Datetime', description: 'The date/time the object was created at.' }),
    ),
    data_type: t.Optional(t.Unknown()),
    description: t.Optional(t.Unknown()),
    display_name: t.Optional(t.Unknown()),
    enabled: t.Optional(t.Unknown()),
    field_options: t.Optional(
      t.Array(ServiceCustomFieldsFieldOptionReadModelSchema, {
        description:
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
      }),
    ),
    field_type: t.Optional(t.Unknown()),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    name: t.Optional(t.Unknown()),
    self: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'url',
          description: 'The API show URL at which the object is accessible',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    summary: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    type: t.ReadonlyOptional(t.Literal('field', { readOnly: true })),
    updated_at: t.Optional(
      t.Date({ title: 'Datetime', description: 'The date/time the object was updated at.' }),
    ),
  },
  { description: 'Details of the custom field.' },
)

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = t.Object(
  {
    data: t.Object(
      {
        data_type: t.Literal('string', {
          description:
            "The kind of data represented by this option. Must match the Field's `data_type`.",
        }),
        value: t.String({
          maxLength: 200,
          description: 'The value of the field option. Must be unique within the field.',
        }),
      },
      { description: 'The data content of the field option.' },
    ),
  },
  {
    description:
      'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
  },
)

export const ServiceCustomFieldsFieldCreateModelSchema = t.Object(
  {
    data_type: t.Unknown(),
    description: t.Optional(t.Unknown()),
    display_name: t.Unknown(),
    enabled: t.Optional(t.Unknown()),
    field_options: t.Optional(t.Array(ServiceCustomFieldsFieldOptionUpdateModelSchema)),
    field_type: t.Unknown(),
    name: t.Unknown(),
  },
  { description: 'Details of the custom field to be created.' },
)

export const ServiceCustomFieldsFieldUpdateModelSchema = t.Object(
  {
    description: t.Optional(t.Unknown()),
    display_name: t.Optional(t.Unknown()),
    enabled: t.Optional(t.Unknown()),
    field_options: t.Optional(
      t.Array(
        t.Intersect([
          ServiceCustomFieldsFieldOptionUpdateModelSchema,
          t.Object({
            id: t.Optional(
              t.String({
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
  { description: 'Details of the custom field to be updated.' },
)

export const ServiceCustomFieldsFieldValueReadModelSchema = t.Object({
  data_type: t.Optional(t.Unknown()),
  description: t.Optional(t.Unknown()),
  display_name: t.Optional(t.Unknown()),
  field_type: t.Optional(t.Unknown()),
  id: t.Optional(t.Unknown()),
  name: t.Optional(t.Unknown()),
  type: t.Optional(
    t.Literal('field_value', { description: 'Determines the type of the reference.' }),
  ),
  value: t.Optional(
    t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
  ),
})

export const ServiceCustomFieldsFieldValueUpdateModelSchema = t.Union(
  [
    t.Object(
      {
        id: t.Unknown(),
        value: t.Union([
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
        ]),
      },
      { title: 'Value by Field ID' },
    ),
    t.Object(
      {
        name: t.Unknown(),
        value: t.Union([
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
          t.Unknown(),
        ]),
      },
      { title: 'Value by Field Name' },
    ),
  ],
  {
    title: 'Custom Field Value',
    description:
      'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
  },
)

export const PriorityReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('priority_reference')) }),
])

export const VendorReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('vendor_reference')) }),
])

export const MatchPredicateSchema = t.Recursive((Self) =>
  t.Object({
    type: t.UnionEnum(['all', 'any', 'not', 'contains', 'exactly', 'regex'], {
      default: undefined,
    }),
    matcher: t.Optional(
      t.String({
        minLength: 1,
        description: 'Required if the type is `contains`, `exactly` or `regex`.',
      }),
    ),
    part: t.UnionEnum(['body', 'subject', 'from_addresses'], {
      description:
        'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
      default: undefined,
    }),
    children: t.Array(Self, {
      description:
        'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
    }),
  }),
)

export const EmailParserSchema = t.Object({
  action: t.UnionEnum(['trigger', 'resolve'], { default: undefined }),
  match_predicate: MatchPredicateSchema,
  value_extractors: t.Optional(
    t.Array(
      t.Object({
        type: t.UnionEnum(['entire', 'regex', 'between'], { default: undefined }),
        part: t.UnionEnum(['body', 'subject', 'from_addresses'], { default: undefined }),
        value_name: t.String({
          minLength: 1,
          description:
            'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
        }),
        regex: t.Optional(t.String()),
        starts_after: t.Optional(t.String()),
        ends_with: t.Optional(t.String()),
      }),
      {
        minItems: 1,
        uniqueItems: true,
        description:
          'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
      },
    ),
  ),
})

export const IntegrationSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'The name of this integration.' })),
    service: t.Optional(ServiceReferenceSchema),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time when this integration was created.', readOnly: true }),
    ),
    vendor: t.Optional(VendorReferenceSchema),
    integration_email: t.Optional(
      t.String({
        description:
          'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
      }),
    ),
    email_incident_creation: t.Optional(
      t.UnionEnum(
        ['on_new_email', 'on_new_email_subject', 'only_if_no_open_incidents', 'use_rules'],
        { description: 'Specify for generic_email_inbound_integration', default: undefined },
      ),
    ),
    email_filter_mode: t.Optional(
      t.UnionEnum(['all-email', 'or-rules-email', 'and-rules-email'], {
        description:
          'Specify for generic_email_inbound_integration. May override email_incident_creation',
        default: undefined,
      }),
    ),
    email_parsers: t.Optional(
      t.Array(EmailParserSchema, {
        minItems: 1,
        uniqueItems: true,
        description: 'Specify for generic_email_inbound_integration.',
      }),
    ),
    email_parsing_fallback: t.Optional(
      t.UnionEnum(['open_new_incident', 'discard'], {
        description: 'Specify for generic_email_inbound_integration.',
        default: undefined,
      }),
    ),
    email_filters: t.Optional(
      t.Array(
        t.Object({
          subject_mode: t.UnionEnum(['match', 'no-match', 'always'], { default: undefined }),
          subject_regex: t.Optional(
            t.String({ description: 'Specify if subject_mode is set to match or no-match' }),
          ),
          body_mode: t.UnionEnum(['match', 'no-match', 'always'], { default: undefined }),
          body_regex: t.Optional(
            t.String({ description: 'Specify if body_mode is set to match or no-match' }),
          ),
          from_email_mode: t.UnionEnum(['match', 'no-match', 'always'], { default: undefined }),
          from_email_regex: t.Optional(
            t.String({ description: 'Specify if from_email_mode is set to match or no-match' }),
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
])

export const MaintenanceWindowReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('maintenance_window_reference')) }),
])

export const MaintenanceWindowSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('maintenance_window', {
        description: 'The type of object being created.',
        default: 'maintenance_window',
      }),
      sequence_number: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The order in which the maintenance window was created.',
          readOnly: true,
        }),
      ),
      start_time: t.Date({
        description:
          "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
      }),
      end_time: t.Date({
        description:
          "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
      }),
      description: t.Optional(
        t.String({ description: 'A description for this maintenance window.' }),
      ),
      created_by: t.Optional(UserReferenceSchema),
      services: t.Array(ServiceReferenceSchema),
      teams: t.ReadonlyOptional(t.Array(TeamReferenceSchema, { readOnly: true })),
    },
    {
      example: {
        id: 'PIJ89JD',
        type: 'maintenance_window',
        start_time: '2015-11-09T20:00:00-05:00',
        end_time: '2015-11-09T22:00:00-05:00',
        description: 'Immanentizing the eschaton',
        services: [{ id: 'PIJ90N7', type: 'service_reference' }],
      },
    },
  ),
])

export const ScheduleReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('schedule_reference')) }),
])

export const ScheduleLayerUserSchema = t.Object({ user: UserReferenceSchema })

export const RestrictionSchema = t.Object({
  type: t.UnionEnum(['daily_restriction', 'weekly_restriction'], {
    description: 'Specify the types of `restriction`.',
    default: undefined,
  }),
  duration_seconds: t.Integer({
    maximum: 9007199254740991,
    description: 'The duration of the restriction in seconds.',
  }),
  start_time_of_day: t.String({ description: 'The start time in HH:mm:ss format.' }),
  start_day_of_week: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 7,
      description:
        'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
    }),
  ),
})

export const ScheduleLayerEntrySchema = t.Object({
  user: t.Optional(UserReferenceSchema),
  start: t.Readonly(t.Date({ description: 'The start time of this entry.', readOnly: true })),
  end: t.Readonly(
    t.Date({
      description: 'The end time of this entry. If null, the entry does not end.',
      readOnly: true,
    }),
  ),
})

export const ScheduleLayerSchema = t.Object({
  id: t.Optional(t.String()),
  start: t.Date({ description: 'The start time of this layer.' }),
  end: t.Optional(
    t.Date({ description: 'The end time of this layer. If `null`, the layer does not end.' }),
  ),
  users: t.Array(ScheduleLayerUserSchema, {
    description:
      'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
  }),
  restrictions: t.Optional(
    t.Array(RestrictionSchema, {
      description:
        'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
    }),
  ),
  rotation_virtual_start: t.Date({
    description:
      'The effective start time of the layer. This can be before the start time of the schedule.',
  }),
  rotation_turn_length_seconds: t.Integer({
    maximum: 9007199254740991,
    description: 'The duration of each on-call shift in seconds.',
  }),
  name: t.Optional(t.String({ description: 'The name of the schedule layer.' })),
  rendered_schedule_entries: t.ReadonlyOptional(
    t.Array(ScheduleLayerEntrySchema, {
      description:
        'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
      readOnly: true,
    }),
  ),
  rendered_coverage_percentage: t.ReadonlyOptional(
    t.Number({
      description:
        'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
      readOnly: true,
    }),
  ),
})

export const SubScheduleSchema = t.Object({
  name: t.Readonly(
    t.UnionEnum(['Final Schedule', 'Overrides'], {
      description: 'The name of the subschedule',
      readOnly: true,
      default: undefined,
    }),
  ),
  rendered_schedule_entries: t.ReadonlyOptional(
    t.Array(ScheduleLayerEntrySchema, {
      description:
        'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
      readOnly: true,
    }),
  ),
  rendered_coverage_percentage: t.ReadonlyOptional(
    t.Number({
      description:
        'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
      readOnly: true,
    }),
  ),
})

export const ScheduleSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      type: t.Literal('schedule', {
        description: 'The type of object being created.',
        default: 'schedule',
      }),
      schedule_layers: t.Optional(
        t.Array(ScheduleLayerSchema, { description: 'A list of schedule layers.' }),
      ),
      time_zone: t.String({ description: 'The time zone of the schedule.' }),
      name: t.Optional(t.String({ description: 'The name of the schedule' })),
      description: t.Optional(t.String({ description: 'The description of the schedule' })),
      final_schedule: t.Optional(SubScheduleSchema),
      overrides_subschedule: t.Optional(SubScheduleSchema),
      escalation_policies: t.ReadonlyOptional(
        t.Array(EscalationPolicyReferenceSchema, {
          description: 'An array of all of the escalation policies that uses this schedule.',
          readOnly: true,
        }),
      ),
      users: t.ReadonlyOptional(
        t.Array(UserReferenceSchema, {
          description: 'An array of all of the users on the schedule.',
          readOnly: true,
        }),
      ),
      teams: t.ReadonlyOptional(
        t.Array(TeamReferenceSchema, {
          description: 'An array of all of the teams on the schedule.',
          readOnly: true,
        }),
      ),
      next_oncall_for_user: t.Optional(
        t.Object({
          start: t.ReadonlyOptional(
            t.String({ description: 'The start date for the User shift', readOnly: true }),
          ),
          end: t.ReadonlyOptional(
            t.String({ description: 'The end date for the User shift', readOnly: true }),
          ),
          user: t.Optional(ReferenceSchema),
        }),
      ),
    },
    {
      example: {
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
              { type: 'daily_restriction', start_time_of_day: '08:00:00', duration_seconds: 32400 },
            ],
          },
        ],
      },
    },
  ),
])

export const SREMemorySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier for this memory.', readOnly: true }),
    ),
    content: t.String({ description: 'The content of the SRE memory.' }),
    attributes: t.Optional(
      t.Object(
        {
          account_id: t.Optional(
            t.String({ description: 'The ID of the account this memory is associated with.' }),
          ),
          service_id: t.Optional(
            t.String({ description: 'The ID of the service this memory is associated with.' }),
          ),
          incident_id: t.Optional(
            t.String({ description: 'The ID of the incident this memory is associated with.' }),
          ),
          type: t.Optional(
            t.UnionEnum(['runbook', 'service_profile', 'incident_playbook', 'incident_summary'], {
              description: 'The type of memory.',
              default: undefined,
            }),
          ),
        },
        { description: 'Additional attributes associated with this memory.' },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The date and time the memory was created.', readOnly: true }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({ description: 'The date and time the memory was last updated.', readOnly: true }),
    ),
  },
  {
    example: {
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
  },
)

export const StandardInclusionExclusionSchema = t.Object(
  { type: t.Optional(t.Literal('technical_service_reference')), id: t.Optional(t.String()) },
  { title: 'StandardInclusionExclusion' },
)

export const StandardSchema = t.Object(
  {
    active: t.Optional(t.Boolean()),
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
    resource_type: t.Optional(t.Literal('technical_service')),
    exclusions: t.Optional(t.Array(StandardInclusionExclusionSchema)),
    inclusions: t.Optional(t.Array(StandardInclusionExclusionSchema)),
  },
  { title: 'Standard' },
)

export const StatusDashboardSchema = t.Object(
  { id: t.Optional(t.String()), url_slug: t.Optional(t.String()), name: t.Optional(t.String()) },
  { title: 'StatusDashboard' },
)

export const OverrideSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      id: t.ReadonlyOptional(t.String({ readOnly: true })),
      start: t.Date({ description: 'The start date and time for the override.' }),
      end: t.Date({ description: 'The end date and time for the override.' }),
      user: UserReferenceSchema,
    },
    {
      example: {
        start: '2012-07-01T00:00:00-04:00',
        end: '2012-07-02T00:00:00-04:00',
        user: { id: 'PEYSGVF', type: 'user_reference' },
      },
    },
  ),
])

export const WeeklyRestrictionSchema = t.Intersect([
  RestrictionSchema,
  t.Object({
    start_day_of_week: t.Integer({
      minimum: 1,
      maximum: 7,
      description:
        'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
    }),
  }),
])

export const PaginationSchema = t.Object({
  offset: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Echoes offset pagination property.',
      readOnly: true,
    }),
  ),
  limit: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Echoes limit pagination property.',
      readOnly: true,
    }),
  ),
  more: t.ReadonlyOptional(
    t.Boolean({
      description: 'Indicates if there are additional records to return',
      readOnly: true,
    }),
  ),
  total: t.ReadonlyOptional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records matching the given query.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const LiveListResponseSchema = t.Object({
  limit: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Echoes limit pagination property.',
      readOnly: true,
    }),
  ),
  more: t.ReadonlyOptional(
    t.Boolean({
      description: 'Indicates if there are additional records to return',
      readOnly: true,
    }),
  ),
})

export const V3ScheduleReferenceSchema = t.Object(
  {
    id: t.String({ example: 'PL5FQHC' }),
    type: t.Literal('schedule_v3_reference'),
    summary: t.String({ example: 'Engineering On-Call', description: 'Schedule name' }),
    self: t.Optional(
      t.String({ format: 'uri', example: 'https://api.pagerduty.com/v3/schedules/PL5FQHC' }),
    ),
    html_url: t.Optional(
      t.String({ format: 'uri', example: 'https://example.pagerduty.com/schedules/PL5FQHC' }),
    ),
  },
  {
    description:
      'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
  },
)

export const OncallSchema = t.Object(
  {
    escalation_policy: t.Optional(EscalationPolicyReferenceSchema),
    user: t.Optional(UserReferenceSchema),
    schedule: t.Optional(
      t.Union([ScheduleReferenceSchema, V3ScheduleReferenceSchema], {
        description:
          'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
      }),
    ),
    escalation_level: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The escalation level for the on-call.',
        readOnly: true,
      }),
    ),
    start: t.ReadonlyOptional(
      t.Date({
        description:
          'The start of the on-call. If `null`, the on-call is a permanent user on-call.',
        readOnly: true,
      }),
    ),
    end: t.ReadonlyOptional(
      t.Date({
        description: 'The end of the on-call. If `null`, the user does not go off-call.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const VendorSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      name: t.ReadonlyOptional(
        t.String({ description: 'The short name of the vendor', readOnly: true }),
      ),
      website_url: t.ReadonlyOptional(
        t.String({
          format: 'url',
          description: "URL of the vendor's main website",
          readOnly: true,
        }),
      ),
      logo_url: t.ReadonlyOptional(
        t.String({
          format: 'url',
          description: 'URL of a logo identifying the vendor',
          readOnly: true,
        }),
      ),
      thumbnail_url: t.ReadonlyOptional(
        t.String({
          format: 'url',
          description: 'URL of a small thumbnail image identifying the vendor',
          readOnly: true,
        }),
      ),
      description: t.ReadonlyOptional(
        t.String({
          description:
            'A short description of this vendor, and common use-cases of integrations for this vendor.',
          readOnly: true,
        }),
      ),
      integration_guide_url: t.ReadonlyOptional(
        t.String({
          format: 'url',
          description: 'URL of an integration guide for this vendor',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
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
    },
  ),
])

export const ExtensionSchemaSchema = t.Object(
  {
    icon_url: t.ReadonlyOptional(
      t.String({ format: 'url', description: 'A small logo, 18-by-18 pixels.', readOnly: true }),
    ),
    logo_url: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: 'A large logo, 75 pixels high and no more than 300 pixels wide.',
        readOnly: true,
      }),
    ),
    label: t.ReadonlyOptional(
      t.String({ description: 'Human friendly display label', readOnly: true }),
    ),
    key: t.ReadonlyOptional(
      t.String({ description: 'Machine friendly display label', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'The long description for the Extension' })),
    guide_url: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description: "A link to the extension's support guide",
        readOnly: true,
      }),
    ),
    send_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'trigger',
            'acknowledge',
            'resolve',
            'delegate',
            'escalate',
            'unacknowledge',
            'assign',
            'custom',
          ],
          { default: undefined },
        ),
        {
          uniqueItems: true,
          description: 'The types of PagerDuty incident events that will activate this Extension',
        },
      ),
    ),
    url: t.ReadonlyOptional(
      t.String({
        description: 'The url that the webhook payload will be sent to for this Extension.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const AlertSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      created_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time the alert was first triggered.', readOnly: true }),
      ),
      type: t.Literal('alert', {
        description: 'The type of object being created.',
        default: 'alert',
      }),
      status: t.Optional(
        t.UnionEnum(['triggered', 'resolved'], {
          description: 'The current status of the alert.',
          default: undefined,
        }),
      ),
      alert_key: t.ReadonlyOptional(
        t.String({ description: "The alert's de-duplication key.", readOnly: true }),
      ),
      service: t.Optional(ServiceReferenceSchema),
      first_trigger_log_entry: t.Optional(LogEntryReferenceSchema),
      incident: t.Optional(IncidentReferenceSchema),
      suppressed: t.ReadonlyOptional(
        t.Boolean({
          description:
            'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
          default: false,
          readOnly: true,
        }),
      ),
      severity: t.ReadonlyOptional(
        t.UnionEnum(['info', 'warning', 'error', 'critical'], {
          description: 'The magnitude of the problem as reported by the monitoring tool.',
          readOnly: true,
          default: undefined,
        }),
      ),
      integration: t.Optional(IntegrationReferenceSchema),
      body: t.ReadonlyOptional(
        t.Object(
          {
            type: t.Optional(t.Literal('alert_body', { description: 'The type of the body.' })),
            contexts: t.ReadonlyOptional(
              t.Array(ContextSchema, {
                description:
                  'Contexts to be included with the body such as links to graphs or images.',
                readOnly: true,
              }),
            ),
            details: t.ReadonlyOptional(
              t.Object(
                {},
                {
                  description:
                    'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
                  readOnly: true,
                },
              ),
            ),
          },
          {
            title: 'Body',
            description: 'A JSON object containing data describing the alert.',
            readOnly: true,
          },
        ),
      ),
    },
    {
      example: {
        type: 'alert',
        status: 'resolved',
        incident: { id: 'PEYSGVF', type: 'incident_reference' },
        body: {
          type: 'alert_body',
          contexts: [{ type: 'link' }],
          details: { customKey: 'Server is on fire!', customKey2: 'Other stuff!' },
        },
      },
    },
  ),
])

export const AlertReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('alert_reference')) }),
])

export const AlertUpdateIncidentReferenceSchema = t.Object({
  id: t.String(),
  type: t.Optional(t.Literal('incident_reference')),
})

export const AlertUpdateSchema = t.Object({
  status: t.Optional(t.UnionEnum(['resolved', 'triggered'], { default: undefined })),
  incident: t.Optional(AlertUpdateIncidentReferenceSchema),
})

export const IncidentPrivilegeSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(
      [
        'admin',
        'manager',
        'observer',
        'owner',
        'read_only',
        'responder',
        'team_responder',
        'read_only_limited_user',
        'none',
      ],
      { default: undefined },
    ),
  ),
  permissions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  ),
})

export const IncidentWorkflowSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(t.Literal('incident_workflow')),
    name: t.Optional(t.String({ description: 'A descriptive name for the Incident Workflow' })),
    description: t.Optional(
      t.String({ description: 'A description of what the Incident Workflow does' }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp this Incident Workflow was created', readOnly: true }),
    ),
    team: t.Optional(
      t.Object(
        {
          type: t.ReadonlyOptional(
            t.Literal('team_reference', {
              description: 'Type of the referenced object',
              readOnly: true,
            }),
          ),
          id: t.ReadonlyOptional(
            t.String({ description: 'Unique identifier for the resource', readOnly: true }),
          ),
        },
        {
          description:
            'If specified then workflow edit permissions will be scoped to members of this team',
          readOnly: false,
        },
      ),
    ),
    is_enabled: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
        default: true,
      }),
    ),
    steps: t.Optional(
      t.Array(
        t.Intersect([
          t.Unknown(),
          t.Object({
            type: t.Optional(t.Literal('step')),
            name: t.String({ description: 'A descriptive name for the Step' }),
            description: t.ReadonlyOptional(
              t.String({
                description: 'A description of the action performed by the Step',
                readOnly: true,
              }),
            ),
            action_configuration: t.Object(
              {
                action_id: t.String({ description: 'The identifier of the Action to execute' }),
                description: t.ReadonlyOptional(
                  t.String({ description: 'Description of the Action', readOnly: true }),
                ),
                inputs: t.Array(
                  t.Object({
                    name: t.String({
                      description:
                        'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                    }),
                    parameter_type: t.ReadonlyOptional(
                      t.String({ description: 'The data type of this Input', readOnly: true }),
                    ),
                    value: t.String({ description: 'The configured value of the Input' }),
                  }),
                  {
                    description:
                      'An unordered list of standard inputs used to configure the Action to execute',
                  },
                ),
                inline_steps_inputs: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.String({
                        description:
                          'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                      }),
                      value: t.Object(
                        {
                          steps: t.Optional(
                            t.Array(
                              t.Intersect([
                                t.Unknown(),
                                t.Object({
                                  type: t.Optional(t.Literal('step')),
                                  name: t.String({
                                    description: 'A descriptive name for the Step',
                                  }),
                                  action_configuration: t.Object(
                                    {
                                      action_id: t.String({
                                        description: 'The identifier of the Action to execute',
                                      }),
                                      description: t.ReadonlyOptional(
                                        t.String({
                                          description: 'Description of the Action',
                                          readOnly: true,
                                        }),
                                      ),
                                      inputs: t.Array(
                                        t.Object({
                                          name: t.String({
                                            description:
                                              'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                          }),
                                          parameter_type: t.ReadonlyOptional(
                                            t.String({
                                              description: 'The data type of this Input',
                                              readOnly: true,
                                            }),
                                          ),
                                          value: t.String({
                                            description: 'The configured value of the Input',
                                          }),
                                        }),
                                        {
                                          description:
                                            'An unordered list of standard inputs used to configure the Action to execute',
                                        },
                                      ),
                                      outputs: t.ReadonlyOptional(
                                        t.Array(
                                          t.Object({
                                            name: t.Readonly(
                                              t.String({
                                                description:
                                                  'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                                readOnly: true,
                                              }),
                                            ),
                                            reference_name: t.ReadonlyOptional(
                                              t.String({
                                                description: 'The reference name of the Output',
                                                readOnly: true,
                                              }),
                                            ),
                                            parameter_type: t.ReadonlyOptional(
                                              t.String({
                                                description:
                                                  'The data type produced by this Output',
                                                readOnly: true,
                                              }),
                                            ),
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
                outputs: t.ReadonlyOptional(
                  t.Array(
                    t.Object({
                      name: t.Readonly(
                        t.String({
                          description:
                            'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                          readOnly: true,
                        }),
                      ),
                      reference_name: t.ReadonlyOptional(
                        t.String({
                          description: 'The reference name of the Output',
                          readOnly: true,
                        }),
                      ),
                      parameter_type: t.ReadonlyOptional(
                        t.String({
                          description: 'The data type produced by this Output',
                          readOnly: true,
                        }),
                      ),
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
])

export const IncidentWorkflowActionSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(t.Literal('action')),
    domain_name: t.Optional(
      t.String({ description: 'The Verified Domain of the account that created the action' }),
    ),
    package_name: t.Optional(
      t.String({
        description: 'The Package Name corresponding to the broad category of the Action',
      }),
    ),
    function_name: t.Optional(
      t.String({
        description: 'The Function Name describing the specific functionality of the Action',
      }),
    ),
    version: t.Optional(t.Number({ description: 'The version of the Action' })),
    name: t.Optional(t.String({ description: 'The descriptive name of the Action' })),
    description: t.Optional(t.String({ description: 'A description of the Action' })),
    action_type: t.Optional(
      t.UnionEnum(['action', 'trigger'], { description: 'The type of Action', default: undefined }),
    ),
    action_tier: t.Optional(
      t.UnionEnum(['basic-action', 'standard-action', 'premium-action'], {
        description: 'The tier of the Action',
        default: undefined,
      }),
    ),
    trigger_type: t.Optional(
      t.UnionEnum(['polling', 'subscription', 'web'], {
        description: 'The type of Trigger this Action is, if action_type is trigger',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'A set of tags to apply to this action.' }),
    ),
    search_keywords: t.Optional(
      t.Array(t.String(), { description: 'A set of search keywords to apply to this action.' }),
    ),
    metadata: t.Optional(
      t.String({ description: 'JSON-formatted string of metadata pertaining to the Action' }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'The date-time at which this Action was created' }),
    ),
    created_by_user_id: t.Optional(
      t.String({ description: 'The obfuscated Id of the User who created this Action' }),
    ),
    inputs: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'The name of the Input' })),
          description: t.Optional(
            t.String({ description: 'Describes what the purpose of the Input' }),
          ),
          type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The data type of this Input', default: undefined },
            ),
          ),
          default_value: t.Optional(
            t.String({
              description: 'Serialized form of the default value that the input will take',
            }),
          ),
          is_required: t.Optional(
            t.Boolean({ description: 'Whether a value must be provided for this input' }),
          ),
          is_hidden: t.Optional(
            t.Boolean({
              description:
                'If true then this input will not be shown to users when configuring this action',
            }),
          ),
          advanced: t.Optional(t.Boolean()),
          metadata: t.Optional(t.String()),
          connection_type_id: t.Optional(
            t.String({ description: 'The configured value of the Input' }),
          ),
        }),
        { description: 'Inputs whose values used during Action execution' },
      ),
    ),
    outputs: t.ReadonlyOptional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'The name of the Output' })),
          description: t.Optional(t.String()),
          type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The data type produced by this Output', default: undefined },
            ),
          ),
        }),
        { description: 'Outputs whose values set during Action execution', readOnly: true },
      ),
    ),
  }),
])

export const IncidentWorkflowInstanceSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.ReadonlyOptional(
    t.Literal('incident_workflow_instance', {
      description:
        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
      readOnly: true,
    }),
  ),
  incident: t.Optional(ReferenceSchema),
})

export const IncidentWorkflowTriggerInstanceSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(t.Literal('incident_workflow_instance')),
    name: t.Optional(
      t.String({ description: 'A descriptive name for the Incident Workflow Instance' }),
    ),
    description: t.Optional(
      t.String({ description: 'A description of what the Incident Workflow does' }),
    ),
    status: t.Optional(
      t.UnionEnum(['completed', 'running', 'queued'], {
        description: 'The current status of the Incident Workflow Instance',
        default: undefined,
      }),
    ),
    started_at: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp this Incident Workflow started', readOnly: true }),
    ),
    ended_at: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp this Incident Workflow ended', readOnly: true }),
    ),
    workflow: t.Optional(
      t.Object(
        {
          id: t.ReadonlyOptional(t.String({ readOnly: true })),
          name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
          type: t.ReadonlyOptional(
            t.Literal('workflow_reference', {
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              readOnly: true,
            }),
          ),
          self: t.ReadonlyOptional(
            t.Union([
              t.String({
                format: 'url',
                description: 'the API show URL at which the object is accessible',
                readOnly: true,
              }),
              t.Null(),
            ]),
          ),
          html_url: t.ReadonlyOptional(
            t.Union([
              t.String({
                format: 'url',
                description: 'a URL at which the entity is uniquely displayed in the Web app',
                readOnly: true,
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'A reference to the Incident Workflow of which this is an instance' },
      ),
    ),
  }),
])

export const IncidentWorkflowActionInvocationSchema = t.Object({
  id: t.Optional(t.String()),
  type: t.Optional(t.Literal('action_invocation')),
  action_id: t.Optional(t.String({ description: 'Reference to the Action that was invoked' })),
  inputs: t.Optional(
    t.Array(t.Intersect([t.Unknown(), t.Object({ value: t.Optional(t.String()) })])),
  ),
  outputs: t.Optional(
    t.Array(t.Intersect([t.Unknown(), t.Object({ value: t.Optional(t.String()) })])),
  ),
})

export const IncidentWorkflowTriggerSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    type: t.Optional(t.Literal('workflow_trigger')),
    trigger_type_name: t.Optional(
      t.String({ description: 'Human readable name for the trigger type' }),
    ),
    trigger_type: t.Optional(
      t.UnionEnum(['conditional', 'manual', 'incident_type'], { default: undefined }),
    ),
    condition: t.Optional(
      t.String({
        description:
          'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
      }),
    ),
    trigger_url: t.Optional(t.String({ format: 'url' })),
    incident_types: t.Optional(
      t.Array(t.String(), {
        description:
          'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
      }),
    ),
    workflow: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String()),
          type: t.Optional(
            t.Literal('workflow_reference', {
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            }),
          ),
          name: t.Optional(
            t.String({ description: 'A descriptive name for the Incident Workflow' }),
          ),
          self: t.Optional(
            t.Union([
              t.String({
                format: 'url',
                description: 'the API show URL at which the object is accessible',
              }),
              t.Null(),
            ]),
          ),
          html_url: t.Optional(
            t.Union([
              t.String({
                format: 'url',
                description: 'a URL at which the entity is uniquely displayed in the Web app',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Workflow to start when this trigger is invoked' },
      ),
    ),
    services: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          summary: t.Optional(
            t.Union([
              t.String({
                description:
                  'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(
            t.Literal('service', {
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            }),
          ),
          self: t.Optional(
            t.Union([
              t.String({
                format: 'url',
                description: 'the API show URL at which the object is accessible',
              }),
              t.Null(),
            ]),
          ),
          html_url: t.Optional(
            t.Union([
              t.String({
                format: 'url',
                description: 'a URL at which the entity is uniquely displayed in the Web app',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
        },
      ),
    ),
    is_subscribed_to_all_services: t.Optional(
      t.Boolean({
        description: 'Indicates that the Trigger should be associated with All Services',
      }),
    ),
    permissions: t.Optional(
      t.Object(
        {
          restricted: t.Optional(
            t.Boolean({
              description:
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
            }),
          ),
          team_id: t.Optional(
            t.String({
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
    is_disabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
        deprecated: true,
      }),
    ),
  }),
])

export const CidrEntrySchema = t.Object(
  {
    cidr: t.String({
      pattern:
        '^((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)/([1-9]|[12]\\d|3[0-2])$',
      example: '192.168.1.0/24',
      description:
        'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 64,
          example: 'Office VPN',
          description:
            'An optional human-readable description for the entry. Limited to 64 characters.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A single CIDR entry within an IP allow list.' },
)

export const IpAllowListTargetSchema = t.Object(
  {
    type: t.Literal('surface', { description: 'The kind of target.' }),
    value: t.UnionEnum(['web', 'mobile'], {
      description: 'The surface to enforce the allow list on.',
      default: undefined,
    }),
  },
  {
    example: { type: 'surface', value: 'web' },
    description: 'A surface that the IP allow list is enforced on.',
  },
)

export const IpAllowListSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.Literal('ip_allow_list', {
        description: 'A string that determines the schema of the object.',
        default: 'ip_allow_list',
        readOnly: true,
      }),
    ),
    state: t.UnionEnum(['enabled', 'disabled'], {
      description:
        'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
      default: undefined,
    }),
    cidr_entries: t.Array(CidrEntrySchema, {
      maxItems: 100,
      description:
        'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
    }),
    targets: t.Array(IpAllowListTargetSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
    }),
  },
  {
    example: {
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
    description:
      "An IP allow list restricts access to a PagerDuty account's subdomain to a set\nof IPv4 CIDR ranges. Enforcement applies to the surfaces listed in\n`targets`.\n",
  },
)

export const IpAllowListUpdateSchema = t.Object(
  {
    type: t.Optional(t.Unknown()),
    state: t.Optional(t.Unknown()),
    cidr_entries: t.Optional(t.Unknown()),
    targets: t.Optional(t.Unknown()),
  },
  {
    description:
      'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
  },
)

export const StatusUpdateSchema = t.Object({
  id: t.Optional(t.String()),
  message: t.Optional(t.String({ description: 'The message of the status update.' })),
  created_at: t.Optional(
    t.String({ description: 'The date/time when this status update was created.' }),
  ),
  sender: t.Optional(UserReferenceSchema),
  subject: t.Optional(
    t.String({
      description:
        'The subject of the custom html email status update. Present if included in request body.',
    }),
  ),
  html_message: t.Optional(
    t.String({
      description:
        'The html content of the custom html email status update. Present if included in request body.',
    }),
  ),
})

export const WebhookObjectSchema = t.Intersect([
  ReferenceSchema,
  t.Object(
    { type: t.Optional(t.UnionEnum(['service', 'service_reference'], { default: undefined })) },
    { description: 'The webhook object (service) that the webhook belongs to.' },
  ),
])

export const OutboundIntegrationReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('outbound_integration_reference')) }),
])

export const WebhookSchema = t.Object(
  {
    endpoint_url: t.Optional(
      t.String({ format: 'url', description: 'The url endpoint the webhook payload is sent to.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the webhook.' })),
    webhook_object: t.Optional(WebhookObjectSchema),
    config: t.Optional(
      t.Object(
        {},
        {
          description:
            'The object that contains webhook configuration values depending on the webhook type specification.',
        },
      ),
    ),
    outbound_integration: t.Optional(OutboundIntegrationReferenceSchema),
  },
  {
    example: {
      id: 'PPGPXHO',
      type: 'webhook',
      summary: 'webhook',
      name: 'My Webhook',
      endpoint_url: 'https://example.com',
      webhook_object: { id: 'PNTDJ30', type: 'service_reference' },
      config: { anykey: 'anyvalue' },
      outbound_integration: { id: 'PJFWPEP', type: 'outbound_integration_reference' },
    },
    description: 'Information about the configured webhook.',
    readOnly: true,
  },
)

export const ActionSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      }),
    ),
    triggered_at: t.ReadonlyOptional(
      t.Date({ description: 'The date/time when this message was was sent.', readOnly: true }),
    ),
    webhook: t.Optional(WebhookSchema),
  },
  {
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  },
)

export const WebhookIncidentActionSchema = t.Intersect([
  ActionSchema,
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(
          [
            'incident.trigger',
            'incident.acknowledge',
            'incident.unacknowledge',
            'incident.resolve',
            'incident.assign',
            'incident.escalate',
            'incident.delegate',
            'incident.annotate',
          ],
          {
            description:
              'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
            default: undefined,
          },
        ),
      ),
      incident: t.Optional(IncidentSchema),
      log_entries: t.Optional(
        t.Array(
          t.Union([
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
      example: {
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
    },
  ),
])

export const WebhookReferenceSchema = t.Intersect([
  ReferenceSchema,
  t.Object({ type: t.Optional(t.Literal('webhook_reference')) }),
])

export const WebhookSubscriptionSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: t.Literal('webhook_subscription', {
    description: 'The type indicating the schema of the object.',
    default: 'webhook_subscription',
  }),
  active: t.Optional(
    t.Boolean({
      description: 'Determines whether this subscription will produce webhook events.',
      default: true,
    }),
  ),
  delivery_method: t.Object({
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    secret: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'The secret used to sign webhook payloads. Only provided on the initial create response.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    temporarily_disabled: t.Optional(
      t.Boolean({
        description:
          'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
      }),
    ),
    type: t.Literal('http_delivery_method', {
      description: 'Indicates the type of the delivery method.',
      default: 'http_delivery_method',
    }),
    url: t.String({ format: 'url', description: 'The destination URL for webhook delivery.' }),
    custom_headers: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'The header name' })),
          value: t.Optional(t.String({ description: 'The header value' })),
        }),
        {
          description:
            "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
        },
      ),
    ),
  }),
  description: t.Optional(
    t.String({ description: 'A short description of the webhook subscription.' }),
  ),
  events: t.Array(t.String(), {
    minItems: 1,
    uniqueItems: true,
    description: 'The set of outbound event types the webhook will receive.',
  }),
  filter: t.Object({
    id: t.Optional(
      t.String({
        description:
          'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
      }),
    ),
    type: t.UnionEnum(['account_reference', 'service_reference', 'team_reference'], {
      description: 'The type of object being used as the filter.',
      default: undefined,
    }),
  }),
  oauth_client: t.ReadonlyOptional(
    t.Object(
      {
        id: t.String({
          example: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
          description: 'The ID of the OAuth client',
        }),
        type: t.Literal('oauth_client_reference', {
          example: 'oauth_client_reference',
          description: 'The type of object being referenced',
          default: 'oauth_client_reference',
        }),
        summary: t.ReadonlyOptional(
          t.String({
            example: 'PagerDuty Webhook Integration',
            description:
              'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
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
})

export const WebhookSubscriptionUpdateSchema = t.Object({
  webhook_subscription: t.Optional(
    t.Object({
      description: t.Optional(
        t.String({ description: 'A short description of the webhook subscription.' }),
      ),
      events: t.Optional(
        t.Array(t.String(), {
          minItems: 1,
          uniqueItems: true,
          description: 'The set of outbound event types the subscription will receive.',
        }),
      ),
      filter: t.Optional(
        t.Object({
          id: t.Optional(
            t.String({
              description:
                'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['account_reference', 'service_reference', 'team_reference'], {
              description: 'The type of object being used as the filter.',
              default: undefined,
            }),
          ),
        }),
      ),
      active: t.Optional(
        t.Boolean({
          description:
            'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
        }),
      ),
      oauth_client_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const OAuthClientSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
      description: 'The ID of the OAuth client',
      readOnly: true,
    }),
  ),
  type: t.Literal('oauth_client', {
    example: 'oauth_client',
    description: 'The type of object being created',
    default: 'oauth_client',
  }),
  name: t.String({
    maxLength: 255,
    example: 'PagerDuty Webhook Integration',
    description: 'A human-readable name for the OAuth client',
  }),
  client_id: t.String({
    maxLength: 255,
    example: 'oauth-client-id',
    description: 'The OAuth client ID provided by the OAuth server',
  }),
  scope: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'read write',
        description: 'The OAuth scopes requested for this client',
      }),
      t.Null(),
    ]),
  ),
  token_url: t.String({
    format: 'uri',
    maxLength: 255,
    example: 'https://foo.oauth-server.com/oauth_token.do',
    description: 'The OAuth token endpoint URL',
  }),
  grant_type: t.Literal('client_credentials', {
    example: 'client_credentials',
    description: 'The OAuth grant type (currently only client_credentials is supported)',
  }),
  status: t.ReadonlyOptional(
    t.UnionEnum(['active', 'error'], {
      example: 'active',
      description: 'The current status of the OAuth client',
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const CreateOAuthClientRequestSchema = t.Object({
  oauth_client: t.Object({
    name: t.String({
      maxLength: 255,
      example: 'PagerDuty Webhook Integration',
      description: 'A human-readable name for the OAuth client',
    }),
    client_id: t.String({
      maxLength: 255,
      example: 'oauth-client-id',
      description: 'The OAuth client ID provided by the OAuth server',
    }),
    client_secret: t.String({
      maxLength: 255,
      example: 'oauth-secret-id',
      description: 'The OAuth client secret provided by the OAuth server',
    }),
    scope: t.Optional(
      t.String({
        maxLength: 255,
        example: 'read write',
        description: 'The OAuth scopes requested for this client',
      }),
    ),
    token_url: t.String({
      format: 'uri',
      maxLength: 255,
      example: 'https://foo.oauth-server.com/oauth_token.do',
      description: 'The OAuth token endpoint URL',
    }),
    grant_type: t.Literal('client_credentials', {
      example: 'client_credentials',
      description: 'The OAuth grant type (currently only client_credentials is supported)',
    }),
  }),
})

export const UpdateOAuthClientRequestSchema = t.Object({
  oauth_client: t.Object({
    name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Updated ServiceNow Integration',
        description: 'A human-readable name for the OAuth client',
      }),
    ),
    client_id: t.Optional(
      t.String({
        maxLength: 255,
        example: 'oauth-client-id',
        description: 'The OAuth client ID provided by the OAuth server',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        maxLength: 255,
        example: 'oauth-secret-id',
        description: 'The OAuth client secret provided by the OAuth server',
      }),
    ),
    scope: t.Optional(
      t.String({
        maxLength: 255,
        example: 'read write admin',
        description: 'The OAuth scopes requested for this client',
      }),
    ),
    token_url: t.Optional(
      t.String({
        format: 'uri',
        maxLength: 255,
        example: 'https://foo.oauth-server.com/oauth_token.do',
        description: 'The OAuth token endpoint URL',
      }),
    ),
    grant_type: t.Optional(
      t.Literal('client_credentials', {
        example: 'client_credentials',
        description: 'The OAuth grant type (currently only client_credentials is supported)',
      }),
    ),
  }),
})

export const WebhooksV1ServiceSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the service.', readOnly: true })),
    html_url: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
    deleted_at: t.ReadonlyOptional(
      t.Date({
        description: 'The date/time the service was deleted, if it has been removed.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the service.', readOnly: true }),
    ),
  },
  { description: 'The service on which the incident occurred.' },
)

export const WebhooksV1AssignedToUserSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: "The user's name.", readOnly: true })),
    email: t.ReadonlyOptional(
      t.String({ format: 'email', description: "The user's email address.", readOnly: true }),
    ),
    html_url: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
  },
  { description: 'The user assigned to the incident.', readOnly: true },
)

export const WebhooksV1AssignedToSchema = t.Object(
  {
    at: t.Optional(t.Date({ description: 'Time at which the assignment was created.' })),
    object: t.Optional(
      t.Intersect([
        WebhooksV1AssignedToUserSchema,
        t.Object({ type: t.Optional(t.Literal('user')) }),
      ]),
    ),
  },
  { readOnly: true },
)

export const WebhooksV1IncidentDataSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    incident_number: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of the incident. This is unique across the account.',
        readOnly: true,
      }),
    ),
    created_on: t.ReadonlyOptional(
      t.Date({ description: 'The date/time the incident was first triggered.', readOnly: true }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['triggered', 'acknowledged', 'resolved'], {
        description: 'The current status of the incident.',
        readOnly: true,
        default: undefined,
      }),
    ),
    html_url: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
    incident_key: t.ReadonlyOptional(
      t.String({ description: "The incident's de-duplication key.", readOnly: true }),
    ),
    service: t.Optional(WebhooksV1ServiceSchema),
    assigned_to_user: t.Optional(WebhooksV1AssignedToUserSchema),
    assigned_to: t.ReadonlyOptional(t.Array(WebhooksV1AssignedToSchema, { readOnly: true })),
    trigger_summary_data: t.ReadonlyOptional(
      t.Object({ subject: t.ReadonlyOptional(t.String({ readOnly: true })) }, { readOnly: true }),
    ),
    trigger_details_html_url: t.ReadonlyOptional(t.String({ format: 'url', readOnly: true })),
    last_status_change_on: t.ReadonlyOptional(
      t.Date({
        description: 'The time at which the status of the incident last changed.',
        readOnly: true,
      }),
    ),
    last_status_change_by: t.Optional(WebhooksV1AssignedToUserSchema),
    number_of_escalations: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of times the incident has been escalated.',
        readOnly: true,
      }),
    ),
    urgency: t.ReadonlyOptional(
      t.UnionEnum(['high', 'low'], { readOnly: true, default: undefined }),
    ),
  },
  { description: 'The incident details at the time of the state change.', readOnly: true },
)

export const WebhooksV1MessageSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'incident.trigger',
          'incident.acknowledge',
          'incident.unacknowledge',
          'incident.resolve',
          'incident.assign',
          'incident.escalate',
          'incident.delegate',
        ],
        {
          description: 'The type of action being reported by this message.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    created_on: t.ReadonlyOptional(
      t.Date({ description: 'The date/time when the incident changed state.', readOnly: true }),
    ),
    data: t.Optional(t.Object({ incident: t.Optional(WebhooksV1IncidentDataSchema) })),
  },
  {
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  },
)

export const NotificationSubscriberSchema = t.Object(
  {
    subscriber_id: t.Optional(t.String({ description: 'The ID of the entity being subscribed' })),
    subscriber_type: t.Optional(
      t.UnionEnum(['user', 'team'], {
        description: 'The type of the entity being subscribed',
        default: undefined,
      }),
    ),
  },
  {
    example: { subscriber_id: 'PD1234', subscriber_type: 'user' },
    title: 'NotificationSubscriber',
    description: 'A reference of a subscriber entity.',
  },
)

export const NotificationSubscriberWithContextSchema = t.Object(
  {
    subscriber_id: t.Optional(t.String({ description: 'The ID of the entity being subscribed' })),
    subscriber_type: t.Optional(
      t.UnionEnum(['user', 'team'], {
        description: 'The type of the entity being subscribed',
        default: undefined,
      }),
    ),
    has_indirect_subscription: t.Optional(
      t.Boolean({
        description:
          'If this subcriber has an indirect subscription to this incident via another object',
      }),
    ),
    subscribed_via: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            id: t.Optional(
              t.String({ description: 'The id of the object this subscriber is subscribed via' }),
            ),
            name: t.Optional(
              t.String({ description: 'The type of the object this subscriber is subscribed via' }),
            ),
          }),
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: { subscriber_id: 'PD1234', subscriber_type: 'user' },
    title: 'NotificationSubscriberWithContext',
    description: 'A reference of a subscriber entity with additional subscription context.',
  },
)

export const NotificationSubscribableSchema = t.Object(
  {
    subscribable_id: t.Optional(t.String({ description: 'The ID of the entity to subscribe to' })),
    subscribable_type: t.Optional(
      t.UnionEnum(['incident', 'business_service'], {
        description: 'The type of the entity being subscribed to',
        default: undefined,
      }),
    ),
  },
  {
    example: { subscribable_id: 'PD1234', subscribable_type: 'incident' },
    title: 'NotificationSubscribable',
    description: 'A reference of a subscribable entity.',
  },
)

export const NotificationSubscriptionSchema = t.Object(
  {
    subscriber_id: t.Optional(t.String({ description: 'The ID of the entity being subscribed' })),
    subscriber_type: t.Optional(
      t.UnionEnum(['user', 'team'], {
        description: 'The type of the entity being subscribed',
        default: undefined,
      }),
    ),
    subscribable_id: t.Optional(
      t.String({ description: 'The ID of the entity being subscribed to' }),
    ),
    subscribable_type: t.Optional(
      t.UnionEnum(['incident', 'business_service'], {
        description: 'The type of the entity being subscribed to',
        default: undefined,
      }),
    ),
    account_id: t.Optional(
      t.String({ description: 'The ID of the account belonging to the subscriber entity' }),
    ),
  },
  {
    title: 'NotificationSubscription',
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
  },
)

export const NotificationSubscriptionWithContextSchema = t.Object(
  {
    subscriber_id: t.Optional(t.String({ description: 'The ID of the entity being subscribed' })),
    subscriber_type: t.Optional(
      t.UnionEnum(['user', 'team'], {
        description: 'The type of the entity being subscribed',
        default: undefined,
      }),
    ),
    subscribable_id: t.Optional(
      t.String({ description: 'The ID of the entity being subscribed to' }),
    ),
    subscribable_type: t.Optional(
      t.UnionEnum(['incident', 'business_service'], {
        description: 'The type of the entity being subscribed to',
        default: undefined,
      }),
    ),
    account_id: t.Optional(t.String({ description: 'The type of the entity being subscribed to' })),
    result: t.Optional(
      t.UnionEnum(['success', 'duplicate', 'unauthorized'], {
        description: 'The resulting status of the subscription',
        default: undefined,
      }),
    ),
  },
  {
    title: 'NotificationSubscriptionWithContext',
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
  },
)

export const AlertGroupingSettingSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'An optional description in string that provides more information about an AlertGroupingSetting object.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['content_based', 'content_based_intelligent', 'intelligent', 'time'], {
        default: undefined,
      }),
    ),
    config: t.Optional(
      t.Union([
        ContentBasedAlertGroupingConfigurationSchema,
        ContentBasedIntelligentAlertGroupingConfigurationSchema,
        t.Object(
          {
            timeout: t.Optional(
              t.Integer({
                minimum: 60,
                maximum: 86400,
                description:
                  'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
              }),
            ),
          },
          {
            title: 'Time Grouping',
            description: 'The configuration for Time Based Alert Grouping',
          },
        ),
        t.Object(
          {
            time_window: t.Optional(
              t.Integer({
                minimum: 300,
                maximum: 3600,
                description:
                  'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
              }),
            ),
            recommended_time_window: t.ReadonlyOptional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
                readOnly: true,
              }),
            ),
            iag_fields: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array of strings which represent the iag fields with which to intelligently group against.',
                default: ['summary'],
              }),
            ),
          },
          {
            title: 'Intelligent Grouping',
            description: 'The configuration for Intelligent Alert Grouping',
          },
        ),
      ]),
    ),
    services: t.Optional(
      t.Array(ServiceReferenceSchema, {
        description:
          'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        description: 'The ISO8601 date/time an AlertGroupingSetting got created at.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        description: 'The ISO8601 date/time an AlertGroupingSetting last got updated at.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
  },
)

export const RelatedIncidentServiceDependencyBaseSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ description: 'The ID of the Service referenced.', readOnly: true }),
  ),
  type: t.Optional(
    t.UnionEnum(['business_service_reference', 'technical_service_reference'], {
      description: 'The type of the related Service.',
      default: undefined,
    }),
  ),
  self: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const RelatedIncidentMachineLearningRelationshipSchema = t.Object(
  {
    grouping_classification: t.Optional(
      t.UnionEnum(['similar_contents', 'prior_feedback'], {
        description:
          'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
        default: undefined,
      }),
    ),
    user_feedback: t.Optional(
      t.Object(
        {
          positive_feedback_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of times Users agreed that the Incidents are related.',
            }),
          ),
          negative_feedback_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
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
    description:
      'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
  },
)

export const RelatedIncidentServiceDependencyRelationshipSchema = t.Object(
  {
    dependent_services: t.Optional(t.Array(RelatedIncidentServiceDependencyBaseSchema)),
    supporting_services: t.Optional(t.Array(RelatedIncidentServiceDependencyBaseSchema)),
  },
  {
    description:
      'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
  },
)

export const HandoffNotificationRuleSchema = t.Object(
  {
    id: t.Readonly(t.String({ readOnly: true })),
    notify_advance_in_minutes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The delay before firing the rule, in minutes.',
      }),
    ),
    handoff_type: t.UnionEnum(['both', 'oncall', 'offcall'], {
      description: 'The type of handoff being created.',
      default: 'both',
    }),
    contact_method: ContactMethodReferenceSchema,
  },
  {
    example: {
      id: 'PXPGF42',
      notify_advance_in_minutes: 180,
      handoff_type: 'both',
      contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
    },
    description: 'A rule for contacting the user for Handoff Notifications.',
  },
)

export const OrchestrationIntegrationSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ description: 'ID of the Integration.', readOnly: true })),
  label: t.Optional(t.String({ description: 'Name of the Integration.' })),
  parameters: t.ReadonlyOptional(
    t.Object(
      {
        routing_key: t.ReadonlyOptional(
          t.String({
            description: 'Routing Key used to send Events to this Orchestration',
            readOnly: true,
          }),
        ),
        type: t.ReadonlyOptional(t.String({ default: 'global', readOnly: true })),
      },
      { readOnly: true },
    ),
  ),
})

export const OrchestrationSchema = t.Object({
  id: t.ReadonlyOptional(t.String({ description: 'ID of the Orchestration.', readOnly: true })),
  self: t.ReadonlyOptional(
    t.String({
      format: 'url',
      description: 'The API show URL at which the object is accessible',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the Orchestration.' })),
  description: t.Optional(
    t.String({ description: "A description of this Orchestration's purpose." }),
  ),
  team: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String()),
        type: t.ReadonlyOptional(
          t.String({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          }),
        ),
        self: t.ReadonlyOptional(
          t.String({
            format: 'url',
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
  integrations: t.ReadonlyOptional(t.Array(OrchestrationIntegrationSchema, { readOnly: true })),
  routes: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of different Service Orchestration being routed to',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date the Orchestration was created at.', readOnly: true }),
  ),
  created_by: t.ReadonlyOptional(
    t.Object(
      {
        id: t.ReadonlyOptional(t.String({ readOnly: true })),
        type: t.ReadonlyOptional(
          t.String({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          }),
        ),
        self: t.ReadonlyOptional(
          t.String({
            format: 'url',
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          }),
        ),
      },
      { description: 'Reference to the user that has created the Orchestration.', readOnly: true },
    ),
  ),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date the Orchestration was last updated.', readOnly: true }),
  ),
  updated_by: t.ReadonlyOptional(
    t.Object(
      {
        id: t.ReadonlyOptional(t.String({ readOnly: true })),
        type: t.ReadonlyOptional(
          t.String({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          }),
        ),
        self: t.ReadonlyOptional(
          t.String({
            format: 'url',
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
  version: t.ReadonlyOptional(
    t.String({ description: 'Version of the Orchestration.', readOnly: true }),
  ),
})

export const OrchestrationCacheVariableTriggerEventCountSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      configuration: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('trigger_event_count', {
              description:
                'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
            }),
          ),
          ttl_seconds: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
            }),
          ),
        }),
      ),
      conditions: t.Optional(
        t.Array(
          t.Object({
            expression: t.Optional(
              t.String({
                example: "event.summary matches part 'my service error'",
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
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
  { title: 'Trigger Event Count' },
)

export const OrchestrationCacheVariableRecentValueSchema = t.Intersect(
  [
    t.Object({
      id: t.ReadonlyOptional(t.String({ readOnly: true })),
      name: t.String({ description: 'The name of the Cache Variable' }),
      disabled: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
        }),
      ),
      created_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time the object was created.', readOnly: true }),
      ),
      created_by: t.ReadonlyOptional(
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that created the object.', readOnly: true },
        ),
      ),
      updated_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
      ),
      updated_by: t.ReadonlyOptional(
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that last updated the object.', readOnly: true },
        ),
      ),
    }),
    t.Object({
      configuration: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('recent_value', {
              description:
                'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
            }),
          ),
          source: t.Optional(
            t.String({
              example: 'event.summary',
              description:
                'The path to the event field where the regex will be applied to extract a value.',
            }),
          ),
          regex: t.Optional(
            t.String({
              description:
                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
            }),
          ),
        }),
      ),
      conditions: t.Optional(
        t.Array(
          t.Object({
            expression: t.Optional(
              t.String({
                example: "event.summary matches part 'my service error'",
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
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
  { title: 'Recent Value' },
)

export const OrchestrationCacheVariableExternalDataSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      configuration: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('external_data', {
              description:
                'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
            }),
          ),
          data_type: t.Optional(
            t.UnionEnum(['string', 'number', 'boolean'], {
              description:
                'The type of data that will eventually be set for this cache variable via an API request.\n',
              default: undefined,
            }),
          ),
          ttl_seconds: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
            }),
          ),
        }),
      ),
      data_endpoint: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          description:
            'The endpoint that can be used to manage the data for an `external_data` type cache variable',
          readOnly: true,
        }),
      ),
    }),
  ],
  { title: 'External Data' },
)

export const OrchestrationGlobalSchema = t.Intersect([
  t.Object({
    orchestration_path: t.Object({
      type: t.ReadonlyOptional(t.String({ default: 'service', readOnly: true })),
      parent: t.ReadonlyOptional(
        t.Object(
          {
            id: t.ReadonlyOptional(
              t.String({
                description: 'ID of the object these Orchestration Rules belongs to.',
                readOnly: true,
              }),
            ),
            type: t.ReadonlyOptional(
              t.String({
                description: 'A string that determines the schema of the parent object',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the parent object is accessible',
                readOnly: true,
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
      sets: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.Optional(
                t.String({
                  description:
                    'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
                  default: 'start',
                }),
              ),
              rules: t.Optional(
                t.Array(
                  t.Object({
                    id: t.ReadonlyOptional(
                      t.String({ description: 'ID of the rule', readOnly: true }),
                    ),
                    label: t.Optional(
                      t.String({ description: "A description of this rule's purpose." }),
                    ),
                    conditions: t.Optional(
                      t.Array(
                        t.Object({
                          expression: t.Optional(
                            t.String({
                              example: "event.summary matches part 'my service error'",
                              description: 'A PCL condition string',
                            }),
                          ),
                        }),
                        {
                          description:
                            'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                        },
                      ),
                    ),
                    actions: t.Optional(
                      t.Object(
                        {},
                        {
                          description:
                            'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
                        },
                      ),
                    ),
                    disabled: t.Optional(
                      t.Boolean({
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
      catch_all: t.Optional(
        t.Object(
          {
            actions: t.Optional(
              t.Object(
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
      created_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time the object was created.', readOnly: true }),
      ),
      created_by: t.ReadonlyOptional(
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that created the object.', readOnly: true },
        ),
      ),
      updated_at: t.ReadonlyOptional(
        t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
      ),
      updated_by: t.ReadonlyOptional(
        t.Object(
          {
            id: t.ReadonlyOptional(t.String({ readOnly: true })),
            type: t.ReadonlyOptional(
              t.String({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user that last updated the object.', readOnly: true },
        ),
      ),
      version: t.ReadonlyOptional(
        t.String({ description: 'Version of these Orchestration Rules', readOnly: true }),
      ),
    }),
  }),
  t.Object(
    {
      orchestration_path: t.Optional(
        t.Object({
          type: t.Optional(t.Unknown()),
          parent: t.Optional(
            t.Object({
              id: t.Optional(t.Unknown()),
              type: t.Optional(t.Literal('event_orchestration_reference')),
            }),
          ),
          sets: t.Optional(
            t.Array(
              t.Object({
                rules: t.Optional(
                  t.Array(
                    t.Object({
                      actions: t.Optional(
                        t.Intersect([
                          t.Object({
                            route_to: t.Optional(
                              t.String({
                                description:
                                  'The ID of a Set from this Global Orchestration whose rules you also want to use with event that match this rule.',
                              }),
                            ),
                          }),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                          t.Unknown(),
                        ]),
                      ),
                    }),
                  ),
                ),
              }),
              {
                description:
                  'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
              },
            ),
          ),
          catch_all: t.Optional(
            t.Object(
              {
                actions: t.Optional(
                  t.Intersect([
                    t.Object({
                      suppress: t.Optional(
                        t.Boolean({
                          description:
                            'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                        }),
                      ),
                      suspend: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                        }),
                      ),
                      drop_event: t.Optional(
                        t.Boolean({
                          description:
                            'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
                        }),
                      ),
                    }),
                    t.Object({
                      priority: t.Optional(
                        t.String({
                          example: 'P53ZZH5',
                          description:
                            'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                        }),
                      ),
                      escalation_policy: t.Optional(
                        t.String({
                          example: 'PQOMK4S',
                          description:
                            "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                        }),
                      ),
                      annotate: t.Optional(
                        t.String({
                          description:
                            'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                        }),
                      ),
                    }),
                    t.Unknown(),
                    t.Object({
                      automation_actions: t.Optional(
                        t.Array(
                          t.Object({
                            name: t.Optional(t.String({ description: 'The name of the Webhook.' })),
                            url: t.Optional(
                              t.String({
                                description:
                                  "The API endpoint where PagerDuty's servers will send the webhook request.",
                              }),
                            ),
                            auto_send: t.Optional(
                              t.Boolean({
                                description:
                                  "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                                default: false,
                              }),
                            ),
                            headers: t.Optional(
                              t.Array(
                                t.Object({
                                  key: t.Optional(t.String()),
                                  value: t.Optional(
                                    t.String({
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
                            trigger_types: t.Optional(
                              t.Array(
                                t.UnionEnum(
                                  ['alert_triggered', 'alert_suppressed', 'alert_suspended'],
                                  { default: undefined },
                                ),
                                {
                                  minItems: 1,
                                  maxItems: 1,
                                  uniqueItems: true,
                                  description:
                                    'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                                },
                              ),
                            ),
                            parameters: t.Optional(
                              t.Array(
                                t.Object({
                                  key: t.Optional(t.String()),
                                  value: t.Optional(
                                    t.String({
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
                    t.Object({
                      incident_type: t.Optional(
                        t.Union([
                          t.String({
                            example: 'PT10C33',
                            description:
                              'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                          }),
                          t.Null(),
                        ]),
                      ),
                    }),
                    t.Object({
                      incident_custom_field_updates: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(
                              t.String({
                                example: 'PEXCK89',
                                description:
                                  'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                              }),
                            ),
                            value: t.Optional(
                              t.String({
                                example: 'High CPU on server',
                                description:
                                  'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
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
    { example: { $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse/value' } },
  ),
])

export const OrchestrationRouterSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      orchestration_path: t.Optional(
        t.Object({
          type: t.Optional(t.Unknown()),
          parent: t.Optional(
            t.Object({
              id: t.Optional(t.Unknown()),
              type: t.Optional(t.Literal('event_orchestration_reference')),
            }),
          ),
          sets: t.Optional(
            t.Array(
              t.Object({
                rules: t.Optional(
                  t.Array(
                    t.Object({
                      actions: t.Optional(
                        t.Object({
                          route_to: t.Optional(
                            t.String({
                              example: 'PSI2I2O',
                              description:
                                'The ID of the target Service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
                            }),
                          ),
                          dynamic_route_to: t.Optional(
                            t.Object(
                              {
                                source: t.Optional(
                                  t.String({
                                    example: 'event.summary',
                                    description: 'The path to a field in an event.',
                                  }),
                                ),
                                regex: t.Optional(
                                  t.String({
                                    example: '(.*)',
                                    description:
                                      'A RE2 regular expression, used to extract a value from the source field.',
                                  }),
                                ),
                                lookup_by: t.Optional(
                                  t.UnionEnum(['service_name', 'service_id'], {
                                    description:
                                      "Indicates whether the extracted value from the source is a service's name or ID.",
                                    default: undefined,
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Use the contents of an event payload to dynamically route an event to the target service. Available to AIOps customers. Note it can only be used once in the Router, and only in the first rule. The dynamic_route_to rule cannot have conditions or a route_to action defined. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                              },
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              {
                minItems: 1,
                maxItems: 1,
                description:
                  'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
              },
            ),
          ),
          catch_all: t.Optional(
            t.Object(
              {
                actions: t.Optional(
                  t.Object({
                    route_to: t.Optional(
                      t.String({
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
      example: {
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
  ),
])

export const OrchestrationUnroutedSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      orchestration_path: t.Optional(
        t.Object({
          type: t.Optional(t.Unknown()),
          parent: t.Optional(
            t.Object({
              id: t.Optional(t.Unknown()),
              type: t.Optional(t.Literal('event_orchestration_reference')),
            }),
          ),
          sets: t.Optional(
            t.Array(
              t.Object({
                rules: t.Optional(
                  t.Array(
                    t.Object({
                      actions: t.Optional(
                        t.Intersect([
                          t.Object({
                            route_to: t.Optional(
                              t.String({
                                description:
                                  'The ID of a Set from this Unrouted Orchestration whose rules you also want to use with event that match this rule.',
                              }),
                            ),
                          }),
                          t.Unknown(),
                        ]),
                      ),
                    }),
                  ),
                ),
              }),
              {
                description:
                  'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
              },
            ),
          ),
          catch_all: t.Optional(
            t.Object({
              actions: t.Optional(
                t.Object({
                  severity: t.Optional(
                    t.UnionEnum(['info', 'error', 'warning', 'critical'], {
                      description: 'Set the severity of the resulting alert.',
                      default: undefined,
                    }),
                  ),
                  event_action: t.Optional(
                    t.UnionEnum(['trigger', 'resolve'], {
                      description: 'Set whether the resulting alert status is trigger or resolve.',
                      default: undefined,
                    }),
                  ),
                  variables: t.Optional(
                    t.Array(
                      t.Object({
                        name: t.Optional(
                          t.String({
                            example: 'server_name',
                            description: 'The name of the variable',
                          }),
                        ),
                        path: t.Optional(
                          t.String({
                            example: 'event.summary',
                            description: 'Path to a field in an event, in dot-notation.',
                          }),
                        ),
                        type: t.Optional(
                          t.Literal('regex', {
                            description:
                              'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                          }),
                        ),
                        value: t.Optional(
                          t.String({
                            example: 'High CPU on (.*) server',
                            description:
                              'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                          }),
                        ),
                      }),
                      {
                        description:
                          'Populate variables from event payloads and use those variables in other event actions.',
                      },
                    ),
                  ),
                  extractions: t.Optional(
                    t.Array(
                      t.Union([
                        t.Object(
                          {
                            target: t.Optional(
                              t.String({
                                example: 'event.summary',
                                description:
                                  'The PD-CEF field that will be set with the value from the template.',
                              }),
                            ),
                            template: t.Optional(
                              t.String({
                                example: 'High CPU on {{hostname}} server',
                                description:
                                  'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                              }),
                            ),
                          },
                          { description: 'Use a template string & variables' },
                        ),
                        t.Object(
                          {
                            target: t.Optional(
                              t.String({
                                example: 'event.custom_details.server',
                                description:
                                  'The PD-CEF field that will be set with the value from the regex.',
                              }),
                            ),
                            regex: t.Optional(
                              t.String({
                                example: 'High CPU on (.*) server',
                                description:
                                  'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                              }),
                            ),
                            source: t.Optional(
                              t.String({
                                example: 'event.summary',
                                description:
                                  'The path to the event field where the regex will be applied to extract a value.',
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
      example: {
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
  ),
])

export const ServiceOrchestrationSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      orchestration_path: t.Optional(
        t.Intersect([
          t.Object({
            migrated_at: t.ReadonlyOptional(
              t.Date({
                description:
                  "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_by: t.ReadonlyOptional(
              t.Object(
                {
                  id: t.ReadonlyOptional(t.String({ readOnly: true })),
                  type: t.ReadonlyOptional(
                    t.String({
                      description:
                        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                      readOnly: true,
                    }),
                  ),
                  self: t.ReadonlyOptional(
                    t.String({
                      format: 'url',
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
            migrated_from: t.ReadonlyOptional(
              t.Object(
                {
                  id: t.ReadonlyOptional(t.String({ readOnly: true })),
                  type: t.ReadonlyOptional(
                    t.String({
                      description:
                        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                      readOnly: true,
                    }),
                  ),
                  self: t.ReadonlyOptional(
                    t.String({
                      format: 'url',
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
            migrated_status: t.ReadonlyOptional(
              t.Literal('completed', {
                description:
                  "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_via: t.ReadonlyOptional(
              t.UnionEnum(['API', 'UI'], {
                description:
                  'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                readOnly: true,
                default: undefined,
              }),
            ),
          }),
          t.Object({
            type: t.Optional(t.Unknown()),
            parent: t.Optional(
              t.Object({
                id: t.Optional(t.Unknown()),
                type: t.Optional(t.Literal('service_reference')),
              }),
            ),
            sets: t.Optional(
              t.Array(
                t.Object({
                  rules: t.Optional(
                    t.Array(
                      t.Object({
                        actions: t.Optional(
                          t.Intersect([
                            t.Object({
                              route_to: t.Optional(
                                t.String({
                                  description:
                                    'The ID of a Set from this Service Orchestration whose rules you also want to use with event that match this rule.',
                                }),
                              ),
                            }),
                            t.Unknown(),
                            t.Unknown(),
                            t.Unknown(),
                            t.Unknown(),
                            t.Unknown(),
                            t.Unknown(),
                            t.Unknown(),
                          ]),
                        ),
                      }),
                    ),
                  ),
                }),
                {
                  description:
                    'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
                },
              ),
            ),
            catch_all: t.Optional(
              t.Object({
                actions: t.Optional(
                  t.Intersect([
                    t.Object({
                      suppress: t.Optional(
                        t.Boolean({
                          description:
                            'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                        }),
                      ),
                      suspend: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                        }),
                      ),
                    }),
                    t.Unknown(),
                    t.Unknown(),
                    t.Object({
                      pagerduty_automation_actions: t.Optional(
                        t.Array(
                          t.Object({
                            action_id: t.Optional(
                              t.String({ description: 'Automation Action ID' }),
                            ),
                            trigger_types: t.Optional(
                              t.Array(
                                t.UnionEnum(
                                  ['alert_triggered', 'alert_suppressed', 'alert_suspended'],
                                  { default: undefined },
                                ),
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
                    t.Unknown(),
                    t.Unknown(),
                    t.Unknown(),
                  ]),
                ),
              }),
            ),
          }),
        ]),
      ),
    },
    {
      example: {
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
                      { source: 'event.source', regex: 'www (.*) service', target: 'event.source' },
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
                    incident_custom_field_updates: [{ id: 'PEXCK89', value: '#my-team-channel' }],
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
    },
  ),
])

export const OrchestrationWarningIneligibleSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'A description of the warning and any potential side effects.' }),
    ),
    rule_id: t.Optional(t.String({ description: 'The ID of the rule using the feature.' })),
    feature: t.Optional(
      t.String({
        description:
          'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
      }),
    ),
    feature_type: t.Optional(
      t.String({
        description:
          "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
      }),
    ),
    warning_type: t.Optional(
      t.UnionEnum(['forbidden_feature', 'invalid_routing'], {
        description: 'The type of warning that is being returned for the rule.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'This rule is using a feature that is currently unavailable on the current account plan.',
  },
)

export const OrchestrationWarningInvalidDataSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'A description of the warning and any potential side effects.' }),
    ),
    rule_id: t.Optional(t.String({ description: 'The ID of the rule using the feature.' })),
    feature: t.Optional(
      t.String({
        description:
          'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
      }),
    ),
    feature_type: t.Optional(
      t.String({
        description:
          'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
      }),
    ),
    warning_type: t.Optional(
      t.Literal('invalid_data', {
        description: 'The type of warning that is being returned for the rule.',
      }),
    ),
  },
  { description: 'This rule includes invalid data for a feature item.' },
)

export const EditableTemplateSchema = t.Object({
  template_type: t.Optional(
    t.Literal('status_update', {
      description:
        'The type of template (`status_update` is the only supported template at this time)',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the template' })),
  description: t.Optional(
    t.Union([t.String({ description: 'Description of the template' }), t.Null()]),
  ),
  templated_fields: t.Optional(
    t.Object({
      email_subject: t.Optional(
        t.Union([t.String({ description: 'The subject of the e-mail' }), t.Null()]),
      ),
      email_body: t.Optional(
        t.Union([t.String({ description: 'The HTML body of the e-mail message' }), t.Null()]),
      ),
      message: t.Optional(
        t.Union([
          t.String({
            description: 'The short-message of the template (SMS, Push notification, Slack,\netc)',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const TemplateSchema = t.Intersect([
  EditableTemplateSchema,
  t.Object({
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    summary: t.ReadonlyOptional(
      t.Union([
        t.String({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    self: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'url',
          description: 'the API show URL at which the object is accessible',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    html_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'url',
          description: 'a URL at which the entity is uniquely displayed in the Web app',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(t.Literal('template')),
    created_by: t.Optional(
      t.Union(
        [
          UserReferenceSchema,
          t.Intersect([
            ReferenceSchema,
            t.Object({ type: t.Optional(t.Literal('account_reference')) }),
          ]),
        ],
        { description: 'User/Account object reference of the creator' },
      ),
    ),
    updated_by: t.Optional(
      t.Union([UserReferenceSchema, t.Unknown()], {
        description: 'User/Account object reference of the updator',
      }),
    ),
  }),
])

export const RenderedTemplateSchema = t.Object({
  templated_fields: t.Optional(
    t.Object({
      email_subject: t.Optional(t.String({ description: 'The rendered e-mail subject' })),
      email_body: t.Optional(t.String({ description: 'The rendered e-mail body' })),
      message: t.Optional(
        t.String({ description: 'The rendered short message (SMS, Push, Slack, etc)' }),
      ),
    }),
  ),
  warnings: t.Optional(
    t.Object(
      {
        email_subject: t.Optional(
          t.Array(t.String(), { description: 'List of warnings for email_subject' }),
        ),
        email_body: t.Optional(
          t.Array(t.String(), { description: 'List of warnings for email_body' }),
        ),
        message: t.Optional(
          t.Array(t.String(), { description: 'List of warnings for message field' }),
        ),
      },
      {
        description:
          'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
      },
    ),
  ),
  errors: t.Optional(t.Array(t.String(), { description: 'List of errors' })),
})

export const StatusUpdateTemplateInputSchema = t.Object({
  incident_id: t.Optional(t.String({ description: 'The incident id to render the template for' })),
  status_update: t.Optional(
    t.Object({
      message: t.Optional(
        t.String({
          description: 'An optional status update message that will be sent to the template',
        }),
      ),
    }),
  ),
  external: t.Optional(t.Unknown()),
})

export const CustomFieldsFieldSchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the object was created at.', readOnly: true }),
  ),
  data_type: t.Optional(t.Unknown()),
  default_value: t.Optional(t.Unknown()),
  description: t.Optional(t.Unknown()),
  display_name: t.Optional(t.Unknown()),
  field_type: t.Optional(t.Unknown()),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  name: t.Optional(t.Unknown()),
  self: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  summary: t.ReadonlyOptional(
    t.Union([
      t.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  type: t.ReadonlyOptional(t.Literal('field', { readOnly: true })),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
  ),
})

export const CustomFieldsEditableFieldSchema = t.Object({
  display_name: t.Optional(t.Unknown()),
  description: t.Optional(t.Unknown()),
  default_value: t.Optional(t.Unknown()),
  enabled: t.Optional(
    t.Union([t.Literal(true), t.Literal(false)], { description: 'Whether the field is enabled.' }),
  ),
})

export const CustomFieldsFieldOptionSchema = t.Intersect([
  CustomFieldsEditableFieldOptionSchema,
  t.Object({}),
])

export const CustomFieldsFieldWithOptionsSchema = t.Object({
  created_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the object was created at.', readOnly: true }),
  ),
  data_type: t.Optional(t.Unknown()),
  default_value: t.Optional(t.Unknown()),
  description: t.Optional(t.Unknown()),
  display_name: t.Optional(t.Unknown()),
  field_options: t.Optional(
    t.Union([
      t.Array(CustomFieldsFieldOptionSchema, {
        description: 'The fixed list of value options that may be stored in this field.',
      }),
      t.Null(),
    ]),
  ),
  field_type: t.Optional(t.Unknown()),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  name: t.Optional(t.Unknown()),
  self: t.ReadonlyOptional(
    t.Union([
      t.String({
        format: 'url',
        description: 'The API show URL at which the object is accessible',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  summary: t.ReadonlyOptional(
    t.Union([
      t.String({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  type: t.ReadonlyOptional(t.Literal('field', { readOnly: true })),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The date/time the object was last updated.', readOnly: true }),
  ),
})

export const CustomFieldsFieldValueSchema = t.Object({
  id: t.String({ description: 'Id of the field.' }),
  name: t.String({
    maxLength: 50,
    title: 'Field Name',
    description:
      'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
  }),
  type: t.Literal('field_value', { description: 'Determines the type of the reference.' }),
  display_name: t.String({
    maxLength: 50,
    description: 'The human-readable name of the field. This must be unique across an account.',
  }),
  field_type: t.UnionEnum(
    ['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'],
    {
      description:
        'The type of data this field contains. In combination with the `data_type` field.',
      default: undefined,
    },
  ),
  data_type: t.UnionEnum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'], {
    description: 'The kind of data the custom field is allowed to contain.',
    default: undefined,
  }),
  description: t.Union([
    t.String({ maxLength: 1000, description: 'A description of the data this field contains.' }),
    t.Null(),
  ]),
  value: t.Union([
    t.Object({ value: t.Optional(t.Union([t.Boolean(), t.Null()])) }, { title: 'Boolean' }),
    t.Object({ value: t.Optional(t.Union([t.Number(), t.Null()])) }, { title: 'Float' }),
    t.Object(
      { value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])) },
      { title: 'Integer' },
    ),
    t.Object(
      {
        value: t.Optional(
          t.Union([
            t.Union([t.String({ maxLength: 200 }), t.Null()]),
            t.Union([
              t.Array(t.String({ maxLength: 200 }), { maxItems: 10, uniqueItems: true }),
              t.Null(),
            ]),
          ]),
        ),
      },
      { title: 'String' },
    ),
    t.Object({ value: t.Optional(t.Union([t.Date(), t.Null()])) }, { title: 'Datetime' }),
    t.Object(
      { value: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])) },
      { title: 'Url' },
    ),
  ]),
})

export const CustomFieldsEditableFieldValueSchema = t.Union(
  [
    t.Object(
      {
        name: t.Optional(t.Unknown()),
        value: t.Optional(
          t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
        ),
      },
      { title: 'Value by Field Name' },
    ),
    t.Object(
      {
        id: t.Optional(t.String({ description: 'The ID of the Field.' })),
        value: t.Optional(
          t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
        ),
      },
      { title: 'Value by Field ID' },
    ),
  ],
  { title: 'Custom Field Value' },
)

export const FeatureEnablementSchema = t.Object({
  feature: t.ReadonlyOptional(
    t.String({
      example: 'aiops',
      description:
        'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
      readOnly: true,
    }),
  ),
  enabled: t.Boolean({
    description:
      'A boolean value indicating whether the specified product addon is enabled or disabled.',
  }),
  updated_at: t.ReadonlyOptional(
    t.Date({ description: 'The time the feature enablement was last updated.', readOnly: true }),
  ),
  warnings: t.ReadonlyOptional(
    t.Array(t.Object({ message: t.Optional(t.String({ description: 'The warning message.' })) }), {
      description:
        'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
      readOnly: true,
    }),
  ),
})

export const StandardAppliedSchema = t.Object(
  {
    resource_id: t.Optional(t.String()),
    resource_type: t.Optional(t.Literal('technical_service')),
    score: t.Optional(
      t.Object({
        passing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    standards: t.Optional(
      t.Array(
        t.Object({
          active: t.Optional(t.Boolean()),
          description: t.Optional(t.String()),
          id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          type: t.Optional(t.String()),
          pass: t.Optional(t.Boolean()),
        }),
      ),
    ),
  },
  { title: 'StandardApplied' },
)

export const StatusPageSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description:
          'An unique identifier within Status Page scope that defines a Status Page entry.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 125,
        description:
          'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
      }),
    ),
    published_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'The date time moment when a Status Page was published to be publicly available.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    status_page_type: t.Optional(
      t.UnionEnum(['public', 'private', 'audience_specific'], {
        description:
          'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        description:
          "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
      }),
    ),
  },
  {
    title: 'StatusPage',
    description:
      'A Status Page with all the configuration needed to present the system status in a public or private manner.',
  },
)

export const StatusPageImpactSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'An unique identifier within Status Page scope that defines a Impact entry.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Impact.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description: 'The description is a human-readable text that describes the Impact level.',
      }),
    ),
    post_type: t.Optional(
      t.UnionEnum(['incident', 'maintenance'], {
        description: 'The type of the Post.',
        default: undefined,
      }),
    ),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Impact.',
      }),
    ),
  },
  {
    title: 'StatusPageImpact',
    description:
      'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
  },
)

export const StatusPagePostUpdateSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the Post Update.', readOnly: true })),
    self: t.ReadonlyOptional(
      t.String({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      }),
    ),
    post: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page post unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Post' },
      ),
    ),
    message: t.Optional(t.String({ description: 'The message of the Post Update.' })),
    reviewed_status: t.Optional(
      t.UnionEnum(['approved', 'not_reviewed'], {
        description: 'The status of the Post Updates to retrieve.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page Status unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Status' },
      ),
    ),
    severity: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page Severity unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Severity' },
      ),
    ),
    impacted_services: t.Optional(
      t.Array(
        t.Object(
          {
            service: t.Optional(
              t.Object(
                {
                  id: t.ReadonlyOptional(
                    t.String({
                      description:
                        'An unique identifier within Status Page scope that defines a Service entry.',
                      readOnly: true,
                    }),
                  ),
                  type: t.Optional(
                    t.String({
                      description:
                        'The type of the object returned by the API - in this case, a Status Page Service.',
                    }),
                  ),
                },
                { description: 'Status Page Service' },
              ),
            ),
            impact: t.Optional(
              t.Object(
                {
                  id: t.ReadonlyOptional(
                    t.String({
                      description:
                        'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                      readOnly: true,
                    }),
                  ),
                  type: t.Optional(
                    t.String({
                      description:
                        'The type of the object returned by the API - in this case, a Status Page Impact.',
                    }),
                  ),
                },
                { description: 'Status Page Impact' },
              ),
            ),
          },
          { title: 'StatusPagePostUpdateImpact', description: 'Status Page Post Update Impact' },
        ),
        {
          minItems: 0,
          description:
            'Impacted services represent the status page services affected by a post update, and its impact.',
        },
      ),
    ),
    update_frequency_ms: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The frequency of the next Post Update in milliseconds.',
        }),
        t.Null(),
      ]),
    ),
    notify_subscribers: t.Optional(
      t.Boolean({
        description: 'Determines if the subscribers should be notified of the Post Update.',
      }),
    ),
    reported_at: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the Post Update was reported.' }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
      }),
    ),
  },
  { title: 'StatusPagePostUpdate', description: 'An update for a Post.' },
)

export const StatusPagePostSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description:
          'An unique identifier within Status Page scope that defines a single Post resource.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Post.', readOnly: true }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post.',
        default: 'status_page_post',
        readOnly: true,
      }),
    ),
    post_type: t.Optional(
      t.UnionEnum(['incident', 'maintenance'], {
        description: 'The type of the Post.',
        default: undefined,
      }),
    ),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    linked_resource: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Linked resource unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Linked resource' },
      ),
    ),
    postmortem: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Postmortem unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Postmortem' },
      ),
    ),
    title: t.Optional(t.String({ description: 'The title given to a Post.' })),
    starts_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the Post intent becomes effective - only for maintenance post type.',
        }),
        t.Null(),
      ]),
    ),
    ends_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the Post intent is concluded - only for maintenance post type.',
        }),
        t.Null(),
      ]),
    ),
    updates: t.Optional(
      t.Array(StatusPagePostUpdateSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'List of status_page_post_update references associated to a Post.',
      }),
    ),
  },
  {
    title: 'StatusPagePost',
    description:
      'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
  },
)

export const StatusPagePostPostRequestSchema = t.Object(
  {
    type: t.Literal('status_page_post', {
      description: 'The type of the object returned by the API - in this case, a Status Page Post.',
    }),
    title: t.String({ minLength: 1, maxLength: 128, description: 'The title given to a Post.' }),
    post_type: t.UnionEnum(['incident', 'maintenance'], {
      description: 'The type of the Post.',
      default: undefined,
    }),
    starts_at: t.Union([
      t.Date({
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
      t.Null(),
    ]),
    ends_at: t.Union([
      t.Date({
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
      t.Null(),
    ]),
    updates: t.Array(
      t.Object(
        {
          self: t.ReadonlyOptional(
            t.String({
              description: 'The path to which the Post Update resource is accessible.',
              readOnly: true,
            }),
          ),
          message: t.String({ maxLength: 7500, description: 'The message of the Post Update.' }),
          status: t.Object(
            {
              id: t.String({ description: 'Status page Status unique identifier' }),
              type: t.String({ description: 'A string that determines the schema of the object.' }),
            },
            { description: 'Status Page Status' },
          ),
          severity: t.Object(
            {
              id: t.String({ description: 'Status page Severity unique identifier' }),
              type: t.String({ description: 'A string that determines the schema of the object.' }),
            },
            { description: 'Status Page Severity' },
          ),
          impacted_services: t.Array(t.Unknown(), {
            minItems: 0,
            description:
              'Impacted services represent the status page services affected by a post update, and its impact.',
          }),
          update_frequency_ms: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'The frequency of the next Post Update in milliseconds.',
            }),
            t.Null(),
          ]),
          notify_subscribers: t.Boolean({
            description: 'Determines if the subscribers should be notified of the Post Update.',
          }),
          reported_at: t.Optional(
            t.Union([
              t.Date({ description: 'The date and time the Post Update was reported.' }),
              t.Null(),
            ]),
          ),
          type: t.String({
            description:
              'The type of the object returned by the API - in this case, a Status Page Post Update.',
          }),
        },
        {
          title: 'StatusPagePostUpdateNestedRequest',
          description:
            'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
        },
      ),
      { minItems: 1, maxItems: 50, description: 'Post Updates to be associated with a Post' },
    ),
    status_page: t.Object(
      {
        id: t.String({ description: 'Status page unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page' },
    ),
  },
  {
    title: 'StatusPagePostRequest',
    description: 'Request schema for creating/updating a given Status Page Post resource.',
  },
)

export const StatusPagePostPutRequestSchema = t.Object(
  {
    type: t.Literal('status_page_post', {
      description: 'The type of the object returned by the API - in this case, a Status Page Post.',
    }),
    title: t.String({ minLength: 1, maxLength: 128, description: 'The title given to a Post.' }),
    post_type: t.UnionEnum(['incident', 'maintenance'], {
      description: 'The type of the Post.',
      default: undefined,
    }),
    starts_at: t.Union([
      t.Date({
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
      t.Null(),
    ]),
    ends_at: t.Union([
      t.Date({
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
      t.Null(),
    ]),
    status_page: t.Object(
      {
        id: t.String({ description: 'Status page unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page' },
    ),
  },
  {
    title: 'StatusPagePostPutRequest',
    description: 'Request schema for creating a given Status Page Post resource.',
  },
)

export const StatusPagePostUpdateRequestSchema = t.Object(
  {
    self: t.ReadonlyOptional(
      t.String({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      }),
    ),
    post: t.Object(
      {
        id: t.String({ description: 'Status page post unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Post' },
    ),
    message: t.String({ maxLength: 7500, description: 'The message of the Post Update.' }),
    status: t.Object(
      {
        id: t.String({ description: 'Status page Status unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Status' },
    ),
    severity: t.Object(
      {
        id: t.String({ description: 'Status page Severity unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Severity' },
    ),
    impacted_services: t.Array(
      t.Object(
        {
          service: t.Object(
            {
              id: t.String({
                description:
                  'An unique identifier within Status Page scope that defines a Service entry.',
              }),
              type: t.String({
                description: 'The type of the object - in this case, a Status Page Service.',
              }),
            },
            { description: 'Status Page Service' },
          ),
          impact: t.Object(
            {
              id: t.String({
                description:
                  'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
              }),
              type: t.String({
                description: 'The type of the object - in this case, a Status Page Impact.',
              }),
            },
            { description: 'Status Page Impact' },
          ),
        },
        {
          title: 'StatusPagePostUpdateImpactRequest',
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
    update_frequency_ms: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The frequency of the next Post Update in milliseconds.',
      }),
      t.Null(),
    ]),
    notify_subscribers: t.Boolean({
      description: 'Determines if the subscribers should be notified of the Post Update.',
    }),
    reported_at: t.Optional(
      t.Union([
        t.Date({ description: 'The date and time the Post Update was reported.' }),
        t.Null(),
      ]),
    ),
    type: t.String({
      description:
        'The type of the object returned by the API - in this case, a Status Page Post Update.',
    }),
  },
  {
    title: 'StatusPagePostUpdateRequest',
    description: 'Attributes for Post Update creation/update',
  },
)

export const StatusPagePostmortemSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description:
          'An unique identifier within Status Page scope that defines a single Postmortem resource.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Postmortem.', readOnly: true }),
    ),
    post: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'The id of the status page post.' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page Post' },
      ),
    ),
    message: t.Optional(
      t.String({
        maxLength: 10000,
        description: 'The message of the Postmortem (supports Rich-Text).',
      }),
    ),
    notify_subscribers: t.Optional(
      t.Boolean({
        description:
          'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
      }),
    ),
    reported_at: t.Optional(
      t.Date({ description: 'The date and time the Postmortem was reported.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
      }),
    ),
  },
  {
    title: 'StatusPagePostmortem',
    description:
      'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
  },
)

export const StatusPagePostmortemRequestSchema = t.Object(
  {
    type: t.Readonly(
      t.Literal('status_page_post_postmortem', {
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
        default: 'status_page_post_postmortem',
        readOnly: true,
      }),
    ),
    post: t.Object(
      {
        id: t.String({ description: 'Status page post unique identifier' }),
        type: t.String({ description: 'A string that determines the schema of the object.' }),
      },
      { description: 'Status Page Post' },
    ),
    message: t.String({
      maxLength: 10000,
      description: 'The message of the Postmortem (supports Rich-Text).',
    }),
    notify_subscribers: t.Boolean({
      description:
        'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
    }),
  },
  {
    title: 'PostmortemRequest',
    description: 'Request to create/update a given Postmortem resource.',
  },
)

export const StatusPageServiceSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'An unique identifier within Status Page scope that defines a Service entry.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Service.', readOnly: true }),
    ),
    name: t.Optional(t.String({ description: 'The name of the Service.' })),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    business_service: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Business Service unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Business Service' },
      ),
    ),
    type: t.Optional(
      t.String({ description: 'A string that determines the schema of the object.' }),
    ),
  },
  {
    title: 'StatusPageService',
    description: 'A Service represents a PagerDuty service that is linked to a Status Page.',
  },
)

export const StatusPageSeveritySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'An unique identifier within Status Page scope that defines a Severity entry.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Severity.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description: 'The description is a human-readable text that describes the Severity level.',
      }),
    ),
    post_type: t.Optional(
      t.UnionEnum(['incident', 'maintenance'], {
        description: 'The type of the Post.',
        default: undefined,
      }),
    ),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Severity.',
      }),
    ),
  },
  {
    title: 'StatusPageSeverity',
    description: 'A Severity represents a level of impact for a given Status Page post.',
  },
)

export const StatusPageSubscriptionSchema = t.Object(
  {
    channel: t.Optional(
      t.UnionEnum(['webhook', 'email', 'slack'], {
        title: 'SubscriptionChannel',
        description: 'The channel of the subscription.',
        default: undefined,
      }),
    ),
    contact: t.Optional(
      t.String({ description: "The subscriber's contact - email address, webhook URL, etc..." }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the Subscription.' })),
    self: t.Optional(
      t.String({ description: 'The path in which the Subscription resource is accessible.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'pending', 'suspended'], {
        title: 'SubscriptionStatus',
        description: 'The status of the Subscription.',
        default: undefined,
      }),
    ),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    subscribable_object: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ description: 'The ID of the subscribed entity.' })),
          type: t.Optional(
            t.UnionEnum(['status_page', 'status_page_service', 'status_page_post'], {
              description: 'The type of the subscribed entity.',
              default: undefined,
            }),
          ),
        },
        {
          title: 'SubscribableObject',
          description: 'The subscribed entity for a given subscription.',
        },
      ),
    ),
    type: t.Optional(
      t.String({ description: 'A string that determines the schema of the object.' }),
    ),
  },
  {
    title: 'StatusPageSubscription',
    description:
      'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
  },
)

export const StatusPageStatusSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: 'An unique identifier within Status Page scope that defines a Status entry.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The API resource URL of the Status.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description: 'The description is a human-readable text that describes the Status level.',
      }),
    ),
    post_type: t.Optional(
      t.UnionEnum(['incident', 'maintenance'], {
        description: 'The type of the Post.',
        default: undefined,
      }),
    ),
    status_page: t.Optional(
      t.Object(
        {
          id: t.String({ description: 'Status page unique identifier' }),
          type: t.Optional(
            t.String({ description: 'A string that determines the schema of the object.' }),
          ),
        },
        { description: 'Status Page' },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the object returned by the API - in this case, a Status Page Status.',
      }),
    ),
  },
  {
    title: 'StatusPageStatus',
    description:
      'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
  },
)

export const WorkflowIntegrationSchema = t.Intersect([
  t.Unknown(),
  t.Object(
    {
      id: t.ReadonlyOptional(
        t.String({ description: 'The ID of the integration', readOnly: true }),
      ),
      type: t.ReadonlyOptional(
        t.String({ description: 'The type of the resource', readOnly: true }),
      ),
      domain_name: t.Optional(t.String({ description: 'Will be pagerduty.com' })),
      package_name: t.Optional(
        t.String({ description: 'The package that the integration is part of' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the integration' })),
      description: t.Optional(t.String({ description: 'The description of the integration' })),
      icon_svg: t.Optional(
        t.String({ description: 'The svg string of the icon for the integration' }),
      ),
      tags: t.Optional(
        t.Array(t.String(), { description: 'A list of tags applied to the integration' }),
      ),
      search_keywords: t.Optional(
        t.Array(t.String(), { description: 'A list of keywords that match this integration' }),
      ),
      is_deprecated: t.Optional(
        t.Boolean({ description: 'Whether or not the integration is deprecated' }),
      ),
      entitled: t.Optional(
        t.Boolean({ description: 'Whether or not the integration is entitled' }),
      ),
      application: t.Optional(
        t.String({ description: 'The application that this integration is associated with' }),
      ),
      configuration_schema: t.Optional(
        t.Object(
          {},
          {
            description:
              'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
          },
        ),
      ),
      secrets_schema: t.Optional(
        t.Object(
          {},
          {
            description:
              'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
          },
        ),
      ),
      created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
      created_by: t.ReadonlyOptional(
        t.Union([
          t.Object(
            {
              type: t.ReadonlyOptional(
                t.Literal('user_reference', {
                  description: 'Type of the referenced object',
                  readOnly: true,
                }),
              ),
              id: t.ReadonlyOptional(
                t.String({ description: 'Unique identifier of the user', readOnly: true }),
              ),
              summary: t.ReadonlyOptional(
                t.String({ description: "The user's name", readOnly: true }),
              ),
              html_url: t.ReadonlyOptional(
                t.String({
                  format: 'url',
                  description: 'a URL at which the entity is uniquely displayed in the Web app',
                  readOnly: true,
                }),
              ),
              self: t.ReadonlyOptional(
                t.String({
                  format: 'url',
                  description: 'the API show URL at which the object is accessible',
                  readOnly: true,
                }),
              ),
            },
            { description: 'Reference to the user who created this connection', readOnly: true },
          ),
          t.Null(),
        ]),
      ),
    },
    { description: 'An Integration that can be used in a Workflow' },
  ),
])

export const WorkflowIntegrationConnectionSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the connection', readOnly: true })),
    type: t.ReadonlyOptional(
      t.String({ description: 'The type of the connection', readOnly: true }),
    ),
    integration_id: t.ReadonlyOptional(
      t.String({
        description: 'The integration ID that this connection is associated with',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'The name given to the connection' })),
    service_url: t.Optional(
      t.String({ description: 'The URL of the service that this connection is associated with' }),
    ),
    external_id: t.Optional(
      t.String({
        description: 'The ID of the external system that this connection is used to connect to',
      }),
    ),
    external_id_label: t.Optional(
      t.String({
        description: 'The label of the external system that this connection is used to connect to',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String({ description: 'The scopes that this connection has access to' })),
    ),
    is_default: t.Optional(
      t.Boolean({
        description:
          'Whether or not this connection is the default connection for this integration',
      }),
    ),
    health: t.ReadonlyOptional(
      t.Object(
        {
          is_healthy: t.ReadonlyOptional(
            t.Boolean({ description: 'Whether or not the connection is healthy', readOnly: true }),
          ),
          health_message: t.ReadonlyOptional(
            t.String({
              description: 'A message describing the health of the connection',
              readOnly: true,
            }),
          ),
          last_checked_at: t.ReadonlyOptional(
            t.Date({ description: 'The timestamp of the last health check', readOnly: true }),
          ),
        },
        { readOnly: true },
      ),
    ),
    configuration: t.Optional(
      t.Object({}, { description: 'The configuration for this connection' }),
    ),
    secrets: t.Optional(
      t.Object(
        {},
        {
          description:
            'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
        },
      ),
    ),
    teams: t.Optional(
      t.Array(
        t.Object({
          team_id: t.Optional(t.String({ description: 'The ID of the team' })),
          type: t.Optional(t.Literal('team_reference')),
        }),
        { description: 'The teams whose managers are allowed to use or edit this connection' },
      ),
    ),
    apps: t.Optional(
      t.Array(
        t.Object({
          app_id: t.Optional(t.String({ description: 'The ID of the app' })),
          type: t.Optional(t.Literal('pd_app_reference')),
        }),
        { description: 'The app IDs for this connection' },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({ description: 'The timestamp of when the connection was created', readOnly: true }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            type: t.ReadonlyOptional(
              t.Literal('user_reference', {
                description: 'Type of the referenced object',
                readOnly: true,
              }),
            ),
            id: t.ReadonlyOptional(
              t.String({ description: 'Unique identifier of the user', readOnly: true }),
            ),
            summary: t.ReadonlyOptional(
              t.String({ description: "The user's name", readOnly: true }),
            ),
            html_url: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'a URL at which the entity is uniquely displayed in the Web app',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                format: 'url',
                description: 'the API show URL at which the object is accessible',
                readOnly: true,
              }),
            ),
          },
          { description: 'Reference to the user who created this connection', readOnly: true },
        ),
        t.Null(),
      ]),
    ),
  }),
])

export const V3ErrorResponseSchema = t.Object({
  error: t.Object({
    message: t.String({ example: 'Invalid request' }),
    code: t.Integer({ maximum: 9007199254740991, example: 2001 }),
    errors: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
        description:
          'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
      }),
    ),
  }),
})

export const CreateScheduleRequestSchema = t.Object({
  schedule: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, example: 'Engineering On-Call' }),
    time_zone: t.String({ example: 'America/New_York', description: 'IANA timezone identifier' }),
    description: t.Optional(
      t.String({ maxLength: 1024, example: 'Primary engineering on-call rotation' }),
    ),
    teams: t.Optional(
      t.Array(t.Object({ id: t.String(), type: t.Literal('team_reference') }), {
        description: 'Teams to associate with this schedule',
      }),
    ),
  }),
})

export const UpdateScheduleRequestSchema = t.Object({
  schedule: t.Object(
    {
      name: t.Optional(
        t.String({ minLength: 1, maxLength: 255, example: 'Updated Schedule Name' }),
      ),
      time_zone: t.String({ example: 'America/Los_Angeles' }),
      description: t.Optional(t.String({ maxLength: 1024, example: 'Updated description' })),
      teams: t.Optional(
        t.Array(t.Object({ id: t.String(), type: t.Literal('team_reference') }), {
          description: 'Teams to associate with this schedule',
        }),
      ),
    },
    {
      description:
        '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
    },
  ),
})

export const ZonedDateTimeSchema = t.Object(
  {
    date_time: t.Date({ example: '2025-03-03T09:00:00Z', description: 'The date and time' }),
    time_zone: t.String({ example: 'America/New_York', description: 'IANA timezone identifier' }),
  },
  {
    description:
      'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
  },
)

export const ShiftMemberSchema = t.Object(
  {
    type: t.UnionEnum(['user_member', 'empty_member'], {
      description:
        '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
      default: undefined,
    }),
    user_id: t.Optional(
      t.String({
        example: 'PUSER123',
        description: 'The ID of the user. Required when type is `user_member`.',
      }),
    ),
  },
  { description: 'A member (user) assigned to a shift or rotation slot' },
)

export const EventAssignmentStrategySchema = t.Object(
  {
    type: t.UnionEnum(['rotating_member_assignment_strategy', 'every_member_assignment_strategy'], {
      default: undefined,
    }),
    shifts_per_member: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
      }),
    ),
    members: t.Array(ShiftMemberSchema, { minItems: 1, maxItems: 60 }),
  },
  {
    description:
      "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
  },
)

export const EventSchema = t.Object(
  {
    id: t.String({ example: 'ABCDEFGHIJKLMNOPQRSTUVWXY2' }),
    type: t.Literal('schedule_event'),
    name: t.String({ example: 'Weekly On-Call', description: 'Display name for this event' }),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: t.Date({
      example: '2025-03-03T00:00:00Z',
      description: 'When this event starts producing shifts (UTC)',
    }),
    effective_until: t.Optional(
      t.Union([
        t.Date({
          example: '2025-09-01T00:00:00Z',
          description: 'When this event stops producing shifts (UTC). Null means indefinite.',
        }),
        t.Null(),
      ]),
    ),
    recurrence: t.Array(t.String(), {
      example: ['RRULE:FREQ=WEEKLY'],
      description:
        'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
    }),
    assignment_strategy: EventAssignmentStrategySchema,
    self: t.Optional(t.String({ format: 'uri' })),
    html_url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    description:
      'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
  },
)

export const RotationSchema = t.Object(
  {
    id: t.String({ example: 'ABCDEFGHIJKLMNOPQRSTUVWXY2' }),
    type: t.Literal('schedule_rotation'),
    events: t.Optional(t.Array(EventSchema, { description: 'Events in this rotation' })),
    self: t.Optional(t.String({ format: 'uri' })),
    html_url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    description:
      "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
  },
)

export const ShiftSourceSchema = t.Object(
  {
    type: t.UnionEnum(
      ['schedule_rotation', 'custom_shift', 'schedule_rotation_override', 'custom_shift_override'],
      { default: undefined },
    ),
    rotation_id: t.Optional(
      t.String({
        example: 'ABCDEFGHIJKLMNOPQRSTUVWXY2',
        description: 'Present for schedule_rotation and schedule_rotation_override sources',
      }),
    ),
    shift_id: t.Optional(
      t.String({ description: 'Present for custom_shift and custom_shift_override sources' }),
    ),
    override_id: t.Optional(
      t.String({
        description: 'Present for schedule_rotation_override and custom_shift_override sources',
      }),
    ),
  },
  { description: 'Where a computed shift assignment originated' },
)

export const ComputedShiftAssignmentSchema = t.Object(
  {
    type: t.Literal('computed_shift_assignment'),
    start_time: t.Date({ example: '2025-01-06T09:00:00Z' }),
    end_time: t.Date({ example: '2025-01-13T09:00:00Z' }),
    member: ShiftMemberSchema,
    source: ShiftSourceSchema,
  },
  { description: 'A single computed on-call assignment within the final schedule' },
)

export const FinalScheduleSchema = t.Object(
  {
    type: t.Literal('final_schedule'),
    rendered_coverage_percentage: t.Number({
      format: 'double',
      example: 100,
      description: 'Percentage of the requested time range that has on-call coverage (0–100)',
    }),
    computed_shift_assignments: t.Array(ComputedShiftAssignmentSchema),
  },
  {
    description:
      'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
  },
)

export const ScheduleResponseSchema = t.Object({
  schedule: t.Object({
    id: t.String({ example: 'PL5FQHC' }),
    type: t.Literal('schedule_v3', {
      description:
        'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
    }),
    name: t.String({ example: 'Engineering On-Call' }),
    time_zone: t.String({ example: 'America/New_York' }),
    description: t.Optional(t.String({ example: 'Primary engineering on-call rotation' })),
    teams: t.Optional(t.Array(TeamReferenceSchema)),
    escalation_policies: t.Optional(
      t.Array(EscalationPolicyReferenceSchema, {
        description: 'Escalation policies that reference this schedule',
      }),
    ),
    users: t.Optional(
      t.Array(UserReferenceSchema, {
        description: 'All users referenced in this schedule (only present when include[]=users)',
      }),
    ),
    rotations: t.Optional(t.Array(RotationSchema, { description: 'Rotations in this schedule' })),
    final_schedule: t.Optional(FinalScheduleSchema),
    http_cal_url: t.Optional(
      t.String({ format: 'uri', description: 'iCal HTTP feed URL for this schedule' }),
    ),
    web_cal_url: t.Optional(
      t.String({ format: 'uri', description: 'iCal webcal URL for this schedule' }),
    ),
    self: t.Optional(t.String({ format: 'uri' })),
    html_url: t.Optional(t.String({ format: 'uri' })),
  }),
})

export const RotationResponseSchema = t.Object({ rotation: RotationSchema })

export const CreateEventRequestSchema = t.Object({
  event: t.Object({
    name: t.String({ maxLength: 255 }),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: t.Date({
      description:
        'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
    }),
    effective_until: t.Optional(
      t.Union([
        t.Date({
          description: 'When this event stops producing shifts. Omit or null for indefinite.',
        }),
        t.Null(),
      ]),
    ),
    recurrence: t.Array(t.String(), {
      description:
        'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
    }),
    assignment_strategy: EventAssignmentStrategySchema,
  }),
})

export const UpdateEventRequestSchema = t.Object(
  {
    event: t.Object({
      name: t.String({ maxLength: 255 }),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: t.Date({ description: 'Can be at most 12 months in the future.\n' }),
      effective_until: t.Optional(t.Union([t.Date(), t.Null()])),
      recurrence: t.Array(t.String(), {
        description:
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
      }),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  },
  {
    description:
      "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
  },
)

export const EventResponseSchema = t.Object({ event: EventSchema })

export const ShiftAssignmentSchema = t.Object(
  {
    id: t.String({ description: 'Assignment ID' }),
    type: t.Literal('shift_assignment'),
    member: ShiftMemberSchema,
  },
  { description: 'Assigns a member to a shift' },
)

export const CustomShiftSchema = t.Object(
  {
    id: t.String(),
    type: t.Literal('custom_shift'),
    start_time: t.Date({ example: '2025-03-15T09:00:00Z' }),
    end_time: t.Date({ example: '2025-03-15T17:00:00Z' }),
    assignments: t.Array(ShiftAssignmentSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'Exactly one assignment per custom shift',
    }),
    self: t.Optional(t.String({ format: 'uri' })),
    html_url: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'An ad-hoc one-off shift outside of rotation events' },
)

export const CreateCustomShiftsRequestSchema = t.Object({
  custom_shifts: t.Array(
    t.Object({
      type: t.Literal('custom_shift'),
      start_time: t.Date(),
      end_time: t.Date(),
      assignments: t.Array(
        t.Object({ type: t.Literal('shift_assignment'), member: ShiftMemberSchema }),
        { minItems: 1, maxItems: 1 },
      ),
    }),
    { minItems: 1 },
  ),
})

export const UpdateCustomShiftRequestSchema = t.Object({
  custom_shift: t.Object(
    {
      type: t.Literal('custom_shift'),
      start_time: t.Date(),
      end_time: t.Date(),
      assignments: t.Array(
        t.Object({ type: t.Literal('shift_assignment'), member: ShiftMemberSchema }),
        { minItems: 1, maxItems: 1 },
      ),
    },
    {
      description:
        'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
    },
  ),
})

export const OverrideShiftSchema = t.Object(
  {
    id: t.String(),
    type: t.Literal('override_shift'),
    rotation_id: t.Optional(
      t.String({
        example: 'ABCDEFGHIJKLMNOPQRSTUVWXY2',
        description:
          'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
      }),
    ),
    custom_shift_id: t.Optional(
      t.String({
        description:
          'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
      }),
    ),
    start_time: t.Date({ example: '2025-03-15T09:00:00Z' }),
    end_time: t.Date({ example: '2025-03-15T17:00:00Z' }),
    overridden_member: ShiftMemberSchema,
    overriding_member: ShiftMemberSchema,
    self: t.Optional(t.String({ format: 'uri' })),
    html_url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    description:
      'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
  },
)

export const CreateOverridesRequestSchema = t.Object({
  overrides: t.Array(
    t.Object({
      type: t.Optional(t.Literal('override_shift', { description: 'Optional.' })),
      rotation_id: t.Optional(t.String({ description: 'Mutually exclusive with custom_shift_id' })),
      custom_shift_id: t.Optional(t.String({ description: 'Mutually exclusive with rotation_id' })),
      start_time: t.Date({
        description:
          'Must be within one year from now. A value in the past is set\nto the current time.\n',
      }),
      end_time: t.Date(),
      overridden_member: ShiftMemberSchema,
      overriding_member: ShiftMemberSchema,
    }),
    { minItems: 1 },
  ),
})

export const UpdateOverrideRequestSchema = t.Object(
  {
    override: t.Object({
      type: t.Literal('override_shift'),
      start_time: t.Date(),
      end_time: t.Date(),
      overridden_member: t.Optional(ShiftMemberSchema),
      overriding_member: ShiftMemberSchema,
    }),
  },
  {
    description:
      'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
  },
)
