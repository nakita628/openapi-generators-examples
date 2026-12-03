import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ServiceNowFieldMappingSchema = z
  .object({
    servicenow_field: z
      .string()
      .meta({
        description:
          'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
      }),
    event_field: z
      .string()
      .meta({ description: 'The event field that the ServiceNow value is mapped to.' }),
    type: z
      .enum(['query', 'enriched', 'discriminator'])
      .meta({
        description:
          "Determines how the field is used during enrichment. `enriched` fields add contextual data to a matched event, while `query` fields are used to match incoming events to Configuration Items. When no mapping specifies a `type`, the field defaults to `enriched` and the `name` field is automatically used as the single query field. To match on a different field — or on more than one field — set `type: query` on those mappings; in that mode `name` is no longer used as a query field unless it is itself marked `query`. Up to 3 query fields may be configured, and when more than one is set an event must contain a matching value for every query field to be enriched (logical AND). At least one mapping must be an enriched field. In responses, a mapping's `type` is `query`, `enriched`, or `discriminator`. `discriminator` is assigned automatically to the `sys_id` field of `cmdb_rel_ci` relationship tables to distinguish relationship types; it appears in responses but cannot be set on requests.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceNowFieldMapping' })

export type ServiceNowFieldMapping = z.infer<typeof ServiceNowFieldMappingSchema>

export const ServiceNowTableSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the CMDB table configuration.',
        readOnly: true,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description:
          'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
      })
      .exactOptional(),
    ci_table_name: z
      .string()
      .meta({
        description:
          'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
      })
      .exactOptional(),
    query_filter: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
      })
      .exactOptional(),
    field_mappings: z
      .array(ServiceNowFieldMappingSchema)
      .meta({
        description:
          'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be designated as query fields.',
      })
      .exactOptional(),
    status: z
      .enum(['disabled', 'syncing', 'active', 'error'])
      .meta({
        description:
          'The current data synchronization status of the table. `disabled`: sync is not enabled (the default for newly created tables). `syncing`: an initial sync is in progress. `active`: sync is healthy and incremental updates are running. `error`: sync failed (check the credentials or table configuration).',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the table configuration was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date/time the table configuration was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date/time the table configuration was deleted, or `null` if it has not been deleted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceNowTable' })

export type ServiceNowTable = z.infer<typeof ServiceNowTableSchema>

export const ServiceNowCredentialsSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the credentials.',
        readOnly: true,
      })
      .exactOptional(),
    instance_endpoint: z
      .string()
      .meta({
        description:
          'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The ServiceNow password. Only accepted in requests and never returned in responses.',
        writeOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the credentials were created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the credentials were last updated.', readOnly: true })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date/time the credentials were deleted, or `null` if they have not been deleted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceNowCredentials' })

export type ServiceNowCredentials = z.infer<typeof ServiceNowCredentialsSchema>

export const ServiceNowIntegrationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Base32-encoded UUID v7 (26 uppercase alphanumeric characters) identifying the integration.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the integration.' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'An optional description of the integration.' })
      .exactOptional(),
    cmdb_tables: z
      .array(ServiceNowTableSchema)
      .meta({
        description:
          'The ServiceNow CMDB table configurations belonging to this integration. An integration must have at least 1 and at most 8 tables.',
      })
      .exactOptional(),
    credentials: ServiceNowCredentialsSchema.nullable()
      .meta({
        description:
          'The ServiceNow credentials associated with the account, or `null` if no credentials have been configured. Credentials are managed through the credentials endpoints, not through this object.',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the integration was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the integration was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceNowIntegration' })

export type ServiceNowIntegration = z.infer<typeof ServiceNowIntegrationSchema>

export const ServiceNowFieldMappingInputSchema = z
  .object({
    servicenow_field: z
      .string()
      .meta({
        description:
          'The ServiceNow field (column) to read the value from. Dot-walked fields are supported to traverse relationships (for example, `support_group.manager.email`).',
      }),
    event_field: z
      .string()
      .meta({ description: 'The event field that the ServiceNow value is mapped to.' }),
    type: z
      .literal('query')
      .meta({
        description:
          'Set to `query` to use this mapping as a lookup key for matching incoming events to Configuration Items. Omit it for enrichment fields (the default). At most 3 mappings may be marked `query`, and at least one mapping must be left as an enrichment field. When no mapping is marked `query`, the `name` field is used as the query field automatically. Only `query` is accepted here — any other value is rejected.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ServiceNowFieldMappingInput' })

export type ServiceNowFieldMappingInput = z.infer<typeof ServiceNowFieldMappingInputSchema>

export const ServiceNowTableInputSchema = z
  .object({
    display_name: z
      .string()
      .meta({
        description:
          'A human-readable name for the CMDB table configuration. This name is used to identify the generated enrichment schema in the Event Enrichment rule editor.',
      }),
    ci_table_name: z
      .string()
      .meta({
        description:
          'The name of the ServiceNow CMDB table to synchronize (for example, `cmdb_ci_server` or `cmdb_ci_ip_switch`). Table names are case-sensitive.',
      }),
    query_filter: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional ServiceNow encoded query used to limit which records are synchronized from the table (for example, `operational_status=1^u_environment=production`). Set to `null` to synchronize all records.',
      })
      .exactOptional(),
    field_mappings: z
      .array(ServiceNowFieldMappingInputSchema)
      .min(2)
      .max(20)
      .meta({
        description:
          'The mappings between ServiceNow fields and event fields. Must contain between 2 and 20 mappings, including at least one enrichment field. At most 3 mappings may be marked as query fields.',
      }),
  })
  .meta({ ref: 'ServiceNowTableInput' })

export type ServiceNowTableInput = z.infer<typeof ServiceNowTableInputSchema>

export const ServiceNowCredentialsInputSchema = z
  .object({
    instance_endpoint: z
      .string()
      .meta({
        description:
          'The ServiceNow instance URL (for example, `https://your-instance.service-now.com`).',
      }),
    user: z
      .string()
      .meta({
        description:
          'The ServiceNow username used to authenticate API requests. The user must have read access to the configured CMDB tables.',
      }),
    password: z
      .string()
      .meta({
        description:
          'The ServiceNow password. Only accepted in requests and never returned in responses.',
        writeOnly: true,
      }),
  })
  .meta({ ref: 'ServiceNowCredentialsInput' })

export type ServiceNowCredentialsInput = z.infer<typeof ServiceNowCredentialsInputSchema>

export const EnrichmentFieldSchema = z
  .object({
    name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the field. Unique within the schema (case-insensitive).' }),
    type: z
      .enum(['query', 'enriched', 'discriminator'])
      .meta({
        description:
          'How the field is used during enrichment. `query` fields are used to match incoming events to enrichment records (matching is case-insensitive), and `enriched` fields carry the contextual data added to a matched event. A schema has 1-3 query fields and at least one enriched field. `discriminator` is reserved for internal use (for example, by the ServiceNow CMDB integration).',
      }),
  })
  .meta({ ref: 'EnrichmentField' })

export type EnrichmentField = z.infer<typeof EnrichmentFieldSchema>

export const EnrichmentSchemaSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Unique identifier for the enrichment schema.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the resource.',
        examples: ['enrichment_schema'],
        readOnly: true,
      })
      .exactOptional(),
    integration_type: z
      .enum(['CSV', 'SERVICENOW'])
      .meta({
        description:
          'The source of the enrichment schema. `CSV` schemas are created and populated through the schema and CSV-upload endpoints; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration. Schemas created through the API are always `CSV`, and only `CSV` schemas can be deleted.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .max(50)
      .meta({ description: 'Display name of the enrichment schema.' })
      .exactOptional(),
    description: z
      .string()
      .max(2048)
      .nullable()
      .meta({ description: 'Description of this set of enrichment data.' })
      .exactOptional(),
    fields: z
      .array(EnrichmentFieldSchema)
      .min(2)
      .max(25)
      .meta({
        description:
          'The fields that make up the schema, including both query and enriched fields. A schema must contain 1-3 `query` fields and at least one `enriched` field, up to a maximum of 25 fields. Field names are unique within the schema (case-insensitive).',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the schema was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the schema was last updated.', readOnly: true })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp when the schema was deleted, or `null` if it has not been deleted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'EnrichmentSchema' })

export type EnrichmentSchema = z.infer<typeof EnrichmentSchemaSchema>

export const EnrichmentRecordSchema = z
  .object({
    record_id: z
      .string()
      .meta({ description: 'Unique identifier for this enrichment record.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the resource.',
        examples: ['enrichment_record'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the record was created.', readOnly: true })
      .exactOptional(),
    enrichment_data: z
      .record(z.string(), z.string())
      .meta({
        description: 'The enrichment data for this record, as key-value pairs keyed by field name.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'EnrichmentRecord' })

export type EnrichmentRecord = z.infer<typeof EnrichmentRecordSchema>

export const ReferenceSchema = z
  .intersection(
    z.unknown(),
    z.looseObject({}).refine((val) => ['type', 'id'].every((key) => key in val)),
  )
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const ContactMethodReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({
      type: z
        .enum([
          'email_contact_method_reference',
          'phone_contact_method_reference',
          'push_notification_contact_method_reference',
          'sms_contact_method_reference',
          'whatsapp_contact_method_reference',
        ])
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ContactMethodReference' })

export type ContactMethodReference = z.infer<typeof ContactMethodReferenceSchema>

export const StatusUpdateNotificationRuleSchema = z
  .object({ contact_method: ContactMethodReferenceSchema })
  .meta({
    description: 'A rule for contacting the user for Incident Status Updates.',
    examples: [{ contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' } }],
  })
  .meta({ ref: 'StatusUpdateNotificationRule' })

export type StatusUpdateNotificationRule = z.infer<typeof StatusUpdateNotificationRuleSchema>

export const AnalyticsModelSchema = z
  .object({
    filters: z
      .object({
        created_at_start: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
            examples: ['2024-01-01T00:00:00+05:00'],
          })
          .exactOptional(),
        created_at_end: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
            examples: ['2024-02-01T00:00:00Z'],
          })
          .exactOptional(),
        urgency: z
          .enum(['high', 'low'])
          .meta({
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            examples: ['high'],
          })
          .exactOptional(),
        major: z
          .boolean()
          .meta({
            description:
              'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
            examples: [true],
          })
          .exactOptional(),
        min_ackowledgements: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        min_timeout_escalations: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        min_manual_escalations: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        team_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
            examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
          })
          .exactOptional(),
        service_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
            examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
          })
          .exactOptional(),
        escalation_policy_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
            examples: [['PDJXDF3', 'PG4EHNS']],
          })
          .exactOptional(),
        priority_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
          })
          .exactOptional(),
        priority_names: z
          .array(z.string())
          .meta({
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['P1', 'P2', 'P3']],
          })
          .exactOptional(),
        pd_advance_used: z
          .boolean()
          .meta({
            description:
              'If true, only incidents where PD Advance was used will be included in the results, and vice versa. If omitted, all incidents will be included.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
      })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
      })
      .exactOptional(),
    order_by: z
      .string()
      .meta({
        description: 'The column that was used for ordering the results.',
        examples: ['created_at'],
      })
      .exactOptional(),
    aggregate_unit: z
      .enum(['day', 'week', 'month'])
      .nullable()
      .meta({
        description:
          'The time unit to aggregate metrics by.  If no value is provided, the metrics will be aggregated for the entire period.',
        examples: ['day'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsModel' })

export type AnalyticsModel = z.infer<typeof AnalyticsModelSchema>

export const AnalyticsIncidentMetricsSchema = z
  .object({
    mean_assignment_count: z
      .int()
      .meta({
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      })
      .exactOptional(),
    mean_engaged_seconds: z
      .int()
      .meta({
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    mean_engaged_user_count: z
      .int()
      .meta({
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      })
      .exactOptional(),
    mean_seconds_to_engage: z
      .int()
      .meta({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      })
      .exactOptional(),
    mean_seconds_to_first_ack: z
      .int()
      .meta({
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      })
      .exactOptional(),
    mean_seconds_to_mobilize: z
      .int()
      .meta({
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      })
      .exactOptional(),
    mean_seconds_to_resolve: z
      .int()
      .meta({ description: 'Mean time from when an incident was triggered until it was resolved.' })
      .exactOptional(),
    mean_user_defined_engaged_seconds: z
      .int()
      .meta({
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      })
      .exactOptional(),
    range_start: z
      .string()
      .meta({
        description:
          'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({
        description:
          'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
      })
      .exactOptional(),
    service_name: z
      .string()
      .meta({
        description:
          'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description:
          'ID of the team to which the incident was assigned. Not included when aggregating by all.',
      })
      .exactOptional(),
    team_name: z
      .string()
      .meta({
        description:
          'Name of the team to which the incident was assigned. Not included when aggregating by all.',
      })
      .exactOptional(),
    total_business_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      })
      .exactOptional(),
    total_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    total_escalation_count: z
      .int()
      .meta({
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      })
      .exactOptional(),
    total_incident_count: z
      .int()
      .meta({ description: 'The total number of incidents that were created.' })
      .exactOptional(),
    total_incidents_acknowledged: z
      .int()
      .meta({
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      })
      .exactOptional(),
    total_incidents_auto_resolved: z
      .any()
      .meta({
        description:
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      })
      .exactOptional(),
    total_incidents_manual_escalated: z
      .int()
      .meta({ description: 'The total count of incidents that were manually escalated.' })
      .exactOptional(),
    total_incidents_reassigned: z
      .int()
      .meta({ description: 'The total count of incidents that were reassigned.' })
      .exactOptional(),
    total_incidents_timeout_escalated: z
      .int()
      .meta({ description: 'The total count of incidents that were escalated due to timeouts.' })
      .exactOptional(),
    total_interruptions: z
      .int()
      .meta({ description: 'Total number of unique interruptions.' })
      .exactOptional(),
    total_notifications: z
      .int()
      .meta({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      })
      .exactOptional(),
    total_off_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      })
      .exactOptional(),
    total_sleep_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
      })
      .exactOptional(),
    total_snoozed_seconds: z
      .int()
      .meta({ description: 'Total number of seconds incidents were snoozed.' })
      .exactOptional(),
    total_user_defined_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      })
      .exactOptional(),
    up_time_pct: z
      .number()
      .meta({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsIncidentMetrics' })

export type AnalyticsIncidentMetrics = z.infer<typeof AnalyticsIncidentMetricsSchema>

export const AnalyticsIncidentMetricsEscalationPolicySchema = z
  .object({
    distinct_responder_count: z
      .int()
      .meta({
        description:
          'Distinct count of responders who engaged in incidents on the escalation policy',
      })
      .exactOptional(),
    escalation_policy_id: z
      .string()
      .meta({
        description:
          'ID of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      })
      .exactOptional(),
    escalation_policy_name: z
      .string()
      .meta({
        description:
          'Name of the escalation policy the incident was last assigned to. Not included when aggregating by all.',
      })
      .exactOptional(),
    mean_assignment_count: z
      .int()
      .meta({
        description:
          'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
      })
      .exactOptional(),
    mean_engaged_seconds: z
      .int()
      .meta({
        description:
          'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    mean_engaged_user_count: z
      .int()
      .meta({
        description:
          'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
      })
      .exactOptional(),
    mean_seconds_to_engage: z
      .int()
      .meta({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      })
      .exactOptional(),
    mean_seconds_to_first_ack: z
      .int()
      .meta({
        description:
          'Mean time between the start of an incident, and the first responder to acknowledge.',
      })
      .exactOptional(),
    mean_seconds_to_mobilize: z
      .int()
      .meta({
        description:
          'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
      })
      .exactOptional(),
    mean_seconds_to_resolve: z
      .int()
      .meta({ description: 'Mean time from when an incident was triggered until it was resolved.' })
      .exactOptional(),
    mean_user_defined_engaged_seconds: z
      .int()
      .meta({
        description:
          'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      })
      .exactOptional(),
    range_start: z
      .string()
      .meta({
        description:
          'Start of the date range that the metrics were calculated for. Only included when an aggregate unit is specified in the request.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description:
          'ID of the team the incident was assigned to. Not included when aggregating by all.',
      })
      .exactOptional(),
    team_name: z
      .string()
      .meta({
        description:
          'Name of the team the incident was assigned to. Not included when aggregating by all.',
      })
      .exactOptional(),
    total_business_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      })
      .exactOptional(),
    total_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    total_escalation_count: z
      .int()
      .meta({
        description:
          'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
      })
      .exactOptional(),
    total_incident_count: z
      .int()
      .meta({ description: 'The total number of incidents that were created.' })
      .exactOptional(),
    total_incidents_acknowledged: z
      .int()
      .meta({
        description:
          'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      })
      .exactOptional(),
    total_incidents_auto_resolved: z
      .any()
      .meta({
        description:
          'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      })
      .exactOptional(),
    total_incidents_manual_escalated: z
      .int()
      .meta({ description: 'The total count of incidents that were manually escalated.' })
      .exactOptional(),
    total_incidents_reassigned: z
      .int()
      .meta({ description: 'The total count of incidents that were reassigned.' })
      .exactOptional(),
    total_incidents_timeout_escalated: z
      .int()
      .meta({ description: 'The total count of incidents that were escalated due to timeouts.' })
      .exactOptional(),
    total_interruptions: z
      .int()
      .meta({ description: 'Total number of unique interruptions.' })
      .exactOptional(),
    total_notifications: z
      .int()
      .meta({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      })
      .exactOptional(),
    total_off_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      })
      .exactOptional(),
    total_sleep_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      })
      .exactOptional(),
    total_snoozed_seconds: z
      .int()
      .meta({ description: 'Total number of seconds incidents were snoozed.' })
      .exactOptional(),
    total_user_defined_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
      })
      .exactOptional(),
    up_time_pct: z
      .number()
      .meta({
        description:
          'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents). Not included when aggregating by all.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsIncidentMetricsEscalationPolicy' })

export type AnalyticsIncidentMetricsEscalationPolicy = z.infer<
  typeof AnalyticsIncidentMetricsEscalationPolicySchema
>

export const AnalyticsPdAdvanceUsageFilterSchema = z
  .object({
    filters: z
      .object({
        created_at_start: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with created_at_end is one year.',
            examples: ['2024-01-01T00:00:00+05:00'],
          })
          .exactOptional(),
        created_at_end: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any PD Advance usage with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with created_at_start is one year.',
            examples: ['2024-02-01T00:00:00Z'],
          })
          .exactOptional(),
        incident_created_at_start: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_end is one year.',
            examples: ['2024-01-01T00:00:00+05:00'],
          })
          .exactOptional(),
        incident_created_at_end: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with incident_created_at_start is one year.',
            examples: ['2024-02-01T00:00:00Z'],
          })
          .exactOptional(),
        urgency: z
          .enum(['high', 'low'])
          .meta({
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            examples: ['high'],
          })
          .exactOptional(),
        major: z
          .boolean()
          .meta({
            description:
              'A boolean flag including whether results should contain *only* [major incidents](https://support.pagerduty.com/docs/operational-reviews#major-incidents), or exclude major incidents. If no value is provided all incidents will be included.',
            examples: [true],
          })
          .exactOptional(),
        min_ackowledgements: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of acknowledgements to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 acknowledgement. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        min_timeout_escalations: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of timeout escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 timeout escalation. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        min_manual_escalations: z
          .int()
          .meta({
            description:
              'An integer that sets the requirement for the minimum number of manual escalations to occur on an incident. For example, setting this to 1 will return only incidents that have at least 1 manual escalation. If no value is provided, all incidents will be included.',
            examples: [1],
          })
          .exactOptional(),
        team_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
            examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
          })
          .exactOptional(),
        service_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of service IDs. Only incidents related to these services will be included in the results. If omitted, all services the requestor has access to will be included in the results.',
            examples: [['PSEJLIN', 'PSLWBL8', 'PT4KHLX']],
          })
          .exactOptional(),
        escalation_policy_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of escalation policy IDs. Only incidents related to these escalation policies will be included in the results. If omitted, all escalation policies the requestor has access to will be included in the results.',
            examples: [['PDJXDF3', 'PG4EHNS']],
          })
          .exactOptional(),
        priority_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
          })
          .exactOptional(),
        priority_names: z
          .array(z.string())
          .meta({
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['P1', 'P2', 'P3']],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results.',
      })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsPdAdvanceUsageFilter' })

export type AnalyticsPdAdvanceUsageFilter = z.infer<typeof AnalyticsPdAdvanceUsageFilterSchema>

export const AnalyticsResponderFilterSchema = z
  .object({
    filters: z
      .object({
        date_range_start: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at less than this value will be omitted from the results. The maximum supported time range in conjunction with date_range_end is one year.',
            examples: ['2023-10-01T00:00:00+05:00'],
          })
          .exactOptional(),
        date_range_end: z
          .string()
          .meta({
            description:
              'Accepts an ISO8601 DateTime string. Any incidents with a created_at greater than or equal to this value will be omitted from the results. The maximum supported time range in conjunction with date_range_start is one year.',
            examples: ['2023-10-01T00:00:00Z'],
          })
          .exactOptional(),
        urgency: z
          .enum(['high', 'low'])
          .meta({
            description:
              'Any incidents whose urgency does not match the provided string will be omitted from the results.',
            examples: ['high'],
          })
          .exactOptional(),
        team_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of team IDs. Only incidents related to these teams will be included in the results. If omitted, all teams the requestor has access to will be included in the results.',
            examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
          })
          .exactOptional(),
        responder_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of responder IDs. Only incidents related to these responders will be included in the results. If omitted, all responders the requestor has access to will be included in the results.',
            examples: [['PDJXDF3', 'PG4EHNS']],
          })
          .exactOptional(),
        priority_ids: z
          .array(z.string())
          .meta({
            description:
              'An array of priority IDs. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
          })
          .exactOptional(),
        priority_names: z
          .array(z.string())
          .meta({
            description:
              'An array of user-defined priority names. Only incidents with these priorities will be included in the results. If omitted, all priorities will be included in the results.',
            examples: [['P1', 'P2', 'P3']],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Accepts a set of filters to apply to the Incidents before aggregating.  Any incidents that do not match the included filters will be omitted from the results',
      })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({
        description: 'The time zone to use for the results and grouping.',
        examples: ['Etc/UTC'],
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .meta({
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
      })
      .exactOptional(),
    order_by: z
      .string()
      .meta({
        description: 'The column that was used for ordering the results.',
        examples: ['user_id'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsResponderFilter' })

export type AnalyticsResponderFilter = z.infer<typeof AnalyticsResponderFilterSchema>

export const AnalyticsResponderMetricsSchema = z
  .object({
    mean_engaged_seconds: z
      .int()
      .meta({
        description:
          'Mean engaged time across all responders for incidents that match the given filters.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    mean_time_to_acknowledge_seconds: z
      .int()
      .meta({
        description:
          'The average time between when an incident is first assigned to a user and when the incident is first acknowledged by that user.\nReassign, resolve, and escalation actions do not imply acknowledgement.',
      })
      .exactOptional(),
    responder_id: z
      .int()
      .meta({
        description: 'ID of the responder (user). Not included when aggregating by all responders.',
      })
      .exactOptional(),
    responder_name: z
      .string()
      .meta({
        description:
          'Name of the responder (user). Not included when aggregating by all responders.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description:
          'ID of the team associated with the responder. Not included when aggregating by all responders.',
      })
      .exactOptional(),
    team_name: z
      .string()
      .meta({
        description:
          'Name of the team associated with the responder. Not included when aggregating by all responders.',
      })
      .exactOptional(),
    total_business_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      })
      .exactOptional(),
    total_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    total_incident_count: z
      .int()
      .meta({ description: 'The total number of incidents that were created.' })
      .exactOptional(),
    total_incidents_acknowledged: z
      .int()
      .meta({
        description:
          'The total count of assigned incidents acknowledged by the user. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
      })
      .exactOptional(),
    total_incidents_manual_escalated_from: z
      .int()
      .meta({
        description:
          'The total count of the user’s assigned incidents that were manually escalated away from a user without acknowledgement.',
      })
      .exactOptional(),
    total_incidents_manual_escalated_to: z
      .int()
      .meta({ description: 'The total count of incidents the user was manually escalated to.' })
      .exactOptional(),
    total_incidents_reassigned_from: z
      .int()
      .meta({
        description:
          "The total count of a user's assigned incidents that were reassigned away from the user to another user or escalation policy.",
      })
      .exactOptional(),
    total_incidents_reassigned_to: z
      .int()
      .meta({ description: 'The total count of incidents the user was reassigned to.' })
      .exactOptional(),
    total_incidents_timeout_escalated_from: z
      .int()
      .meta({
        description:
          'The total count of the user’s assigned incidents that were escalated due to timeouts.',
      })
      .exactOptional(),
    total_incidents_timeout_escalated_to: z
      .int()
      .meta({
        description: 'The total count of incidents the user was escalated to due to timeouts.',
      })
      .exactOptional(),
    total_interruptions: z
      .int()
      .meta({ description: 'Total number of unique interruptions.' })
      .exactOptional(),
    total_notifications: z
      .int()
      .meta({
        description:
          'The total count of incident notifications sent via email, SMS, phone call and push.',
      })
      .exactOptional(),
    total_off_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      })
      .exactOptional(),
    total_seconds_on_call: z
      .int()
      .meta({ description: 'Total seconds the responder was on call.' })
      .exactOptional(),
    total_seconds_on_call_level_1: z
      .int()
      .meta({
        description:
          'Total seconds the responder was on call at level 1 of their escalation policy.',
      })
      .exactOptional(),
    total_seconds_on_call_level_2_plus: z
      .int()
      .meta({
        description:
          'Total seconds the responder was on call at level 2 or higher of their escalation policy.',
      })
      .exactOptional(),
    total_sleep_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsResponderMetrics' })

export type AnalyticsResponderMetrics = z.infer<typeof AnalyticsResponderMetricsSchema>

export const AnalyticsRawIncidentSchema = z
  .object({
    acknowledged_user_ids: z
      .array(z.string())
      .meta({ description: 'The IDs of the users who acknowledged the incident.' })
      .exactOptional(),
    acknowledged_user_names: z
      .array(z.string())
      .meta({ description: 'The names of the users who acknowledged the incident.' })
      .exactOptional(),
    acknowledgement_count: z
      .int()
      .meta({ description: 'Total count of acknowledgements in the incident.' })
      .exactOptional(),
    active_user_count: z
      .int()
      .meta({
        description:
          'Total number of responders who either acknowledged the incident or accepted a responder request.',
      })
      .exactOptional(),
    assigned_user_ids: z
      .array(z.string())
      .meta({ description: 'The IDs of the users who were assigned the incident.' })
      .exactOptional(),
    assigned_user_names: z
      .array(z.string())
      .meta({ description: 'The names of the users who were assigned the incident.' })
      .exactOptional(),
    assignment_count: z
      .int()
      .meta({
        description:
          'Total count of instances where responders were assigned an incident (including through reassignment or escalation).',
      })
      .exactOptional(),
    auto_resolved: z
      .boolean()
      .meta({
        description:
          'Whether or not the incident resolved automatically, either via an integration \nor [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
      })
      .exactOptional(),
    business_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'Timestamp of when the incident was created.' })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description:
          'Timestamp of when the incident was last updated by the analytics process.  Does not match the updated_at for an incident returned by the standard REST api incidents endpoint.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The incident description' }).exactOptional(),
    engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders for this incident.  Engaged time is measured from the time a user engages with an incident (by acknowledging or accepting a responder request) until the incident is resolved.  This may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    engaged_user_count: z
      .int()
      .meta({
        description:
          'Total number of users who engaged (acknowledged, accepted responder request) in the incident.',
      })
      .exactOptional(),
    escalation_count: z
      .int()
      .meta({
        description:
          'Total count of instances where an incident is escalated between responders assigned to an escalation policy.',
      })
      .exactOptional(),
    escalation_policy_id: z
      .string()
      .meta({ description: 'ID of the escalation policy the incident was assigned to.' })
      .exactOptional(),
    escalation_policy_name: z
      .string()
      .meta({ description: 'Name of the escalation policy the incident was assigned to.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Incident ID' }).exactOptional(),
    incident_number: z
      .int()
      .meta({ description: 'The PagerDuty incident number.' })
      .exactOptional(),
    incident_type_id: z.string().meta({ description: 'ID of the Incident Type.' }).exactOptional(),
    incident_type_name: z
      .string()
      .meta({ description: 'The name of the Incident Type.' })
      .exactOptional(),
    joined_user_ids: z
      .array(z.string())
      .meta({
        description:
          'The IDs of the users who either acknowledged the incident or accepted a responder request.',
      })
      .exactOptional(),
    joined_user_names: z
      .array(z.string())
      .meta({
        description:
          'The names of the users who either acknowledged the incident or accepted a responder request.',
      })
      .exactOptional(),
    major: z
      .boolean()
      .meta({
        description:
          'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
      })
      .exactOptional(),
    manual_escalation_count: z
      .int()
      .meta({ description: 'Total count of manual escalations in the incident.' })
      .exactOptional(),
    off_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      })
      .exactOptional(),
    priority_id: z
      .string()
      .nullable()
      .meta({ description: "ID of the incident's priority level." })
      .exactOptional(),
    priority_name: z
      .string()
      .nullable()
      .meta({ description: 'The user-provided short name of the priority.' })
      .exactOptional(),
    priority_order: z
      .int()
      .nullable()
      .meta({
        description:
          'The numerical value used to sort priorities. Higher values are higher priority.',
      })
      .exactOptional(),
    reassignment_count: z
      .int()
      .meta({ description: 'Total count of reassignments in the incident.' })
      .exactOptional(),
    resolved_at: z
      .string()
      .meta({ description: 'Timestamp of when the incident was resolved.' })
      .exactOptional(),
    resolved_by_user_id: z
      .string()
      .meta({ description: 'ID of the user who resolved the incident.' })
      .exactOptional(),
    resolved_by_user_name: z
      .string()
      .meta({ description: 'Name of the user who resolved the incident.' })
      .exactOptional(),
    seconds_to_engage: z
      .int()
      .meta({
        description:
          'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
      })
      .exactOptional(),
    seconds_to_first_ack: z
      .int()
      .meta({
        description:
          'Time between the start of an incident, and the first responder to acknowledge.',
      })
      .exactOptional(),
    seconds_to_mobilize: z
      .int()
      .meta({
        description:
          'Time between the start of an incident, and the last additional responder to acknowledge. If an incident has one or no responders, the value will be null.',
      })
      .exactOptional(),
    seconds_to_resolve: z
      .int()
      .meta({ description: 'Time from when an incident was triggered until it was resolved.' })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'ID of the service that the incident triggered on.' })
      .exactOptional(),
    service_name: z
      .string()
      .meta({ description: 'Name of the service that the incident triggered on.' })
      .exactOptional(),
    sleep_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      })
      .exactOptional(),
    snoozed_seconds: z
      .int()
      .meta({ description: 'Total seconds the incident has been snoozed for.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The incident status. Can be one of `triggered`, `acknowledged`, or `resolved`.',
      })
      .exactOptional(),
    team_id: z
      .string()
      .nullable()
      .meta({ description: 'ID of the team the incident was assigned to.' })
      .exactOptional(),
    team_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the team the incident was assigned to.' })
      .exactOptional(),
    timeout_escalation_count: z
      .int()
      .meta({ description: 'Total count of timeout escalations in the incident.' })
      .exactOptional(),
    total_interruptions: z
      .int()
      .meta({ description: 'Total number of unique interruptions in the incident.' })
      .exactOptional(),
    total_notifications: z
      .int()
      .meta({ description: 'Total number of notifications sent for the incident.' })
      .exactOptional(),
    urgency: z.string().meta({ description: 'Notification level' }).exactOptional(),
    user_defined_effort_seconds: z
      .int()
      .nullable()
      .meta({
        description:
          'The total response effort in seconds,\n[as defined by the user](https://support.pagerduty.com/docs/editing-incidents#edit-incident-duration).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsRawIncident' })

export type AnalyticsRawIncident = z.infer<typeof AnalyticsRawIncidentSchema>

export const AnalyticsRawIncidentResponsesSchema = z
  .object({
    responder_name: z
      .string()
      .meta({ description: 'Name of the user associated with the Incident Response.' })
      .exactOptional(),
    responder_id: z
      .string()
      .meta({ description: 'ID of the user associated with the Incident Response.' })
      .exactOptional(),
    response_status: z
      .enum(['joined', 'pending', 'declined'])
      .meta({ description: "Status of the user's interaction with the Incident notification." })
      .exactOptional(),
    responder_type: z
      .enum(['assigned', 'reassigned', 'escalated', 'added_responder'])
      .meta({
        description:
          'Type of responder, where `assigned` means the user was added to the Incident via Assignment at Incident creation,\n`reassigned` means the user was added to the Incident via Reassignment, `escalated` means the user was added via Escalation,\nand `added_responder` means the user was added via Responder Reqeuest.',
      })
      .exactOptional(),
    requested_at: z
      .string()
      .meta({ description: 'Timestamp of when the user was requested.' })
      .exactOptional(),
    responded_at: z
      .string()
      .meta({ description: 'Timestamp of when the user responded to the request.' })
      .exactOptional(),
    time_to_respond_seconds: z
      .int()
      .meta({
        description:
          'Measures the time it took for the user to respond to the Incident request. In other words, `responded_at - requested_at`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsRawIncidentResponses' })

export type AnalyticsRawIncidentResponses = z.infer<typeof AnalyticsRawIncidentResponsesSchema>

export const AnalyticsRawResponderIncidentsSchema = z
  .object({
    incident_created_at: z
      .string()
      .meta({ description: 'Timestamp of when the incident was created.' })
      .exactOptional(),
    incident_description: z
      .string()
      .meta({ description: 'The incident description.' })
      .exactOptional(),
    incident_id: z.string().meta({ description: 'Incident ID' }).exactOptional(),
    incident_number: z
      .int()
      .meta({ description: 'The PagerDuty incident number.' })
      .exactOptional(),
    incident_priority_id: z
      .string()
      .nullable()
      .meta({ description: "ID of the incident's priority level." })
      .exactOptional(),
    incident_priority_name: z
      .string()
      .nullable()
      .meta({ description: 'The user-provided short name of the priority.' })
      .exactOptional(),
    incident_priority_order: z
      .int()
      .nullable()
      .meta({
        description:
          'The numerical value used to sort priorities. Higher values are higher priority.',
      })
      .exactOptional(),
    incident_urgency: z.string().meta({ description: 'Notification level' }).exactOptional(),
    mean_time_to_acknowledge_seconds: z
      .int()
      .meta({
        description:
          'Mean time from this user being assigned to an incident until this user acknowledges the incident.',
      })
      .exactOptional(),
    responder_id: z.string().meta({ description: 'ID of the responder.' }).exactOptional(),
    responder_name: z.string().meta({ description: 'Name of the responder.' }).exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'ID of the service that the incident triggered on.' })
      .exactOptional(),
    service_name: z
      .string()
      .meta({ description: 'Name of the service that the incident triggered on.' })
      .exactOptional(),
    service_team_id: z
      .string()
      .nullable()
      .meta({ description: 'ID of the team that owns the related service.' })
      .exactOptional(),
    service_team_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the team that owns the related service.' })
      .exactOptional(),
    total_acknowledgements: z
      .int()
      .meta({ description: 'Total acknowledgements from the responder on the incident.' })
      .exactOptional(),
    total_business_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
      })
      .exactOptional(),
    total_engaged_seconds: z
      .int()
      .meta({
        description:
          'Total engaged time across all responders for incidents. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
      })
      .exactOptional(),
    total_interruptions: z
      .int()
      .meta({
        description: 'Total number of unique interruptions for the responder during the incident.',
      })
      .exactOptional(),
    total_manual_escalations_from: z
      .int()
      .meta({
        description: 'Total times the responder was manually escalated away from the incident.',
      })
      .exactOptional(),
    total_manual_escalations_to: z
      .int()
      .meta({ description: 'Total times the responder was manually escalated to the incident.' })
      .exactOptional(),
    total_off_hour_interruptions: z
      .string()
      .meta({
        description:
          'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
      })
      .exactOptional(),
    total_reassignments_from: z
      .int()
      .meta({ description: 'Total times the responder was reassigned away from the incident.' })
      .exactOptional(),
    total_reassignments_to: z
      .int()
      .meta({ description: 'Total times the responder was reassigned to the incident.' })
      .exactOptional(),
    total_sleep_hour_interruptions: z
      .int()
      .meta({
        description:
          'Total number of unique interruptions during sleep hours; 10pm-8am every day, based on the user’s time zone.',
      })
      .exactOptional(),
    total_timeout_escalations_from: z
      .int()
      .meta({
        description:
          'Total times the responder was escalated away from the incident due to timeout.',
      })
      .exactOptional(),
    total_timeout_escalations_to: z
      .int()
      .meta({
        description: 'Total times the responder was escalated to the incident due to timeout.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsRawResponderIncidents' })

export type AnalyticsRawResponderIncidents = z.infer<typeof AnalyticsRawResponderIncidentsSchema>

export const AnalyticsRawUserSchema = z
  .object({
    id: z.string().meta({ description: 'Obfuscated ID of the user.' }).exactOptional(),
    user_name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
    email: z.string().meta({ description: 'Email of the user.' }).exactOptional(),
    account_id: z.int().meta({ description: 'Account ID the user belongs to.' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'User description, if available.' })
      .exactOptional(),
    time_zone: z
      .string()
      .nullable()
      .meta({ description: "User's configured time zone." })
      .exactOptional(),
    role: z.string().meta({ description: "User's role in the account." }).exactOptional(),
    team_id: z
      .string()
      .nullable()
      .meta({ description: 'ID of the team the user belongs to, if any.' })
      .exactOptional(),
    team_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the team the user belongs to, if any.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the user was created.' })
      .exactOptional(),
    last_sign_in_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: "Timestamp of the user's last sign-in, if available." })
      .exactOptional(),
    default_notification_channel_count: z
      .int()
      .meta({ description: 'Number of notification channels configured for this user.' })
      .exactOptional(),
    escalation_policies_count: z
      .int()
      .meta({ description: 'Number of escalation policies this user is part of.' })
      .exactOptional(),
    schedules_count: z
      .int()
      .meta({ description: 'Number of schedules this user is part of.' })
      .exactOptional(),
    channel_types_configured: z
      .array(z.string())
      .meta({ description: 'List of notification channel types configured for this user.' })
      .exactOptional(),
    team_count: z
      .int()
      .meta({ description: 'Number of teams this user belongs to.' })
      .exactOptional(),
    downloaded_mobile_app: z
      .boolean()
      .meta({ description: 'Whether the user has downloaded the mobile app.' })
      .exactOptional(),
    notification_methods: z
      .boolean()
      .meta({ description: 'Whether the user has notification methods configured.' })
      .exactOptional(),
    on_escalation_policy: z
      .boolean()
      .meta({ description: 'Whether the user is part of any escalation policy.' })
      .exactOptional(),
    on_schedule: z
      .boolean()
      .meta({ description: 'Whether the user is part of any schedule.' })
      .exactOptional(),
    signed_up: z
      .boolean()
      .meta({
        description: 'Whether the user has signed up (based on last_sign_in_at not being null).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsRawUser' })

export type AnalyticsRawUser = z.infer<typeof AnalyticsRawUserSchema>

export const AnalyticsUserFilterConditionsSchema = z
  .object({
    created_at_start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start of the date range to search' })
      .exactOptional(),
    created_at_end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end of the date range to search' })
      .exactOptional(),
    team_ids: z
      .array(z.string())
      .meta({
        description:
          'An array of team IDs. Only users belonging to these teams will be included in results.',
      })
      .exactOptional(),
    user_ids: z
      .array(z.string())
      .meta({ description: 'An array of user IDs. Only these users will be included in results.' })
      .exactOptional(),
    role_ids: z
      .array(z.string())
      .meta({
        description:
          'An array of role IDs. Only users with these roles will be included in results.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsUserFilterConditions' })

export type AnalyticsUserFilterConditions = z.infer<typeof AnalyticsUserFilterConditionsSchema>

export const AnalyticsUserFilterSchema = z
  .object({
    filters: AnalyticsUserFilterConditionsSchema.exactOptional(),
    time_zone: z
      .string()
      .meta({
        description:
          'The time zone to use for the results and grouping. Must be in tzdata format. See list of accepted values [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        examples: ['Etc/UTC'],
      })
      .exactOptional(),
    order: z
      .enum(['asc', 'desc'])
      .default('desc')
      .meta({
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
      })
      .exactOptional(),
    order_by: z
      .string()
      .default('user_id')
      .meta({
        description: 'The column that was used for ordering the results.',
        examples: ['user_id'],
      })
      .exactOptional(),
    aggregate_unit: z
      .enum(['day', 'week', 'month'])
      .nullable()
      .meta({
        description:
          'The time unit to aggregate metrics by. If no value is provided, the metrics will be aggregated for the entire period.',
        examples: ['day'],
      })
      .exactOptional(),
    limit: z
      .int()
      .default(1000)
      .meta({
        description:
          'The maximum number of results to return per page. The default (and maximum allowed value) is 1000.',
      })
      .exactOptional(),
    starting_after: z
      .string()
      .nullable()
      .meta({
        description:
          'A cursor used for pagination. Starting after cursor provides the next set of results in forward pagination order.',
      })
      .exactOptional(),
    ending_before: z
      .string()
      .nullable()
      .meta({
        description:
          'A cursor used for pagination. Ending before cursor provides the previous set of results in reverse pagination order.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsUserFilter' })

export type AnalyticsUserFilter = z.infer<typeof AnalyticsUserFilterSchema>

export const AnalyticsUserMetricsSchema = z
  .object({
    total_downloaded_mobile_app_count: z
      .int()
      .meta({ description: 'The number of users who have downloaded the mobile app.' })
      .exactOptional(),
    total_downloaded_mobile_app_percentage: z
      .float32()
      .meta({ description: 'The percentage of users who have downloaded the mobile app.' })
      .exactOptional(),
    total_on_escalation_policy_count: z
      .int()
      .meta({ description: 'The number of users who are on at least one escalation policy.' })
      .exactOptional(),
    total_on_escalation_policy_percentage: z
      .float32()
      .meta({ description: 'The percentage of users who are on at least one escalation policy.' })
      .exactOptional(),
    total_signed_up_count: z
      .int()
      .meta({ description: 'The number of users who have signed up (completed onboarding).' })
      .exactOptional(),
    total_signed_up_percentage: z
      .float32()
      .meta({ description: 'The percentage of users who have signed up.' })
      .exactOptional(),
    total_user_count: z
      .int()
      .meta({ description: 'The total number of users in the account that match the filters.' })
      .exactOptional(),
    total_with_notification_methods_count: z
      .int()
      .meta({
        description: 'The number of users who have at least one notification method configured.',
      })
      .exactOptional(),
    total_with_notification_methods_percentage: z
      .float32()
      .meta({
        description:
          'The percentage of users who have at least one notification method configured.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsUserMetrics' })

export type AnalyticsUserMetrics = z.infer<typeof AnalyticsUserMetricsSchema>

export const UserReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('user_reference').exactOptional() }))
  .meta({ ref: 'UserReference' })

export type UserReference = z.infer<typeof UserReferenceSchema>

export const NotificationSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    type: z
      .enum(['sms_notification', 'email_notification', 'phone_notification', 'push_notification'])
      .meta({ description: 'The type of notification.', readOnly: true })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the notification was sent', readOnly: true })
      .exactOptional(),
    address: z
      .string()
      .meta({
        description:
          'The address where the notification was sent. This will be null for notification type `push_notification`.',
        readOnly: true,
      })
      .exactOptional(),
    user: UserReferenceSchema.exactOptional(),
    conferenceAddress: z
      .string()
      .meta({ description: 'The address of the conference bridge' })
      .exactOptional(),
    status: z.string().exactOptional(),
    '': z.string().exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const ChannelSchema = z
  .xor([
    z.object({
      type: z.string().meta({ description: 'Will be `nagios`' }).exactOptional(),
      summary: z.string().meta({ description: 'Same as `host`' }).exactOptional(),
      host: z.string().meta({ description: 'Nagios host' }).exactOptional(),
      service: z
        .string()
        .meta({ description: 'Nagios service that created the event, if applicable' })
        .exactOptional(),
      state: z.string().meta({ description: 'State that caused the event' }).exactOptional(),
      details: z
        .object({})
        .meta({ description: 'Additional details of the incident' })
        .exactOptional(),
    }),
    z.object({
      type: z.string().meta({ description: 'Will be `api`' }).exactOptional(),
      summary: z.string().meta({ description: 'Same as `description`' }).exactOptional(),
      service_key: z.string().meta({ description: 'API service key' }).exactOptional(),
      description: z.string().meta({ description: 'Description of the event' }).exactOptional(),
      incident_key: z.string().meta({ description: 'Incident deduping string' }).exactOptional(),
      details: z
        .object({})
        .meta({ description: 'Additional details of the incident' })
        .exactOptional(),
    }),
    z.object({
      type: z.string().meta({ description: 'Will be `email`' }).exactOptional(),
      summary: z.string().meta({ description: 'Same as `subject`' }).exactOptional(),
      to: z.string().meta({ description: 'To address of the email' }).exactOptional(),
      from: z.string().meta({ description: 'From address of the email' }).exactOptional(),
      subject: z.string().meta({ description: 'Subject of the email' }).exactOptional(),
      body: z.string().meta({ description: 'Body of the email' }).exactOptional(),
      body_content_type: z
        .string()
        .meta({
          description: 'Content type of the email body. Will be `text/plain` or `text/html`',
        })
        .exactOptional(),
      raw_url: z.string().meta({ description: 'URL for raw text of email' }).exactOptional(),
      html_url: z
        .string()
        .meta({
          description:
            'URL for html rendered version of the email. Only present if `content_type` is `text/html`',
        })
        .exactOptional(),
    }),
    z.object({
      type: z.string().meta({ description: 'Will be `web_trigger`' }).exactOptional(),
      summary: z.string().meta({ description: 'Same as `subject`' }).exactOptional(),
      subject: z.string().meta({ description: 'Subject of the web trigger' }).exactOptional(),
      details: z.string().meta({ description: 'Details about the web trigger' }).exactOptional(),
    }),
    z.object({
      type: z.string().meta({ description: 'Will be `website`' }),
      duration: z
        .int()
        .meta({
          description:
            'For `snooze` log entries, this is the number of seconds that the incident was snoozed for.',
        })
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'Polymorphic object representation of the means by which the action was channeled. Has different formats depending on type, indicated by channel[type]. Will be one of `auto`, `email`, `api`, `nagios`, or `timeout` if `agent[type]` is `service`. Will be one of `email`, `sms`, `website`, `web_trigger`, or `note` if `agent[type]` is `user`.',
  })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const AgentReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z
      .object({
        type: z
          .enum(['user_reference', 'service_reference', 'integration_reference'])
          .exactOptional(),
      })
      .meta({
        description:
          'The agent (user, service or integration) that created or modified the Incident Log Entry.',
        readOnly: true,
      }),
  )
  .meta({ ref: 'AgentReference' })

export type AgentReference = z.infer<typeof AgentReferenceSchema>

export const ContextSchema = z
  .object({
    type: z
      .enum(['link', 'image'])
      .meta({ description: 'The type of context being attached to the incident.' }),
    href: z.string().meta({ description: "The link's target url" }).exactOptional(),
    src: z.string().meta({ description: "The image's source url" }).exactOptional(),
    text: z.string().meta({ description: 'The alternate display for an image' }).exactOptional(),
  })
  .meta({ ref: 'Context' })

export type Context = z.infer<typeof ContextSchema>

export const ServiceReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('service_reference').exactOptional() }))
  .meta({ ref: 'ServiceReference' })

export type ServiceReference = z.infer<typeof ServiceReferenceSchema>

export const IncidentReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('incident_reference').exactOptional() }),
  )
  .meta({ ref: 'IncidentReference' })

export type IncidentReference = z.infer<typeof IncidentReferenceSchema>

export const TeamReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('team_reference').exactOptional() }))
  .meta({ ref: 'TeamReference' })

export type TeamReference = z.infer<typeof TeamReferenceSchema>

export const LogEntrySchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z
        .enum([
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
        ])
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time at which the log entry was created.', readOnly: true })
        .exactOptional(),
      channel: ChannelSchema.exactOptional(),
      agent: AgentReferenceSchema.exactOptional(),
      note: z
        .string()
        .meta({
          description: 'Optional field containing a note, if one was included with the log entry.',
          readOnly: true,
        })
        .exactOptional(),
      contexts: z
        .array(ContextSchema)
        .meta({
          description:
            'Contexts to be included with the trigger such as links to graphs or images.',
          readOnly: true,
        })
        .exactOptional(),
      service: ServiceReferenceSchema.exactOptional(),
      incident: IncidentReferenceSchema.exactOptional(),
      teams: z
        .array(TeamReferenceSchema)
        .meta({ description: 'Will consist of references unless included', readOnly: true })
        .exactOptional(),
      event_details: z
        .object({
          description: z
            .string()
            .meta({ description: 'Additional details about the event.' })
            .exactOptional(),
        })
        .meta({ readOnly: true })
        .exactOptional(),
      changeset: z
        .array(z.string())
        .meta({
          description: 'String record of custom field updates',
          examples: [['Updated serial_number to 123', 'Updated affected_room to ["Queen West"]']],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'LogEntry' })

export type LogEntry = z.infer<typeof LogEntrySchema>

export const FieldValueChangeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('field_value_change_log_entry').exactOptional() }),
  )
  .meta({ ref: 'FieldValueChangeLogEntry' })

export type FieldValueChangeLogEntry = z.infer<typeof FieldValueChangeLogEntrySchema>

export const CustomFieldValueChangeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('custom_field_value_change_log_entry').exactOptional() }),
  )
  .meta({ ref: 'CustomFieldValueChangeLogEntry' })

export type CustomFieldValueChangeLogEntry = z.infer<typeof CustomFieldValueChangeLogEntrySchema>

export const AuditRecordSchema = z
  .object({
    id: z.string(),
    self: z.string().nullable().meta({ description: 'Record URL.' }).exactOptional(),
    execution_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date/time the action executed, in ISO8601 format and millisecond precision.',
      }),
    execution_context: z
      .object({
        request_id: z.string().nullable().meta({ description: 'Request Id' }).exactOptional(),
        remote_address: z
          .string()
          .nullable()
          .meta({ description: 'remote address' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Action execution context' })
      .exactOptional(),
    actors: z.array(ReferenceSchema).nullable().exactOptional(),
    method: z
      .object({
        description: z.string().nullable().exactOptional(),
        truncated_token: z
          .string()
          .nullable()
          .meta({
            description: "Truncated token containing the last 4 chars of the token's actual value.",
            examples: ['3xyz'],
          })
          .exactOptional(),
        type: AuditMethodTypeSchemaParamsSchema,
      })
      .meta({ description: 'The method information' }),
    root_resource: ReferenceSchema,
    action: z.string().meta({ examples: ['create'] }),
    details: z
      .object({
        resource: ReferenceSchema,
        fields: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Name of the resource field', examples: ['name'] }),
                description: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Human readable description of the resource field',
                    examples: ['First and Last name'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'new or updated value of the field',
                    examples: ['Jonathan'],
                  })
                  .exactOptional(),
                before_value: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'previous or deleted value of the field',
                    examples: ['John'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Information about the affected field.\nWhen available, field's before and after values are returned:\n  \n#### Resource creation\n- `value` MAY be returned\n\n#### Resource update\n- `value` MAY be returned\n- `before_value` MAY be returned\n\n#### Resource deletion\n- `before_value` MAY be returned\n",
              }),
          )
          .nullable()
          .meta({
            description:
              'A set of fields that have been affected.\nThe fields that have not been affected MAY be returned.\n',
          })
          .exactOptional(),
        references: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'Name of the reference field', examples: ['team_members'] }),
              description: z
                .string()
                .nullable()
                .meta({
                  description: 'Human readable description of the references field',
                  examples: ['First and Last name'],
                })
                .exactOptional(),
              added: z.array(ReferenceSchema).nullable().exactOptional(),
              removed: z.array(ReferenceSchema).nullable().exactOptional(),
            }),
          )
          .nullable()
          .meta({ description: 'A set of references that have been affected.' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Additional details to provide further information about the action or\nthe resource that has been audited.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'An Audit Trail record', readOnly: true })
  .meta({ ref: 'AuditRecord' })

export type AuditRecord = z.infer<typeof AuditRecordSchema>

export const AuditMetadataSchema = z
  .object({
    messages: z
      .array(z.string().meta({ examples: ['Message about the result'] }))
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'AuditMetadata' })

export type AuditMetadata = z.infer<typeof AuditMetadataSchema>

export const CursorPaginationSchema = z
  .object({
    limit: z
      .int()
      .meta({
        description:
          'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
        readOnly: true,
      }),
    next_cursor: z
      .string()
      .nullable()
      .meta({
        description:
          'An opaque string than will deliver the next set of results when provided as the `cursor` parameter in a subsequent request.  A `null` value for this field indicates that there are no additional results.\n',
        examples: ['dXNlcjaVMzc5V0ZYTlo='],
        readOnly: true,
      }),
  })
  .meta({ ref: 'CursorPagination' })

export type CursorPagination = z.infer<typeof CursorPaginationSchema>

export const AuditRecordResponseSchemaSchema = z
  .intersection(
    z.object({
      records: z.array(AuditRecordSchema),
      response_metadata: z.union([AuditMetadataSchema]).nullable().exactOptional(),
    }),
    CursorPaginationSchema,
  )
  .meta({ ref: 'AuditRecordResponseSchema' })

export type AuditRecordResponseSchema = z.infer<typeof AuditRecordResponseSchemaSchema>

export const AutoPauseNotificationsParametersSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether alerts should be automatically suspended when identified as transient',
      })
      .exactOptional(),
    timeout: z
      .union([
        z.literal(0),
        z.literal(120),
        z.literal(180),
        z.literal(300),
        z.literal(600),
        z.literal(900),
      ])
      .meta({
        description:
          'Indicates in seconds how long alerts should be suspended before triggering. To automatically select the recommended timeout for a service, set this value to `0`.',
      })
      .exactOptional(),
    recommended_timeout: z
      .union([z.literal(120), z.literal(180), z.literal(300), z.literal(600), z.literal(900)])
      .meta({
        description:
          'The recommended timeout setting for this service based on prior alert patterns.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines how alerts on this service are automatically suspended for a period of time before triggering, when identified as likely being transient. Note that automatically pausing notifications is only available on certain plans.',
    examples: [{ enabled: true, timeout: 300 }],
  })
  .meta({ ref: 'AutoPauseNotificationsParameters' })

export type AutoPauseNotificationsParameters = z.infer<
  typeof AutoPauseNotificationsParametersSchema
>

export const AutomationActionsRunnerTypeEnumSchema = z
  .enum(['sidecar', 'runbook'])
  .meta({
    description:
      'sidecar -- The runner is backed by an external sidecar that polls for invocations.\nrunbook -- The runner communicates directly with a runbook instance.\n',
    examples: ['runbook'],
  })
  .meta({ ref: 'AutomationActionsRunnerTypeEnum' })

export type AutomationActionsRunnerTypeEnum = z.infer<typeof AutomationActionsRunnerTypeEnumSchema>

export const AutomationActionsRunbookBaseURISchema = z
  .string()
  .max(255)
  .meta({
    description:
      'The base URI of the Runbook server to connect to. May only contain alphanumeric characters, periods, underscores and dashes. Specified as the subdomain portion of an RBA host, as in <runbook_base_uri>.runbook.pagerduty.cloud',
    examples: ['subdomain'],
  })
  .meta({ ref: 'AutomationActionsRunbookBaseURI' })

export type AutomationActionsRunbookBaseURI = z.infer<typeof AutomationActionsRunbookBaseURISchema>

export const AutomationActionsRunnerStatusEnumSchema = z
  .enum(['Configured', 'NotConfigured'])
  .meta({
    description:
      'Configured -- Runner has connected to the backend at least once \nNotConfigured -- Runner has never connected to backend\n',
    examples: ['Configured'],
  })
  .meta({ ref: 'AutomationActionsRunnerStatusEnum' })

export type AutomationActionsRunnerStatusEnum = z.infer<
  typeof AutomationActionsRunnerStatusEnumSchema
>

export const AutomationActionsUserPermissionsSchema = z
  .object({
    permissions: z
      .array(z.enum(['create', 'update', 'delete', 'invoke']))
      .meta({ examples: [['update', 'delete']] }),
  })
  .meta({ ref: 'AutomationActionsUserPermissions' })

export type AutomationActionsUserPermissions = z.infer<
  typeof AutomationActionsUserPermissionsSchema
>

export const AutomationActionsRunnerSchema = z
  .intersection(
    z.unknown(),
    z
      .looseObject({
        runner_type: AutomationActionsRunnerTypeEnumSchema,
        name: z.string().meta({ examples: ['us-west-2 prod runner'] }),
        description: z
          .string()
          .meta({
            examples: [
              'us-west-2 runner provisioned in the production environment by the SRE team',
            ],
          })
          .exactOptional(),
        last_seen: z.iso.datetime({ offset: true }).exactOptional(),
        status: AutomationActionsRunnerStatusEnumSchema,
        creation_time: z.iso.datetime({ offset: true }),
        runbook_base_uri: AutomationActionsRunbookBaseURISchema.exactOptional(),
        teams: z
          .array(TeamReferenceSchema)
          .meta({ description: 'The list of teams associated with the Runner', readOnly: true })
          .exactOptional(),
        privileges: AutomationActionsUserPermissionsSchema.exactOptional(),
        associated_actions: z
          .intersection(
            z.object({
              actions: z.array(
                z.intersection(
                  ReferenceSchema,
                  z.object({ type: z.literal('action_reference').exactOptional() }),
                ),
              ),
            }),
            z.object({
              more: z
                .boolean()
                .meta({ description: 'Indicates whether more actions exist for the Runner.' }),
            }),
          )
          .meta({
            description:
              'References to at most 3 actions associated with the Runner. Use appropriate endpoints to retrieve the full list of associated actions.',
          })
          .exactOptional(),
        metadata: z.object({}).meta({ description: 'Additional metadata' }).exactOptional(),
      })
      .refine((val) => ['id', 'type'].every((key) => key in val))
      .meta({
        description:
          'A remote entity capable of executing work specified by an action. At maximum, an account can have 1000 runners. If runner maximum is exceeded, a 400 response is returned with error message.',
      }),
  )
  .meta({ ref: 'AutomationActionsRunner' })

export type AutomationActionsRunner = z.infer<typeof AutomationActionsRunnerSchema>

export const AutomationActionsRunnerRunbookBodySchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({ examples: ['us-west-2 prod runner'] })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      })
      .exactOptional(),
    runbook_base_uri: AutomationActionsRunbookBaseURISchema.exactOptional(),
    runbook_api_key: z
      .string()
      .max(64)
      .meta({
        description:
          'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsRunnerRunbookBody' })

export type AutomationActionsRunnerRunbookBody = z.infer<
  typeof AutomationActionsRunnerRunbookBodySchema
>

export const AutomationActionsRunnerRunbookPostBodySchema = z
  .object({
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: z
      .string()
      .max(255)
      .meta({ examples: ['us-west-2 prod runner'] }),
    description: z
      .string()
      .max(1024)
      .meta({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    runbook_base_uri: AutomationActionsRunbookBaseURISchema,
    runbook_api_key: z
      .string()
      .max(64)
      .meta({
        description:
          'The API key to connect to the Runbook server with. If omitted, the previously stored value will remain unchanged',
      }),
    teams: z
      .array(TeamReferenceSchema)
      .meta({ description: 'The list of teams associated with the Runner' })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsRunnerRunbookPostBody' })

export type AutomationActionsRunnerRunbookPostBody = z.infer<
  typeof AutomationActionsRunnerRunbookPostBodySchema
>

export const AutomationActionsRunnerSidecarBodySchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({ examples: ['us-west-2 prod runner'] })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsRunnerSidecarBody' })

export type AutomationActionsRunnerSidecarBody = z.infer<
  typeof AutomationActionsRunnerSidecarBodySchema
>

export const AutomationActionsRunnerSidecarPostBodySchema = z
  .object({
    runner_type: AutomationActionsRunnerTypeEnumSchema,
    name: z
      .string()
      .max(255)
      .meta({ examples: ['us-west-2 prod runner'] }),
    description: z
      .string()
      .max(1024)
      .meta({
        examples: ['us-west-2 runner provisioned in the production environment by the SRE team'],
      }),
    teams: z
      .array(TeamReferenceSchema)
      .meta({ description: 'The list of teams associated with the Runner' })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsRunnerSidecarPostBody' })

export type AutomationActionsRunnerSidecarPostBody = z.infer<
  typeof AutomationActionsRunnerSidecarPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionDataReferenceSchema = z
  .object({
    process_automation_job_id: z
      .string()
      .max(36)
      .meta({ examples: ['79c199bba1aff6e519f198457f5ec0fc'] }),
    process_automation_job_arguments: z
      .string()
      .max(1024)
      .meta({
        description:
          'Arguments to pass to the Process Automation job. The maxLength value is specified in bytes.',
        examples: ['-env production'],
      })
      .exactOptional(),
    process_automation_node_filter: z
      .string()
      .max(1024)
      .meta({
        description:
          'Node filter for the Process Automation job. The maxLength value is specified in bytes. Filter syntax: https://docs.rundeck.com/docs/manual/11-node-filters.html#node-filter-syntax',
        examples: ['mynode1 !nodename: mynode2'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsProcessAutomationJobActionDataReference' })

export type AutomationActionsProcessAutomationJobActionDataReference = z.infer<
  typeof AutomationActionsProcessAutomationJobActionDataReferenceSchema
>

export const AutomationActionsScriptActionDataReferenceSchema = z
  .object({
    script: z
      .string()
      .max(16777215)
      .meta({
        description:
          'Body of the script to be executed on the Runner. To execute it, the Runner will write the content of the property into a temp file, make the file executable and execute it. It is assumed that the Runner has a properly configured environment to run the script as an executable file. This behaviour can be altered by providing the `invocation_command` property. The maxLength value is specified in bytes.',
        examples: ['print("Hello from a Python script!")'],
      }),
    invocation_command: z
      .string()
      .max(65535)
      .meta({
        description:
          'The command to executed a script with. With the body of the script written into a temp file, the Runner will execute the `<invocation_command> <temp_file>` command. The maxLength value is specified in bytes.',
        examples: ['/usr/local/bin/python3'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsScriptActionDataReference' })

export type AutomationActionsScriptActionDataReference = z.infer<
  typeof AutomationActionsScriptActionDataReferenceSchema
>

export const AutomationActionsInvocationSchema = z
  .intersection(
    z.unknown(),
    z
      .looseObject({
        action_snapshot: z.intersection(
          z.object({
            name: z.string().meta({ examples: ['Restart apache'] }),
            action_type: AutomationActionsActionTypeSchemaParamsSchema,
          }),
          z.object({
            action_data_reference: z
              .xor([
                AutomationActionsProcessAutomationJobActionDataReferenceSchema,
                AutomationActionsScriptActionDataReferenceSchema,
              ])
              .exactOptional(),
          }),
        ),
        runner_id: z.string(),
        timing: z
          .array(
            z.object({
              timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The date/time' }),
              state: AutomationActionsInvocationStateSchemaParamsSchema,
            }),
          )
          .meta({
            description:
              "A list of state transitions with timestamps, sorted in ascending order by timestamp. Only the 'created' transition is guaranteed to exist at any time.",
          }),
        duration: z
          .int()
          .meta({ description: "The duration of the invocation's execution time.", examples: [23] })
          .exactOptional(),
        state: AutomationActionsInvocationStateSchemaParamsSchema,
        action_id: z.string(),
        metadata: z.object({
          agent: z.xor([
            UserReferenceSchema,
            z.unknown(),
            z.unknown(),
            z.object({
              id: z.string().meta({ examples: ['PT4KHRS'] }),
              type: z.string().meta({ examples: ['incident_workflow_reference'] }),
            }),
          ]),
          incident: IncidentReferenceSchema.exactOptional(),
        }),
      })
      .refine((val) => ['id', 'type'].every((key) => key in val)),
  )
  .meta({ ref: 'AutomationActionsInvocation' })

export type AutomationActionsInvocation = z.infer<typeof AutomationActionsInvocationSchema>

export const AutomationActionsActionClassificationEnumSchema = z
  .enum(['diagnostic', 'remediation'])
  .nullable()
  .meta({ ref: 'AutomationActionsActionClassificationEnum' })

export type AutomationActionsActionClassificationEnum = z.infer<
  typeof AutomationActionsActionClassificationEnumSchema
>

export const AutomationActionsAbstractActionSchema = z
  .intersection(
    z.unknown(),
    z
      .looseObject({
        name: z.string().meta({ examples: ['Restart apache'] }),
        description: z
          .string()
          .meta({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] })
          .exactOptional(),
        action_type: AutomationActionsActionTypeSchemaParamsSchema,
        action_classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
        runner: z.string().max(36).exactOptional(),
        runner_type: AutomationActionsRunnerTypeEnumSchema.exactOptional(),
        services: z.array(ServiceReferenceSchema).exactOptional(),
        privileges: AutomationActionsUserPermissionsSchema.exactOptional(),
        metadata: z.object({}).exactOptional(),
        creation_time: z.iso.datetime({ offset: true }).meta({ description: 'The date/time' }),
        modify_time: z.iso.datetime({ offset: true }).meta({ description: 'The date/time' }),
        last_run: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time' })
          .exactOptional(),
        last_run_by: z
          .xor([
            UserReferenceSchema,
            z.object({
              id: z
                .string()
                .meta({ examples: ['/5471da24-eecd-42e2-ac38-a32b2d907406/service/P000000'] }),
              type: z.string().meta({ examples: ['event_orchestration_reference'] }),
            }),
            z.unknown(),
          ])
          .exactOptional(),
        only_invocable_on_unresolved_incidents: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, the action can only be invoked against an unresolved incident.',
            examples: [false],
          })
          .exactOptional(),
        allow_invocation_manually: z
          .boolean()
          .default(true)
          .meta({
            description: 'If true, the action can only be invoked manually by a user.',
            examples: [true],
          })
          .exactOptional(),
        allow_invocation_from_event_orchestration: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, the action can only be invoked automatically by an Event Orchestration.',
            examples: [true],
          })
          .exactOptional(),
        map_to_all_services: z
          .boolean()
          .default(false)
          .meta({
            description: 'If true, the action will be associated with every service.',
            examples: [false],
          })
          .exactOptional(),
      })
      .refine((val) => ['id', 'type'].every((key) => key in val))
      .meta({
        description:
          'A unit of work to be executed on runner. At most, an account can have 10,000 actions. If action maximum is exceeded, a 400 reponse is returned with error message.',
      }),
  )
  .meta({ ref: 'AutomationActionsAbstractAction' })

export type AutomationActionsAbstractAction = z.infer<typeof AutomationActionsAbstractActionSchema>

export const AutomationActionsAbstractActionPostBodySchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Restart apache'] }),
    description: z
      .string()
      .max(1024)
      .meta({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] }),
    action_classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
    action_type: AutomationActionsActionTypeSchemaParamsSchema,
    runner: z
      .string()
      .max(36)
      .meta({ examples: ['1a6763bd-b1ad-458f-a347-6c8a9bea2d70'] })
      .exactOptional(),
    services: z.array(ServiceReferenceSchema).exactOptional(),
    teams: z.array(TeamReferenceSchema).exactOptional(),
    only_invocable_on_unresolved_incidents: z
      .boolean()
      .default(false)
      .meta({
        description: 'If true, the action can only be invoked against an unresolved incident.',
        examples: [false],
      })
      .exactOptional(),
    allow_invocation_manually: z
      .boolean()
      .default(true)
      .meta({
        description: 'If true, the action can only be invoked manually by a user.',
        examples: [true],
      })
      .exactOptional(),
    allow_invocation_from_event_orchestration: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, the action can only be invoked automatically by an Event Orchestration.',
        examples: [true],
      })
      .exactOptional(),
    map_to_all_services: z
      .boolean()
      .default(false)
      .meta({
        description: 'If true, the action will be associated with every service.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsAbstractActionPostBody' })

export type AutomationActionsAbstractActionPostBody = z.infer<
  typeof AutomationActionsAbstractActionPostBodySchema
>

export const AutomationActionsAbstractActionPutBodySchema = z
  .object({
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Restart apache'] })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({ examples: ['Restarts apache on the us-west-2-shopping-cart host'] })
      .exactOptional(),
    action_classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
    action_type: AutomationActionsActionTypeSchemaParamsSchema.exactOptional(),
    runner: z.string().max(36).exactOptional(),
    only_invocable_on_unresolved_incidents: z
      .boolean()
      .default(false)
      .meta({
        description: 'If true, the action can only be invoked against an unresolved incident.',
        examples: [false],
      })
      .exactOptional(),
    allow_invocation_manually: z
      .boolean()
      .default(true)
      .meta({
        description: 'If true, the action can only be invoked manually by a user.',
        examples: [true],
      })
      .exactOptional(),
    allow_invocation_from_event_orchestration: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, the action can only be invoked automatically by an Event Orchestration.',
        examples: [true],
      })
      .exactOptional(),
    map_to_all_services: z
      .boolean()
      .default(false)
      .meta({
        description: 'If true, the action will be associated with every service.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutomationActionsAbstractActionPutBody' })

export type AutomationActionsAbstractActionPutBody = z.infer<
  typeof AutomationActionsAbstractActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionSchema = z
  .intersection(
    AutomationActionsAbstractActionSchema,
    z.object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  )
  .meta({ ref: 'AutomationActionsProcessAutomationJobAction' })

export type AutomationActionsProcessAutomationJobAction = z.infer<
  typeof AutomationActionsProcessAutomationJobActionSchema
>

export const AutomationActionsProcessAutomationJobActionPostBodySchema = z
  .intersection(
    AutomationActionsAbstractActionPostBodySchema,
    z.object({
      action_data_reference: AutomationActionsProcessAutomationJobActionDataReferenceSchema,
    }),
  )
  .meta({ ref: 'AutomationActionsProcessAutomationJobActionPostBody' })

export type AutomationActionsProcessAutomationJobActionPostBody = z.infer<
  typeof AutomationActionsProcessAutomationJobActionPostBodySchema
>

export const AutomationActionsProcessAutomationJobActionPutBodySchema = z
  .intersection(
    AutomationActionsAbstractActionPutBodySchema,
    z.object({
      action_data_reference:
        AutomationActionsProcessAutomationJobActionDataReferenceSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationActionsProcessAutomationJobActionPutBody' })

export type AutomationActionsProcessAutomationJobActionPutBody = z.infer<
  typeof AutomationActionsProcessAutomationJobActionPutBodySchema
>

export const AutomationActionsProcessAutomationJobActionWithTeamsSchema = z
  .intersection(
    AutomationActionsProcessAutomationJobActionSchema,
    z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }),
  )
  .meta({ ref: 'AutomationActionsProcessAutomationJobActionWithTeams' })

export type AutomationActionsProcessAutomationJobActionWithTeams = z.infer<
  typeof AutomationActionsProcessAutomationJobActionWithTeamsSchema
>

export const AutomationActionsScriptActionSchema = z
  .intersection(
    AutomationActionsAbstractActionSchema,
    z.object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  )
  .meta({ ref: 'AutomationActionsScriptAction' })

export type AutomationActionsScriptAction = z.infer<typeof AutomationActionsScriptActionSchema>

export const AutomationActionsScriptActionPostBodySchema = z
  .intersection(
    AutomationActionsAbstractActionPostBodySchema,
    z.object({ action_data_reference: AutomationActionsScriptActionDataReferenceSchema }),
  )
  .meta({ ref: 'AutomationActionsScriptActionPostBody' })

export type AutomationActionsScriptActionPostBody = z.infer<
  typeof AutomationActionsScriptActionPostBodySchema
>

export const AutomationActionsScriptActionPutBodySchema = z
  .intersection(
    AutomationActionsAbstractActionPutBodySchema,
    z.object({
      action_data_reference: AutomationActionsScriptActionDataReferenceSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'AutomationActionsScriptActionPutBody' })

export type AutomationActionsScriptActionPutBody = z.infer<
  typeof AutomationActionsScriptActionPutBodySchema
>

export const AutomationActionsScriptActionWithTeamsSchema = z
  .intersection(
    AutomationActionsScriptActionSchema,
    z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }),
  )
  .meta({ ref: 'AutomationActionsScriptActionWithTeams' })

export type AutomationActionsScriptActionWithTeams = z.infer<
  typeof AutomationActionsScriptActionWithTeamsSchema
>

export const ContentBasedIntelligentAlertGroupingConfigurationSchema = z
  .object({
    aggregate: z
      .literal('all, any')
      .meta({
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      })
      .exactOptional(),
    time_window: z
      .int()
      .min(300)
      .max(3600)
      .meta({
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
      })
      .exactOptional(),
    recommended_time_window: z
      .int()
      .meta({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for Content Based Intelligent Alert Grouping' })
  .meta({ ref: 'ContentBasedIntelligentAlertGroupingConfiguration' })

export type ContentBasedIntelligentAlertGroupingConfiguration = z.infer<
  typeof ContentBasedIntelligentAlertGroupingConfigurationSchema
>

export const EventRuleActionsCommonSchema = z
  .object({
    annotate: z
      .object({ value: z.string().meta({ description: 'The content of the note.' }) })
      .nullable()
      .meta({ description: 'Set a note on the resulting incident.' })
      .exactOptional(),
    event_action: z
      .object({ value: z.enum(['trigger', 'resolve']) })
      .nullable()
      .meta({ description: 'Set whether the resulting alert status is trigger or resolve.' })
      .exactOptional(),
    extractions: z
      .array(
        z.xor([
          z.object({
            target: z
              .string()
              .meta({
                description: 'The PD-CEF field that will be set with the value from the regex.',
              }),
            source: z
              .string()
              .meta({
                description:
                  'The path to the event field where the regex will be applied to extract a value.',
              }),
            regex: z
              .string()
              .meta({
                description:
                  'A RE2 regular expression.  If it contains one or more capture groups, their values will be extracted and appended together.  If it contains no capture groups, the whole match is used.',
              }),
          }),
          z.object({
            target: z
              .string()
              .meta({
                description: 'The PD-CEF field that will be set with the value from the regex.',
              }),
            template: z
              .string()
              .meta({
                description:
                  'A value that will be used to populate the target PD-CEF field.  You can include variables extracted from the payload by using string interpolation.',
                examples: ['Error number {{count}} on host {{host}}'],
              }),
          }),
        ]),
      )
      .meta({
        description: 'Dynamically extract values to set and modify new and existing PD-CEF fields.',
      })
      .exactOptional(),
    priority: z
      .object({ value: z.string().meta({ description: 'The priority ID.' }) })
      .nullable()
      .meta({
        description:
          'Set the priority ID for the resulting incident. You can find the priority you want by calling the priorities endpoint.',
      })
      .exactOptional(),
    severity: z
      .object({ value: z.enum(['info', 'warning', 'error', 'critical']) })
      .nullable()
      .meta({ description: 'Set the severity of the resulting alert.' })
      .exactOptional(),
    suppress: z
      .object({
        value: z.boolean(),
        threshold_value: z
          .int()
          .meta({
            description:
              'The number of occurences needed during the window of time to trigger the theshold.',
          })
          .exactOptional(),
        threshold_time_unit: z
          .enum(['seconds', 'minutes', 'hours'])
          .meta({ description: 'The time unit for the window of time.' })
          .exactOptional(),
        threshold_time_amount: z
          .int()
          .meta({ description: 'The amount of time units for the window of time.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Set whether the resulting alert is suppressed. Can optionally be used with a threshold where resulting alerts will be suppressed until the threshold is met in a window of time. If using a threshold the rule must also set a route action.',
      })
      .exactOptional(),
    suspend: z
      .object({
        value: z.int().meta({ description: 'The amount of time to suspend the alert in seconds.' }),
      })
      .nullable()
      .meta({
        description:
          'Set the length of time to suspend the resulting alert before triggering. Rules with a suspend action must also set a route action, and cannot have a suppress with threshold action',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When an event matches this Event Rule, the actions that will be taken to change the resulting Alert and Incident.',
  })
  .meta({ ref: 'EventRuleActionsCommon' })

export type EventRuleActionsCommon = z.infer<typeof EventRuleActionsCommonSchema>

export const ServiceEventRuleSchema = z
  .intersection(
    z.unknown(),
    z.object({
      position: z
        .int()
        .meta({
          description:
            'Position/index of the Event Rule on the Service.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching Event Rule is found or the end of the list is reached.',
        })
        .exactOptional(),
      actions: EventRuleActionsCommonSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'ServiceEventRule' })

export type ServiceEventRule = z.infer<typeof ServiceEventRuleSchema>

export const EventEnrichmentSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'ID of the Event Enrichment.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the Event Enrichment.' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: "A description of this Event Enrichment's purpose." })
      .exactOptional(),
    is_default: z
      .boolean()
      .meta({
        description: 'Indicates whether this Event Enrichment is the account default.',
        readOnly: true,
      })
      .exactOptional(),
    associated_services: z
      .int()
      .meta({
        description: 'The number of Services associated with this Event Enrichment.',
        readOnly: true,
      })
      .exactOptional(),
    associated_event_orchestrations: z
      .int()
      .meta({
        description: 'The number of Event Orchestrations associated with this Event Enrichment.',
        readOnly: true,
      })
      .exactOptional(),
    team: z
      .object({
        id: z.string().meta({ description: 'The ID of the team.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Reference to the team that owns this Event Enrichment.' })
      .exactOptional(),
    privileges: z
      .object({
        permissions: z
          .array(z.enum(['read', 'update', 'delete']))
          .meta({
            description: 'The list of permissions the current user has for this Event Enrichment.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Details about the read/update permissions of the current user for this Event Enrichment. Only present when `include[]=privileges` is requested.',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the Event Enrichment was created.', readOnly: true })
      .exactOptional(),
    created_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: 'Reference to the user that created the Event Enrichment.',
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the Event Enrichment was last updated.', readOnly: true })
      .exactOptional(),
    updated_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object.',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: 'Reference to the user that last updated the Event Enrichment.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The API show URL at which the object is accessible.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'EventEnrichment' })

export type EventEnrichment = z.infer<typeof EventEnrichmentSchema>

export const EventEnrichmentAssociationSchema = z
  .object({
    type: z
      .enum(['service_reference', 'event_orchestration_reference'])
      .meta({ description: 'The type of the associated resource.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the associated Service or Event Orchestration.' })
      .exactOptional(),
    summary: z
      .string()
      .meta({
        description: 'The name of the associated Service or Event Orchestration.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({
        description: 'The API show URL at which the associated resource is accessible.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'An association between an Event Enrichment and a Service or Event Orchestration.',
  })
  .meta({ ref: 'EventEnrichmentAssociation' })

export type EventEnrichmentAssociation = z.infer<typeof EventEnrichmentAssociationSchema>

export const EventEnrichmentReferenceSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Event Enrichment.' }).exactOptional(),
    type: z
      .literal('event_enrichment_reference')
      .meta({ description: 'A string that determines the schema of the object.' })
      .exactOptional(),
    summary: z
      .string()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The API show URL at which the object is accessible.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A reference to an Event Enrichment object.' })
  .meta({ ref: 'EventEnrichmentReference' })

export type EventEnrichmentReference = z.infer<typeof EventEnrichmentReferenceSchema>

export const EventEnrichmentDefaultSchema = z
  .object({
    default: EventEnrichmentReferenceSchema.nullable()
      .meta({
        description: 'The current account default Event Enrichment. Null if no default is set.',
      })
      .exactOptional(),
    previous_default: EventEnrichmentReferenceSchema.nullable()
      .meta({
        description:
          'The previous account default Event Enrichment, if one was replaced. Only present after a PUT request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The account default Event Enrichment, along with the previous default if one was replaced.',
  })
  .meta({ ref: 'EventEnrichmentDefault' })

export type EventEnrichmentDefault = z.infer<typeof EventEnrichmentDefaultSchema>

export const EventEnrichmentRuleSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of this rule.', readOnly: true }).exactOptional(),
    label: z
      .string()
      .meta({ description: "A description of this rule's purpose." })
      .exactOptional(),
    conditions: z
      .array(
        z.object({
          expression: z
            .string()
            .meta({
              description: 'A PCL condition expression.',
              examples: ["event.summary matches part 'my service error'"],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: "Conditions that must be satisfied for this rule's actions to execute.",
      })
      .exactOptional(),
    actions: z
      .xor([
        z
          .object({
            extractions: z
              .array(
                z.object({
                  target: z
                    .string()
                    .meta({ description: 'The PD-CEF field to set with the extracted value.' })
                    .exactOptional(),
                  template: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'A string template used to populate the target field. Supports event field interpolation. Used for template-based extraction.',
                    })
                    .exactOptional(),
                  source: z
                    .string()
                    .meta({
                      description:
                        'The path to the event field where the regex will be applied. Used for regex-based extraction.',
                    })
                    .exactOptional(),
                  regex: z
                    .string()
                    .meta({
                      description:
                        'A RE2 regular expression. If it contains capture groups, their values are extracted and appended. If no capture groups, the whole match is used. Used for regex-based extraction.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Modify the event payload using regex-based extraction or template-based composition. Maximum 25 extractions per rule.',
              }),
          })
          .meta({
            description:
              'Modify the event payload using regex-based extraction or template-based composition.',
          }),
        z
          .object({
            enrichments: z
              .array(
                z.object({
                  schema_to_search: z
                    .string()
                    .meta({ description: 'The ID of the Enrichment Schema to query.' })
                    .exactOptional(),
                  search_values: z
                    .array(
                      z.object({
                        path: z
                          .string()
                          .meta({
                            description:
                              'The PD-CEF field whose value is used to search the Enrichment Schema. Used for path-based configuration.',
                          })
                          .exactOptional(),
                        template: z
                          .string()
                          .meta({
                            description:
                              'A string template used to build the search value. Supports event field interpolation. Used for template-based configuration.',
                          })
                          .exactOptional(),
                        query_field_name: z
                          .string()
                          .meta({
                            description:
                              'The name of the Enrichment Schema field to search against. Must be a field of type `query`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Configurations that specify how to read values from the event to query the Enrichment Schema.',
                    })
                    .exactOptional(),
                  target: z
                    .string()
                    .meta({
                      description:
                        'The PD-CEF field to set with the data retrieved from the Enrichment Schema.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Query a CDP enrichment schema using event values and write results back into the event payload. Maximum 1 enrichment action per rule; maximum 5 enrichment actions applied per event per Event Enrichment.',
              }),
          })
          .meta({
            description:
              'Query a CDP enrichment schema using event values and write results back into the event payload.',
          }),
      ])
      .meta({
        description:
          'Actions to perform when the rule conditions are met. Must be one of `extractions` or `enrichments`.',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description: 'Indicates whether the rule is disabled and would therefore not be evaluated.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventEnrichmentRule' })

export type EventEnrichmentRule = z.infer<typeof EventEnrichmentRuleSchema>

export const EventEnrichmentOrchestrationPathSchema = z
  .object({
    type: z
      .literal('event_enrichment')
      .meta({ description: 'The type of this orchestration path.', readOnly: true })
      .exactOptional(),
    parent: EventEnrichmentReferenceSchema.meta({
      description: 'Reference to the parent Event Enrichment.',
      readOnly: true,
    }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'The API show URL at which the object is accessible.', readOnly: true })
      .exactOptional(),
    sets: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The ID of this set. The first set must have id `start`.' })
            .exactOptional(),
          rules: z
            .array(EventEnrichmentRuleSchema)
            .meta({ description: 'The rules in this set.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'An array of sets of rules. Must contain a set with id `start`.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the rules were created.', readOnly: true })
      .exactOptional(),
    created_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z.string().meta({ readOnly: true }).exactOptional(),
        self: z.url().meta({ readOnly: true }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Reference to the user that created the rules.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the rules were last updated.', readOnly: true })
      .exactOptional(),
    updated_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z.string().meta({ readOnly: true }).exactOptional(),
        self: z.url().meta({ readOnly: true }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'Reference to the user that last updated the rules.', readOnly: true })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the rules configuration.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The rules configuration for an Event Enrichment, represented as an orchestration path.',
  })
  .meta({ ref: 'EventEnrichmentOrchestrationPath' })

export type EventEnrichmentOrchestrationPath = z.infer<
  typeof EventEnrichmentOrchestrationPathSchema
>

export const EventEnrichmentsSchema = z
  .object({
    event_enrichments: z
      .array(EventEnrichmentSchema)
      .meta({ description: 'The list of Event Enrichments.' })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'The minimum of the `limit` parameter used in the request or the maximum request size of the API.',
      })
      .exactOptional(),
    offset: z.int().meta({ description: 'Echoes offset pagination property.' }).exactOptional(),
    more: z
      .boolean()
      .meta({ description: 'Indicates if there are additional records to return.' })
      .exactOptional(),
    total: z
      .int()
      .nullable()
      .meta({ description: 'The total number of records matching the given query.' })
      .exactOptional(),
  })
  .meta({ ref: 'EventEnrichments' })

export type EventEnrichments = z.infer<typeof EventEnrichmentsSchema>

export const EventRuleSchema = z
  .intersection(
    z.object({
      id: z.string().meta({ description: 'ID of the Event Rule.', readOnly: true }).exactOptional(),
      self: z
        .url()
        .meta({
          description: 'the API show URL at which the object is accessible.',
          readOnly: true,
        })
        .exactOptional(),
      disabled: z
        .boolean()
        .meta({
          description:
            'Indicates whether the Event Rule is disabled and would therefore not be evaluated.',
        })
        .exactOptional(),
      conditions: z
        .object({
          operator: z
            .enum(['and', 'or'])
            .meta({ description: 'Operator to combine sub-conditions.' }),
          subconditions: z
            .array(
              z.object({
                operator: z
                  .enum([
                    'exists',
                    'nexists',
                    'equals',
                    'nequals',
                    'contains',
                    'ncontains',
                    'matches',
                    'nmatches',
                  ])
                  .meta({ description: 'The type of operator to apply.' }),
                parameters: z.object({
                  path: z
                    .string()
                    .meta({
                      description:
                        'Path to a field in an event, in dot-notation.  For Event Rules on a serivce, this will have to be a PD-CEF field.',
                    }),
                  value: z.string().meta({ description: 'Value to apply to the operator.' }),
                  options: z
                    .object({})
                    .meta({ description: 'Options to configure the operator.' })
                    .exactOptional(),
                }),
              }),
            )
            .meta({ description: 'Array of sub-conditions.' }),
        })
        .meta({
          description:
            'Conditions evaluated to check if an event matches this Event Rule. Is always empty for the catch_all rule, though.',
        })
        .exactOptional(),
      time_frame: z
        .object({
          active_between: z
            .object({
              start_time: z.int().meta({ description: 'The start time in milliseconds.' }),
              end_time: z.int().meta({ description: 'End time in milliseconds.' }),
            })
            .meta({ description: 'A fixed window of time during which the rule is active.' })
            .exactOptional(),
          scheduled_weekly: z
            .object({
              start_time: z
                .int()
                .meta({
                  description:
                    'The amount of milliseconds into the day at which the window starts.',
                }),
              duration: z
                .int()
                .meta({ description: 'The duration of the window in milliseconds.' }),
              timezone: z.string().meta({ description: 'The timezone.' }),
              weekdays: z
                .array(z.int())
                .meta({
                  description: 'An array of day values. Ex [1, 3, 5] is Monday, Wednesday, Friday.',
                }),
            })
            .meta({
              description:
                'A reccuring window of time based on the day of the week, during which the rule is active.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Time-based conditions for limiting when the rule is active.' })
        .exactOptional(),
      variables: z
        .array(
          z.object({
            type: z
              .literal('regex')
              .meta({ description: 'The type of operation to populate the variable.' }),
            name: z.string().meta({ description: 'The name of the variable.' }),
            parameters: z
              .object({
                value: z
                  .string()
                  .meta({
                    description:
                      'The value for the operation. For example, an RE2 regular expression for regex-type variables.',
                  }),
                path: z
                  .string()
                  .meta({
                    description:
                      'Path to a field in an event, in dot-notation. For Event Rules on a Service, this will have to be a PD-CEF field.',
                  }),
              })
              .meta({ description: 'The parameters for performing the operation to populate the' }),
          }),
        )
        .meta({
          description:
            '[Early Access] Populate variables from event payloads and use those variables in other event actions.',
        })
        .exactOptional(),
    }),
    z.object({
      position: z
        .int()
        .meta({
          description:
            'Position/index of the Event Rule in the Ruleset.  Starting from position 0 (the first rule), rules are evaluated one-by-one until a matching rule is found.',
        })
        .exactOptional(),
      catch_all: z
        .boolean()
        .meta({
          description:
            'Indicates whether the Event Rule is the last Event Rule of the Ruleset that serves as a catch-all. It has limited functionality compared to other rules and always matches.',
          readOnly: true,
        })
        .exactOptional(),
      actions: z
        .intersection(
          EventRuleActionsCommonSchema,
          z.object({
            route: z
              .object({ value: z.string().meta({ description: "The target service's ID." }) })
              .nullable()
              .meta({
                description:
                  'Set the service ID of the target service for the resulting alert. You can find the service you want to route to by calling the services endpoint.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'When an event matches this rule, the actions that will be taken to change the resulting alert and incident.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'EventRule' })

export type EventRule = z.infer<typeof EventRuleSchema>

export const FlexibleTimeWindowIntelligentAlertGroupingConfigSchema = z
  .object({
    time_window: z
      .int()
      .min(300)
      .max(3600)
      .meta({
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours. To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 and 3600.',
      })
      .exactOptional(),
    recommended_time_window: z
      .int()
      .meta({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for Intelligent Alert Grouping. Note that this configuration is only available for certain plans.',
  })
  .meta({ ref: 'FlexibleTimeWindowIntelligentAlertGroupingConfig' })

export type FlexibleTimeWindowIntelligentAlertGroupingConfig = z.infer<
  typeof FlexibleTimeWindowIntelligentAlertGroupingConfigSchema
>

export const RecommendedRuleSchema = z
  .object({
    recommendation_id: z
      .string()
      .meta({
        description: 'The unique identifier for this recommendation (rule instance hash).',
        examples: ['a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4'],
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .literal('service')
      .meta({ description: 'The type of resource this recommendation applies to.', readOnly: true })
      .exactOptional(),
    status: z
      .literal('available')
      .meta({ description: 'The availability status of the recommendation.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of what the recommended rule does.',
        examples: ["Suppress alerts where event.summary matches 'disk usage'"],
      })
      .exactOptional(),
    pcl_expr: z
      .string()
      .meta({
        description:
          "The PagerDuty Condition Language (PCL) expression that defines the rule's matching condition.",
        examples: ["event.summary matches part 'disk usage'"],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the recommendation was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the recommendation was last updated.', readOnly: true })
      .exactOptional(),
    metrics: z
      .object({
        num_events_matching_rule: z
          .int()
          .meta({ description: "Total number of events that match the rule's condition." })
          .exactOptional(),
        num_events_with_action: z
          .int()
          .meta({ description: 'Total number of events that had the recommended action applied.' })
          .exactOptional(),
        num_events_with_action_matching_rule: z
          .int()
          .meta({
            description:
              'Number of events that both match the condition and had the action applied.',
          })
          .exactOptional(),
        precision_metric: z
          .float32()
          .min(0)
          .max(1)
          .meta({
            description:
              'Fraction of events matching the rule that also had the action applied. Value between 0 and 1.',
          })
          .exactOptional(),
        recall: z
          .float32()
          .min(0)
          .max(1)
          .meta({
            description:
              'Fraction of events with the action applied that also match the rule condition. Value between 0 and 1.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Performance metrics describing the recommendation's historical match rate and effectiveness.",
        readOnly: true,
      })
      .exactOptional(),
    actions: z
      .object({
        suppress: z
          .boolean()
          .meta({ description: 'If true, matching events will be suppressed.' })
          .exactOptional(),
        severity: z
          .enum(['critical', 'high', 'warning', 'info', 'low'])
          .meta({ description: 'Normalize the severity of matching events to this value.' })
          .exactOptional(),
        priority: z
          .string()
          .meta({ description: 'The ID of the priority to assign to matching incidents.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The action the recommended rule would apply when its condition is matched. One of the following action types will be present.',
      })
      .exactOptional(),
    parent: z
      .object({
        id: z
          .string()
          .meta({ description: 'The obfuscated ID of the service.', examples: ['P1ABC23'] })
          .exactOptional(),
        type: z
          .literal('service_reference')
          .meta({ description: 'The type of the parent resource.' })
          .exactOptional(),
      })
      .meta({ description: 'The service this recommendation applies to.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An AI-generated recommended rule for a Service Event Orchestration.' })
  .meta({ ref: 'RecommendedRule' })

export type RecommendedRule = z.infer<typeof RecommendedRuleSchema>

export const RecommendedRuleDecisionSchema = z
  .object({
    decision: z.object({
      feedback: z
        .enum(['positive', 'negative'])
        .meta({
          description:
            'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
        }),
    }),
  })
  .meta({
    description: 'A decision to dismiss a recommended rule, including feedback on its usefulness.',
  })
  .meta({ ref: 'RecommendedRuleDecision' })

export type RecommendedRuleDecision = z.infer<typeof RecommendedRuleDecisionSchema>

export const RulesetSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the Ruleset.', readOnly: true }).exactOptional(),
    self: z
      .url()
      .meta({ description: 'the API show URL at which the object is accessible', readOnly: true })
      .exactOptional(),
    type: z.enum(['global', 'default_global']).meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'Name of the Ruleset.' }).exactOptional(),
    routing_keys: z
      .array(z.string())
      .meta({ description: 'Routing keys routed to this Ruleset.', readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the Ruleset was created at.', readOnly: true })
      .exactOptional(),
    creator: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'Reference to the user that has created the Ruleset.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the Ruleset was last updated.', readOnly: true })
      .exactOptional(),
    updater: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description: 'Reference to the user that has updated the Ruleset last.',
        readOnly: true,
      })
      .exactOptional(),
    team: z
      .object({
        id: z.string(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          }),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Reference to the team that owns the Ruleset. If none is specified, only admins have access.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Ruleset' })

export type Ruleset = z.infer<typeof RulesetSchema>

export const AcknowledgeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      acknowledgement_timeout: z
        .int()
        .meta({
          description:
            'Duration for which the acknowledgement lasts, in seconds. Services can contain an `acknowledgement_timeout` property, which specifies the length of time acknowledgements should last for. Each time an incident is acknowledged, this timeout is copied into the acknowledgement log entry. This property is optional, as older log entries may not contain it. It may also be `null`, as acknowledgements can be performed on incidents whose services have no `acknowledgement_timeout` set.',
        })
        .exactOptional(),
      type: z.literal('acknowledgement_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'AcknowledgeLogEntry' })

export type AcknowledgeLogEntry = z.infer<typeof AcknowledgeLogEntrySchema>

export const AnnotateLogEntrySchema = z
  .intersection(LogEntrySchema, z.object({ type: z.literal('annotate_log_entry').exactOptional() }))
  .meta({ ref: 'AnnotateLogEntry' })

export type AnnotateLogEntry = z.infer<typeof AnnotateLogEntrySchema>

export const AssignLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      assignees: z
        .array(UserReferenceSchema)
        .meta({ description: 'An array of assigned Users for this log entry', readOnly: true })
        .exactOptional(),
      type: z.literal('assign_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'AssignLogEntry' })

export type AssignLogEntry = z.infer<typeof AssignLogEntrySchema>

export const DelegateLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      assignees: z
        .array(UserReferenceSchema)
        .meta({ description: 'An array of assigned Users for this log entry', readOnly: true })
        .exactOptional(),
      type: z.literal('delegate_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'DelegateLogEntry' })

export type DelegateLogEntry = z.infer<typeof DelegateLogEntrySchema>

export const EscalateLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      assignees: z
        .array(UserReferenceSchema)
        .meta({ description: 'An array of assigned Users for this log entry', readOnly: true })
        .exactOptional(),
      type: z.literal('escalate_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'EscalateLogEntry' })

export type EscalateLogEntry = z.infer<typeof EscalateLogEntrySchema>

export const ExhaustEscalationPathLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('exhaust_escalation_path_log_entry').exactOptional() }),
  )
  .meta({ ref: 'ExhaustEscalationPathLogEntry' })

export type ExhaustEscalationPathLogEntry = z.infer<typeof ExhaustEscalationPathLogEntrySchema>

export const LogEntryReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({
      type: z
        .enum([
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
        ])
        .exactOptional(),
    }),
  )
  .meta({ ref: 'LogEntryReference' })

export type LogEntryReference = z.infer<typeof LogEntryReferenceSchema>

export const NotifyLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time at which the log entry was created', readOnly: true })
        .exactOptional(),
      user: UserReferenceSchema.exactOptional(),
      type: z.literal('notify_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'NotifyLogEntry' })

export type NotifyLogEntry = z.infer<typeof NotifyLogEntrySchema>

export const ReachAckLimitLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('reach_ack_limit_log_entry').exactOptional() }),
  )
  .meta({ ref: 'ReachAckLimitLogEntry' })

export type ReachAckLimitLogEntry = z.infer<typeof ReachAckLimitLogEntrySchema>

export const ReachTriggerLimitLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('reach_trigger_limit_log_entry').exactOptional() }),
  )
  .meta({ ref: 'ReachTriggerLimitLogEntry' })

export type ReachTriggerLimitLogEntry = z.infer<typeof ReachTriggerLimitLogEntrySchema>

export const RepeatEscalationPathLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('repeat_escalation_path_log_entry').exactOptional() }),
  )
  .meta({ ref: 'RepeatEscalationPathLogEntry' })

export type RepeatEscalationPathLogEntry = z.infer<typeof RepeatEscalationPathLogEntrySchema>

export const ResolveLogEntrySchema = z
  .intersection(LogEntrySchema, z.object({ type: z.literal('resolve_log_entry').exactOptional() }))
  .meta({ ref: 'ResolveLogEntry' })

export type ResolveLogEntry = z.infer<typeof ResolveLogEntrySchema>

export const IncidentActionSchema = z
  .object({
    type: z.enum(['unacknowledge', 'escalate', 'resolve', 'urgency_change']),
    at: z.iso.datetime({ offset: true }),
    to: z
      .literal('high')
      .meta({
        description:
          'The urgency that the incident will change to. This field is only present when the type is `urgency_change`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An incident action is a pending change to an incident that will automatically happen at some future time.',
  })
  .meta({ ref: 'IncidentAction' })

export type IncidentAction = z.infer<typeof IncidentActionSchema>

export const SnoozeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({
      changed_actions: z.array(IncidentActionSchema).exactOptional(),
      type: z.literal('snooze_log_entry').exactOptional(),
    }),
  )
  .meta({ ref: 'SnoozeLogEntry' })

export type SnoozeLogEntry = z.infer<typeof SnoozeLogEntrySchema>

export const TriggerLogEntrySchema = z
  .intersection(LogEntrySchema, z.object({ type: z.literal('trigger_log_entry').exactOptional() }))
  .meta({ ref: 'TriggerLogEntry' })

export type TriggerLogEntry = z.infer<typeof TriggerLogEntrySchema>

export const UnacknowledgeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('unacknowledge_log_entry').exactOptional() }),
  )
  .meta({ ref: 'UnacknowledgeLogEntry' })

export type UnacknowledgeLogEntry = z.infer<typeof UnacknowledgeLogEntrySchema>

export const UrgencyChangeLogEntrySchema = z
  .intersection(
    LogEntrySchema,
    z.object({ type: z.literal('urgency_change_log_entry').exactOptional() }),
  )
  .meta({ ref: 'UrgencyChangeLogEntry' })

export type UrgencyChangeLogEntry = z.infer<typeof UrgencyChangeLogEntrySchema>

export const AddonReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({
      src: z.url().meta({ description: 'The URL source of the Addon' }).exactOptional(),
      name: z.string().meta({ description: 'The user entered name of the Addon.' }).exactOptional(),
      type: z.enum(['full_page_addon_reference', 'incident_show_addon_reference']).exactOptional(),
    }),
  )
  .meta({ ref: 'AddonReference' })

export type AddonReference = z.infer<typeof AddonReferenceSchema>

export const AddonSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .enum(['full_page_addon', 'incident_show_addon'])
          .meta({ description: 'The type of Add-on.' }),
        name: z.string().max(100).meta({ description: 'The name of the Add-on.' }),
        src: z
          .url()
          .meta({
            description:
              'The source URL to display in a frame in the PagerDuty UI. HTTPS is required.',
          }),
      })
      .meta({
        examples: [
          {
            type: 'full_page_addon',
            name: 'Internal Status Page',
            src: 'https://intranet.example.com/status',
          },
        ],
      }),
  )
  .meta({ ref: 'Addon' })

export type Addon = z.infer<typeof AddonSchema>

export const BusinessServiceSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        name: z.string().meta({ description: 'The name of the business service.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The user-provided description of the business service.' })
          .exactOptional(),
        point_of_contact: z
          .string()
          .meta({ description: 'The point of contact assigned to this service.' })
          .exactOptional(),
        team: z
          .object({
            id: z.string(),
            type: z
              .string()
              .meta({
                description: 'A string that determines the schema of the object.',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the object is accessible.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Reference to the team that owns the business service.' })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'BusinessService' })

export type BusinessService = z.infer<typeof BusinessServiceSchema>

export const BusinessServiceReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('business_service_reference').exactOptional() }),
  )
  .meta({ ref: 'BusinessServiceReference' })

export type BusinessServiceReference = z.infer<typeof BusinessServiceReferenceSchema>

export const IntegrationReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({
      type: z
        .enum([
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
        ])
        .exactOptional(),
    }),
  )
  .meta({ ref: 'IntegrationReference' })

export type IntegrationReference = z.infer<typeof IntegrationReferenceSchema>

export const ChangeEventSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the emitting tool detected or generated the event.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .literal('change_event')
          .default('change_event')
          .meta({ description: 'The type of object being created.', readOnly: true })
          .exactOptional(),
        services: z
          .array(ServiceReferenceSchema)
          .meta({
            description:
              'An array containing Service objects that this change event is associated with.',
            readOnly: true,
          })
          .exactOptional(),
        integration: z
          .intersection(z.any().meta({ readOnly: true }), IntegrationReferenceSchema)
          .exactOptional(),
        routing_key: z
          .string()
          .meta({
            description:
              'This is the 32 character Integration Key for an Integration on a Service. The same Integration Key can be used for both alert and change events.',
            readOnly: true,
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({
            description:
              'A brief text summary of the event. Displayed in PagerDuty to provide information about the change. The maximum permitted length of this property is 1024 characters.',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description: 'The unique name of the location where the Change Event occurred.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .array(z.object({ href: z.string().exactOptional(), text: z.string().exactOptional() }))
          .meta({ description: 'List of links to include.', readOnly: true })
          .exactOptional(),
        images: z
          .array(
            z.object({
              src: z.string().exactOptional(),
              href: z.string().exactOptional(),
              alt: z.string().exactOptional(),
            }),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        custom_details: z
          .object({})
          .meta({ description: 'Additional details about the change event.' })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'ChangeEvent' })

export type ChangeEvent = z.infer<typeof ChangeEventSchema>

export const TagSchema = z
  .intersection(
    z.object({
      id: z.string().meta({ readOnly: true }).exactOptional(),
      summary: z
        .string()
        .nullable()
        .meta({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          readOnly: true,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
          readOnly: true,
        })
        .exactOptional(),
      self: z
        .url()
        .nullable()
        .meta({ description: 'the API show URL at which the object is accessible', readOnly: true })
        .exactOptional(),
      html_url: z
        .url()
        .nullable()
        .meta({
          description: 'a URL at which the entity is uniquely displayed in the Web app',
          readOnly: true,
        })
        .exactOptional(),
    }),
    z
      .object({
        type: z
          .literal('tag')
          .default('tag')
          .meta({ description: 'The type of object being created.' }),
        label: z.string().max(191).meta({ description: 'The label of the tag.' }),
      })
      .meta({ examples: [{ type: 'tag', label: 'Batman' }] }),
  )
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('tag_reference').exactOptional() }))
  .meta({ ref: 'TagReference' })

export type TagReference = z.infer<typeof TagReferenceSchema>

export const EntityReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({
      type: z
        .enum(['user_reference', 'team_reference', 'escalation_policy_reference'])
        .exactOptional(),
    }),
  )
  .meta({ ref: 'EntityReference' })

export type EntityReference = z.infer<typeof EntityReferenceSchema>

export const IncidentAddonSchema = z
  .intersection(
    AddonSchema,
    z
      .looseObject({
        services: z
          .array(ServiceReferenceSchema)
          .meta({
            description:
              'The services this Add-on is associated with.\nIf non-empty, the Add-on will appear only on incidents for those services.\nIf empty, it will appear on incidents for all services.\n',
          })
          .exactOptional(),
      })
      .refine((val) => ['name', 'src'].every((key) => key in val)),
  )
  .meta({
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
  })
  .meta({ ref: 'IncidentAddon' })

export type IncidentAddon = z.infer<typeof IncidentAddonSchema>

export const IncidentUrgencyTypeSchema = z
  .object({
    type: z
      .enum(['constant', 'use_support_hours'])
      .default('constant')
      .meta({
        description:
          "The type of incident urgency: whether it's constant, or it's dependent on the support hours.",
      })
      .exactOptional(),
    urgency: z
      .enum(['low', 'high', 'severity_based'])
      .default('high')
      .meta({ description: "The incidents' urgency, if type is constant." })
      .exactOptional(),
  })
  .meta({ ref: 'IncidentUrgencyType' })

export type IncidentUrgencyType = z.infer<typeof IncidentUrgencyTypeSchema>

export const IncidentUrgencyRuleSchema = z
  .intersection(
    IncidentUrgencyTypeSchema,
    z.object({
      during_support_hours: IncidentUrgencyTypeSchema.exactOptional(),
      outside_support_hours: IncidentUrgencyTypeSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'IncidentUrgencyRule' })

export type IncidentUrgencyRule = z.infer<typeof IncidentUrgencyRuleSchema>

export const LicenseWithCountsSchema = z
  .intersection(
    z.object({
      id: z.string().meta({ description: 'Uniquely identifies the resource' }),
      description: z
        .string()
        .meta({
          description:
            'Description of the License. May include the names of add-ons associated with\nthe License, if there are any.\n',
        }),
      name: z.string().meta({ description: 'Name of the License.\n' }),
      valid_roles: z
        .array(z.string())
        .meta({ description: 'The roles a User with this License can have' }),
      role_group: z
        .enum(['FullUser', 'Stakeholder'])
        .meta({
          description: 'Indicates whether this License is assignable to full or stakeholder Users',
          examples: ['FullUser'],
        })
        .exactOptional(),
      type: z.string().meta({ description: 'Type of object' }).exactOptional(),
      self: z.string().meta({ description: 'API URL to access the License' }).exactOptional(),
      html_url: z.string().meta({ description: 'HTML URL to access the License' }).exactOptional(),
      summary: z.string().meta({ description: 'Summary of the License' }).exactOptional(),
    }),
    z.object({
      current_value: z
        .int()
        .meta({ description: 'How many of these Licenses are currently allocated to Users' })
        .exactOptional(),
      allocations_available: z
        .int()
        .nullable()
        .meta({
          description:
            'How many of these licenses are available to be allocated to a user. If this\nvalue is "null" then there is no limit on the number of allocations allowed.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'LicenseWithCounts' })

export type LicenseWithCounts = z.infer<typeof LicenseWithCountsSchema>

export const LicenseReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('license_reference').exactOptional() }))
  .meta({ ref: 'LicenseReference' })

export type LicenseReference = z.infer<typeof LicenseReferenceSchema>

export const SupportHoursSchema = z
  .object({
    type: z
      .literal('fixed_time_per_day')
      .default('fixed_time_per_day')
      .meta({ description: 'The type of support hours' })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'The time zone for the support hours' })
      .exactOptional(),
    days_of_week: z
      .array(
        z
          .int()
          .meta({
            description: 'The days of the week (1 through 7, for Monday through Sunday)',
            readOnly: true,
          }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    start_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: "The support hours' starting time of day (date portion is ignored)" })
      .exactOptional(),
    end_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: "The support hours' ending time of day (date portion is ignored)" })
      .exactOptional(),
  })
  .meta({ ref: 'SupportHours' })

export type SupportHours = z.infer<typeof SupportHoursSchema>

export const IncidentNoteSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    user: z
      .intersection(
        ReferenceSchema,
        z
          .object({ type: z.enum(['user_reference', 'bot_user_reference']).exactOptional() })
          .meta({
            description:
              'The user who created a Note. If a service created this Note the `user.type` will be "bot_user_reference" and `user.summary` will list the name of the service rather than the user.',
          }),
      )
      .exactOptional(),
    channel: z
      .object({
        summary: z
          .string()
          .meta({ description: 'A string describing the source of the Note.', readOnly: true }),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
        html_url: z
          .url()
          .meta({
            description: 'a URL at which the entity is uniquely displayed in the Web app',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The means by which this Note was created. Has different formats depending on type.',
        readOnly: true,
      })
      .exactOptional(),
    content: z.string().meta({ description: 'The note content' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the note was submitted', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which the note was last updated', readOnly: true })
      .exactOptional(),
  })
  .meta({ examples: [{ content: 'Firefighters are on the scene.' }] })
  .meta({ ref: 'IncidentNote' })

export type IncidentNote = z.infer<typeof IncidentNoteSchema>

export const OAuthDelegationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the delegation',
        examples: ['e53326c6-a713-409c-8f7e-ps1xczid'],
      }),
    status: z
      .enum(['issued', 'revoked'])
      .meta({ description: 'The current status of the delegation', examples: ['issued'] }),
    client_id: z
      .string()
      .meta({ description: 'The OAuth client ID', examples: ['PagerDutyLogin'] }),
    delegation_type: z
      .enum(['web', 'mobile', 'integration'])
      .meta({ description: 'The type of delegation', examples: ['web'] }),
    scope: z.string().meta({ description: 'The OAuth scopes granted', examples: ['openid'] }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the delegation was created (ISO 8601 format)',
        examples: ['2025-10-30T15:45:02Z'],
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the delegation expires (ISO 8601 format)',
        examples: ['2025-12-29T15:45:02Z'],
      }),
    self: z
      .url()
      .meta({
        description: 'URL to retrieve this delegation in detail',
        examples: [
          'https://api.pagerduty.com/users/PBGVC7B/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
        ],
      }),
  })
  .meta({ ref: 'OAuthDelegation' })

export type OAuthDelegation = z.infer<typeof OAuthDelegationSchema>

export const UserOAuthDelegationsSchema = z
  .object({
    oauth_delegations: z
      .array(OAuthDelegationSchema)
      .meta({ description: 'Array of OAuth delegation objects' }),
    limit: z.int().meta({ description: 'Number of results per page', examples: [25] }),
    more: z
      .boolean()
      .meta({ description: 'Whether there are more results available', examples: [true] }),
    next_cursor: z
      .string()
      .meta({
        description: 'Cursor for retrieving the next page (only present when more is true)',
        examples: [
          'eyJsYXN0RXZhbHVhdGVkS2V5Ijp7ImlkIjoiNzg5MWRkNzktZWIwZi00ZjIzLWE4YzQtcGdmeG0wOSJ9fQ==',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserOAuthDelegations' })

export type UserOAuthDelegations = z.infer<typeof UserOAuthDelegationsSchema>

export const ScheduledActionSchema = z
  .object({
    type: z
      .literal('urgency_change')
      .meta({ description: 'The type of schedule action. Must be set to urgency_change.' }),
    at: z
      .object({
        type: z.literal('named_time').meta({ description: 'Must be set to named_time.' }),
        name: z
          .enum(['support_hours_start', 'support_hours_end'])
          .meta({ description: 'Designates either the start or the end of support hours.' }),
      })
      .meta({ description: 'Represents when scheduled action will occur.' }),
    to_urgency: z.literal('high').meta({ description: 'Urgency level. Must be set to high.' }),
  })
  .meta({ ref: 'ScheduledAction' })

export type ScheduledAction = z.infer<typeof ScheduledActionSchema>

export const NotificationRuleReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('assignment_notification_rule_reference').exactOptional() }),
  )
  .meta({ ref: 'NotificationRuleReference' })

export type NotificationRuleReference = z.infer<typeof NotificationRuleReferenceSchema>

export const NotificationRuleSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('assignment_notification_rule')
          .default('assignment_notification_rule')
          .meta({ description: 'The type of object being created.' }),
        start_delay_in_minutes: z
          .int()
          .min(0)
          .meta({ description: 'The delay before firing the rule, in minutes.' }),
        contact_method: ContactMethodReferenceSchema,
        urgency: z
          .enum(['high', 'low'])
          .meta({
            description:
              'Which incident urgency this rule is used for. Account must have the `urgencies` ability to have a low urgency notification rule.',
          }),
      })
      .meta({
        description: 'A rule for contacting the user.',
        examples: [
          {
            type: 'assignment_notification_rule',
            start_delay_in_minutes: 0,
            contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
            urgency: 'high',
          },
        ],
      }),
  )
  .meta({ ref: 'NotificationRule' })

export type NotificationRule = z.infer<typeof NotificationRuleSchema>

export const ContactMethodSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .enum([
            'email_contact_method',
            'phone_contact_method',
            'push_notification_contact_method',
            'sms_contact_method',
            'whatsapp_contact_method',
          ])
          .meta({ description: 'The type of contact method being created.' }),
        label: z.string().meta({ description: 'The label (e.g., "Work", "Mobile", etc.).' }),
        address: z
          .string()
          .meta({
            description:
              'The "address" to deliver to: email, phone number, etc., depending on the type.',
          }),
      })
      .meta({ description: 'The method to contact a user.' }),
  )
  .meta({ ref: 'ContactMethod' })

export type ContactMethod = z.infer<typeof ContactMethodSchema>

export const EmailContactMethodSchema = z
  .intersection(
    ContactMethodSchema,
    z
      .object({
        type: z.literal('email_contact_method').exactOptional(),
        send_short_email: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Send an abbreviated email message instead of the standard email output. Useful for email-to-SMS gateways and email based pagers.',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description: 'If true, this email address is capable of receiving email notifications.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ description: 'The Email Contact Method of the User.' })
  .meta({ ref: 'EmailContactMethod' })

export type EmailContactMethod = z.infer<typeof EmailContactMethodSchema>

export const PhoneContactMethodSchema = z
  .intersection(
    ContactMethodSchema,
    z
      .object({
        type: z.enum(['phone_contact_method', 'sms_contact_method']).exactOptional(),
        country_code: z
          .int()
          .min(1)
          .max(1999)
          .meta({ description: 'The 1-to-3 digit country calling code.' }),
        enabled: z
          .boolean()
          .meta({
            description: 'If true, this phone is capable of receiving notifications.',
            readOnly: true,
          })
          .exactOptional(),
        blacklisted: z
          .boolean()
          .meta({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          { type: 'phone_contact_method', label: 'work', country_code: 123, address: '1234567' },
        ],
      }),
  )
  .meta({ description: 'The Phone Contact Method of the User, used for Voice or SMS.' })
  .meta({ ref: 'PhoneContactMethod' })

export type PhoneContactMethod = z.infer<typeof PhoneContactMethodSchema>

export const WhatsAppContactMethodSchema = z
  .intersection(
    ContactMethodSchema,
    z
      .object({
        type: z.literal('whatsapp_contact_method').exactOptional(),
        country_code: z
          .int()
          .min(1)
          .max(1999)
          .meta({ description: 'The 1-to-3 digit country calling code.' }),
        enabled: z
          .boolean()
          .meta({
            description: 'If true, this phone is capable of receiving WhatsApp messages.',
            readOnly: true,
          })
          .exactOptional(),
        blacklisted: z
          .boolean()
          .meta({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            type: 'whatsapp_contact_method',
            label: 'work',
            country_code: 1,
            address: '5555555555',
          },
        ],
      }),
  )
  .meta({
    description:
      'The WhatsApp Contact Method of the User.\n\n**Availability Note:** WhatsApp contact methods are available in select regions and require account-level access. For information about regional availability and how to enable WhatsApp for your account, please refer to the [PagerDuty Knowledge Base](https://support.pagerduty.com/).\n',
  })
  .meta({ ref: 'WhatsAppContactMethod' })

export type WhatsAppContactMethod = z.infer<typeof WhatsAppContactMethodSchema>

export const PushContactMethodSoundSchema = z
  .object({
    type: z
      .enum(['alert_high_urgency', 'alert_low_urgency'])
      .meta({ description: 'The type of sound.' })
      .exactOptional(),
    file: z.string().meta({ description: 'The sound file name.' }).exactOptional(),
  })
  .meta({ ref: 'PushContactMethodSound' })

export type PushContactMethodSound = z.infer<typeof PushContactMethodSoundSchema>

export const PushContactMethodSchema = z
  .intersection(
    ContactMethodSchema,
    z
      .object({
        type: z.literal('push_notification_contact_method').exactOptional(),
        device_type: z
          .enum(['android', 'ios'])
          .meta({ description: 'The type of device.', readOnly: true }),
        sounds: z.array(PushContactMethodSoundSchema).exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time at which the contact method was created.' })
          .exactOptional(),
        blacklisted: z
          .boolean()
          .meta({
            description:
              'If true, this phone has been blacklisted by PagerDuty and no messages will be sent to it.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            type: 'push_notification_contact_method',
            label: 'work',
            device_type: 'android',
            address: '12341234',
          },
        ],
      }),
  )
  .meta({ description: 'The Push Contact Method of the User.' })
  .meta({ ref: 'PushContactMethod' })

export type PushContactMethod = z.infer<typeof PushContactMethodSchema>

export const UserRoleSchema = z
  .object({
    role: z
      .enum(['observer', 'responder', 'manager'])
      .meta({ description: 'The role of the user for a set of resources.', examples: ['observer'] })
      .exactOptional(),
    resources: z.array(ReferenceSchema).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const UserSessionSchema = z
  .object({
    id: z.string().meta({ readOnly: true }),
    user_id: z.string().meta({ readOnly: true }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the user session was first created.', readOnly: true }),
    type: z
      .enum(['browser', 'oauth'])
      .meta({ description: 'The type of the session', readOnly: true }),
    summary: z.string().meta({ description: 'The summary of the session', readOnly: true }),
  })
  .meta({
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
  })
  .meta({ ref: 'UserSession' })

export type UserSession = z.infer<typeof UserSessionSchema>

export const UserSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        name: z.string().max(100).meta({ description: 'The name of the user.' }),
        type: z
          .literal('user')
          .default('user')
          .meta({ description: 'The type of object being created.' }),
        email: z.email().min(6).max(100).meta({ description: "The user's email address." }),
        time_zone: z
          .string()
          .meta({
            description:
              "The preferred time zone name. If null, the account's time zone will be used.",
          })
          .exactOptional(),
        color: z.string().meta({ description: 'The schedule color.' }).exactOptional(),
        role: z
          .enum([
            'admin',
            'limited_user',
            'observer',
            'owner',
            'read_only_user',
            'restricted_access',
            'read_only_limited_user',
            'user',
          ])
          .meta({
            description:
              'The user role. Account must have the `read_only_users` ability to set a user as a `read_only_user` or a `read_only_limited_user`, and must have advanced permissions abilities to set a user as `observer` or `restricted_access`.',
          })
          .exactOptional(),
        avatar_url: z
          .url()
          .meta({ description: "The URL of the user's avatar.", readOnly: true })
          .exactOptional(),
        description: z.string().nullable().meta({ description: "The user's bio." }).exactOptional(),
        invitation_sent: z
          .boolean()
          .meta({ description: 'If true, the user has an outstanding invitation.', readOnly: true })
          .exactOptional(),
        job_title: z.string().max(100).meta({ description: "The user's title." }).exactOptional(),
        created_via_sso: z
          .boolean()
          .meta({
            description: 'If true, the user was created via Single Sign-On (SSO).',
            readOnly: true,
          })
          .exactOptional(),
        teams: z
          .array(TeamReferenceSchema)
          .meta({
            description:
              'The list of teams to which the user belongs. Account must have the `teams` ability to set this.',
            readOnly: true,
          })
          .exactOptional(),
        contact_methods: z
          .array(ContactMethodReferenceSchema)
          .meta({ description: 'The list of contact methods for the user.', readOnly: true })
          .exactOptional(),
        notification_rules: z
          .array(NotificationRuleReferenceSchema)
          .meta({ description: 'The list of notification rules for the user.', readOnly: true })
          .exactOptional(),
        http_cal_url: z
          .url()
          .meta({
            description:
              "iCal HTTP feed URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          })
          .exactOptional(),
        web_cal_url: z
          .url()
          .meta({
            description:
              "iCal webcal URL for this user's on-call shifts. Only returned on the `GET /users/{id}` detail endpoint: automatically when viewing your own profile with a user-level token, or when an account admin with `can_update_user` passes `include[]=calendar_urls` for another user. Not returned on list endpoints or with account-level read-only keys.\n\n**Security:** this URL is a bearer credential. Anyone with the URL can read the user's on-call calendar without further authentication. Rotate via `POST /users/{id}/regenerate_private_url_key` if it may have been exposed.",
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const TeamSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('team')
          .default('team')
          .meta({ description: 'The type of object being created.' }),
        name: z.string().max(100).meta({ description: 'The name of the team.' }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the team.' })
          .exactOptional(),
        default_role: z
          .enum(['manager', 'none'])
          .default('manager')
          .meta({
            description:
              'The team is private if the value is "none", or public if it is "manager" (the default permissions for a non-member of the team are either "none", or their base role up until "manager").',
          })
          .exactOptional(),
      })
      .meta({
        examples: [{ type: 'team', name: 'Engineering', description: 'The engineering team' }],
      }),
  )
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const ImpactSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    type: z
      .literal('business_service')
      .meta({ description: 'The kind of object that has been impacted' })
      .exactOptional(),
    status: z
      .enum(['impacted', 'not_impacted'])
      .meta({ description: 'The current impact status of the object' })
      .exactOptional(),
    additional_fields: z
      .object({
        highest_impacting_priority: z
          .object({
            id: z.string().meta({ readOnly: true }).exactOptional(),
            order: z.int().meta({ readOnly: true }).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Priority information for the highest priority level that is affecting the impacted object.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Impact' })

export type Impact = z.infer<typeof ImpactSchema>

export const ImpactorSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    type: z
      .literal('incident')
      .meta({ description: 'The kind of object that is impacting' })
      .exactOptional(),
  })
  .meta({ ref: 'Impactor' })

export type Impactor = z.infer<typeof ImpactorSchema>

export const IncidentReviewSectionSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'The title of the section.', examples: ['Summary'], readOnly: true })
      .exactOptional(),
    content: z
      .string()
      .nullable()
      .meta({
        description:
          "The section's content, as [Tiptap](https://tiptap.dev/) editor JSON. `null` or empty for a section that has not been written or generated yet.\n",
        examples: ['{"type":"doc","content":[]}'],
      })
      .exactOptional(),
    priority: z
      .int()
      .meta({
        description:
          'The display order of the section within the Post-Incident Review. Lower values sort first.',
        examples: [0],
        readOnly: true,
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Whether this section must be filled in before the Post-Incident Review can be moved to the `completed` status.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time the section was marked completed, or `null` if it has not been completed.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single section of a Post-Incident Review. The set of sections is determined by the template the Post-Incident Review follows.',
  })
  .meta({ ref: 'IncidentReviewSection' })

export type IncidentReviewSection = z.infer<typeof IncidentReviewSectionSchema>

export const IncidentReviewSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the Post-Incident Review.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    incident_id: z
      .string()
      .meta({
        description: 'The ID of the Incident this Post-Incident Review describes.',
        examples: ['P1234ABC'],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the Post-Incident Review.',
        examples: ['Database outage review'],
      })
      .exactOptional(),
    status: z
      .enum(['started', 'in_review', 'completed'])
      .meta({
        description:
          'The status of the Post-Incident Review.\n\nMoving to `completed` is rejected while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, a `completed` Post-Incident Review cannot be changed until it is reopened by setting another status.\n',
        examples: ['started'],
      })
      .exactOptional(),
    sections: z
      .array(IncidentReviewSectionSchema)
      .meta({
        description: 'The sections of the Post-Incident Review, ordered by `priority`.',
        readOnly: true,
      })
      .exactOptional(),
    generation_status: z
      .enum(['idle', 'generating'])
      .meta({
        description:
          'Whether an AI draft is currently being generated for this Post-Incident Review. While this is `generating`, section content is still being written and the Post-Incident Review should be re-fetched to see the result.\n',
        examples: ['idle'],
        readOnly: true,
      })
      .exactOptional(),
    ai_generated: z
      .boolean()
      .meta({
        description: 'Whether this Post-Incident Review has been through the AI draft flow.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    template_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the template this Post-Incident Review currently follows, or `null` if it does not follow one.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    has_events: z
      .boolean()
      .meta({
        description: 'Whether the Post-Incident Review has at least one event on its timeline.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    action_item_count: z
      .int()
      .meta({
        description: 'The total number of action items on this Post-Incident Review.',
        examples: [5],
        readOnly: true,
      })
      .exactOptional(),
    completed_action_item_count: z
      .int()
      .meta({
        description: 'The number of completed action items on this Post-Incident Review.',
        examples: [3],
        readOnly: true,
      })
      .exactOptional(),
    created_by: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the User who created this Post-Incident Review, or `null` if it was not created by a User.',
        examples: ['PUSER123'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Post-Incident Review was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Post-Incident Review was last modified.',
        examples: ['2026-09-01T21:02:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
        examples: ['2026-09-02T14:30:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.',
  })
  .meta({ ref: 'IncidentReview' })

export type IncidentReview = z.infer<typeof IncidentReviewSchema>

export const IncidentReviewListItemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the Post-Incident Review.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    incident_id: z
      .string()
      .meta({
        description: 'The ID of the Incident this Post-Incident Review describes.',
        examples: ['P1234ABC'],
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the Post-Incident Review.',
        examples: ['Database outage review'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['started', 'in_review', 'completed'])
      .meta({
        description: 'The status of the Post-Incident Review.',
        examples: ['started'],
        readOnly: true,
      })
      .exactOptional(),
    action_item_count: z
      .int()
      .meta({
        description: 'The total number of action items on this Post-Incident Review.',
        examples: [5],
        readOnly: true,
      })
      .exactOptional(),
    completed_action_item_count: z
      .int()
      .meta({
        description: 'The number of completed action items on this Post-Incident Review.',
        examples: [3],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Post-Incident Review was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Post-Incident Review was last modified.',
        examples: ['2026-09-01T21:02:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time the Post-Incident Review was completed, or `null` if it has not been completed.',
        examples: ['2026-09-02T14:30:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of a Post-Incident Review, as returned when listing Post-Incident Reviews. Fetch the Post-Incident Review by its Incident to get its sections.',
  })
  .meta({ ref: 'IncidentReviewListItem' })

export type IncidentReviewListItem = z.infer<typeof IncidentReviewListItemSchema>

export const IncidentReviewActionItemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the action item.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    incident_id: z
      .string()
      .meta({
        description:
          'The ID of the Incident whose Post-Incident Review this action item belongs to.',
        examples: ['P1234ABC'],
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the action item.', examples: ['Update runbook'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A long-form description of the action item.',
        examples: ['Add failover steps to the runbook'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the action item on the Post-Incident Review.',
        examples: ['incomplete'],
      })
      .exactOptional(),
    priority: z
      .string()
      .nullable()
      .meta({ description: 'The priority of the action item.', examples: ['high'] })
      .exactOptional(),
    assignee: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the User the action item is assigned to, or `null` if it is unassigned.',
        examples: ['PABC123'],
      })
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time the action item is due, or `null` if no due date is set.',
        examples: ['2026-09-15T17:00:00Z'],
      })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of external tracker the action item is linked to, or `null` if it is not linked to one. Note that unlike most PagerDuty resources, this names an external tracker rather than identifying the schema of the object.\n',
        examples: ['Jira'],
      })
      .exactOptional(),
    external_url: z
      .string()
      .meta({
        description:
          'The URL of the action item in the external tracker. Only present when `type` is `Jira`; omitted from the response otherwise.',
        examples: ['https://example.atlassian.net/browse/PROJ-123'],
      })
      .exactOptional(),
    ai_generated: z
      .boolean()
      .meta({
        description: 'Whether this action item was generated by AI.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    created_by: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the User who created the action item. `null` when it was created by PagerDuty Advance rather than by a User.',
        examples: ['PUSER123'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the action item was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The time the action item was completed, or `null` if it has not been completed.',
        examples: ['2026-09-02T14:30:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An action item captured on a Post-Incident Review: a follow-up task identified while reviewing the Incident.',
  })
  .meta({ ref: 'IncidentReviewActionItem' })

export type IncidentReviewActionItem = z.infer<typeof IncidentReviewActionItemSchema>

export const IncidentReviewMarkerEventSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the event.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description: 'The content of the note.',
        examples: ['Customer confirmed impact started at 10:42 UTC'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the event was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A free-text note attached to a Post-Incident Review marker. Each note supplied when creating a marker is stored as its own event on the Post-Incident Review timeline.',
  })
  .meta({ ref: 'IncidentReviewMarkerEvent' })

export type IncidentReviewMarkerEvent = z.infer<typeof IncidentReviewMarkerEventSchema>

export const IncidentReviewMarkerSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the marker.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    incident_review_id: z
      .string()
      .meta({
        description: 'The ID of the Post-Incident Review this marker was added to.',
        examples: ['AGOBAMKTT5Z3RO7CR7T2ZGSMJA'],
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The name of the marker type. Note that unlike most PagerDuty resources, this is a customer-configurable marker type name rather than a string identifying the schema of the object.\n',
        examples: ['Key Moment'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the marker.',
        examples: ['Customer-reported timeline update'],
      })
      .exactOptional(),
    events: z
      .array(IncidentReviewMarkerEventSchema)
      .meta({ description: 'The note events attached to this marker.', readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the marker was created.',
        examples: ['2026-09-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A marker highlights a point of interest on a Post-Incident Review timeline, along with the notes captured as supporting evidence for it.',
  })
  .meta({ ref: 'IncidentReviewMarker' })

export type IncidentReviewMarker = z.infer<typeof IncidentReviewMarkerSchema>

export const IncidentTypeSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'State of this Incident Type object.' })
      .exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the Incident Type.' }).exactOptional(),
    parent: z
      .object({
        id: z.string().exactOptional(),
        type: z
          .string()
          .meta({ examples: ['incident_type_reference'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The parent Incident Type (id/name). If omitted, type is created under top level (incident_default)',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A succinct description of the Incident Type.', readOnly: false })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Incident Type was created.',
        examples: ['2019-12-01T20:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the Incident Type was last modified.',
        examples: ['2019-12-01T21:02:00Z'],
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description:
          'The display name of the Incident Type. The first character must be alphanumeric. Max length: 50, Min Length : 1. The `display_name` for a Field must be unique.',
        readOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'IncidentType' })

export type IncidentType = z.infer<typeof IncidentTypeSchema>

export const CustomFieldsEditableFieldOptionSchema = z
  .object({
    data: z
      .discriminatedUnion('data_type', [
        z.object({
          data_type: z
            .literal('string')
            .meta({
              description:
                "The kind of data represented by this option. Must match the Field's `data_type`.",
            }),
          value: z.string().max(100),
        }),
      ])
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }),
    type: z.literal('field_option').meta({ readOnly: true }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was last updated.', readOnly: true }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was created at.', readOnly: true }),
  })
  .meta({ description: '' })
  .meta({ ref: 'CustomFieldsEditableFieldOption' })

export type CustomFieldsEditableFieldOption = z.infer<typeof CustomFieldsEditableFieldOptionSchema>

export const IncidentTypeCustomFieldsSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the custom field is enabled.', readOnly: true }),
    id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }),
    name: z.unknown(),
    type: z.literal('field').meta({ readOnly: true }),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true }),
    description: z.unknown().exactOptional(),
    field_type: z.unknown(),
    data_type: z.unknown(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the custom field was last updated.', readOnly: true }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the custom field was created at.', readOnly: true }),
    display_name: z.unknown(),
    default_value: z
      .xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()])
      .nullable()
      .exactOptional(),
    incident_type: z
      .string()
      .meta({
        description: 'The id of the incident type the custom field is associated with.',
        readOnly: true,
      }),
    summary: z
      .string()
      .nullable()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    field_options: z
      .array(CustomFieldsEditableFieldOptionSchema)
      .meta({ description: 'The options for the custom field.' }),
  })
  .meta({ ref: 'IncidentTypeCustomFields' })

export type IncidentTypeCustomFields = z.infer<typeof IncidentTypeCustomFieldsSchema>

export const IncidentTypeCustomFieldWithOptionsSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the custom field is enabled.', readOnly: true }),
    id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }),
    name: z.unknown(),
    type: z.literal('field').meta({ readOnly: true }),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true }),
    description: z.unknown().exactOptional(),
    field_type: z.unknown(),
    data_type: z.unknown(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was last updated.', readOnly: true }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was created at.', readOnly: true }),
    display_name: z.unknown(),
    default_value: z.unknown().exactOptional(),
    incident_type: z
      .string()
      .meta({
        description: 'The id of the incident type the custom field is associated with.',
        readOnly: true,
      }),
    summary: z
      .string()
      .nullable()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
        readOnly: true,
      }),
    field_options: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          type: z.literal('field_option').exactOptional(),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the field option was last updated.',
              readOnly: true,
            })
            .exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date/time the field option was created at.', readOnly: true })
            .exactOptional(),
          data: z
            .object({
              value: z.string().exactOptional(),
              data_type: z.literal('string').exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. Optionally included in response based on query parameter.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'IncidentTypeCustomFieldWithOptions' })

export type IncidentTypeCustomFieldWithOptions = z.infer<
  typeof IncidentTypeCustomFieldWithOptionsSchema
>

export const IncidentTypeReferenceSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'The name of the Incident Type.' }).exactOptional(),
  })
  .meta({ ref: 'IncidentTypeReference' })

export type IncidentTypeReference = z.infer<typeof IncidentTypeReferenceSchema>

export const EscalationPolicyReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('escalation_policy_reference').exactOptional() }),
  )
  .meta({ ref: 'EscalationPolicyReference' })

export type EscalationPolicyReference = z.infer<typeof EscalationPolicyReferenceSchema>

export const TimeBasedAlertGroupingConfigurationSchema = z
  .object({
    timeout: z
      .int()
      .min(1)
      .max(1440)
      .meta({
        description:
          'The duration in minutes within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for Time Based Alert Grouping' })
  .meta({ ref: 'TimeBasedAlertGroupingConfiguration' })

export type TimeBasedAlertGroupingConfiguration = z.infer<
  typeof TimeBasedAlertGroupingConfigurationSchema
>

export const ContentBasedAlertGroupingConfigurationSchema = z
  .object({
    aggregate: z
      .literal('all, any')
      .meta({
        description:
          'Whether Alerts should be grouped if `all` or `any` specified fields match. If `all` is selected, an exact match on every specified field name must occur for Alerts to be grouped. If `any` is selected, Alerts will be grouped when there is an exact match on at least one of the specified fields.',
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          'An array of strings which represent the fields with which to group against. Depending on the aggregate, Alerts will group if some or all the fields match.',
      })
      .exactOptional(),
    time_window: z
      .int()
      .min(300)
      .max(86400)
      .meta({
        description:
          'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600 or 86400(i.e. 24 hours).',
      })
      .exactOptional(),
    recommended_time_window: z
      .int()
      .meta({
        description:
          "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for Content Based Alert Grouping' })
  .meta({ ref: 'ContentBasedAlertGroupingConfiguration' })

export type ContentBasedAlertGroupingConfiguration = z.infer<
  typeof ContentBasedAlertGroupingConfigurationSchema
>

export const AlertGroupingParametersSchema = z
  .object({
    type: z.enum(['time', 'intelligent', 'content_based']).nullable().exactOptional(),
    config: z
      .xor([
        FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
        TimeBasedAlertGroupingConfigurationSchema,
        ContentBasedAlertGroupingConfigurationSchema,
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. To turn grouping off set the type to null.\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
    deprecated: true,
  })
  .meta({ ref: 'AlertGroupingParameters' })

export type AlertGroupingParameters = z.infer<typeof AlertGroupingParametersSchema>

export const ServiceSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('service')
          .default('service')
          .meta({ description: 'The type of object being created.' }),
        name: z.string().meta({ description: 'The name of the service.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The user-provided description of the service.' })
          .exactOptional(),
        auto_resolve_timeout: z
          .int()
          .default(14400)
          .meta({
            description:
              'Time in seconds that an incident is automatically resolved if left open for that long. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          })
          .exactOptional(),
        acknowledgement_timeout: z
          .int()
          .default(1800)
          .meta({
            description:
              'Time in seconds that an incident changes to the Triggered State after being Acknowledged. Value is `null` if the feature is disabled. Value must not be negative. Setting this field to `0`, `null` (or unset in POST request) will disable the feature.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time when this service was created', readOnly: true })
          .exactOptional(),
        status: z
          .enum(['active', 'warning', 'critical', 'maintenance', 'disabled'])
          .default('active')
          .meta({
            description:
              'The current state of the Service. Valid statuses are:\n\n\n- `active`: The service is enabled and has no open incidents. This is the only status a service can be created with.\n- `warning`: The service is enabled and has one or more acknowledged incidents.\n- `critical`: The service is enabled and has one or more triggered incidents.\n- `maintenance`: The service is under maintenance, no new incidents will be triggered during maintenance mode.\n- `disabled`: The service is disabled and will not have any new triggered incidents.\n',
          })
          .exactOptional(),
        last_incident_timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date/time when the most recent incident was created for this service.',
            readOnly: true,
          })
          .exactOptional(),
        escalation_policy: EscalationPolicyReferenceSchema,
        response_play: z
          .any()
          .meta({ description: 'Response plays associated with this service.', deprecated: true })
          .exactOptional(),
        teams: z
          .array(TeamReferenceSchema)
          .meta({ description: 'The set of teams associated with this service.', readOnly: true })
          .exactOptional(),
        integrations: z
          .array(IntegrationReferenceSchema)
          .meta({
            description:
              'An array containing Integration objects that belong to this service. If `integrations` is passed as an argument, these are full objects - otherwise, these are references.',
            readOnly: true,
          })
          .exactOptional(),
        incident_urgency_rule: IncidentUrgencyRuleSchema.exactOptional(),
        support_hours: SupportHoursSchema.exactOptional(),
        scheduled_actions: z
          .array(ScheduledActionSchema)
          .meta({ description: 'An array containing scheduled actions for the service.' })
          .exactOptional(),
        addons: z
          .array(AddonReferenceSchema)
          .meta({
            description: 'The array of Add-ons associated with this service.',
            readOnly: true,
          })
          .exactOptional(),
        alert_creation: z
          .enum(['create_incidents', 'create_alerts_and_incidents'])
          .default('create_alerts_and_incidents')
          .meta({
            description:
              'Whether a service creates only incidents, or both alerts and incidents. A service must create alerts in order to enable incident merging.\n* "create_incidents" - The service will create one incident and zero alerts for each incoming event.\n* "create_alerts_and_incidents" - The service will create one incident and one associated alert for each incoming event.\nThis attribute has been deprecated as all services will be migrated to use alerts and incidents. Afterward, the incident only service setting will no longer be available. For details, please refer to the knowledge base: https://support.pagerduty.com/docs/alerts#enable-and-disable-alerts-on-a-service.\n',
            deprecated: true,
          })
          .exactOptional(),
        alert_grouping_parameters: z
          .xor([
            AlertGroupingParametersSchema,
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'id of the related alert grouping setting', readOnly: true })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description: 'type of reference eg. alert_grouping_setting_reference',
                    readOnly: true,
                  })
                  .exactOptional(),
                summary: z
                  .string()
                  .meta({ description: 'an explanation of this reference', readOnly: true })
                  .exactOptional(),
                self: z
                  .string()
                  .meta({ description: 'link to api endpoint for this setting', readOnly: true })
                  .exactOptional(),
                html_url: z
                  .string()
                  .meta({ description: 'link to the ui page to edit the setting', readOnly: true })
                  .exactOptional(),
              })
              .meta({
                description:
                  "When a service uses alert grouping configuration that is unsupported via the services api, and can only be configured via the [Alert Grouping Settings API](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting). The reference object includes the new location details for the service's Alert Grouping Setting. When an `alert_grouping_settings_reference` is included in a create or update request it will be ignored and no changes are applied to the service.",
                deprecated: true,
              }),
          ])
          .meta({ description: 'Alert Grouping Parameters', deprecated: true })
          .exactOptional(),
        alert_grouping: z
          .enum(['time', 'intelligent'])
          .meta({
            description:
              'Defines how alerts on this service will be automatically grouped into incidents. Note that the alert grouping features are available only on certain plans. There are three available options:\n* null - No alert grouping on the service. Each alert will create a separate incident;\n* "time" - All alerts within a specified duration will be grouped into the same incident. This duration is set in the `alert_grouping_timeout` setting (described below). Available on Standard, Enterprise, and Event Intelligence plans;\n* "intelligent" - Alerts will be intelligently grouped based on a machine learning model that looks at the alert summary, timing, and the history of grouped alerts. Available on Enterprise and Event Intelligence plans\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            deprecated: true,
          })
          .exactOptional(),
        alert_grouping_timeout: z
          .int()
          .meta({
            description:
              'The duration in minutes within which to automatically group incoming alerts. This setting applies only when `alert_grouping` is set to `time`. To continue grouping alerts until the Incident is resolved, set this value to `0`.\n\nThis attribute has been deprecated and configuration via [Alert Grouping Settings](https://developer.pagerduty.com/api-reference/587edbc8ff416-create-an-alert-grouping-setting) resource is encouraged.\n',
            deprecated: true,
          })
          .exactOptional(),
        auto_pause_notifications_parameters: AutoPauseNotificationsParametersSchema.exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const AssignmentSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time at which the assignment was created.' }),
    assignee: z.xor([UserReferenceSchema, UserSchema]),
  })
  .meta({ ref: 'Assignment' })

export type Assignment = z.infer<typeof AssignmentSchema>

export const AlertCountSchema = z
  .object({
    triggered: z
      .int()
      .meta({ description: 'The count of triggered alerts grouped into this incident' })
      .exactOptional(),
    resolved: z
      .int()
      .meta({ description: 'The count of resolved alerts grouped into this incident' })
      .exactOptional(),
    all: z
      .int()
      .meta({ description: 'The total count of alerts grouped into this incident' })
      .exactOptional(),
  })
  .meta({ ref: 'AlertCount' })

export type AlertCount = z.infer<typeof AlertCountSchema>

export const EscalationTargetReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z
      .object({
        type: z
          .enum([
            'user',
            'schedule',
            'user_reference',
            'schedule_reference',
            'schedule_v3_reference',
          ])
          .exactOptional(),
      })
      .meta({
        description:
          'The escalation target is the entity that will be assigned an incident upon escalation.',
      }),
  )
  .meta({ ref: 'EscalationTargetReference' })

export type EscalationTargetReference = z.infer<typeof EscalationTargetReferenceSchema>

export const EscalationRuleSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    escalation_delay_in_minutes: z
      .int()
      .meta({
        description:
          'The number of minutes before an unacknowledged incident escalates away from this rule.',
      }),
    targets: z
      .array(EscalationTargetReferenceSchema)
      .min(1)
      .max(10)
      .meta({
        description: 'The targets an incident should be assigned to upon reaching this rule.',
      }),
    escalation_rule_assignment_strategy: z
      .enum(['round_robin', 'assign_to_everyone'])
      .meta({ description: 'The strategy used to assign the escalation rule to an incident.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        escalation_delay_in_minutes: 30,
        targets: [
          { id: 'PAM4FGS', type: 'user_reference' },
          { id: 'PI7DH85', type: 'schedule_reference' },
        ],
      },
    ],
  })
  .meta({ ref: 'EscalationRule' })

export type EscalationRule = z.infer<typeof EscalationRuleSchema>

export const EscalationPolicySchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('escalation_policy')
          .default('escalation_policy')
          .meta({ description: 'The type of object being created.' }),
        name: z.string().meta({ description: 'The name of the escalation policy.' }),
        description: z
          .string()
          .meta({ description: 'Escalation policy description.' })
          .exactOptional(),
        num_loops: z
          .int()
          .min(0)
          .default(0)
          .meta({
            description:
              'The number of times the escalation policy will repeat after reaching the end of its escalation.',
          })
          .exactOptional(),
        on_call_handoff_notifications: z
          .enum(['if_has_services', 'always'])
          .meta({
            description:
              'Determines how on call handoff notifications will be sent for users on the escalation policy. Defaults to "if_has_services".',
          })
          .exactOptional(),
        escalation_rules: z.array(EscalationRuleSchema),
        services: z.array(ServiceReferenceSchema).meta({ readOnly: true }).exactOptional(),
        teams: z
          .array(TeamReferenceSchema)
          .meta({
            description:
              'Team associated with the policy. Account must have the `teams` ability to use this parameter. Only one team may be associated with the policy.',
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'EscalationPolicy' })

export type EscalationPolicy = z.infer<typeof EscalationPolicySchema>

export const AcknowledgerReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z
      .object({ type: z.enum(['user_reference', 'service_reference']).exactOptional() })
      .meta({
        description:
          'The acknowledger represents the entity that made the acknowledgement for an incident.',
      }),
  )
  .meta({ ref: 'AcknowledgerReference' })

export type AcknowledgerReference = z.infer<typeof AcknowledgerReferenceSchema>

export const AcknowledgementSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time at which the acknowledgement was created.' }),
    acknowledger: z.xor([AcknowledgerReferenceSchema, UserSchema, ServiceSchema]),
  })
  .meta({ ref: 'Acknowledgement' })

export type Acknowledgement = z.infer<typeof AcknowledgementSchema>

export const PrioritySchema = z
  .intersection(
    z.unknown(),
    z.object({
      name: z
        .string()
        .meta({ description: 'The user-provided short name of the priority.' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'The user-provided description of the priority.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Priority' })

export type Priority = z.infer<typeof PrioritySchema>

export const ResolveReasonSchema = z
  .object({
    type: z
      .literal('merge_resolve_reason')
      .default('merge_resolve_reason')
      .meta({
        description:
          'The reason the incident was resolved. The only reason currently supported is merge.',
      })
      .exactOptional(),
    incident: IncidentReferenceSchema.exactOptional(),
  })
  .meta({ ref: 'ResolveReason' })

export type ResolveReason = z.infer<typeof ResolveReasonSchema>

export const ConferenceBridgeSchema = z
  .object({
    conference_number: z
      .string()
      .meta({
        description:
          'The phone number of the conference call for the conference bridge. Phone numbers should be formatted like +1 415-555-1212,,,,1234#, where a comma (,) represents a one-second wait and pound (#) completes access code input.',
      })
      .exactOptional(),
    conference_url: z
      .url()
      .meta({
        description:
          'An URL for the conference bridge. This could be a link to a web conference or Slack channel.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConferenceBridge' })

export type ConferenceBridge = z.infer<typeof ConferenceBridgeSchema>

export const IncidentsRespondersReferenceSchema = z
  .object({
    state: z
      .enum(['pending', 'joined', 'declined', 'user_cancelled'])
      .meta({
        description: 'The status of the responder being added to the incident',
        examples: ['pending'],
      })
      .exactOptional(),
    user: UserReferenceSchema.exactOptional(),
    incident: IncidentReferenceSchema.exactOptional(),
    updated_at: z.string().exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message sent with the responder request' })
      .exactOptional(),
    requester: UserReferenceSchema.exactOptional(),
    requested_at: z.string().exactOptional(),
    escalation_policy_requests: z
      .array(z.string())
      .meta({
        description:
          'Names of escalation policies that this responder was requested through, if applicable',
      })
      .exactOptional(),
  })
  .meta({ ref: 'IncidentsRespondersReference' })

export type IncidentsRespondersReference = z.infer<typeof IncidentsRespondersReferenceSchema>

export const ResponderRequestTargetReferenceSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of target (either a user or an escalation policy)' })
      .exactOptional(),
    id: z.string().meta({ description: 'The id of the user or escalation policy' }).exactOptional(),
    summary: z.string().exactOptional(),
    incident_responders: z
      .array(IncidentsRespondersReferenceSchema)
      .meta({ description: 'An array of responders associated with the specified incident' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponderRequestTargetReference' })

export type ResponderRequestTargetReference = z.infer<typeof ResponderRequestTargetReferenceSchema>

export const ResponderRequestSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the responder request' }).exactOptional(),
    incident: IncidentReferenceSchema.exactOptional(),
    requester: UserReferenceSchema.exactOptional(),
    requested_at: z.string().meta({ description: 'The time the request was made' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message sent with the responder request' })
      .exactOptional(),
    responder_request_targets: z
      .array(ResponderRequestTargetReferenceSchema)
      .meta({ description: 'The array of targets the responder request is being sent to' })
      .exactOptional(),
  })
  .meta({ ref: 'ResponderRequest' })

export type ResponderRequest = z.infer<typeof ResponderRequestSchema>

export const IncidentBodySchema = z
  .looseObject({
    details: z.object({}).meta({ description: 'Additional incident details.' }).exactOptional(),
  })
  .refine((val) => ['type'].every((key) => key in val))
  .meta({ ref: 'IncidentBody' })

export type IncidentBody = z.infer<typeof IncidentBodySchema>

export const IncidentSchema = z
  .intersection(
    z.unknown(),
    z.object({
      incident_number: z
        .int()
        .meta({
          description: 'The number of the incident. This is unique across your account.',
          readOnly: true,
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          readOnly: false,
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time the incident was first triggered.',
          examples: ['2019-12-01T20:00:00Z'],
          readOnly: true,
        })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time the incident was last modified.',
          examples: ['2019-12-01T21:02:00Z'],
        })
        .exactOptional(),
      status: z
        .enum(['triggered', 'acknowledged', 'resolved'])
        .meta({ description: 'The current status of the incident.' })
        .exactOptional(),
      incident_key: z
        .string()
        .meta({ description: "The incident's de-duplication key.", readOnly: true })
        .exactOptional(),
      service: z
        .xor([ServiceReferenceSchema, ServiceSchema])
        .meta({
          description:
            'The service the incident is on. If the `include[]=services` query parameter is provided, the full service definition will be returned.',
        })
        .exactOptional(),
      assignments: z
        .array(AssignmentSchema)
        .meta({
          description:
            'List of all assignments for this incident. This list will be empty if the `Incident.status` is `resolved`. Returns a user reference for each assignment. Full user definitions will be returned if the `include[]=assignees` query parameter is provided.',
        })
        .exactOptional(),
      assigned_via: z
        .enum(['escalation_policy', 'direct_assignment'])
        .meta({
          description:
            'How the current incident assignments were decided.  Note that `direct_assignment` incidents will not escalate up the attached `escalation_policy`',
          readOnly: true,
        })
        .exactOptional(),
      last_status_change_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The time the status of the incident last changed. If the incident is not currently acknowledged or resolved, this will be the incident's `updated_at`.",
          examples: ['2019-12-01T21:01:00Z'],
          readOnly: true,
        })
        .exactOptional(),
      resolved_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time the incident became "resolved" or `null` if the incident is not resolved.',
          examples: ['2019-12-01T21:01:00Z'],
        })
        .exactOptional(),
      first_trigger_log_entry: z
        .xor([LogEntryReferenceSchema, TriggerLogEntrySchema])
        .meta({
          description:
            'The first log entry on the incident. The log entry will be of type `TriggerLogEntry` and will represent information about how the incident was triggered. If the `include[]=first_trigger_log_entries` query parameter is provided, the full log entry definition will be returned.',
        })
        .exactOptional(),
      alert_counts: AlertCountSchema.exactOptional(),
      is_mergeable: z
        .boolean()
        .meta({
          description:
            'Whether the incident is mergeable. Only incidents that have alerts, or that are manually created can be merged.',
          readOnly: true,
        })
        .exactOptional(),
      incident_type: z
        .object({
          name: z.string().meta({ description: 'The name of the Incident Type.' }).exactOptional(),
        })
        .meta({ description: 'The incident type of the incident.' })
        .exactOptional(),
      escalation_policy: z
        .xor([EscalationPolicyReferenceSchema, EscalationPolicySchema])
        .meta({
          description:
            'The escalation policy attached to the service that the incident is on. If the `include[]=escalation_policies` query parameter is provided, the full escalation policy definition will be returned.',
        })
        .exactOptional(),
      teams: z
        .array(z.xor([TeamReferenceSchema, TeamSchema]))
        .meta({
          description:
            'The teams involved in the incident’s lifecycle. If the `include[]=teams` query parameter is provided, the full team definitions will be returned.',
        })
        .exactOptional(),
      pending_actions: z
        .array(IncidentActionSchema)
        .meta({
          description:
            'The list of pending_actions on the incident. A pending_action object contains a type of action which can be escalate, unacknowledge, resolve or urgency_change. A pending_action object contains at, the time at which the action will take place. An urgency_change pending_action will contain to, the urgency that the incident will change to.',
          readOnly: true,
        })
        .exactOptional(),
      acknowledgements: z
        .array(AcknowledgementSchema)
        .meta({
          description:
            'List of all acknowledgements for this incident. This list will be empty if the `Incident.status` is `resolved` or `triggered`. If the `include[]=acknowledgers` query parameter is provided, the full user or service definitions will be returned for each acknowledgement entry.',
        })
        .exactOptional(),
      alert_grouping: z
        .object({
          grouping_type: z.enum(['basic', 'advanced', 'rules']).exactOptional(),
          started_at: z.iso.datetime({ offset: true }).exactOptional(),
          ended_at: z.iso.datetime({ offset: true }).exactOptional(),
          alert_grouping_active: z.boolean().exactOptional(),
        })
        .meta({
          description:
            'Describes the alert grouping state of this incident. Will be null if the incident has no alerts.',
        })
        .exactOptional(),
      last_status_change_by: z
        .xor([AgentReferenceSchema, UserSchema, ServiceSchema])
        .meta({
          description:
            'The entity that last changed the status of the incident. If the `include[]=agents` query parameter is provided, the full user/service/integration definition will be returned.',
        })
        .exactOptional(),
      priority: PrioritySchema.exactOptional(),
      resolve_reason: ResolveReasonSchema.exactOptional(),
      conference_bridge: ConferenceBridgeSchema.meta({
        description:
          'The conference bridge information attached to the incident. Only returned if the `include[]=conference_bridge` query parameter is provided.',
      }).exactOptional(),
      incidents_responders: z
        .array(IncidentsRespondersReferenceSchema)
        .meta({
          description:
            'The responders on the incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          readOnly: true,
        })
        .exactOptional(),
      responder_requests: z
        .array(ResponderRequestSchema)
        .meta({
          description:
            'Previous responder requests made on this incident. Only returned if the account has access to the [responder requests](https://support.pagerduty.com/docs/add-responders) feature.',
          readOnly: true,
        })
        .exactOptional(),
      urgency: z
        .enum(['high', 'low'])
        .meta({ description: 'The current urgency of the incident.' })
        .exactOptional(),
      body: IncidentBodySchema.meta({
        description:
          'The additional incident body details. Only returned if the `include[]=body` query parameter is provided.',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'Incident' })

export type Incident = z.infer<typeof IncidentSchema>

export const ExtensionReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('extension_reference').exactOptional() }),
  )
  .meta({ ref: 'ExtensionReference' })

export type ExtensionReference = z.infer<typeof ExtensionReferenceSchema>

export const ExtensionSchemaReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('extension_schema_reference').exactOptional() }),
  )
  .meta({ ref: 'ExtensionSchemaReference' })

export type ExtensionSchemaReference = z.infer<typeof ExtensionSchemaReferenceSchema>

export const ExtensionSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        name: z.string().meta({ description: 'The name of the extension.' }),
        type: z
          .literal('extension')
          .default('extension')
          .meta({ description: 'The type of object being created.' })
          .exactOptional(),
        endpoint_url: z.url().meta({ description: 'The url of the extension.' }).exactOptional(),
        extension_objects: z
          .array(ServiceReferenceSchema)
          .meta({ description: 'The objects for which the extension applies' }),
        extension_schema: ExtensionSchemaReferenceSchema,
        temporarily_disabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not this extension is temporarily disabled; for example, a webhook extension that is repeatedly rejected by the server.',
            readOnly: true,
          })
          .exactOptional(),
        config: z
          .object({})
          .meta({
            description:
              'The object that contains extension configuration values depending on the extension schema specification.',
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'Extension' })

export type Extension = z.infer<typeof ExtensionSchema>

export const ServiceCustomFieldsFieldOptionReadModelSchema = z
  .object({
    created_at: z.unknown().exactOptional(),
    data: z
      .object({
        data_type: z
          .literal('string')
          .meta({
            description:
              "The kind of data represented by this option. Must match the Field's `data_type`.",
          })
          .exactOptional(),
        value: z.string().max(200).exactOptional(),
      })
      .exactOptional(),
    id: z.unknown().exactOptional(),
    type: z.literal('field_option').exactOptional(),
    updated_at: z.unknown().exactOptional(),
  })
  .meta({ ref: 'ServiceCustomFieldsFieldOptionReadModel' })

export type ServiceCustomFieldsFieldOptionReadModel = z.infer<
  typeof ServiceCustomFieldsFieldOptionReadModelSchema
>

export const ServiceCustomFieldsFieldReadModelSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was created at.' })
      .exactOptional(),
    data_type: z.unknown().exactOptional(),
    description: z.unknown().exactOptional(),
    display_name: z.unknown().exactOptional(),
    enabled: z.unknown().exactOptional(),
    field_options: z
      .array(ServiceCustomFieldsFieldOptionReadModelSchema)
      .meta({
        description:
          'The options for the custom field. Applies only to `single_value_fixed` and `multi_value_fixed` field types. These options are returned only if the `include[]` parameter specifies `field_options`.',
      })
      .exactOptional(),
    field_type: z.unknown().exactOptional(),
    id: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
    name: z.unknown().exactOptional(),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      })
      .exactOptional(),
    type: z.literal('field').meta({ readOnly: true }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was updated at.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the custom field.' })
  .meta({ ref: 'ServiceCustomFieldsFieldReadModel' })

export type ServiceCustomFieldsFieldReadModel = z.infer<
  typeof ServiceCustomFieldsFieldReadModelSchema
>

export const ServiceCustomFieldsFieldOptionUpdateModelSchema = z
  .object({
    data: z
      .object({
        data_type: z
          .literal('string')
          .meta({
            description:
              "The kind of data represented by this option. Must match the Field's `data_type`.",
          }),
        value: z
          .string()
          .max(200)
          .meta({ description: 'The value of the field option. Must be unique within the field.' }),
      })
      .meta({ description: 'The data content of the field option.' }),
  })
  .meta({
    description:
      'An option for a custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`.',
  })
  .meta({ ref: 'ServiceCustomFieldsFieldOptionUpdateModel' })

export type ServiceCustomFieldsFieldOptionUpdateModel = z.infer<
  typeof ServiceCustomFieldsFieldOptionUpdateModelSchema
>

export const ServiceCustomFieldsFieldCreateModelSchema = z
  .object({
    data_type: z.unknown(),
    description: z.unknown().exactOptional(),
    display_name: z.unknown(),
    enabled: z.unknown().exactOptional(),
    field_options: z.array(ServiceCustomFieldsFieldOptionUpdateModelSchema).exactOptional(),
    field_type: z.unknown(),
    name: z.unknown(),
  })
  .meta({ description: 'Details of the custom field to be created.' })
  .meta({ ref: 'ServiceCustomFieldsFieldCreateModel' })

export type ServiceCustomFieldsFieldCreateModel = z.infer<
  typeof ServiceCustomFieldsFieldCreateModelSchema
>

export const ServiceCustomFieldsFieldUpdateModelSchema = z
  .object({
    description: z.unknown().exactOptional(),
    display_name: z.unknown().exactOptional(),
    enabled: z.unknown().exactOptional(),
    field_options: z
      .array(
        z.intersection(
          ServiceCustomFieldsFieldOptionUpdateModelSchema,
          z.object({
            id: z
              .string()
              .meta({
                description:
                  'The unique identifier of the field option. How this field is used determines the behavior:\n  - When included with a valid `id`: Updates the corresponding existing field option\n  - When omitted or null: Creates a new field option\n',
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          "List of field options to update, insert or delete. This field supports several behaviors:\n  - Empty array: Deletes all field options\n  - Omitting the `field_options` array entirely: Preserves all existing options\n  - Not listing an existing option: Deletes that option (unless it's the current default value)\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the custom field to be updated.' })
  .meta({ ref: 'ServiceCustomFieldsFieldUpdateModel' })

export type ServiceCustomFieldsFieldUpdateModel = z.infer<
  typeof ServiceCustomFieldsFieldUpdateModelSchema
>

export const ServiceCustomFieldsFieldValueReadModelSchema = z
  .object({
    data_type: z.unknown().exactOptional(),
    description: z.unknown().exactOptional(),
    display_name: z.unknown().exactOptional(),
    field_type: z.unknown().exactOptional(),
    id: z.unknown().exactOptional(),
    name: z.unknown().exactOptional(),
    type: z
      .literal('field_value')
      .meta({ description: 'Determines the type of the reference.' })
      .exactOptional(),
    value: z
      .xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()])
      .exactOptional(),
  })
  .meta({ ref: 'ServiceCustomFieldsFieldValueReadModel' })

export type ServiceCustomFieldsFieldValueReadModel = z.infer<
  typeof ServiceCustomFieldsFieldValueReadModelSchema
>

export const ServiceCustomFieldsFieldValueUpdateModelSchema = z
  .xor([
    z.object({
      id: z.unknown(),
      value: z.xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()]),
    }),
    z.object({
      name: z.unknown(),
      value: z.xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()]),
    }),
  ])
  .meta({
    description:
      'During updates:\n- Omitted fields remain unchanged\n- Null values reset fields\n- Provided values update fields\n\nNote: All updates succeed or none are applied.\n',
  })
  .meta({ ref: 'ServiceCustomFieldsFieldValueUpdateModel' })

export type ServiceCustomFieldsFieldValueUpdateModel = z.infer<
  typeof ServiceCustomFieldsFieldValueUpdateModelSchema
>

export const PriorityReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('priority_reference').exactOptional() }),
  )
  .meta({ ref: 'PriorityReference' })

export type PriorityReference = z.infer<typeof PriorityReferenceSchema>

export const VendorReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('vendor_reference').exactOptional() }))
  .meta({ ref: 'VendorReference' })

export type VendorReference = z.infer<typeof VendorReferenceSchema>

type MatchPredicateType = {
  type: 'all' | 'any' | 'not' | 'contains' | 'exactly' | 'regex'
  matcher?: string
  part: 'body' | 'subject' | 'from_addresses'
  children: MatchPredicateType[]
}

export const MatchPredicateSchema: z.ZodType<MatchPredicateType> = z
  .object({
    type: z.enum(['all', 'any', 'not', 'contains', 'exactly', 'regex']),
    matcher: z
      .string()
      .min(1)
      .meta({ description: 'Required if the type is `contains`, `exactly` or `regex`.' })
      .exactOptional(),
    part: z
      .enum(['body', 'subject', 'from_addresses'])
      .meta({
        description:
          'The email field that will attempt to use the matcher expression. Required if the type is `contains`, `exactly` or `regex`.',
      }),
    children: z
      .array(z.lazy(() => MatchPredicateSchema))
      .meta({
        description:
          'Additional matchers to be run. Must be not empty if the type is `all`, `any`, or `not`.',
      }),
  })
  .meta({ ref: 'MatchPredicate' })

export type MatchPredicate = z.infer<typeof MatchPredicateSchema>

export const EmailParserSchema = z
  .object({
    action: z.enum(['trigger', 'resolve']),
    match_predicate: MatchPredicateSchema,
    value_extractors: z
      .array(
        z.object({
          type: z.enum(['entire', 'regex', 'between']),
          part: z.enum(['body', 'subject', 'from_addresses']),
          value_name: z
            .string()
            .min(1)
            .meta({
              description:
                'The field name to set in the Incident object. Exactly one must use the `value_name` of `incident_key`',
            }),
          regex: z.string().exactOptional(),
          starts_after: z.string().exactOptional(),
          ends_with: z.string().exactOptional(),
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Additional values that will be pulled in to the Incident object. Exactly one value extractor must have a `value_name` of `incident_key`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmailParser' })

export type EmailParser = z.infer<typeof EmailParserSchema>

export const IntegrationSchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z
        .enum([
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
        ])
        .exactOptional(),
      name: z.string().meta({ description: 'The name of this integration.' }).exactOptional(),
      service: ServiceReferenceSchema.exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date/time when this integration was created.', readOnly: true })
        .exactOptional(),
      vendor: VendorReferenceSchema.exactOptional(),
      integration_email: z
        .string()
        .meta({
          description:
            'Specify for generic_email_inbound_integration. Must be set to an email address @your-subdomain.pagerduty.com',
        })
        .exactOptional(),
      email_incident_creation: z
        .enum(['on_new_email', 'on_new_email_subject', 'only_if_no_open_incidents', 'use_rules'])
        .meta({ description: 'Specify for generic_email_inbound_integration' })
        .exactOptional(),
      email_filter_mode: z
        .enum(['all-email', 'or-rules-email', 'and-rules-email'])
        .meta({
          description:
            'Specify for generic_email_inbound_integration. May override email_incident_creation',
        })
        .exactOptional(),
      email_parsers: z
        .array(EmailParserSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Specify for generic_email_inbound_integration.' })
        .exactOptional(),
      email_parsing_fallback: z
        .enum(['open_new_incident', 'discard'])
        .meta({ description: 'Specify for generic_email_inbound_integration.' })
        .exactOptional(),
      email_filters: z
        .array(
          z.object({
            subject_mode: z.enum(['match', 'no-match', 'always']),
            subject_regex: z
              .string()
              .meta({ description: 'Specify if subject_mode is set to match or no-match' })
              .exactOptional(),
            body_mode: z.enum(['match', 'no-match', 'always']),
            body_regex: z
              .string()
              .meta({ description: 'Specify if body_mode is set to match or no-match' })
              .exactOptional(),
            from_email_mode: z.enum(['match', 'no-match', 'always']),
            from_email_regex: z
              .string()
              .meta({ description: 'Specify if from_email_mode is set to match or no-match' })
              .exactOptional(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Specify for generic_email_inbound_integration.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Integration' })

export type Integration = z.infer<typeof IntegrationSchema>

export const MaintenanceWindowReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('maintenance_window_reference').exactOptional() }),
  )
  .meta({ ref: 'MaintenanceWindowReference' })

export type MaintenanceWindowReference = z.infer<typeof MaintenanceWindowReferenceSchema>

export const MaintenanceWindowSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('maintenance_window')
          .default('maintenance_window')
          .meta({ description: 'The type of object being created.' }),
        sequence_number: z
          .int()
          .meta({
            description: 'The order in which the maintenance window was created.',
            readOnly: true,
          })
          .exactOptional(),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This maintenance window's start time. This is when the services will stop creating incidents. If this date is in the past, it will be updated to be the current time.",
          }),
        end_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This maintenance window's end time. This is when the services will start creating incidents again. This date must be in the future and after the `start_time`.",
          }),
        description: z
          .string()
          .meta({ description: 'A description for this maintenance window.' })
          .exactOptional(),
        created_by: UserReferenceSchema.exactOptional(),
        services: z.array(ServiceReferenceSchema),
        teams: z.array(TeamReferenceSchema).meta({ readOnly: true }).exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const ScheduleReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('schedule_reference').exactOptional() }),
  )
  .meta({ ref: 'ScheduleReference' })

export type ScheduleReference = z.infer<typeof ScheduleReferenceSchema>

export const ScheduleLayerUserSchema = z
  .object({ user: UserReferenceSchema })
  .meta({ ref: 'ScheduleLayerUser' })

export type ScheduleLayerUser = z.infer<typeof ScheduleLayerUserSchema>

export const RestrictionSchema = z
  .object({
    type: z
      .enum(['daily_restriction', 'weekly_restriction'])
      .meta({ description: 'Specify the types of `restriction`.' }),
    duration_seconds: z.int().meta({ description: 'The duration of the restriction in seconds.' }),
    start_time_of_day: z.string().meta({ description: 'The start time in HH:mm:ss format.' }),
    start_day_of_week: z
      .int()
      .min(1)
      .max(7)
      .meta({
        description:
          'Only required for use with a `weekly_restriction` restriction type. The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Restriction' })

export type Restriction = z.infer<typeof RestrictionSchema>

export const ScheduleLayerEntrySchema = z
  .object({
    user: UserReferenceSchema.exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start time of this entry.', readOnly: true }),
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of this entry. If null, the entry does not end.',
        readOnly: true,
      }),
  })
  .meta({ ref: 'ScheduleLayerEntry' })

export type ScheduleLayerEntry = z.infer<typeof ScheduleLayerEntrySchema>

export const ScheduleLayerSchema = z
  .object({
    id: z.string().exactOptional(),
    start: z.iso.datetime({ offset: true }).meta({ description: 'The start time of this layer.' }),
    end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time of this layer. If `null`, the layer does not end.' })
      .exactOptional(),
    users: z
      .array(ScheduleLayerUserSchema)
      .meta({
        description:
          'The ordered list of users on this layer. The position of the user on the list determines their order in the layer.',
      }),
    restrictions: z
      .array(RestrictionSchema)
      .meta({
        description:
          'An array of restrictions for the layer. A restriction is a limit on which period of the day or week the schedule layer can accept assignments. Restrictions respect the `time_zone` parameter of the request.',
      })
      .exactOptional(),
    rotation_virtual_start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The effective start time of the layer. This can be before the start time of the schedule.',
      }),
    rotation_turn_length_seconds: z
      .int()
      .meta({ description: 'The duration of each on-call shift in seconds.' }),
    name: z.string().meta({ description: 'The name of the schedule layer.' }).exactOptional(),
    rendered_schedule_entries: z
      .array(ScheduleLayerEntrySchema)
      .meta({
        description:
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        readOnly: true,
      })
      .exactOptional(),
    rendered_coverage_percentage: z
      .number()
      .meta({
        description:
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduleLayer' })

export type ScheduleLayer = z.infer<typeof ScheduleLayerSchema>

export const SubScheduleSchema = z
  .object({
    name: z
      .enum(['Final Schedule', 'Overrides'])
      .meta({ description: 'The name of the subschedule', readOnly: true }),
    rendered_schedule_entries: z
      .array(ScheduleLayerEntrySchema)
      .meta({
        description:
          'This is a list of entries on the computed layer for the current time range. Since or until must be set in order for this field to be populated.',
        readOnly: true,
      })
      .exactOptional(),
    rendered_coverage_percentage: z
      .number()
      .meta({
        description:
          'The percentage of the time range covered by this layer. Returns null unless since or until are set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubSchedule' })

export type SubSchedule = z.infer<typeof SubScheduleSchema>

export const ScheduleSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        type: z
          .literal('schedule')
          .default('schedule')
          .meta({ description: 'The type of object being created.' }),
        schedule_layers: z
          .array(ScheduleLayerSchema)
          .meta({ description: 'A list of schedule layers.' })
          .exactOptional(),
        time_zone: z.string().meta({ description: 'The time zone of the schedule.' }),
        name: z.string().meta({ description: 'The name of the schedule' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the schedule' })
          .exactOptional(),
        final_schedule: SubScheduleSchema.exactOptional(),
        overrides_subschedule: SubScheduleSchema.exactOptional(),
        escalation_policies: z
          .array(EscalationPolicyReferenceSchema)
          .meta({
            description: 'An array of all of the escalation policies that uses this schedule.',
            readOnly: true,
          })
          .exactOptional(),
        users: z
          .array(UserReferenceSchema)
          .meta({ description: 'An array of all of the users on the schedule.', readOnly: true })
          .exactOptional(),
        teams: z
          .array(TeamReferenceSchema)
          .meta({ description: 'An array of all of the teams on the schedule.', readOnly: true })
          .exactOptional(),
        next_oncall_for_user: z
          .object({
            start: z
              .string()
              .meta({ description: 'The start date for the User shift', readOnly: true })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'The end date for the User shift', readOnly: true })
              .exactOptional(),
            user: ReferenceSchema.exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const SREMemorySchema = z
  .looseObject({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this memory.', readOnly: true })
      .exactOptional(),
    content: z.string().meta({ description: 'The content of the SRE memory.' }),
    attributes: z
      .object({
        account_id: z
          .string()
          .meta({ description: 'The ID of the account this memory is associated with.' })
          .exactOptional(),
        service_id: z
          .string()
          .meta({ description: 'The ID of the service this memory is associated with.' })
          .exactOptional(),
        incident_id: z
          .string()
          .meta({ description: 'The ID of the incident this memory is associated with.' })
          .exactOptional(),
        type: z
          .enum(['runbook', 'service_profile', 'incident_playbook', 'incident_summary'])
          .meta({ description: 'The type of memory.' })
          .exactOptional(),
      })
      .meta({ description: 'Additional attributes associated with this memory.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the memory was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the memory was last updated.', readOnly: true })
      .exactOptional(),
  })
  .refine((val) => ['type'].every((key) => key in val))
  .meta({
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
  })
  .meta({ ref: 'SREMemory' })

export type SREMemory = z.infer<typeof SREMemorySchema>

export const StandardInclusionExclusionSchema = z
  .object({
    type: z.literal('technical_service_reference').exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'StandardInclusionExclusion' })

export type StandardInclusionExclusion = z.infer<typeof StandardInclusionExclusionSchema>

export const StandardSchema = z
  .object({
    active: z.boolean().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    resource_type: z.literal('technical_service').exactOptional(),
    exclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
    inclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
  })
  .meta({ ref: 'Standard' })

export type Standard = z.infer<typeof StandardSchema>

export const StatusDashboardSchema = z
  .object({
    id: z.string().exactOptional(),
    url_slug: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'StatusDashboard' })

export type StatusDashboard = z.infer<typeof StatusDashboardSchema>

export const OverrideSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        start: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start date and time for the override.' }),
        end: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date and time for the override.' }),
        user: UserReferenceSchema,
      })
      .meta({
        examples: [
          {
            start: '2012-07-01T00:00:00-04:00',
            end: '2012-07-02T00:00:00-04:00',
            user: { id: 'PEYSGVF', type: 'user_reference' },
          },
        ],
      }),
  )
  .meta({ ref: 'Override' })

export type Override = z.infer<typeof OverrideSchema>

export const WeeklyRestrictionSchema = z
  .intersection(
    RestrictionSchema,
    z.object({
      start_day_of_week: z
        .int()
        .min(1)
        .max(7)
        .meta({
          description:
            'The first day of the weekly rotation schedule as [ISO 8601 day](https://en.wikipedia.org/wiki/ISO_week_date) (1 is Monday, etc.)',
        }),
    }),
  )
  .meta({ ref: 'WeeklyRestriction' })

export type WeeklyRestriction = z.infer<typeof WeeklyRestrictionSchema>

export const PaginationSchema = z
  .object({
    offset: z
      .int()
      .meta({ description: 'Echoes offset pagination property.', readOnly: true })
      .exactOptional(),
    limit: z
      .int()
      .meta({ description: 'Echoes limit pagination property.', readOnly: true })
      .exactOptional(),
    more: z
      .boolean()
      .meta({ description: 'Indicates if there are additional records to return', readOnly: true })
      .exactOptional(),
    total: z
      .int()
      .nullable()
      .meta({
        description: 'The total number of records matching the given query.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const LiveListResponseSchema = z
  .object({
    limit: z
      .int()
      .meta({ description: 'Echoes limit pagination property.', readOnly: true })
      .exactOptional(),
    more: z
      .boolean()
      .meta({ description: 'Indicates if there are additional records to return', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'LiveListResponse' })

export type LiveListResponse = z.infer<typeof LiveListResponseSchema>

export const V3ScheduleReferenceSchema = z
  .object({
    id: z.string().meta({ examples: ['PL5FQHC'] }),
    type: z.literal('schedule_v3_reference'),
    summary: z.string().meta({ description: 'Schedule name', examples: ['Engineering On-Call'] }),
    self: z
      .url()
      .meta({ examples: ['https://api.pagerduty.com/v3/schedules/PL5FQHC'] })
      .exactOptional(),
    html_url: z
      .url()
      .meta({ examples: ['https://example.pagerduty.com/schedules/PL5FQHC'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Lightweight schedule object returned by the list endpoint.\nUses `"type": "schedule_v3_reference"` to distinguish from\nlegacy schedules (`"type": "schedule_reference"`).\n',
  })
  .meta({ ref: 'V3ScheduleReference' })

export type V3ScheduleReference = z.infer<typeof V3ScheduleReferenceSchema>

export const OncallSchema = z
  .object({
    escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
    user: UserReferenceSchema.exactOptional(),
    schedule: z
      .xor([ScheduleReferenceSchema, V3ScheduleReferenceSchema])
      .meta({
        description:
          'The schedule from which this on-call originates. May be a legacy schedule reference or a v3 schedule reference.',
      })
      .exactOptional(),
    escalation_level: z
      .int()
      .meta({ description: 'The escalation level for the on-call.', readOnly: true })
      .exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start of the on-call. If `null`, the on-call is a permanent user on-call.',
        readOnly: true,
      })
      .exactOptional(),
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the on-call. If `null`, the user does not go off-call.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Oncall' })

export type Oncall = z.infer<typeof OncallSchema>

export const VendorSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        name: z
          .string()
          .meta({ description: 'The short name of the vendor', readOnly: true })
          .exactOptional(),
        website_url: z
          .url()
          .meta({ description: "URL of the vendor's main website", readOnly: true })
          .exactOptional(),
        logo_url: z
          .url()
          .meta({ description: 'URL of a logo identifying the vendor', readOnly: true })
          .exactOptional(),
        thumbnail_url: z
          .url()
          .meta({
            description: 'URL of a small thumbnail image identifying the vendor',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A short description of this vendor, and common use-cases of integrations for this vendor.',
            readOnly: true,
          })
          .exactOptional(),
        integration_guide_url: z
          .url()
          .meta({ description: 'URL of an integration guide for this vendor', readOnly: true })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'Vendor' })

export type Vendor = z.infer<typeof VendorSchema>

export const ExtensionSchemaSchema = z
  .object({
    icon_url: z
      .url()
      .meta({ description: 'A small logo, 18-by-18 pixels.', readOnly: true })
      .exactOptional(),
    logo_url: z
      .url()
      .meta({
        description: 'A large logo, 75 pixels high and no more than 300 pixels wide.',
        readOnly: true,
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Human friendly display label', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Machine friendly display label', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The long description for the Extension' })
      .exactOptional(),
    guide_url: z
      .url()
      .meta({ description: "A link to the extension's support guide", readOnly: true })
      .exactOptional(),
    send_types: z
      .array(
        z.enum([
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
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'The types of PagerDuty incident events that will activate this Extension',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The url that the webhook payload will be sent to for this Extension.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ExtensionSchema' })

export type ExtensionSchema = z.infer<typeof ExtensionSchemaSchema>

export const AlertSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time the alert was first triggered.', readOnly: true })
          .exactOptional(),
        type: z
          .literal('alert')
          .default('alert')
          .meta({ description: 'The type of object being created.' }),
        status: z
          .enum(['triggered', 'resolved'])
          .meta({ description: 'The current status of the alert.' })
          .exactOptional(),
        alert_key: z
          .string()
          .meta({ description: "The alert's de-duplication key.", readOnly: true })
          .exactOptional(),
        service: ServiceReferenceSchema.exactOptional(),
        first_trigger_log_entry: LogEntryReferenceSchema.exactOptional(),
        incident: IncidentReferenceSchema.exactOptional(),
        suppressed: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not an alert is suppressed. Suppressed alerts are not created with a parent incident.',
            readOnly: true,
          })
          .exactOptional(),
        severity: z
          .enum(['info', 'warning', 'error', 'critical'])
          .meta({
            description: 'The magnitude of the problem as reported by the monitoring tool.',
            readOnly: true,
          })
          .exactOptional(),
        integration: IntegrationReferenceSchema.exactOptional(),
        body: z
          .object({
            type: z
              .literal('alert_body')
              .meta({ description: 'The type of the body.' })
              .exactOptional(),
            contexts: z
              .array(ContextSchema)
              .meta({
                description:
                  'Contexts to be included with the body such as links to graphs or images.',
                readOnly: true,
              })
              .exactOptional(),
            details: z
              .object({})
              .meta({
                description:
                  'An arbitrary JSON object or string containing any data explaining the nature of the alert.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'A JSON object containing data describing the alert.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('alert_reference').exactOptional() }))
  .meta({ ref: 'AlertReference' })

export type AlertReference = z.infer<typeof AlertReferenceSchema>

export const AlertUpdateIncidentReferenceSchema = z
  .object({ id: z.string(), type: z.literal('incident_reference').exactOptional() })
  .meta({ ref: 'AlertUpdateIncidentReference' })

export type AlertUpdateIncidentReference = z.infer<typeof AlertUpdateIncidentReferenceSchema>

export const AlertUpdateSchema = z
  .object({
    status: z.enum(['resolved', 'triggered']).exactOptional(),
    incident: AlertUpdateIncidentReferenceSchema.exactOptional(),
  })
  .meta({ ref: 'AlertUpdate' })

export type AlertUpdate = z.infer<typeof AlertUpdateSchema>

export const IncidentPrivilegeSchema = z
  .object({
    role: z
      .enum([
        'admin',
        'manager',
        'observer',
        'owner',
        'read_only',
        'responder',
        'team_responder',
        'read_only_limited_user',
        'none',
      ])
      .exactOptional(),
    permissions: z
      .array(
        z.enum([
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
      )
      .exactOptional(),
  })
  .meta({ ref: 'IncidentPrivilege' })

export type IncidentPrivilege = z.infer<typeof IncidentPrivilegeSchema>

export const IncidentWorkflowSchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z.literal('incident_workflow').exactOptional(),
      name: z
        .string()
        .meta({ description: 'A descriptive name for the Incident Workflow' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A description of what the Incident Workflow does' })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp this Incident Workflow was created', readOnly: true })
        .exactOptional(),
      team: z
        .object({
          type: z
            .literal('team_reference')
            .meta({ description: 'Type of the referenced object', readOnly: true })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique identifier for the resource', readOnly: true })
            .exactOptional(),
        })
        .meta({
          description:
            'If specified then workflow edit permissions will be scoped to members of this team',
          readOnly: false,
        })
        .exactOptional(),
      is_enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            "Indicates whether the Incident Workflow is enabled or not. Disabled workflows will not be triggered, and\nwill not count toward the account's enabled workflow limit.\n",
        })
        .exactOptional(),
      steps: z
        .array(
          z.intersection(
            z.unknown(),
            z.object({
              type: z.literal('step').exactOptional(),
              name: z.string().meta({ description: 'A descriptive name for the Step' }),
              description: z
                .string()
                .meta({
                  description: 'A description of the action performed by the Step',
                  readOnly: true,
                })
                .exactOptional(),
              action_configuration: z
                .object({
                  action_id: z
                    .string()
                    .meta({ description: 'The identifier of the Action to execute' }),
                  description: z
                    .string()
                    .meta({ description: 'Description of the Action', readOnly: true })
                    .exactOptional(),
                  inputs: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({
                            description:
                              'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                          }),
                        parameter_type: z
                          .string()
                          .meta({ description: 'The data type of this Input', readOnly: true })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The configured value of the Input' }),
                      }),
                    )
                    .meta({
                      description:
                        'An unordered list of standard inputs used to configure the Action to execute',
                    }),
                  inline_steps_inputs: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({
                            description:
                              'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                          }),
                        value: z
                          .object({
                            steps: z
                              .array(
                                z.intersection(
                                  z.unknown(),
                                  z.object({
                                    type: z.literal('step').exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'A descriptive name for the Step' }),
                                    action_configuration: z
                                      .object({
                                        action_id: z
                                          .string()
                                          .meta({
                                            description: 'The identifier of the Action to execute',
                                          }),
                                        description: z
                                          .string()
                                          .meta({
                                            description: 'Description of the Action',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                        inputs: z
                                          .array(
                                            z.object({
                                              name: z
                                                .string()
                                                .meta({
                                                  description:
                                                    'The name for this Input. Input names are unique per action and should be used to find a specific Input.',
                                                }),
                                              parameter_type: z
                                                .string()
                                                .meta({
                                                  description: 'The data type of this Input',
                                                  readOnly: true,
                                                })
                                                .exactOptional(),
                                              value: z
                                                .string()
                                                .meta({
                                                  description: 'The configured value of the Input',
                                                }),
                                            }),
                                          )
                                          .meta({
                                            description:
                                              'An unordered list of standard inputs used to configure the Action to execute',
                                          }),
                                        outputs: z
                                          .array(
                                            z
                                              .looseObject({
                                                name: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                                                    readOnly: true,
                                                  }),
                                                reference_name: z
                                                  .string()
                                                  .meta({
                                                    description: 'The reference name of the Output',
                                                    readOnly: true,
                                                  })
                                                  .exactOptional(),
                                                parameter_type: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'The data type produced by this Output',
                                                    readOnly: true,
                                                  })
                                                  .exactOptional(),
                                              })
                                              .refine((val) =>
                                                ['value'].every((key) => key in val),
                                              ),
                                          )
                                          .meta({
                                            description:
                                              'An unordered list of outputs this action produces',
                                            readOnly: true,
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Configuration of automated action executed by this Step',
                                      }),
                                  }),
                                ),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'The configured value of the Inline Steps Input' }),
                      }),
                    )
                    .meta({
                      description:
                        'An unordered list of specialized inputs used to configure a workflow-within-a-workflow',
                    })
                    .exactOptional(),
                  outputs: z
                    .array(
                      z
                        .looseObject({
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name for this Output. Output names are unique per action and should be used to find a specific Output.',
                              readOnly: true,
                            }),
                          reference_name: z
                            .string()
                            .meta({
                              description: 'The reference name of the Output',
                              readOnly: true,
                            })
                            .exactOptional(),
                          parameter_type: z
                            .string()
                            .meta({
                              description: 'The data type produced by this Output',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .refine((val) => ['value'].every((key) => key in val)),
                    )
                    .meta({
                      description: 'An unordered list of outputs this action produces',
                      readOnly: true,
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration of automated action executed by this Step' }),
            }),
          ),
        )
        .meta({
          description:
            'The ordered list of steps that execute sequentially as part of the workflow',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'IncidentWorkflow' })

export type IncidentWorkflow = z.infer<typeof IncidentWorkflowSchema>

export const IncidentWorkflowActionSchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z.literal('action').exactOptional(),
      domain_name: z
        .string()
        .meta({ description: 'The Verified Domain of the account that created the action' })
        .exactOptional(),
      package_name: z
        .string()
        .meta({ description: 'The Package Name corresponding to the broad category of the Action' })
        .exactOptional(),
      function_name: z
        .string()
        .meta({
          description: 'The Function Name describing the specific functionality of the Action',
        })
        .exactOptional(),
      version: z.number().meta({ description: 'The version of the Action' }).exactOptional(),
      name: z.string().meta({ description: 'The descriptive name of the Action' }).exactOptional(),
      description: z.string().meta({ description: 'A description of the Action' }).exactOptional(),
      action_type: z
        .enum(['action', 'trigger'])
        .meta({ description: 'The type of Action' })
        .exactOptional(),
      action_tier: z
        .enum(['basic-action', 'standard-action', 'premium-action'])
        .meta({ description: 'The tier of the Action' })
        .exactOptional(),
      trigger_type: z
        .enum(['polling', 'subscription', 'web'])
        .meta({ description: 'The type of Trigger this Action is, if action_type is trigger' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'A set of tags to apply to this action.' })
        .exactOptional(),
      search_keywords: z
        .array(z.string())
        .meta({ description: 'A set of search keywords to apply to this action.' })
        .exactOptional(),
      metadata: z
        .string()
        .meta({ description: 'JSON-formatted string of metadata pertaining to the Action' })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date-time at which this Action was created' })
        .exactOptional(),
      created_by_user_id: z
        .string()
        .meta({ description: 'The obfuscated Id of the User who created this Action' })
        .exactOptional(),
      inputs: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the Input' }).exactOptional(),
            description: z
              .string()
              .meta({ description: 'Describes what the purpose of the Input' })
              .exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ description: 'The data type of this Input' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({
                description: 'Serialized form of the default value that the input will take',
              })
              .exactOptional(),
            is_required: z
              .boolean()
              .meta({ description: 'Whether a value must be provided for this input' })
              .exactOptional(),
            is_hidden: z
              .boolean()
              .meta({
                description:
                  'If true then this input will not be shown to users when configuring this action',
              })
              .exactOptional(),
            advanced: z.boolean().exactOptional(),
            metadata: z.string().exactOptional(),
            connection_type_id: z
              .string()
              .meta({ description: 'The configured value of the Input' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Inputs whose values used during Action execution' })
        .exactOptional(),
      outputs: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the Output' }).exactOptional(),
            description: z.string().exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({ description: 'The data type produced by this Output' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Outputs whose values set during Action execution', readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'IncidentWorkflowAction' })

export type IncidentWorkflowAction = z.infer<typeof IncidentWorkflowActionSchema>

export const IncidentWorkflowInstanceSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    type: z
      .literal('incident_workflow_instance')
      .meta({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
        readOnly: true,
      })
      .exactOptional(),
    incident: ReferenceSchema.exactOptional(),
  })
  .meta({ ref: 'IncidentWorkflowInstance' })

export type IncidentWorkflowInstance = z.infer<typeof IncidentWorkflowInstanceSchema>

export const IncidentWorkflowTriggerInstanceSchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z.literal('incident_workflow_instance').exactOptional(),
      name: z
        .string()
        .meta({ description: 'A descriptive name for the Incident Workflow Instance' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A description of what the Incident Workflow does' })
        .exactOptional(),
      status: z
        .enum(['completed', 'running', 'queued'])
        .meta({ description: 'The current status of the Incident Workflow Instance' })
        .exactOptional(),
      started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp this Incident Workflow started', readOnly: true })
        .exactOptional(),
      ended_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp this Incident Workflow ended', readOnly: true })
        .exactOptional(),
      workflow: z
        .object({
          id: z.string().meta({ readOnly: true }).exactOptional(),
          name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
          type: z
            .literal('workflow_reference')
            .meta({
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              readOnly: true,
            })
            .exactOptional(),
          self: z
            .url()
            .nullable()
            .meta({
              description: 'the API show URL at which the object is accessible',
              readOnly: true,
            })
            .exactOptional(),
          html_url: z
            .url()
            .nullable()
            .meta({
              description: 'a URL at which the entity is uniquely displayed in the Web app',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'A reference to the Incident Workflow of which this is an instance' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'IncidentWorkflowTriggerInstance' })

export type IncidentWorkflowTriggerInstance = z.infer<typeof IncidentWorkflowTriggerInstanceSchema>

export const IncidentWorkflowActionInvocationSchema = z
  .object({
    id: z.string().exactOptional(),
    type: z.literal('action_invocation').exactOptional(),
    action_id: z
      .string()
      .meta({ description: 'Reference to the Action that was invoked' })
      .exactOptional(),
    inputs: z
      .array(z.intersection(z.unknown(), z.object({ value: z.string().exactOptional() })))
      .exactOptional(),
    outputs: z
      .array(z.intersection(z.unknown(), z.object({ value: z.string().exactOptional() })))
      .exactOptional(),
  })
  .meta({ ref: 'IncidentWorkflowActionInvocation' })

export type IncidentWorkflowActionInvocation = z.infer<
  typeof IncidentWorkflowActionInvocationSchema
>

export const IncidentWorkflowTriggerSchema = z
  .intersection(
    z.unknown(),
    z.object({
      type: z.literal('workflow_trigger').exactOptional(),
      trigger_type_name: z
        .string()
        .meta({ description: 'Human readable name for the trigger type' })
        .exactOptional(),
      trigger_type: z.enum(['conditional', 'manual', 'incident_type']).exactOptional(),
      condition: z
        .string()
        .meta({
          description:
            'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
        })
        .exactOptional(),
      trigger_url: z.url().exactOptional(),
      incident_types: z
        .array(z.string())
        .meta({
          description:
            'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
        })
        .exactOptional(),
      workflow: z
        .object({
          id: z.string().exactOptional(),
          type: z
            .literal('workflow_reference')
            .meta({
              description:
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'A descriptive name for the Incident Workflow' })
            .exactOptional(),
          self: z
            .url()
            .nullable()
            .meta({ description: 'the API show URL at which the object is accessible' })
            .exactOptional(),
          html_url: z
            .url()
            .nullable()
            .meta({ description: 'a URL at which the entity is uniquely displayed in the Web app' })
            .exactOptional(),
        })
        .meta({ description: 'Workflow to start when this trigger is invoked' })
        .exactOptional(),
      services: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            summary: z
              .string()
              .nullable()
              .meta({
                description:
                  'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
              })
              .exactOptional(),
            type: z
              .literal('service')
              .meta({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              })
              .exactOptional(),
            self: z
              .url()
              .nullable()
              .meta({ description: 'the API show URL at which the object is accessible' })
              .exactOptional(),
            html_url: z
              .url()
              .nullable()
              .meta({
                description: 'a URL at which the entity is uniquely displayed in the Web app',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
        })
        .exactOptional(),
      is_subscribed_to_all_services: z
        .boolean()
        .meta({ description: 'Indicates that the Trigger should be associated with All Services' })
        .exactOptional(),
      permissions: z
        .object({
          restricted: z
            .boolean()
            .meta({
              description:
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
            })
            .exactOptional(),
          team_id: z
            .string()
            .meta({
              description:
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
        })
        .exactOptional(),
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Indicates whether the Trigger is disabled or not. Inherited from the "is_enabled" property on the workflow\nto which this trigger belongs. This attribute is deprecated, and will be removed in a future version of \nthis API.\n',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'IncidentWorkflowTrigger' })

export type IncidentWorkflowTrigger = z.infer<typeof IncidentWorkflowTriggerSchema>

export const CidrEntrySchema = z
  .object({
    cidr: z
      .string()
      .regex(
        /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\/([1-9]|[12]\d|3[0-2])$/,
      )
      .meta({
        description:
          'An IPv4 CIDR range. Each octet must be `0`-`255` and the mask must be between `1` and `32`.',
        examples: ['192.168.1.0/24'],
      }),
    description: z
      .string()
      .max(64)
      .nullable()
      .meta({
        description:
          'An optional human-readable description for the entry. Limited to 64 characters.',
        examples: ['Office VPN'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A single CIDR entry within an IP allow list.' })
  .meta({ ref: 'CidrEntry' })

export type CidrEntry = z.infer<typeof CidrEntrySchema>

export const IpAllowListTargetSchema = z
  .object({
    type: z.literal('surface').meta({ description: 'The kind of target.' }),
    value: z
      .enum(['web', 'mobile'])
      .meta({ description: 'The surface to enforce the allow list on.' }),
  })
  .meta({
    description: 'A surface that the IP allow list is enforced on.',
    examples: [{ type: 'surface', value: 'web' }],
  })
  .meta({ ref: 'IpAllowListTarget' })

export type IpAllowListTarget = z.infer<typeof IpAllowListTargetSchema>

export const IpAllowListSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the allow list\n(e.g. `AGIS47HYOV6BDODBTMQKMPQPHU`).\n',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .literal('ip_allow_list')
      .default('ip_allow_list')
      .meta({ description: 'A string that determines the schema of the object.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Whether the allow list is enforced for the account. When `enabled`, only\nrequests from IPs matching one of the `cidr_entries` are permitted to\naccess the subdomain. When `disabled`, the allow list is stored but not\nenforced.\n',
      }),
    cidr_entries: z
      .array(CidrEntrySchema)
      .max(100)
      .meta({
        description:
          'The CIDR ranges that are allowed when the allow list is `enabled`. Must\nbe non-empty when `state` is `enabled`.\n',
      }),
    targets: z
      .array(IpAllowListTargetSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The surfaces the allow list is enforced on. Must be non-empty and must\nnot contain duplicates.\n',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'IpAllowList' })

export type IpAllowList = z.infer<typeof IpAllowListSchema>

export const IpAllowListUpdateSchema = z
  .object({
    type: z.unknown().exactOptional(),
    state: z.unknown().exactOptional(),
    cidr_entries: z.unknown().exactOptional(),
    targets: z.unknown().exactOptional(),
  })
  .meta({
    description:
      'The writable fields of an IP allow list for an update. Every field is\noptional; any omitted field is left unchanged. A provided `cidr_entries`\nor `targets` array fully replaces the existing one.\n',
  })
  .meta({ ref: 'IpAllowListUpdate' })

export type IpAllowListUpdate = z.infer<typeof IpAllowListUpdateSchema>

export const StatusUpdateSchema = z
  .object({
    id: z.string().exactOptional(),
    message: z.string().meta({ description: 'The message of the status update.' }).exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'The date/time when this status update was created.' })
      .exactOptional(),
    sender: UserReferenceSchema.exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The subject of the custom html email status update. Present if included in request body.',
      })
      .exactOptional(),
    html_message: z
      .string()
      .meta({
        description:
          'The html content of the custom html email status update. Present if included in request body.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StatusUpdate' })

export type StatusUpdate = z.infer<typeof StatusUpdateSchema>

export const WebhookObjectSchema = z
  .intersection(
    ReferenceSchema,
    z
      .object({ type: z.enum(['service', 'service_reference']).exactOptional() })
      .meta({ description: 'The webhook object (service) that the webhook belongs to.' }),
  )
  .meta({ ref: 'WebhookObject' })

export type WebhookObject = z.infer<typeof WebhookObjectSchema>

export const OutboundIntegrationReferenceSchema = z
  .intersection(
    ReferenceSchema,
    z.object({ type: z.literal('outbound_integration_reference').exactOptional() }),
  )
  .meta({ ref: 'OutboundIntegrationReference' })

export type OutboundIntegrationReference = z.infer<typeof OutboundIntegrationReferenceSchema>

export const WebhookSchema = z
  .object({
    endpoint_url: z
      .url()
      .meta({ description: 'The url endpoint the webhook payload is sent to.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the webhook.' }).exactOptional(),
    webhook_object: WebhookObjectSchema.exactOptional(),
    config: z
      .object({})
      .meta({
        description:
          'The object that contains webhook configuration values depending on the webhook type specification.',
      })
      .exactOptional(),
    outbound_integration: OutboundIntegrationReferenceSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const ActionSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      })
      .exactOptional(),
    triggered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time when this message was was sent.', readOnly: true })
      .exactOptional(),
    webhook: WebhookSchema.exactOptional(),
  })
  .meta({
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const WebhookIncidentActionSchema = z
  .intersection(
    ActionSchema,
    z
      .object({
        type: z
          .enum([
            'incident.trigger',
            'incident.acknowledge',
            'incident.unacknowledge',
            'incident.resolve',
            'incident.assign',
            'incident.escalate',
            'incident.delegate',
            'incident.annotate',
          ])
          .meta({
            description:
              'The type of action being reported by this message. * `incident.trigger` - Sent when an incident is newly created/triggered. * `incident.acknowledge` - Sent when an incident is acknowledged by a user. * `incident.unacknowledge` - Sent when an incident is unacknowledged due to its acknowledgement timing out. * `incident.resolve` - Sent when an incident has been resolved. * `incident.assign` - Sent when an incident has been assigned to another user. Often occurs in concert with an `acknowledge`. * `incident.escalate` - Sent when an incident has been escalated to another user in the same escalation chain. * `incident.delegate` - Sent when an incident has been reassigned to another escalation policy. * `incident.annotate` - Sent when a note is created on an incident.\n',
          })
          .exactOptional(),
        incident: IncidentSchema.exactOptional(),
        log_entries: z
          .array(
            z.xor([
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
          )
          .meta({
            description:
              'Log Entries that correspond to the action this Webhook is reporting. Includes the channels.',
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'WebhookIncidentAction' })

export type WebhookIncidentAction = z.infer<typeof WebhookIncidentActionSchema>

export const WebhookReferenceSchema = z
  .intersection(ReferenceSchema, z.object({ type: z.literal('webhook_reference').exactOptional() }))
  .meta({ ref: 'WebhookReference' })

export type WebhookReference = z.infer<typeof WebhookReferenceSchema>

export const WebhookSubscriptionSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    type: z
      .literal('webhook_subscription')
      .default('webhook_subscription')
      .meta({ description: 'The type indicating the schema of the object.' }),
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'Determines whether this subscription will produce webhook events.' })
      .exactOptional(),
    delivery_method: z.object({
      id: z.string().meta({ readOnly: true }).exactOptional(),
      secret: z
        .string()
        .nullable()
        .meta({
          description:
            'The secret used to sign webhook payloads. Only provided on the initial create response.',
          readOnly: true,
        })
        .exactOptional(),
      temporarily_disabled: z
        .boolean()
        .meta({
          description:
            'Whether or not this webhook subscription is temporarily disabled. Becomes `true` if the delivery method URL is repeatedly rejected by the server.',
        })
        .exactOptional(),
      type: z
        .literal('http_delivery_method')
        .default('http_delivery_method')
        .meta({ description: 'Indicates the type of the delivery method.' }),
      url: z.url().meta({ description: 'The destination URL for webhook delivery.' }),
      custom_headers: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The header name' }).exactOptional(),
            value: z.string().meta({ description: 'The header value' }).exactOptional(),
          }),
        )
        .meta({
          description:
            "Optional headers to be set on this webhook subscription when sent. The header values are redacted in GET requests, but are not redacted on the webhook when delivered to the webhook's endpoint.",
        })
        .exactOptional(),
    }),
    description: z
      .string()
      .meta({ description: 'A short description of the webhook subscription.' })
      .exactOptional(),
    events: z
      .array(z.string())
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The set of outbound event types the webhook will receive.' }),
    filter: z.object({
      id: z
        .string()
        .meta({
          description:
            'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
        })
        .exactOptional(),
      type: z
        .enum(['account_reference', 'service_reference', 'team_reference'])
        .meta({ description: 'The type of object being used as the filter.' }),
    }),
    oauth_client: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the OAuth client',
            examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
          }),
        type: z
          .literal('oauth_client_reference')
          .default('oauth_client_reference')
          .meta({
            description: 'The type of object being referenced',
            examples: ['oauth_client_reference'],
          }),
        summary: z
          .string()
          .meta({
            description:
              'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client',
            examples: ['PagerDuty Webhook Integration'],
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'OAuth client details. This field is populated in responses when oauth_client_id is set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookSubscription' })

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const WebhookSubscriptionUpdateSchema = z
  .object({
    webhook_subscription: z
      .object({
        description: z
          .string()
          .meta({ description: 'A short description of the webhook subscription.' })
          .exactOptional(),
        events: z
          .array(z.string())
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The set of outbound event types the subscription will receive.' })
          .exactOptional(),
        filter: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
              })
              .exactOptional(),
            type: z
              .enum(['account_reference', 'service_reference', 'team_reference'])
              .meta({ description: 'The type of object being used as the filter.' })
              .exactOptional(),
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
          })
          .exactOptional(),
        oauth_client_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookSubscriptionUpdate' })

export type WebhookSubscriptionUpdate = z.infer<typeof WebhookSubscriptionUpdateSchema>

export const OAuthClientSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the OAuth client',
        examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'],
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .literal('oauth_client')
      .default('oauth_client')
      .meta({ description: 'The type of object being created', examples: ['oauth_client'] }),
    name: z
      .string()
      .max(255)
      .meta({
        description: 'A human-readable name for the OAuth client',
        examples: ['PagerDuty Webhook Integration'],
      }),
    client_id: z
      .string()
      .max(255)
      .meta({
        description: 'The OAuth client ID provided by the OAuth server',
        examples: ['oauth-client-id'],
      }),
    scope: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'The OAuth scopes requested for this client', examples: ['read write'] })
      .exactOptional(),
    token_url: z
      .url()
      .max(255)
      .meta({
        description: 'The OAuth token endpoint URL',
        examples: ['https://foo.oauth-server.com/oauth_token.do'],
      }),
    grant_type: z
      .literal('client_credentials')
      .meta({
        description: 'The OAuth grant type (currently only client_credentials is supported)',
        examples: ['client_credentials'],
      }),
    status: z
      .enum(['active', 'error'])
      .meta({
        description: 'The current status of the OAuth client',
        examples: ['active'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'OAuthClient' })

export type OAuthClient = z.infer<typeof OAuthClientSchema>

export const CreateOAuthClientRequestSchema = z
  .object({
    oauth_client: z.object({
      name: z
        .string()
        .max(255)
        .meta({
          description: 'A human-readable name for the OAuth client',
          examples: ['PagerDuty Webhook Integration'],
        }),
      client_id: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth client ID provided by the OAuth server',
          examples: ['oauth-client-id'],
        }),
      client_secret: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth client secret provided by the OAuth server',
          examples: ['oauth-secret-id'],
        }),
      scope: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth scopes requested for this client',
          examples: ['read write'],
        })
        .exactOptional(),
      token_url: z
        .url()
        .max(255)
        .meta({
          description: 'The OAuth token endpoint URL',
          examples: ['https://foo.oauth-server.com/oauth_token.do'],
        }),
      grant_type: z
        .literal('client_credentials')
        .meta({
          description: 'The OAuth grant type (currently only client_credentials is supported)',
          examples: ['client_credentials'],
        }),
    }),
  })
  .meta({ ref: 'CreateOAuthClientRequest' })

export type CreateOAuthClientRequest = z.infer<typeof CreateOAuthClientRequestSchema>

export const UpdateOAuthClientRequestSchema = z
  .object({
    oauth_client: z.object({
      name: z
        .string()
        .max(255)
        .meta({
          description: 'A human-readable name for the OAuth client',
          examples: ['Updated ServiceNow Integration'],
        })
        .exactOptional(),
      client_id: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth client ID provided by the OAuth server',
          examples: ['oauth-client-id'],
        })
        .exactOptional(),
      client_secret: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth client secret provided by the OAuth server',
          examples: ['oauth-secret-id'],
        })
        .exactOptional(),
      scope: z
        .string()
        .max(255)
        .meta({
          description: 'The OAuth scopes requested for this client',
          examples: ['read write admin'],
        })
        .exactOptional(),
      token_url: z
        .url()
        .max(255)
        .meta({
          description: 'The OAuth token endpoint URL',
          examples: ['https://foo.oauth-server.com/oauth_token.do'],
        })
        .exactOptional(),
      grant_type: z
        .literal('client_credentials')
        .meta({
          description: 'The OAuth grant type (currently only client_credentials is supported)',
          examples: ['client_credentials'],
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'UpdateOAuthClientRequest' })

export type UpdateOAuthClientRequest = z.infer<typeof UpdateOAuthClientRequestSchema>

export const WebhooksV1ServiceSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the service.', readOnly: true })
      .exactOptional(),
    html_url: z.url().meta({ readOnly: true }).exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date/time the service was deleted, if it has been removed.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the service.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The service on which the incident occurred.' })
  .meta({ ref: 'WebhooksV1Service' })

export type WebhooksV1Service = z.infer<typeof WebhooksV1ServiceSchema>

export const WebhooksV1AssignedToUserSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ description: "The user's name.", readOnly: true }).exactOptional(),
    email: z
      .email()
      .meta({ description: "The user's email address.", readOnly: true })
      .exactOptional(),
    html_url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The user assigned to the incident.', readOnly: true })
  .meta({ ref: 'WebhooksV1AssignedToUser' })

export type WebhooksV1AssignedToUser = z.infer<typeof WebhooksV1AssignedToUserSchema>

export const WebhooksV1AssignedToSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time at which the assignment was created.' })
      .exactOptional(),
    object: z
      .intersection(
        WebhooksV1AssignedToUserSchema,
        z.object({ type: z.literal('user').exactOptional() }),
      )
      .exactOptional(),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'WebhooksV1AssignedTo' })

export type WebhooksV1AssignedTo = z.infer<typeof WebhooksV1AssignedToSchema>

export const WebhooksV1IncidentDataSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    incident_number: z
      .int()
      .meta({
        description: 'The number of the incident. This is unique across the account.',
        readOnly: true,
      })
      .exactOptional(),
    created_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the incident was first triggered.', readOnly: true })
      .exactOptional(),
    status: z
      .enum(['triggered', 'acknowledged', 'resolved'])
      .meta({ description: 'The current status of the incident.', readOnly: true })
      .exactOptional(),
    html_url: z.url().meta({ readOnly: true }).exactOptional(),
    incident_key: z
      .string()
      .meta({ description: "The incident's de-duplication key.", readOnly: true })
      .exactOptional(),
    service: WebhooksV1ServiceSchema.exactOptional(),
    assigned_to_user: WebhooksV1AssignedToUserSchema.exactOptional(),
    assigned_to: z.array(WebhooksV1AssignedToSchema).meta({ readOnly: true }).exactOptional(),
    trigger_summary_data: z
      .object({ subject: z.string().meta({ readOnly: true }).exactOptional() })
      .meta({ readOnly: true })
      .exactOptional(),
    trigger_details_html_url: z.url().meta({ readOnly: true }).exactOptional(),
    last_status_change_on: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which the status of the incident last changed.',
        readOnly: true,
      })
      .exactOptional(),
    last_status_change_by: WebhooksV1AssignedToUserSchema.exactOptional(),
    number_of_escalations: z
      .int()
      .min(0)
      .meta({ description: 'Number of times the incident has been escalated.', readOnly: true })
      .exactOptional(),
    urgency: z.enum(['high', 'low']).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'The incident details at the time of the state change.', readOnly: true })
  .meta({ ref: 'WebhooksV1IncidentData' })

export type WebhooksV1IncidentData = z.infer<typeof WebhooksV1IncidentDataSchema>

export const WebhooksV1MessageSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description:
          'Uniquely identifies this outgoing webhook message; can be used for idempotency when processing the messages.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
        'incident.trigger',
        'incident.acknowledge',
        'incident.unacknowledge',
        'incident.resolve',
        'incident.assign',
        'incident.escalate',
        'incident.delegate',
      ])
      .meta({ description: 'The type of action being reported by this message.', readOnly: true })
      .exactOptional(),
    created_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time when the incident changed state.', readOnly: true })
      .exactOptional(),
    data: z.object({ incident: WebhooksV1IncidentDataSchema.exactOptional() }).exactOptional(),
  })
  .meta({
    description: 'A message containing information about a single PagerDuty action.',
    readOnly: true,
  })
  .meta({ ref: 'WebhooksV1Message' })

export type WebhooksV1Message = z.infer<typeof WebhooksV1MessageSchema>

export const NotificationSubscriberSchema = z
  .object({
    subscriber_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed' })
      .exactOptional(),
    subscriber_type: z
      .enum(['user', 'team'])
      .meta({ description: 'The type of the entity being subscribed' })
      .exactOptional(),
  })
  .meta({
    description: 'A reference of a subscriber entity.',
    examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  })
  .meta({ ref: 'NotificationSubscriber' })

export type NotificationSubscriber = z.infer<typeof NotificationSubscriberSchema>

export const NotificationSubscriberWithContextSchema = z
  .object({
    subscriber_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed' })
      .exactOptional(),
    subscriber_type: z
      .enum(['user', 'team'])
      .meta({ description: 'The type of the entity being subscribed' })
      .exactOptional(),
    has_indirect_subscription: z
      .boolean()
      .meta({
        description:
          'If this subcriber has an indirect subscription to this incident via another object',
      })
      .exactOptional(),
    subscribed_via: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'The id of the object this subscriber is subscribed via' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The type of the object this subscriber is subscribed via' })
            .exactOptional(),
        }),
      )
      .nullable()
      .exactOptional(),
  })
  .meta({
    description: 'A reference of a subscriber entity with additional subscription context.',
    examples: [{ subscriber_id: 'PD1234', subscriber_type: 'user' }],
  })
  .meta({ ref: 'NotificationSubscriberWithContext' })

export type NotificationSubscriberWithContext = z.infer<
  typeof NotificationSubscriberWithContextSchema
>

export const NotificationSubscribableSchema = z
  .object({
    subscribable_id: z
      .string()
      .meta({ description: 'The ID of the entity to subscribe to' })
      .exactOptional(),
    subscribable_type: z
      .enum(['incident', 'business_service'])
      .meta({ description: 'The type of the entity being subscribed to' })
      .exactOptional(),
  })
  .meta({
    description: 'A reference of a subscribable entity.',
    examples: [{ subscribable_id: 'PD1234', subscribable_type: 'incident' }],
  })
  .meta({ ref: 'NotificationSubscribable' })

export type NotificationSubscribable = z.infer<typeof NotificationSubscribableSchema>

export const NotificationSubscriptionSchema = z
  .object({
    subscriber_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed' })
      .exactOptional(),
    subscriber_type: z
      .enum(['user', 'team'])
      .meta({ description: 'The type of the entity being subscribed' })
      .exactOptional(),
    subscribable_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed to' })
      .exactOptional(),
    subscribable_type: z
      .enum(['incident', 'business_service'])
      .meta({ description: 'The type of the entity being subscribed to' })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'The ID of the account belonging to the subscriber entity' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable.',
  })
  .meta({ ref: 'NotificationSubscription' })

export type NotificationSubscription = z.infer<typeof NotificationSubscriptionSchema>

export const NotificationSubscriptionWithContextSchema = z
  .object({
    subscriber_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed' })
      .exactOptional(),
    subscriber_type: z
      .enum(['user', 'team'])
      .meta({ description: 'The type of the entity being subscribed' })
      .exactOptional(),
    subscribable_id: z
      .string()
      .meta({ description: 'The ID of the entity being subscribed to' })
      .exactOptional(),
    subscribable_type: z
      .enum(['incident', 'business_service'])
      .meta({ description: 'The type of the entity being subscribed to' })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'The type of the entity being subscribed to' })
      .exactOptional(),
    result: z
      .enum(['success', 'duplicate', 'unauthorized'])
      .meta({ description: 'The resulting status of the subscription' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object describing the relationship of a NotificationSubscriber and a NotificationSubscribable with additional context on status of subscription attempt.',
  })
  .meta({ ref: 'NotificationSubscriptionWithContext' })

export type NotificationSubscriptionWithContext = z.infer<
  typeof NotificationSubscriptionWithContextSchema
>

export const AlertGroupingSettingSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional short-form string that provides succinct information about an AlertGroupingSetting object suitable for primary labeling of the entity. It is not intended to be an identifier.',
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional description in string that provides more information about an AlertGroupingSetting object.',
      })
      .exactOptional(),
    type: z
      .enum(['content_based', 'content_based_intelligent', 'intelligent', 'time'])
      .exactOptional(),
    config: z
      .union([
        ContentBasedAlertGroupingConfigurationSchema,
        ContentBasedIntelligentAlertGroupingConfigurationSchema,
        z
          .object({
            timeout: z
              .int()
              .min(60)
              .max(86400)
              .meta({
                description:
                  'The duration in seconds within which to automatically group incoming Alerts. To continue grouping Alerts until the Incident is resolved, set this value to 0.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The configuration for Time Based Alert Grouping' }),
        z
          .object({
            time_window: z
              .int()
              .min(300)
              .max(3600)
              .meta({
                description:
                  'The maximum amount of time allowed between Alerts. Any Alerts arriving greater than `time_window` seconds apart will not be grouped together. This is a rolling time window up to 24 hours and is counted from the most recently grouped alert. The window is extended every time a new alert is added to the group, up to 24 hours (24 hours only applies to single-service settings). To use the "recommended_time_window," set the value to 0, otherwise the value must be between 300 <= time_window <= 3600.',
              })
              .exactOptional(),
            recommended_time_window: z
              .int()
              .meta({
                description:
                  "In order to ensure your Service has the optimal grouping window, we use data science to calculate your Service's average Alert inter-arrival time. We encourage customers to use this value. Please set `time_window` to 0 to use the `recommended_time_window`.",
                readOnly: true,
              })
              .exactOptional(),
            iag_fields: z
              .array(z.string())
              .default(['summary'])
              .meta({
                description:
                  'An array of strings which represent the iag fields with which to intelligently group against.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The configuration for Intelligent Alert Grouping' }),
      ])
      .exactOptional(),
    services: z
      .array(ServiceReferenceSchema)
      .meta({
        description:
          'The array of one or many Services with just ServiceID/name that the AlertGroupingSetting applies to. Type of content_based_intelligent allows for only one service in the array.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The ISO8601 date/time an AlertGroupingSetting got created at.',
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The ISO8601 date/time an AlertGroupingSetting last got updated at.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines how alerts will be automatically grouped into incidents based on the configurations defined. Note that the Alert Grouping Setting features are available only on certain plans.\n',
  })
  .meta({ ref: 'AlertGroupingSetting' })

export type AlertGroupingSetting = z.infer<typeof AlertGroupingSettingSchema>

export const RelatedIncidentServiceDependencyBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the Service referenced.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['business_service_reference', 'technical_service_reference'])
      .meta({ description: 'The type of the related Service.' })
      .exactOptional(),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'RelatedIncidentServiceDependencyBase' })

export type RelatedIncidentServiceDependencyBase = z.infer<
  typeof RelatedIncidentServiceDependencyBaseSchema
>

export const RelatedIncidentMachineLearningRelationshipSchema = z
  .object({
    grouping_classification: z
      .enum(['similar_contents', 'prior_feedback'])
      .meta({
        description:
          'The classification for why this Related Incident was grouped into this group.\nValues can be one of: [similar_contents, prior_feedback], where:\nsimilar_contents - The Related Incident was due to similar contents of the Incidents.\nprior_feedback - The Related Incident was determined to be related, based on User feedback or Incident merge/unmerge actions.\n',
      })
      .exactOptional(),
    user_feedback: z
      .object({
        positive_feedback_count: z
          .int()
          .meta({
            description: 'The total number of times Users agreed that the Incidents are related.',
          })
          .exactOptional(),
        negative_feedback_count: z
          .int()
          .meta({
            description:
              'The total number of times Users disagreed that the Incidents are related.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The feedback provided from Users to influence the machine learning algorithm for future Related Incidents.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for a type of relationship where the Incident is related due to our machine learning algorithm.\n',
  })
  .meta({ ref: 'RelatedIncidentMachineLearningRelationship' })

export type RelatedIncidentMachineLearningRelationship = z.infer<
  typeof RelatedIncidentMachineLearningRelationshipSchema
>

export const RelatedIncidentServiceDependencyRelationshipSchema = z
  .object({
    dependent_services: z.array(RelatedIncidentServiceDependencyBaseSchema).exactOptional(),
    supporting_services: z.array(RelatedIncidentServiceDependencyBaseSchema).exactOptional(),
  })
  .meta({
    description:
      'The data for a type of relationship where the Incident is related due to Business or Technical Service dependencies.\n\nBoth `dependent_services` and `supporting_services` are returned to signify the dependencies between the Services\nthat the Incident and Related Incident belong to.\n\nEach Service reference returned in the list of supporting and dependent Services has a type of:\n[business_service_reference, technical_service_reference].\n',
  })
  .meta({ ref: 'RelatedIncidentServiceDependencyRelationship' })

export type RelatedIncidentServiceDependencyRelationship = z.infer<
  typeof RelatedIncidentServiceDependencyRelationshipSchema
>

export const HandoffNotificationRuleSchema = z
  .object({
    id: z.string().meta({ readOnly: true }),
    notify_advance_in_minutes: z
      .int()
      .min(0)
      .meta({ description: 'The delay before firing the rule, in minutes.' })
      .exactOptional(),
    handoff_type: z
      .enum(['both', 'oncall', 'offcall'])
      .default('both')
      .meta({ description: 'The type of handoff being created.' }),
    contact_method: ContactMethodReferenceSchema,
  })
  .meta({
    description: 'A rule for contacting the user for Handoff Notifications.',
    examples: [
      {
        id: 'PXPGF42',
        notify_advance_in_minutes: 180,
        handoff_type: 'both',
        contact_method: { id: 'PXPGF42', type: 'email_contact_method_reference' },
      },
    ],
  })
  .meta({ ref: 'HandoffNotificationRule' })

export type HandoffNotificationRule = z.infer<typeof HandoffNotificationRuleSchema>

export const OrchestrationIntegrationSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the Integration.', readOnly: true }).exactOptional(),
    label: z.string().meta({ description: 'Name of the Integration.' }).exactOptional(),
    parameters: z
      .object({
        routing_key: z
          .string()
          .meta({
            description: 'Routing Key used to send Events to this Orchestration',
            readOnly: true,
          })
          .exactOptional(),
        type: z.string().default('global').meta({ readOnly: true }).exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'OrchestrationIntegration' })

export type OrchestrationIntegration = z.infer<typeof OrchestrationIntegrationSchema>

export const OrchestrationSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'ID of the Orchestration.', readOnly: true })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the Orchestration.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: "A description of this Orchestration's purpose." })
      .exactOptional(),
    team: z
      .object({
        id: z.string().exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
      })
      .exactOptional(),
    integrations: z.array(OrchestrationIntegrationSchema).meta({ readOnly: true }).exactOptional(),
    routes: z
      .int()
      .meta({
        description: 'Number of different Service Orchestration being routed to',
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the Orchestration was created at.', readOnly: true })
      .exactOptional(),
    created_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description: 'Reference to the user that has created the Orchestration.',
        readOnly: true,
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the Orchestration was last updated.', readOnly: true })
      .exactOptional(),
    updated_by: z
      .object({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        type: z
          .string()
          .meta({
            description: 'A string that determines the schema of the object',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({
            description: 'The API show URL at which the object is accessible',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description: 'Reference to the user that has updated the Orchestration last.',
        readOnly: true,
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the Orchestration.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Orchestration' })

export type Orchestration = z.infer<typeof OrchestrationSchema>

export const OrchestrationCacheVariableTriggerEventCountSchema = z
  .intersection(
    z.unknown(),
    z.object({
      configuration: z
        .object({
          type: z
            .literal('trigger_event_count')
            .meta({
              description:
                'Cache Variable will be set to the number of trigger events that have been seen within the TTL range\n',
            })
            .exactOptional(),
          ttl_seconds: z
            .int()
            .meta({
              description:
                'The time to live (in seconds) for how long to count trigger events before resetting back to 0.\n',
            })
            .exactOptional(),
        })
        .exactOptional(),
      conditions: z
        .array(
          z.object({
            expression: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                examples: ["event.summary matches part 'my service error'"],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OrchestrationCacheVariableTriggerEventCount' })

export type OrchestrationCacheVariableTriggerEventCount = z.infer<
  typeof OrchestrationCacheVariableTriggerEventCountSchema
>

export const OrchestrationCacheVariableRecentValueSchema = z
  .intersection(
    z
      .looseObject({
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the Cache Variable' }),
        disabled: z
          .boolean()
          .meta({
            description:
              'Indicates whether the Cache Variable is disabled and would therefore not be evaluated.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time the object was created.', readOnly: true })
          .exactOptional(),
        created_by: z
          .object({
            id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Reference to the user that created the object.', readOnly: true })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time the object was last updated.', readOnly: true })
          .exactOptional(),
        updated_by: z
          .object({
            id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'Reference to the user that last updated the object.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .refine((val) => ['configuration'].every((key) => key in val)),
    z.object({
      configuration: z
        .object({
          type: z
            .literal('recent_value')
            .meta({
              description:
                'Cache Variable will be set to the most recent value seen, based on the source event field and the extraction regex specified\n',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'The path to the event field where the regex will be applied to extract a value.',
              examples: ['event.summary'],
            })
            .exactOptional(),
          regex: z
            .string()
            .meta({
              description:
                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.\n',
            })
            .exactOptional(),
        })
        .exactOptional(),
      conditions: z
        .array(
          z.object({
            expression: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nNote: The `trigger_count` and `resetting_trigger_count` operators are unsupported for Cache Variables\n',
                examples: ["event.summary matches part 'my service error'"],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Each of these conditions is evaluated to check if an event matches this rule.\nThe rule is considered a match if **any** of these conditions match.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OrchestrationCacheVariableRecentValue' })

export type OrchestrationCacheVariableRecentValue = z.infer<
  typeof OrchestrationCacheVariableRecentValueSchema
>

export const OrchestrationCacheVariableExternalDataSchema = z
  .intersection(
    z.unknown(),
    z.object({
      configuration: z
        .object({
          type: z
            .literal('external_data')
            .meta({
              description:
                'The Cache Variable value will be set via a PUT API request to a dedicated endpoint that is made available after the creation of the cache variable.\n',
            })
            .exactOptional(),
          data_type: z
            .enum(['string', 'number', 'boolean'])
            .meta({
              description:
                'The type of data that will eventually be set for this cache variable via an API request.\n',
            })
            .exactOptional(),
          ttl_seconds: z
            .int()
            .meta({
              description:
                'The time to live (in seconds) for how long data sent to endpoint is persisted. After the TTL passes the data is deleted.\n',
            })
            .exactOptional(),
        })
        .exactOptional(),
      data_endpoint: z
        .url()
        .meta({
          description:
            'The endpoint that can be used to manage the data for an `external_data` type cache variable',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OrchestrationCacheVariableExternalData' })

export type OrchestrationCacheVariableExternalData = z.infer<
  typeof OrchestrationCacheVariableExternalDataSchema
>

export const OrchestrationGlobalSchema = z
  .intersection(
    z.object({
      orchestration_path: z.object({
        type: z.string().default('service').meta({ readOnly: true }).exactOptional(),
        parent: z
          .object({
            id: z
              .string()
              .meta({
                description: 'ID of the object these Orchestration Rules belongs to.',
                readOnly: true,
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'A string that determines the schema of the parent object',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the parent object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        sets: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .default('start')
                  .meta({
                    description:
                      'The ID of this set of rules. Rules in other sets can route events into this set using the "route_to" properties.',
                  })
                  .exactOptional(),
                rules: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({ description: 'ID of the rule', readOnly: true })
                        .exactOptional(),
                      label: z
                        .string()
                        .meta({ description: "A description of this rule's purpose." })
                        .exactOptional(),
                      conditions: z
                        .array(
                          z.object({
                            expression: z
                              .string()
                              .meta({
                                description: 'A PCL condition string',
                                examples: ["event.summary matches part 'my service error'"],
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          description:
                            'Each of these conditions is evaluated to check if an event matches this rule. The rule is considered a match if **any** of these conditions match.',
                        })
                        .exactOptional(),
                      actions: z
                        .object({})
                        .meta({
                          description:
                            'When an event matches this rule, these are the actions that will be taken to change the resulting alert and incident.',
                        })
                        .exactOptional(),
                      disabled: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether the rule is disabled and would therefore not be evaluated.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'A set of rules' }),
          )
          .meta({
            description:
              'Must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph of rules.',
          })
          .exactOptional(),
        catch_all: z
          .object({
            actions: z
              .object({})
              .meta({
                description:
                  'These are the actions that will be taken to change the resulting alert and incident.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'When none of the Rules in a set match an event, we apply the catch_all actions to the event.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time the object was created.', readOnly: true })
          .exactOptional(),
        created_by: z
          .object({
            id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Reference to the user that created the object.', readOnly: true })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date/time the object was last updated.', readOnly: true })
          .exactOptional(),
        updated_by: z
          .object({
            id: z.string().meta({ readOnly: true }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'The API show URL at which the object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'Reference to the user that last updated the object.',
            readOnly: true,
          })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'Version of these Orchestration Rules', readOnly: true })
          .exactOptional(),
      }),
    }),
    z
      .object({
        orchestration_path: z
          .object({
            type: z
              .any()
              .default('global')
              .meta({ description: 'Indicates that these are a set of "global" rules.' })
              .exactOptional(),
            parent: z
              .object({
                id: z
                  .any()
                  .meta({
                    description:
                      'ID of the Global Event Orchestration these Global Rules belongs to.',
                  })
                  .exactOptional(),
                type: z.literal('event_orchestration_reference').exactOptional(),
              })
              .exactOptional(),
            sets: z
              .any()
              .meta({
                description:
                  'You must define at least a "start" set, but you can also define any number of additional sets that are routed to by other rules to form a directional graph.',
              })
              .exactOptional(),
            catch_all: z
              .object({
                actions: z
                  .intersection(
                    z.intersection(
                      z.intersection(
                        z.intersection(
                          z.intersection(
                            z.object({
                              suppress: z
                                .boolean()
                                .meta({
                                  description:
                                    'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                                })
                                .exactOptional(),
                              suspend: z
                                .int()
                                .meta({
                                  description:
                                    "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                                })
                                .exactOptional(),
                              drop_event: z
                                .boolean()
                                .meta({
                                  description:
                                    'If true, this event will be dropped. Dropped events will not trigger or resolve an alert or an incident. Dropped events will not be evaluated against router rules.',
                                })
                                .exactOptional(),
                            }),
                            z.object({
                              priority: z
                                .string()
                                .meta({
                                  description:
                                    'The ID of the priority you want to set on resulting incident. You can find the list of priority IDs for your account by calling the priorities endpoint.',
                                  examples: ['P53ZZH5'],
                                })
                                .exactOptional(),
                              escalation_policy: z
                                .string()
                                .meta({
                                  description:
                                    "The ID of the Escalation Policy you want to assign incidents to. Event rules with this action will override the Escalation Policy already set on a Service's settings, with what is configured by this action.",
                                  examples: ['PQOMK4S'],
                                })
                                .exactOptional(),
                              annotate: z
                                .string()
                                .meta({
                                  description:
                                    'Add this text as a note on the resulting incident. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the note. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                })
                                .exactOptional(),
                            }),
                          ),
                          z.unknown(),
                        ),
                        z.object({
                          automation_actions: z
                            .array(
                              z.object({
                                name: z
                                  .string()
                                  .meta({ description: 'The name of the Webhook.' })
                                  .exactOptional(),
                                url: z
                                  .string()
                                  .meta({
                                    description:
                                      "The API endpoint where PagerDuty's servers will send the webhook request.",
                                  })
                                  .exactOptional(),
                                auto_send: z
                                  .boolean()
                                  .default(false)
                                  .meta({
                                    description:
                                      "When true, PagerDuty's servers will automatically send this webhook request as soon as the resulting incident or alert is created. When false, your incident responder will be able to manually trigger the Webhook via the PagerDuty website & mobile app.",
                                  })
                                  .exactOptional(),
                                headers: z
                                  .array(
                                    z.object({
                                      key: z.string().exactOptional(),
                                      value: z
                                        .string()
                                        .meta({
                                          description:
                                            'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the header value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .meta({
                                    description:
                                      "Specify custom key/value pairs that'll be sent with the webhook request as request headers.",
                                  })
                                  .exactOptional(),
                                trigger_types: z
                                  .array(
                                    z.enum([
                                      'alert_triggered',
                                      'alert_suppressed',
                                      'alert_suspended',
                                    ]),
                                  )
                                  .length(1)
                                  .refine((val) => new Set(val).size === val.length)
                                  .meta({
                                    description:
                                      'The Webhook will be associated (or automatically triggered, if `auto_send` is `true`) with the incident, whenever an alert reaches the specified state\n\nNote: `auto_send` must be `true` for trigger types of `alert_suppressed` and `alert_suspended`\n',
                                  })
                                  .exactOptional(),
                                parameters: z
                                  .array(
                                    z.object({
                                      key: z.string().exactOptional(),
                                      value: z
                                        .string()
                                        .meta({
                                          description:
                                            'AIOps users can additionally use the {{event}} variable to include elements of the event payload in the parameter value.',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .meta({
                                    description:
                                      "Specify custom key/value pairs that'll be included in the webhook request's JSON payload.",
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'Create a Webhoook associated with the resulting incident.',
                            })
                            .exactOptional(),
                        }),
                      ),
                      z.object({
                        incident_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The ID of the Incident Type to set on the incident created from the event. You can find the list of IDs by calling the List Incident Types endpoint. Omit it or set it to `null` to leave the Incident Type unset (the key is omitted from responses when unset). If multiple rules set an Incident Type, the last matching rule wins. This action is only available to accounts with access to Incident Types in Event Orchestration.',
                            examples: ['PT10C33'],
                          })
                          .exactOptional(),
                      }),
                    ),
                    z.object({
                      incident_custom_field_updates: z
                        .array(
                          z.object({
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier for the custom field resource. You can find the list of IDs by calling the List Custom Fields endpoint.',
                                examples: ['PEXCK89'],
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({
                                description:
                                  'A value that will be used to populate the specified Incident Custom Field. AIOps users can additionally use the {{event}} variable to include elements of the event payload in the custom field value. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
                                examples: ['High CPU on server'],
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Configure custom field updates for the incident.' })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'When none of the rules match an event, the event will be routed according to the catch_all settings.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
        examples: [{ $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse/value' }],
      }),
  )
  .meta({ ref: 'OrchestrationGlobal' })

export type OrchestrationGlobal = z.infer<typeof OrchestrationGlobalSchema>

export const OrchestrationRouterSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        orchestration_path: z
          .object({
            type: z
              .any()
              .default('router')
              .meta({ description: 'Indicates that these are a "router" type set of rules.' })
              .exactOptional(),
            parent: z
              .object({
                id: z
                  .any()
                  .meta({
                    description: 'ID of the Global Event Orchestration this Router belongs to.',
                  })
                  .exactOptional(),
                type: z.literal('event_orchestration_reference').exactOptional(),
              })
              .exactOptional(),
            sets: z
              .any()
              .meta({
                description:
                  'The Router contains a single set of rules (the "start" set). The Router evaluates Events against these Rules, one at a time, and routes each Event to a specific Service based on the first rule that matches.',
              })
              .exactOptional(),
            catch_all: z
              .object({
                actions: z
                  .object({
                    route_to: z
                      .string()
                      .default('unrouted')
                      .meta({
                        description:
                          "With a value of 'unrouted', all events are sent to the Unrouted Orchestration.",
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'When none of the rules match an event, the event will be routed according to the catch_all settings.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'OrchestrationRouter' })

export type OrchestrationRouter = z.infer<typeof OrchestrationRouterSchema>

export const OrchestrationUnroutedSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        orchestration_path: z
          .object({
            type: z
              .any()
              .default('unrouted')
              .meta({ description: 'Indicates that these are a "unrouted" type set of rules.' })
              .exactOptional(),
            parent: z
              .object({
                id: z
                  .any()
                  .meta({
                    description:
                      'ID of the Global Event Orchestration this Unrouted Orchestration belongs to.',
                  })
                  .exactOptional(),
                type: z.literal('event_orchestration_reference').exactOptional(),
              })
              .exactOptional(),
            sets: z
              .any()
              .meta({
                description:
                  'An Unrouted Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
              })
              .exactOptional(),
            catch_all: z
              .object({
                actions: z
                  .object({
                    severity: z
                      .enum(['info', 'error', 'warning', 'critical'])
                      .meta({ description: 'Set the severity of the resulting alert.' })
                      .exactOptional(),
                    event_action: z
                      .enum(['trigger', 'resolve'])
                      .meta({
                        description:
                          'Set whether the resulting alert status is trigger or resolve.',
                      })
                      .exactOptional(),
                    variables: z
                      .array(
                        z.object({
                          name: z
                            .string()
                            .meta({
                              description: 'The name of the variable',
                              examples: ['server_name'],
                            })
                            .exactOptional(),
                          path: z
                            .string()
                            .meta({
                              description: 'Path to a field in an event, in dot-notation.',
                              examples: ['event.summary'],
                            })
                            .exactOptional(),
                          type: z
                            .literal('regex')
                            .meta({
                              description:
                                'The type of operation to populate the variable. Currently only Regex-based variable extraction is supported.',
                            })
                            .exactOptional(),
                          value: z
                            .string()
                            .meta({
                              description:
                                'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                              examples: ['High CPU on (.*) server'],
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Populate variables from event payloads and use those variables in other event actions.',
                      })
                      .exactOptional(),
                    extractions: z
                      .array(
                        z.union([
                          z
                            .object({
                              target: z
                                .string()
                                .meta({
                                  description:
                                    'The PD-CEF field that will be set with the value from the template.',
                                  examples: ['event.summary'],
                                })
                                .exactOptional(),
                              template: z
                                .string()
                                .meta({
                                  description:
                                    'A value that will be used to populate the target PD-CEF field. You can include variables extracted from the payload by using string interpolation.',
                                  examples: ['High CPU on {{hostname}} server'],
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Use a template string & variables' }),
                          z
                            .object({
                              target: z
                                .string()
                                .meta({
                                  description:
                                    'The PD-CEF field that will be set with the value from the regex.',
                                  examples: ['event.custom_details.server'],
                                })
                                .exactOptional(),
                              regex: z
                                .string()
                                .meta({
                                  description:
                                    'A RE2 regular expression. If it contains one or more capture groups, their values will be extracted and appended together. If it contains no capture groups, the whole match is used.',
                                  examples: ['High CPU on (.*) server'],
                                })
                                .exactOptional(),
                              source: z
                                .string()
                                .meta({
                                  description:
                                    'The path to the event field where the regex will be applied to extract a value.',
                                  examples: ['event.summary'],
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Use a regex to extract a value' }),
                        ]),
                      )
                      .meta({
                        description:
                          'Dynamically extract values to set and modify new and existing PD-CEF fields.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'OrchestrationUnrouted' })

export type OrchestrationUnrouted = z.infer<typeof OrchestrationUnroutedSchema>

export const ServiceOrchestrationSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        orchestration_path: z
          .intersection(
            z.object({
              migrated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    "The date/time the service's Event Rules were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  readOnly: true,
                })
                .exactOptional(),
              migrated_by: z
                .object({
                  id: z.string().meta({ readOnly: true }).exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  self: z
                    .url()
                    .meta({
                      description: 'The API show URL at which the object is accessible',
                      readOnly: true,
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Reference to the user that converted the service's Event Rules to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  readOnly: true,
                })
                .exactOptional(),
              migrated_from: z
                .object({
                  id: z.string().meta({ readOnly: true }).exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  self: z
                    .url()
                    .meta({
                      description: 'The API show URL at which the object is accessible',
                      readOnly: true,
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Reference to the Service Event Rules that were converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.',
                  readOnly: true,
                })
                .exactOptional(),
              migrated_status: z
                .literal('completed')
                .meta({
                  description:
                    "The status indicating whether the service's Event Rules were successfully converted to this Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                  readOnly: true,
                })
                .exactOptional(),
              migrated_via: z
                .enum(['API', 'UI'])
                .meta({
                  description:
                    'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                  readOnly: true,
                })
                .exactOptional(),
            }),
            z.object({
              type: z
                .any()
                .default('service')
                .meta({
                  description: 'Indicates that these are sets of rules belonging to a service.',
                })
                .exactOptional(),
              parent: z
                .object({
                  id: z
                    .any()
                    .meta({ description: 'The ID of the Service this Orchestration belongs to.' })
                    .exactOptional(),
                  type: z.literal('service_reference').exactOptional(),
                })
                .exactOptional(),
              sets: z
                .any()
                .meta({
                  description:
                    'A Service Orchestration must contain at least a "start" set, but can contain any number of additional sets that are routed to by other rules to form a directional graph.',
                })
                .exactOptional(),
              catch_all: z
                .object({
                  actions: z
                    .intersection(
                      z.intersection(
                        z.intersection(
                          z.intersection(
                            z.intersection(
                              z.intersection(
                                z.object({
                                  suppress: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'If true, the resulting alert is suppressed. Suppressed alerts will not trigger an incident.',
                                    })
                                    .exactOptional(),
                                  suspend: z
                                    .int()
                                    .meta({
                                      description:
                                        "The number of seconds to suspend the resulting alert before triggering. This effectively pauses incident notifications. If a resolve event arrives before the alert triggers then PagerDuty won't create an incident for this the resulting alert.",
                                    })
                                    .exactOptional(),
                                }),
                                z.unknown(),
                              ),
                              z.unknown(),
                            ),
                            z.object({
                              pagerduty_automation_actions: z
                                .array(
                                  z.object({
                                    action_id: z
                                      .string()
                                      .meta({ description: 'Automation Action ID' })
                                      .exactOptional(),
                                    trigger_types: z
                                      .array(
                                        z.enum([
                                          'alert_triggered',
                                          'alert_suppressed',
                                          'alert_suspended',
                                        ]),
                                      )
                                      .length(1)
                                      .refine((val) => new Set(val).size === val.length)
                                      .meta({
                                        description:
                                          'The Automation Action will be triggered whenever an alert reaches the specified state',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({
                                  description:
                                    'Configure an Automation Action to be run for certain alert states.',
                                })
                                .exactOptional(),
                            }),
                          ),
                          z.unknown(),
                        ),
                        z.unknown(),
                      ),
                      z.unknown(),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .meta({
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
  )
  .meta({ ref: 'ServiceOrchestration' })

export type ServiceOrchestration = z.infer<typeof ServiceOrchestrationSchema>

export const OrchestrationWarningIneligibleSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'A description of the warning and any potential side effects.' })
      .exactOptional(),
    rule_id: z
      .string()
      .meta({ description: 'The ID of the rule using the feature.' })
      .exactOptional(),
    feature: z
      .string()
      .meta({
        description:
          'The feature that the current account plan does not have access to.\n\nExample values include:\n* `threshold_condition`\n* `nested_rules`\n* `suspend`\n* `automation_actions`\n* `cache_variable:automation_actions`\n* `cache_variable:annotate`\n* `variables`\n* `interpolation:annotate`\n* `interpolation:extractions`\n* `interpolation:incident_custom_field_updates`\n* `suppress`\n* `incident_custom_field_updates`\n* `dynamic_route_to`\n* `escalation_policy`\n* `aiops_routing_mismatch`\n',
      })
      .exactOptional(),
    feature_type: z
      .string()
      .meta({
        description:
          "Specifies whether the feature is a part of the rule's conditions, or its actions.\n\nExample values include:\n* `conditions`\n* `actions`\n* `nested_rules`\n* `global_orchestrations`\n* `aiops_routing`\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the\nPagerDuty product UI. The API field names and values (e.g. `aiops_routing_mismatch`,\n`aiops_routing`) are unchanged.\n",
      })
      .exactOptional(),
    warning_type: z
      .enum(['forbidden_feature', 'invalid_routing'])
      .meta({ description: 'The type of warning that is being returned for the rule.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This rule is using a feature that is currently unavailable on the current account plan.',
  })
  .meta({ ref: 'OrchestrationWarningIneligible' })

export type OrchestrationWarningIneligible = z.infer<typeof OrchestrationWarningIneligibleSchema>

export const OrchestrationWarningInvalidDataSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'A description of the warning and any potential side effects.' })
      .exactOptional(),
    rule_id: z
      .string()
      .meta({ description: 'The ID of the rule using the feature.' })
      .exactOptional(),
    feature: z
      .string()
      .meta({
        description:
          'The feature that includes invalid data.\n\nExample values include:\n  * `incident_type`\n  * `incident_custom_field_updates`\n  * `escalation_policy`\n  * `cache_variable:annotate`\n  * `cache_variable:conditions`\n  * `cache_variable:automation_actions`\n',
      })
      .exactOptional(),
    feature_type: z
      .string()
      .meta({
        description:
          'Specifies the feature type of the impacted item.\n\nExample values include:\n  * `actions`\n  * `conditions`\n',
      })
      .exactOptional(),
    warning_type: z
      .literal('invalid_data')
      .meta({ description: 'The type of warning that is being returned for the rule.' })
      .exactOptional(),
  })
  .meta({ description: 'This rule includes invalid data for a feature item.' })
  .meta({ ref: 'OrchestrationWarningInvalidData' })

export type OrchestrationWarningInvalidData = z.infer<typeof OrchestrationWarningInvalidDataSchema>

export const EditableTemplateSchema = z
  .object({
    template_type: z
      .literal('status_update')
      .meta({
        description:
          'The type of template (`status_update` is the only supported template at this time)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the template' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the template' })
      .exactOptional(),
    templated_fields: z
      .object({
        email_subject: z
          .string()
          .nullable()
          .meta({ description: 'The subject of the e-mail' })
          .exactOptional(),
        email_body: z
          .string()
          .nullable()
          .meta({ description: 'The HTML body of the e-mail message' })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({
            description: 'The short-message of the template (SMS, Push notification, Slack,\netc)',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EditableTemplate' })

export type EditableTemplate = z.infer<typeof EditableTemplateSchema>

export const TemplateSchema = z
  .intersection(
    EditableTemplateSchema,
    z.object({
      id: z.string().meta({ readOnly: true }).exactOptional(),
      summary: z
        .string()
        .nullable()
        .meta({
          description:
            'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `name`, though it is not intended to be an identifier.',
          readOnly: true,
        })
        .exactOptional(),
      self: z
        .url()
        .nullable()
        .meta({ description: 'the API show URL at which the object is accessible', readOnly: true })
        .exactOptional(),
      html_url: z
        .url()
        .nullable()
        .meta({
          description: 'a URL at which the entity is uniquely displayed in the Web app',
          readOnly: true,
        })
        .exactOptional(),
      type: z.literal('template').exactOptional(),
      created_by: z
        .xor([
          UserReferenceSchema,
          z.intersection(
            ReferenceSchema,
            z.object({ type: z.literal('account_reference').exactOptional() }),
          ),
        ])
        .meta({ description: 'User/Account object reference of the creator' })
        .exactOptional(),
      updated_by: z
        .xor([UserReferenceSchema, z.unknown()])
        .meta({ description: 'User/Account object reference of the updator' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const RenderedTemplateSchema = z
  .object({
    templated_fields: z
      .object({
        email_subject: z
          .string()
          .meta({ description: 'The rendered e-mail subject' })
          .exactOptional(),
        email_body: z.string().meta({ description: 'The rendered e-mail body' }).exactOptional(),
        message: z
          .string()
          .meta({ description: 'The rendered short message (SMS, Push, Slack, etc)' })
          .exactOptional(),
      })
      .exactOptional(),
    warnings: z
      .object({
        email_subject: z
          .array(z.string())
          .meta({ description: 'List of warnings for email_subject' })
          .exactOptional(),
        email_body: z
          .array(z.string())
          .meta({ description: 'List of warnings for email_body' })
          .exactOptional(),
        message: z
          .array(z.string())
          .meta({ description: 'List of warnings for message field' })
          .exactOptional(),
      })
      .meta({
        description:
          'List of render warnings messages for each rendered field.\n(Ex:  ["{{incident.invalid_field}} does not exist."])',
      })
      .exactOptional(),
    errors: z.array(z.string()).meta({ description: 'List of errors' }).exactOptional(),
  })
  .meta({ ref: 'RenderedTemplate' })

export type RenderedTemplate = z.infer<typeof RenderedTemplateSchema>

export const StatusUpdateTemplateInputSchema = z
  .object({
    incident_id: z
      .string()
      .meta({ description: 'The incident id to render the template for' })
      .exactOptional(),
    status_update: z
      .object({
        message: z
          .string()
          .meta({
            description: 'An optional status update message that will be sent to the template',
          })
          .exactOptional(),
      })
      .exactOptional(),
    external: z
      .any()
      .meta({
        description: 'An optional object collection that can be referenced in the template.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StatusUpdateTemplateInput' })

export type StatusUpdateTemplateInput = z.infer<typeof StatusUpdateTemplateInputSchema>

export const CustomFieldsFieldSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was created at.', readOnly: true })
      .exactOptional(),
    data_type: z.unknown().exactOptional(),
    default_value: z.unknown().exactOptional(),
    description: z.unknown().exactOptional(),
    display_name: z.unknown().exactOptional(),
    field_type: z.unknown().exactOptional(),
    id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }).exactOptional(),
    name: z.unknown().exactOptional(),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      })
      .exactOptional(),
    type: z.literal('field').meta({ readOnly: true }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'CustomFieldsField' })

export type CustomFieldsField = z.infer<typeof CustomFieldsFieldSchema>

export const CustomFieldsEditableFieldSchema = z
  .object({
    display_name: z.unknown().exactOptional(),
    description: z.unknown().exactOptional(),
    default_value: z.unknown().exactOptional(),
    enabled: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'Whether the field is enabled.' })
      .exactOptional(),
  })
  .meta({ ref: 'CustomFieldsEditableField' })

export type CustomFieldsEditableField = z.infer<typeof CustomFieldsEditableFieldSchema>

export const CustomFieldsFieldOptionSchema = z
  .intersection(
    CustomFieldsEditableFieldOptionSchema,
    z
      .looseObject({})
      .refine((val) => ['id', 'data', 'created_at', 'updated_at'].every((key) => key in val)),
  )
  .meta({ ref: 'CustomFieldsFieldOption' })

export type CustomFieldsFieldOption = z.infer<typeof CustomFieldsFieldOptionSchema>

export const CustomFieldsFieldWithOptionsSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was created at.', readOnly: true })
      .exactOptional(),
    data_type: z.unknown().exactOptional(),
    default_value: z.unknown().exactOptional(),
    description: z.unknown().exactOptional(),
    display_name: z.unknown().exactOptional(),
    field_options: z
      .array(CustomFieldsFieldOptionSchema)
      .nullable()
      .meta({ description: 'The fixed list of value options that may be stored in this field.' })
      .exactOptional(),
    field_type: z.unknown().exactOptional(),
    id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }).exactOptional(),
    name: z.unknown().exactOptional(),
    self: z
      .url()
      .nullable()
      .meta({ description: 'The API show URL at which the object is accessible', readOnly: true })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({
        description:
          'A short-form, server-generated string that provides succinct, important information about an object suitable for primary labeling of an entity in a client. In many cases, this will be identical to `display_name`.',
        readOnly: true,
      })
      .exactOptional(),
    type: z.literal('field').meta({ readOnly: true }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time the object was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'CustomFieldsFieldWithOptions' })

export type CustomFieldsFieldWithOptions = z.infer<typeof CustomFieldsFieldWithOptionsSchema>

export const CustomFieldsFieldValueSchema = z
  .object({
    id: z.string().meta({ description: 'Id of the field.' }),
    name: z
      .string()
      .max(50)
      .meta({
        description:
          'The name of the field. May include ASCII characters, specifically lowercase letters, digits, and underescores. The `name` for a Field must be unique and cannot be changed once created.',
      }),
    type: z.literal('field_value').meta({ description: 'Determines the type of the reference.' }),
    display_name: z
      .string()
      .max(50)
      .meta({
        description: 'The human-readable name of the field. This must be unique across an account.',
      }),
    field_type: z
      .enum(['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'])
      .meta({
        description:
          'The type of data this field contains. In combination with the `data_type` field.',
      }),
    data_type: z
      .enum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'])
      .meta({ description: 'The kind of data the custom field is allowed to contain.' }),
    description: z
      .string()
      .max(1000)
      .nullable()
      .meta({ description: 'A description of the data this field contains.' }),
    value: z.xor([
      z.object({ value: z.boolean().nullable().exactOptional() }),
      z.object({ value: z.number().nullable().exactOptional() }),
      z.object({ value: z.int().nullable().exactOptional() }),
      z.object({
        value: z
          .xor([
            z.string().max(200).nullable(),
            z
              .array(z.string().max(200))
              .max(10)
              .refine((val) => new Set(val).size === val.length)
              .nullable(),
          ])
          .exactOptional(),
      }),
      z.object({ value: z.iso.datetime({ offset: true }).nullable().exactOptional() }),
      z.object({ value: z.url().max(200).nullable().exactOptional() }),
    ]),
  })
  .meta({ ref: 'CustomFieldsFieldValue' })

export type CustomFieldsFieldValue = z.infer<typeof CustomFieldsFieldValueSchema>

export const CustomFieldsEditableFieldValueSchema = z
  .xor([
    z.object({
      name: z.unknown().exactOptional(),
      value: z
        .xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()])
        .exactOptional(),
    }),
    z.object({
      id: z.string().meta({ description: 'The ID of the Field.' }).exactOptional(),
      value: z
        .xor([z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown(), z.unknown()])
        .exactOptional(),
    }),
  ])
  .meta({ ref: 'CustomFieldsEditableFieldValue' })

export type CustomFieldsEditableFieldValue = z.infer<typeof CustomFieldsEditableFieldValueSchema>

export const FeatureEnablementSchema = z
  .object({
    feature: z
      .string()
      .meta({
        description:
          'The name of the product addon whose set of features will be enabled or disabled. For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
        examples: ['aiops'],
        readOnly: true,
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'A boolean value indicating whether the specified product addon is enabled or disabled.',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the feature enablement was last updated.', readOnly: true })
      .exactOptional(),
    warnings: z
      .array(
        z.object({
          message: z.string().meta({ description: 'The warning message.' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'An array of warnings related to this feature enablement. Only present if warning conditions are met.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureEnablement' })

export type FeatureEnablement = z.infer<typeof FeatureEnablementSchema>

export const StandardAppliedSchema = z
  .object({
    resource_id: z.string().exactOptional(),
    resource_type: z.literal('technical_service').exactOptional(),
    score: z
      .object({ passing: z.int().exactOptional(), total: z.int().exactOptional() })
      .exactOptional(),
    standards: z
      .array(
        z.object({
          active: z.boolean().exactOptional(),
          description: z.string().exactOptional(),
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          type: z.string().exactOptional(),
          pass: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StandardApplied' })

export type StandardApplied = z.infer<typeof StandardAppliedSchema>

export const StatusPageSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An unique identifier within Status Page scope that defines a Status Page entry.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(125)
      .meta({
        description:
          'The name of a Status Page to be presented as a brand title (for example, the rendered Status Page HTML header).',
      })
      .exactOptional(),
    published_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date time moment when a Status Page was published to be publicly available.',
        readOnly: true,
      })
      .exactOptional(),
    status_page_type: z
      .enum(['public', 'private', 'audience_specific'])
      .meta({
        description:
          'The type of Status Pages to retrieve - public is accessible to everyone on the internet or private requiring some sort of authentication/authorization layer.',
      })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description:
          "The URL from which the Status Page can be accessed on the internet (either customer's domain or default *.trust.pagerduty.com).",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by _reference if the object is a reference.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Status Page with all the configuration needed to present the system status in a public or private manner.',
  })
  .meta({ ref: 'StatusPage' })

export type StatusPage = z.infer<typeof StatusPageSchema>

export const StatusPageImpactSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'An unique identifier within Status Page scope that defines a Impact entry.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Impact.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description is a human-readable text that describes the Impact level.',
      })
      .exactOptional(),
    post_type: z
      .enum(['incident', 'maintenance'])
      .meta({ description: 'The type of the Post.' })
      .exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Impact.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A StatusPageImpact resource represents a level of impact for a given Status Page Post.',
  })
  .meta({ ref: 'StatusPageImpact' })

export type StatusPageImpact = z.infer<typeof StatusPageImpactSchema>

export const StatusPagePostUpdateSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the Post Update.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      })
      .exactOptional(),
    post: z
      .object({
        id: z.string().meta({ description: 'Status page post unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page Post' })
      .exactOptional(),
    message: z.string().meta({ description: 'The message of the Post Update.' }).exactOptional(),
    reviewed_status: z
      .enum(['approved', 'not_reviewed'])
      .meta({ description: 'The status of the Post Updates to retrieve.' })
      .exactOptional(),
    status: z
      .object({
        id: z.string().meta({ description: 'Status page Status unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page Status' })
      .exactOptional(),
    severity: z
      .object({
        id: z.string().meta({ description: 'Status page Severity unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page Severity' })
      .exactOptional(),
    impacted_services: z
      .array(
        z
          .object({
            service: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'An unique identifier within Status Page scope that defines a Service entry.',
                    readOnly: true,
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'The type of the object returned by the API - in this case, a Status Page Service.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Status Page Service' })
              .exactOptional(),
            impact: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                    readOnly: true,
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'The type of the object returned by the API - in this case, a Status Page Impact.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Status Page Impact' })
              .exactOptional(),
          })
          .meta({ description: 'Status Page Post Update Impact' }),
      )
      .min(0)
      .meta({
        description:
          'Impacted services represent the status page services affected by a post update, and its impact.',
      })
      .exactOptional(),
    update_frequency_ms: z
      .int()
      .nullable()
      .meta({ description: 'The frequency of the next Post Update in milliseconds.' })
      .exactOptional(),
    notify_subscribers: z
      .boolean()
      .meta({ description: 'Determines if the subscribers should be notified of the Post Update.' })
      .exactOptional(),
    reported_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the Post Update was reported.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An update for a Post.' })
  .meta({ ref: 'StatusPagePostUpdate' })

export type StatusPagePostUpdate = z.infer<typeof StatusPagePostUpdateSchema>

export const StatusPagePostSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An unique identifier within Status Page scope that defines a single Post resource.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Post.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .default('status_page_post')
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post.',
        readOnly: true,
      })
      .exactOptional(),
    post_type: z
      .enum(['incident', 'maintenance'])
      .meta({ description: 'The type of the Post.' })
      .exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    linked_resource: z
      .object({
        id: z.string().meta({ description: 'Linked resource unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Linked resource' })
      .exactOptional(),
    postmortem: z
      .object({
        id: z.string().meta({ description: 'Postmortem unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Postmortem' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title given to a Post.' }).exactOptional(),
    starts_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      })
      .exactOptional(),
    ends_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      })
      .exactOptional(),
    updates: z
      .array(
        z
          .union([StatusPagePostUpdateSchema])
          .meta({
            description:
              'Post Update associated to a given Post as a referenced or included resource',
          }),
      )
      .min(1)
      .max(50)
      .meta({ description: 'List of status_page_post_update references associated to a Post.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Post represents a communication resource presented in the Status Page about certain aspects of one or more services associated.',
  })
  .meta({ ref: 'StatusPagePost' })

export type StatusPagePost = z.infer<typeof StatusPagePostSchema>

export const StatusPagePostPostRequestSchema = z
  .object({
    type: z
      .literal('status_page_post')
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post.',
      }),
    title: z.string().min(1).max(128).meta({ description: 'The title given to a Post.' }),
    post_type: z.enum(['incident', 'maintenance']).meta({ description: 'The type of the Post.' }),
    starts_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
    ends_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
    updates: z
      .array(
        z
          .object({
            self: z
              .string()
              .meta({
                description: 'The path to which the Post Update resource is accessible.',
                readOnly: true,
              })
              .exactOptional(),
            message: z.string().max(7500).meta({ description: 'The message of the Post Update.' }),
            status: z
              .object({
                id: z.string().meta({ description: 'Status page Status unique identifier' }),
                type: z
                  .string()
                  .meta({ description: 'A string that determines the schema of the object.' }),
              })
              .meta({ description: 'Status Page Status' }),
            severity: z
              .object({
                id: z.string().meta({ description: 'Status page Severity unique identifier' }),
                type: z
                  .string()
                  .meta({ description: 'A string that determines the schema of the object.' }),
              })
              .meta({ description: 'Status Page Severity' }),
            impacted_services: z
              .array(z.unknown())
              .min(0)
              .meta({
                description:
                  'Impacted services represent the status page services affected by a post update, and its impact.',
              }),
            update_frequency_ms: z
              .int()
              .nullable()
              .meta({ description: 'The frequency of the next Post Update in milliseconds.' }),
            notify_subscribers: z
              .boolean()
              .meta({
                description: 'Determines if the subscribers should be notified of the Post Update.',
              }),
            reported_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'The date and time the Post Update was reported.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'The type of the object returned by the API - in this case, a Status Page Post Update.',
              }),
          })
          .meta({
            description:
              'Attributes for a Post Update created together with its Post. The Post is implied by the enclosing request, so no `post` reference is sent.',
          }),
      )
      .min(1)
      .max(50)
      .meta({ description: 'Post Updates to be associated with a Post' }),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page' }),
  })
  .meta({ description: 'Request schema for creating/updating a given Status Page Post resource.' })
  .meta({ ref: 'StatusPagePostPostRequest' })

export type StatusPagePostPostRequest = z.infer<typeof StatusPagePostPostRequestSchema>

export const StatusPagePostPutRequestSchema = z
  .object({
    type: z
      .literal('status_page_post')
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post.',
      }),
    title: z.string().min(1).max(128).meta({ description: 'The title given to a Post.' }),
    post_type: z.enum(['incident', 'maintenance']).meta({ description: 'The type of the Post.' }),
    starts_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent becomes effective - only for maintenance post type.',
      }),
    ends_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the Post intent is concluded - only for maintenance post type.',
      }),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page' }),
  })
  .meta({ description: 'Request schema for creating a given Status Page Post resource.' })
  .meta({ ref: 'StatusPagePostPutRequest' })

export type StatusPagePostPutRequest = z.infer<typeof StatusPagePostPutRequestSchema>

export const StatusPagePostUpdateRequestSchema = z
  .object({
    self: z
      .string()
      .meta({
        description: 'The path to which the Post Update resource is accessible.',
        readOnly: true,
      })
      .exactOptional(),
    post: z
      .object({
        id: z.string().meta({ description: 'Status page post unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page Post' }),
    message: z.string().max(7500).meta({ description: 'The message of the Post Update.' }),
    status: z
      .object({
        id: z.string().meta({ description: 'Status page Status unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page Status' }),
    severity: z
      .object({
        id: z.string().meta({ description: 'Status page Severity unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page Severity' }),
    impacted_services: z
      .array(
        z
          .object({
            service: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'An unique identifier within Status Page scope that defines a Service entry.',
                  }),
                type: z
                  .string()
                  .meta({
                    description: 'The type of the object - in this case, a Status Page Service.',
                  }),
              })
              .meta({ description: 'Status Page Service' }),
            impact: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'An unique identifier within Status Page scope that defines a Status Page Impact entry.',
                  }),
                type: z
                  .string()
                  .meta({
                    description: 'The type of the object - in this case, a Status Page Impact.',
                  }),
              })
              .meta({ description: 'Status Page Impact' }),
          })
          .meta({
            description:
              'A Status Page Service and the Impact it has in a Post Update, as sent in a request.',
          }),
      )
      .min(0)
      .meta({
        description:
          'Impacted services represent the status page services affected by a post update, and its impact.',
      }),
    update_frequency_ms: z
      .int()
      .nullable()
      .meta({ description: 'The frequency of the next Post Update in milliseconds.' }),
    notify_subscribers: z
      .boolean()
      .meta({
        description: 'Determines if the subscribers should be notified of the Post Update.',
      }),
    reported_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the Post Update was reported.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Update.',
      }),
  })
  .meta({ description: 'Attributes for Post Update creation/update' })
  .meta({ ref: 'StatusPagePostUpdateRequest' })

export type StatusPagePostUpdateRequest = z.infer<typeof StatusPagePostUpdateRequestSchema>

export const StatusPagePostmortemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An unique identifier within Status Page scope that defines a single Postmortem resource.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Postmortem.', readOnly: true })
      .exactOptional(),
    post: z
      .object({
        id: z.string().meta({ description: 'The id of the status page post.' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page Post' })
      .exactOptional(),
    message: z
      .string()
      .max(10000)
      .meta({ description: 'The message of the Postmortem (supports Rich-Text).' })
      .exactOptional(),
    notify_subscribers: z
      .boolean()
      .meta({
        description:
          'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
      })
      .exactOptional(),
    reported_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the Postmortem was reported.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Postmortem represents a communication resource presented in the Status Page about follow-up made to a certain Post.',
  })
  .meta({ ref: 'StatusPagePostmortem' })

export type StatusPagePostmortem = z.infer<typeof StatusPagePostmortemSchema>

export const StatusPagePostmortemRequestSchema = z
  .object({
    type: z
      .literal('status_page_post_postmortem')
      .default('status_page_post_postmortem')
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Post Postmortem.',
        readOnly: true,
      }),
    post: z
      .object({
        id: z.string().meta({ description: 'Status page post unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' }),
      })
      .meta({ description: 'Status Page Post' }),
    message: z
      .string()
      .max(10000)
      .meta({ description: 'The message of the Postmortem (supports Rich-Text).' }),
    notify_subscribers: z
      .boolean()
      .meta({
        description:
          'Whether or not subscribers of the Status Page should be notified about the Postmortem.',
      }),
  })
  .meta({ description: 'Request to create/update a given Postmortem resource.' })
  .meta({ ref: 'StatusPagePostmortemRequest' })

export type StatusPagePostmortemRequest = z.infer<typeof StatusPagePostmortemRequestSchema>

export const StatusPageServiceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'An unique identifier within Status Page scope that defines a Service entry.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Service.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the Service.' }).exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    business_service: z
      .object({
        id: z.string().meta({ description: 'Business Service unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Business Service' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'A string that determines the schema of the object.' })
      .exactOptional(),
  })
  .meta({
    description: 'A Service represents a PagerDuty service that is linked to a Status Page.',
  })
  .meta({ ref: 'StatusPageService' })

export type StatusPageService = z.infer<typeof StatusPageServiceSchema>

export const StatusPageSeveritySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'An unique identifier within Status Page scope that defines a Severity entry.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Severity.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description is a human-readable text that describes the Severity level.',
      })
      .exactOptional(),
    post_type: z
      .enum(['incident', 'maintenance'])
      .meta({ description: 'The type of the Post.' })
      .exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Severity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Severity represents a level of impact for a given Status Page post.' })
  .meta({ ref: 'StatusPageSeverity' })

export type StatusPageSeverity = z.infer<typeof StatusPageSeveritySchema>

export const StatusPageSubscriptionSchema = z
  .object({
    channel: z
      .enum(['webhook', 'email', 'slack'])
      .meta({ description: 'The channel of the subscription.' })
      .exactOptional(),
    contact: z
      .string()
      .meta({ description: "The subscriber's contact - email address, webhook URL, etc..." })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the Subscription.' }).exactOptional(),
    self: z
      .string()
      .meta({ description: 'The path in which the Subscription resource is accessible.' })
      .exactOptional(),
    status: z
      .enum(['active', 'pending', 'suspended'])
      .meta({ description: 'The status of the Subscription.' })
      .exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    subscribable_object: z
      .object({
        id: z.string().meta({ description: 'The ID of the subscribed entity.' }).exactOptional(),
        type: z
          .enum(['status_page', 'status_page_service', 'status_page_post'])
          .meta({ description: 'The type of the subscribed entity.' })
          .exactOptional(),
      })
      .meta({ description: 'The subscribed entity for a given subscription.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'A string that determines the schema of the object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A StatusPageSubscription resource represents a subscription to a specific status page entity.',
  })
  .meta({ ref: 'StatusPageSubscription' })

export type StatusPageSubscription = z.infer<typeof StatusPageSubscriptionSchema>

export const StatusPageStatusSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'An unique identifier within Status Page scope that defines a Status entry.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The API resource URL of the Status.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description is a human-readable text that describes the Status level.',
      })
      .exactOptional(),
    post_type: z
      .enum(['incident', 'maintenance'])
      .meta({ description: 'The type of the Post.' })
      .exactOptional(),
    status_page: z
      .object({
        id: z.string().meta({ description: 'Status page unique identifier' }),
        type: z
          .string()
          .meta({ description: 'A string that determines the schema of the object.' })
          .exactOptional(),
      })
      .meta({ description: 'Status Page' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the object returned by the API - in this case, a Status Page Status.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Status represents a level of undergoing work and/or assessment for a given Status Page post.',
  })
  .meta({ ref: 'StatusPageStatus' })

export type StatusPageStatus = z.infer<typeof StatusPageStatusSchema>

export const WorkflowIntegrationSchema = z
  .intersection(
    z.unknown(),
    z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the integration', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of the resource', readOnly: true })
          .exactOptional(),
        domain_name: z.string().meta({ description: 'Will be pagerduty.com' }).exactOptional(),
        package_name: z
          .string()
          .meta({ description: 'The package that the integration is part of' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the integration' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the integration' })
          .exactOptional(),
        icon_svg: z
          .string()
          .meta({ description: 'The svg string of the icon for the integration' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'A list of tags applied to the integration' })
          .exactOptional(),
        search_keywords: z
          .array(z.string())
          .meta({ description: 'A list of keywords that match this integration' })
          .exactOptional(),
        is_deprecated: z
          .boolean()
          .meta({ description: 'Whether or not the integration is deprecated' })
          .exactOptional(),
        entitled: z
          .boolean()
          .meta({ description: 'Whether or not the integration is entitled' })
          .exactOptional(),
        application: z
          .string()
          .meta({ description: 'The application that this integration is associated with' })
          .exactOptional(),
        configuration_schema: z
          .object({})
          .meta({
            description:
              'The JSON schema for the configuration of the integration. This is a dynamic field and is different for every integration',
          })
          .exactOptional(),
        secrets_schema: z
          .object({})
          .meta({
            description:
              'The JSON schema for the secrets of the integration. This is a dynamic field and is different for every integration',
          })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z
          .object({
            type: z
              .literal('user_reference')
              .meta({ description: 'Type of the referenced object', readOnly: true })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Unique identifier of the user', readOnly: true })
              .exactOptional(),
            summary: z
              .string()
              .meta({ description: "The user's name", readOnly: true })
              .exactOptional(),
            html_url: z
              .url()
              .meta({
                description: 'a URL at which the entity is uniquely displayed in the Web app',
                readOnly: true,
              })
              .exactOptional(),
            self: z
              .url()
              .meta({
                description: 'the API show URL at which the object is accessible',
                readOnly: true,
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description: 'Reference to the user who created this connection',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'An Integration that can be used in a Workflow' }),
  )
  .meta({ ref: 'WorkflowIntegration' })

export type WorkflowIntegration = z.infer<typeof WorkflowIntegrationSchema>

export const WorkflowIntegrationConnectionSchema = z
  .intersection(
    z.unknown(),
    z.object({
      id: z
        .string()
        .meta({ description: 'The ID of the connection', readOnly: true })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The type of the connection', readOnly: true })
        .exactOptional(),
      integration_id: z
        .string()
        .meta({
          description: 'The integration ID that this connection is associated with',
          readOnly: true,
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name given to the connection' }).exactOptional(),
      service_url: z
        .string()
        .meta({ description: 'The URL of the service that this connection is associated with' })
        .exactOptional(),
      external_id: z
        .string()
        .meta({
          description: 'The ID of the external system that this connection is used to connect to',
        })
        .exactOptional(),
      external_id_label: z
        .string()
        .meta({
          description:
            'The label of the external system that this connection is used to connect to',
        })
        .exactOptional(),
      scopes: z
        .array(z.string().meta({ description: 'The scopes that this connection has access to' }))
        .exactOptional(),
      is_default: z
        .boolean()
        .meta({
          description:
            'Whether or not this connection is the default connection for this integration',
        })
        .exactOptional(),
      health: z
        .object({
          is_healthy: z
            .boolean()
            .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
            .exactOptional(),
          health_message: z
            .string()
            .meta({
              description: 'A message describing the health of the connection',
              readOnly: true,
            })
            .exactOptional(),
          last_checked_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The timestamp of the last health check', readOnly: true })
            .exactOptional(),
        })
        .meta({ readOnly: true })
        .exactOptional(),
      configuration: z
        .object({})
        .meta({ description: 'The configuration for this connection' })
        .exactOptional(),
      secrets: z
        .object({})
        .meta({
          description:
            'The secrets for this connection. This will always be `null` on a response so that secrets are not leaked.',
        })
        .exactOptional(),
      teams: z
        .array(
          z.object({
            team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
            type: z.literal('team_reference').exactOptional(),
          }),
        )
        .meta({
          description: 'The teams whose managers are allowed to use or edit this connection',
        })
        .exactOptional(),
      apps: z
        .array(
          z.object({
            app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
            type: z.literal('pd_app_reference').exactOptional(),
          }),
        )
        .meta({ description: 'The app IDs for this connection' })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp of when the connection was created', readOnly: true })
        .exactOptional(),
      created_by: z
        .object({
          type: z
            .literal('user_reference')
            .meta({ description: 'Type of the referenced object', readOnly: true })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique identifier of the user', readOnly: true })
            .exactOptional(),
          summary: z
            .string()
            .meta({ description: "The user's name", readOnly: true })
            .exactOptional(),
          html_url: z
            .url()
            .meta({
              description: 'a URL at which the entity is uniquely displayed in the Web app',
              readOnly: true,
            })
            .exactOptional(),
          self: z
            .url()
            .meta({
              description: 'the API show URL at which the object is accessible',
              readOnly: true,
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Reference to the user who created this connection', readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'WorkflowIntegrationConnection' })

export type WorkflowIntegrationConnection = z.infer<typeof WorkflowIntegrationConnectionSchema>

export const V3ErrorResponseSchema = z
  .object({
    error: z.object({
      message: z.string().meta({ examples: ['Invalid request'] }),
      code: z.int().meta({ examples: [2001] }),
      errors: z
        .record(z.string(), z.array(z.string()))
        .meta({
          description:
            'Map of field path to list of validation messages for that field.\nField paths use dot notation prefixed by the resource type\n(e.g. `event.effective_since`, `rotation.events`).\n',
          examples: [
            { 'event.effective_since': ['Date cannot be more than 12 months in the future'] },
          ],
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'V3ErrorResponse' })

export type V3ErrorResponse = z.infer<typeof V3ErrorResponseSchema>

export const CreateScheduleRequestSchema = z
  .object({
    schedule: z.object({
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['Engineering On-Call'] }),
      time_zone: z
        .string()
        .meta({ description: 'IANA timezone identifier', examples: ['America/New_York'] }),
      description: z
        .string()
        .max(1024)
        .meta({ examples: ['Primary engineering on-call rotation'] })
        .exactOptional(),
      teams: z
        .array(z.object({ id: z.string(), type: z.literal('team_reference') }))
        .meta({ description: 'Teams to associate with this schedule' })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'CreateScheduleRequest' })

export type CreateScheduleRequest = z.infer<typeof CreateScheduleRequestSchema>

export const UpdateScheduleRequestSchema = z
  .object({
    schedule: z
      .object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['Updated Schedule Name'] })
          .exactOptional(),
        time_zone: z.string().meta({ examples: ['America/Los_Angeles'] }),
        description: z
          .string()
          .max(1024)
          .meta({ examples: ['Updated description'] })
          .exactOptional(),
        teams: z
          .array(z.object({ id: z.string(), type: z.literal('team_reference') }))
          .meta({ description: 'Teams to associate with this schedule' })
          .exactOptional(),
      })
      .meta({
        description:
          '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
      }),
  })
  .meta({ ref: 'UpdateScheduleRequest' })

export type UpdateScheduleRequest = z.infer<typeof UpdateScheduleRequestSchema>

export const ZonedDateTimeSchema = z
  .object({
    date_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time', examples: ['2025-03-03T09:00:00Z'] }),
    time_zone: z
      .string()
      .meta({ description: 'IANA timezone identifier', examples: ['America/New_York'] }),
  })
  .meta({
    description:
      'A time-of-day value with an explicit time zone. Used for event\n`start_time` and `end_time` to define the recurring window of coverage\n(e.g., 9 AM–5 PM every Monday in New York).\n',
  })
  .meta({ ref: 'ZonedDateTime' })

export type ZonedDateTime = z.infer<typeof ZonedDateTimeSchema>

export const ShiftMemberSchema = z
  .object({
    type: z
      .enum(['user_member', 'empty_member'])
      .meta({
        description:
          '`user_member` — a specific user is assigned.\n`empty_member` — the slot is intentionally unassigned.\n',
      }),
    user_id: z
      .string()
      .meta({
        description: 'The ID of the user. Required when type is `user_member`.',
        examples: ['PUSER123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A member (user) assigned to a shift or rotation slot' })
  .meta({ ref: 'ShiftMember' })

export type ShiftMember = z.infer<typeof ShiftMemberSchema>

export const EventAssignmentStrategySchema = z
  .object({
    type: z.enum(['rotating_member_assignment_strategy', 'every_member_assignment_strategy']),
    shifts_per_member: z
      .int()
      .min(1)
      .meta({
        description:
          'Required for `rotating_member_assignment_strategy`. Number of\nconsecutive shift occurrences each member covers before the\nnext member takes over.\n\nMust be omitted (or null) for `every_member_assignment_strategy`.\n\n**UI editor constraint:** When `recurrence` uses `FREQ=WEEKLY`,\n`shifts_per_member` must be evenly divisible by the number of days\nlisted in the RRULE `BYDAY` parameter. Events that violate this\nare fully functional via the API but cannot be loaded in the\nweb schedule editor.\n',
        examples: [1],
      })
      .exactOptional(),
    members: z.array(ShiftMemberSchema).min(1).max(60),
  })
  .meta({
    description:
      "Defines how users are assigned on-call within an event's time window.\n\n- `rotating_member_assignment_strategy`: users rotate in sequence.\n  `shifts_per_member` controls how many consecutive shift periods each\n  member covers before rotating.\n- `every_member_assignment_strategy`: all listed members are on-call\n  simultaneously for every occurrence.\n",
  })
  .meta({ ref: 'EventAssignmentStrategy' })

export type EventAssignmentStrategy = z.infer<typeof EventAssignmentStrategySchema>

export const EventSchema = z
  .object({
    id: z.string().meta({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
    type: z.literal('schedule_event'),
    name: z
      .string()
      .meta({ description: 'Display name for this event', examples: ['Weekly On-Call'] }),
    start_time: ZonedDateTimeSchema,
    end_time: ZonedDateTimeSchema,
    effective_since: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this event starts producing shifts (UTC)',
        examples: ['2025-03-03T00:00:00Z'],
      }),
    effective_until: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this event stops producing shifts (UTC). Null means indefinite.',
        examples: ['2025-09-01T00:00:00Z'],
      })
      .exactOptional(),
    recurrence: z
      .array(z.string())
      .meta({
        description:
          'RFC 5545 recurrence rules defining the repeating pattern. This must be an array containing:  <br> - Exactly one <b>RRULE</b> <br>- Zero or more <b>EXDATE</b> <br>- Zero or more <b>RDATE</b>',
        examples: [['RRULE:FREQ=WEEKLY']],
      }),
    assignment_strategy: EventAssignmentStrategySchema,
    self: z.url().exactOptional(),
    html_url: z.url().exactOptional(),
  })
  .meta({
    description:
      'An event defines when and how users are on-call within a rotation.\nIt combines a recurring time window (`start_time`, `end_time`,\n`recurrence`) with an assignment strategy and an effective date range\n(`effective_since`, `effective_until`).\n',
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const RotationSchema = z
  .object({
    id: z.string().meta({ examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'] }),
    type: z.literal('schedule_rotation'),
    events: z.array(EventSchema).meta({ description: 'Events in this rotation' }).exactOptional(),
    self: z.url().exactOptional(),
    html_url: z.url().exactOptional(),
  })
  .meta({
    description:
      "A rotation within a schedule. All scheduling logic (recurrence,\nassignment strategy, members) is defined on the rotation's events.\n",
  })
  .meta({ ref: 'Rotation' })

export type Rotation = z.infer<typeof RotationSchema>

export const ShiftSourceSchema = z
  .object({
    type: z.enum([
      'schedule_rotation',
      'custom_shift',
      'schedule_rotation_override',
      'custom_shift_override',
    ]),
    rotation_id: z
      .string()
      .meta({
        description: 'Present for schedule_rotation and schedule_rotation_override sources',
        examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
      })
      .exactOptional(),
    shift_id: z
      .string()
      .meta({ description: 'Present for custom_shift and custom_shift_override sources' })
      .exactOptional(),
    override_id: z
      .string()
      .meta({
        description: 'Present for schedule_rotation_override and custom_shift_override sources',
      })
      .exactOptional(),
  })
  .meta({ description: 'Where a computed shift assignment originated' })
  .meta({ ref: 'ShiftSource' })

export type ShiftSource = z.infer<typeof ShiftSourceSchema>

export const ComputedShiftAssignmentSchema = z
  .object({
    type: z.literal('computed_shift_assignment'),
    start_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-01-06T09:00:00Z'] }),
    end_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-01-13T09:00:00Z'] }),
    member: ShiftMemberSchema,
    source: ShiftSourceSchema,
  })
  .meta({ description: 'A single computed on-call assignment within the final schedule' })
  .meta({ ref: 'ComputedShiftAssignment' })

export type ComputedShiftAssignment = z.infer<typeof ComputedShiftAssignmentSchema>

export const FinalScheduleSchema = z
  .object({
    type: z.literal('final_schedule'),
    rendered_coverage_percentage: z
      .number()
      .meta({
        description: 'Percentage of the requested time range that has on-call coverage (0–100)',
        examples: [100],
      }),
    computed_shift_assignments: z.array(ComputedShiftAssignmentSchema),
  })
  .meta({
    description:
      'Computed on-call assignments for the requested time range.\nOnly present when `include[]=final_schedule` is specified and\n`since`/`until` are provided.\n',
  })
  .meta({ ref: 'FinalSchedule' })

export type FinalSchedule = z.infer<typeof FinalScheduleSchema>

export const ScheduleResponseSchema = z
  .object({
    schedule: z.object({
      id: z.string().meta({ examples: ['PL5FQHC'] }),
      type: z
        .literal('schedule_v3')
        .meta({
          description:
            'Always `"schedule_v3"` for schedules created with this API.\nSchedules created with the legacy `/schedules` API use `"schedule"`.\n',
        }),
      name: z.string().meta({ examples: ['Engineering On-Call'] }),
      time_zone: z.string().meta({ examples: ['America/New_York'] }),
      description: z
        .string()
        .meta({ examples: ['Primary engineering on-call rotation'] })
        .exactOptional(),
      teams: z.array(TeamReferenceSchema).exactOptional(),
      escalation_policies: z
        .array(EscalationPolicyReferenceSchema)
        .meta({ description: 'Escalation policies that reference this schedule' })
        .exactOptional(),
      users: z
        .array(UserReferenceSchema)
        .meta({
          description: 'All users referenced in this schedule (only present when include[]=users)',
        })
        .exactOptional(),
      rotations: z
        .array(RotationSchema)
        .meta({ description: 'Rotations in this schedule' })
        .exactOptional(),
      final_schedule: FinalScheduleSchema.exactOptional(),
      http_cal_url: z
        .url()
        .meta({ description: 'iCal HTTP feed URL for this schedule' })
        .exactOptional(),
      web_cal_url: z
        .url()
        .meta({ description: 'iCal webcal URL for this schedule' })
        .exactOptional(),
      self: z.url().exactOptional(),
      html_url: z.url().exactOptional(),
    }),
  })
  .meta({ ref: 'ScheduleResponse' })

export type ScheduleResponse = z.infer<typeof ScheduleResponseSchema>

export const RotationResponseSchema = z
  .object({ rotation: RotationSchema })
  .meta({ ref: 'RotationResponse' })

export type RotationResponse = z.infer<typeof RotationResponseSchema>

export const CreateEventRequestSchema = z
  .object({
    event: z.object({
      name: z.string().max(255),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
        }),
      effective_until: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this event stops producing shifts. Omit or null for indefinite.',
        })
        .exactOptional(),
      recurrence: z
        .array(z.string())
        .meta({
          description:
            'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
        }),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  })
  .meta({ ref: 'CreateEventRequest' })

export type CreateEventRequest = z.infer<typeof CreateEventRequestSchema>

export const UpdateEventRequestSchema = z
  .object({
    event: z.object({
      name: z.string().max(255),
      start_time: ZonedDateTimeSchema,
      end_time: ZonedDateTimeSchema,
      effective_since: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Can be at most 12 months in the future.\n' }),
      effective_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      recurrence: z
        .array(z.string())
        .meta({
          description:
            'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
        }),
      assignment_strategy: EventAssignmentStrategySchema,
    }),
  })
  .meta({
    description:
      "The request replaces the full event. Send every required field,\neven the fields that do not change. Get the current values with\n`GET /v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}`.\n\nWhich fields can be changed depends on the\nevent's current state:\n- Active events (already started): only `effective_until` can be changed\n- Future events: all fields can be changed\n- Past events: no fields can be changed (returns 400)\n",
  })
  .meta({ ref: 'UpdateEventRequest' })

export type UpdateEventRequest = z.infer<typeof UpdateEventRequestSchema>

export const EventResponseSchema = z.object({ event: EventSchema }).meta({ ref: 'EventResponse' })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const ShiftAssignmentSchema = z
  .object({
    id: z.string().meta({ description: 'Assignment ID' }),
    type: z.literal('shift_assignment'),
    member: ShiftMemberSchema,
  })
  .meta({ description: 'Assigns a member to a shift' })
  .meta({ ref: 'ShiftAssignment' })

export type ShiftAssignment = z.infer<typeof ShiftAssignmentSchema>

export const CustomShiftSchema = z
  .object({
    id: z.string(),
    type: z.literal('custom_shift'),
    start_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-03-15T09:00:00Z'] }),
    end_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-03-15T17:00:00Z'] }),
    assignments: z
      .array(ShiftAssignmentSchema)
      .length(1)
      .meta({ description: 'Exactly one assignment per custom shift' }),
    self: z.url().exactOptional(),
    html_url: z.url().exactOptional(),
  })
  .meta({ description: 'An ad-hoc one-off shift outside of rotation events' })
  .meta({ ref: 'CustomShift' })

export type CustomShift = z.infer<typeof CustomShiftSchema>

export const CreateCustomShiftsRequestSchema = z
  .object({
    custom_shifts: z
      .array(
        z.object({
          type: z.literal('custom_shift'),
          start_time: z.iso.datetime({ offset: true }),
          end_time: z.iso.datetime({ offset: true }),
          assignments: z
            .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
            .length(1),
        }),
      )
      .min(1),
  })
  .meta({ ref: 'CreateCustomShiftsRequest' })

export type CreateCustomShiftsRequest = z.infer<typeof CreateCustomShiftsRequestSchema>

export const UpdateCustomShiftRequestSchema = z
  .object({
    custom_shift: z
      .object({
        type: z.literal('custom_shift'),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        assignments: z
          .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
          .length(1),
      })
      .meta({
        description:
          'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
      }),
  })
  .meta({ ref: 'UpdateCustomShiftRequest' })

export type UpdateCustomShiftRequest = z.infer<typeof UpdateCustomShiftRequestSchema>

export const OverrideShiftSchema = z
  .object({
    id: z.string(),
    type: z.literal('override_shift'),
    rotation_id: z
      .string()
      .meta({
        description:
          'ID of the rotation whose shift is being overridden (mutually exclusive with custom_shift_id)',
        examples: ['ABCDEFGHIJKLMNOPQRSTUVWXY2'],
      })
      .exactOptional(),
    custom_shift_id: z
      .string()
      .meta({
        description:
          'ID of the custom shift being overridden (mutually exclusive with rotation_id)',
      })
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-03-15T09:00:00Z'] }),
    end_time: z.iso.datetime({ offset: true }).meta({ examples: ['2025-03-15T17:00:00Z'] }),
    overridden_member: ShiftMemberSchema,
    overriding_member: ShiftMemberSchema,
    self: z.url().exactOptional(),
    html_url: z.url().exactOptional(),
  })
  .meta({
    description:
      'Temporarily replaces a scheduled on-call member for a specific\ntime period. References either a `rotation_id` or a `custom_shift_id`\nto identify the source shift being overridden (not both).\n',
  })
  .meta({ ref: 'OverrideShift' })

export type OverrideShift = z.infer<typeof OverrideShiftSchema>

export const CreateOverridesRequestSchema = z
  .object({
    overrides: z
      .array(
        z.object({
          type: z.literal('override_shift').meta({ description: 'Optional.' }).exactOptional(),
          rotation_id: z
            .string()
            .meta({ description: 'Mutually exclusive with custom_shift_id' })
            .exactOptional(),
          custom_shift_id: z
            .string()
            .meta({ description: 'Mutually exclusive with rotation_id' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Must be within one year from now. A value in the past is set\nto the current time.\n',
            }),
          end_time: z.iso.datetime({ offset: true }),
          overridden_member: ShiftMemberSchema,
          overriding_member: ShiftMemberSchema,
        }),
      )
      .min(1),
  })
  .meta({ ref: 'CreateOverridesRequest' })

export type CreateOverridesRequest = z.infer<typeof CreateOverridesRequestSchema>

export const UpdateOverrideRequestSchema = z
  .object({
    override: z.object({
      type: z.literal('override_shift'),
      start_time: z.iso.datetime({ offset: true }),
      end_time: z.iso.datetime({ offset: true }),
      overridden_member: ShiftMemberSchema.exactOptional(),
      overriding_member: ShiftMemberSchema,
    }),
  })
  .meta({
    description:
      'The request replaces the full override. Send every required field,\neven the fields that do not change. An omitted `overridden_member`\nis cleared.\n',
  })
  .meta({ ref: 'UpdateOverrideRequest' })

export type UpdateOverrideRequest = z.infer<typeof UpdateOverrideRequestSchema>

export const HeaderAcceptParamsSchema = resolver(
  z.string().default('application/vnd.pagerduty+json;version=2'),
)
export const HeaderContentTypeParamsSchema = resolver(
  z.literal('application/json').default('application/json'),
)
export const HeaderAuthorizationParamsSchema = resolver(
  z.string().regex(/^Bearer [A-Za-z0-9\-._~+\/]+=*$/),
)
export const HeaderMCPAcceptParamsSchema = resolver(
  z.literal('application/json, text/event-stream'),
)
export const AuditSinceParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AuditUntilParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const AuditRootResourceTypesParamsSchema = resolver(
  z
    .enum(['users', 'teams', 'schedules', 'escalation_policies', 'services', 'ip_allow_lists'])
    .meta({ examples: ['users'] }),
)
export const AuditActorTypeParamsSchema = resolver(
  z
    .enum(['user_reference', 'api_key_reference', 'app_reference'])
    .meta({ examples: ['user_reference'] }),
)
export const AuditActorIdParamsSchema = resolver(z.string().meta({ examples: ['P123456'] }))
export const AuditMethodTypeParamsSchema = resolver(
  z
    .enum(['browser', 'oauth', 'api_token', 'identity_provider', 'other'])
    .meta({
      description:
        'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
    }),
)
export const AuditMethodTruncatedTokenParamsSchema = resolver(
  z.string().meta({ examples: ['3xyz'] }),
)
export const AuditActionsParamsSchema = resolver(
  z
    .enum(['create', 'update', 'delete'])
    .meta({ description: 'The action executed on the aggregate\n' }),
)
export const OffsetLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OffsetOffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OffsetTotalParamsSchema = resolver(z.stringbool().default(false))
export const StatusPageLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(100),
    )
    .default(100),
)
export const StatusPageOffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0),
)
export const AutomationActionsNameParamsSchema = resolver(z.string())
export const AutomationActionsRunnersIncludeParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.literal('associated_actions').meta({ examples: ['associated_actions'] }))
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const AutomationActionsRunnerIdParamsSchema = resolver(z.string())
export const AutomationActionsClassificationParamsSchema = resolver(
  AutomationActionsActionClassificationEnumSchema,
)
export const AutomationActionsActionTypeParamsSchema = resolver(
  z.enum(['script', 'process_automation']).meta({ examples: ['process_automation'] }),
)
export const AutomationActionsTeamIdParamsSchema = resolver(z.string())
export const AutomationActionsServiceIdParamsSchema = resolver(z.string())
export const AutomationActionsInvocationStateParamsSchema = resolver(
  z
    .enum([
      'prepared',
      'created',
      'sent',
      'queued',
      'running',
      'aborted',
      'completed',
      'error',
      'unknown',
    ])
    .meta({
      description:
        'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
      examples: ['sent'],
    }),
)
export const AutomationActionsNotInvocationStateParamsSchema = resolver(
  AutomationActionsInvocationStateSchemaParamsSchema,
)
export const AutomationActionsIncidentIdParamsSchema = resolver(
  z.string().meta({ examples: ['Q2LAR4ADCXC8IB'] }),
)
export const AutomationActionsActionIdParamsSchema = resolver(
  z.string().meta({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] }),
)
export const IncidentListLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const IncidentTypeIdOrNameParamsSchema = resolver(z.string())
export const IncidentTypeIdOrNameDubParamsSchema = resolver(z.string())
export const IncidentTypeListFilterParamsSchema = resolver(
  z.enum(['enabled', 'disabled', 'all']).default('enabled'),
)
export const IncidentReviewsLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(25),
)
export const IncidentReviewsCreatedSinceParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const IncidentReviewsCreatedUntilParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const IncidentReviewsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['started', 'in_review', 'completed'])),
  ),
)
export const IncidentReviewsStatusNotParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['started', 'in_review', 'completed'])),
  ),
)
export const IncidentReviewsStatusNotEmptyParamsSchema = resolver(z.stringbool())
export const IncidentReviewsHasOpenActionItemsParamsSchema = resolver(z.stringbool())
export const IncidentReviewActionItemsAssigneeParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IncidentReviewActionItemsAssigneeNotParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = resolver(z.stringbool())
export const IncidentReviewActionItemsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IncidentReviewActionItemsStatusNotParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = resolver(z.stringbool())
export const PastIncidentsLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(999),
    )
    .default(5),
)
export const PastIncidentsTotalParamsSchema = resolver(z.stringbool().default(false))
export const CursorLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const CursorCursorParamsSchema = resolver(z.string())
export const EarlyAccessAnalyticsParamsSchema = resolver(
  z.literal('analytics-v2').default('analytics-v2'),
)
export const EarlyAccessBisParamsSchema = resolver(
  z.string().default('business-impact-early-access'),
)
export const EarlyAccessStatusDashboardsParamsSchema = resolver(
  z.string().default('status-dashboards'),
)
export const WebhooksFilterTypeParamsSchema = resolver(z.enum(['account', 'service', 'team']))
export const WebhooksFilterIdParamsSchema = resolver(z.string())
export const OauthDelegationIdParamsSchema = resolver(z.string())
export const OauthDelegationStatusParamsSchema = resolver(z.enum(['issued', 'revoked']))
export const OauthDelegationTypeParamsSchema = resolver(z.enum(['mobile', 'web']))
export const OauthDelegationFilterTypeParamsSchema = resolver(
  z.enum(['mobile', 'web', 'integration']),
)
export const OauthDelegationUserIdParamsSchema = resolver(z.string())
export const OauthDelegationRequestedAtEndParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const OauthClientIdParamsSchema = resolver(
  z.string().meta({ examples: ['AGMEB7F7YJYELCPG4Y5YWMYGXE'] }),
)
export const IdParamsSchema = resolver(z.string())
export const IdsParamsSchema = resolver(z.string())
export const ResponderIdParamsSchema = resolver(z.string())
export const EntityTypeParamsSchema = resolver(z.enum(['users', 'teams', 'escalation_policies']))
export const BusinessServiceIdParamsSchema = resolver(z.string())
export const TeamIdParamsSchema = resolver(z.string())
export const TeamUserIdParamsSchema = resolver(z.string())
export const TeamEscalationPolicyIdParamsSchema = resolver(z.string())
export const EscalationPolicyEscalationRuleIdParamsSchema = resolver(z.string())
export const ImpactsAdditionalFieldsParamsSchema = resolver(
  z.enum(['services.highest_impacting_priority', 'total_impacted_count']),
)
export const IncludeAddonParamsSchema = resolver(z.literal('services'))
export const IncludeEscalationPolicyParamsSchema = resolver(
  z.enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
)
export const IncludeDeprecatedParamsSchema = resolver(z.stringbool().default(false))
export const IncludeLogEntryParamsSchema = resolver(
  z.enum(['incidents', 'services', 'channels', 'teams']),
)
export const IncludeUserParamsSchema = resolver(
  z.enum(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
)
export const IncludeUserDetailParamsSchema = resolver(
  z.enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls']),
)
export const IncludeMaintenanceWindowParamsSchema = resolver(z.enum(['teams', 'services', 'users']))
export const IncludeTeamsParamsSchema = resolver(z.literal('privileges'))
export const IncludeTeamsMembersParamsSchema = resolver(z.literal('users'))
export const IncludeTriggersParamsSchema = resolver(z.literal('triggers'))
export const SortByEscalationPolicyParamsSchema = resolver(
  z.enum(['name', 'name:asc', 'name:desc']).default('name'),
)
export const SortByServiceParamsSchema = resolver(
  z.enum(['name', 'name:asc', 'name:desc']).default('name'),
)
export const ScheduleOverflowParamsSchema = resolver(z.stringbool().default(false))
export const ScheduleOverrideIdParamsSchema = resolver(z.string())
export const TeamIdsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const TimeZoneParamsSchema = resolver(z.string())
export const IncidentListTimeZoneParamsSchema = resolver(z.string())
export const ScheduleTimeZoneParamsSchema = resolver(z.string())
export const ScheduleListTimeZoneParamsSchema = resolver(z.string())
export const SessionConfigurationTypeParamsSchema = resolver(z.enum(['mobile', 'web']))
export const OptionalSessionConfigurationTypeParamsSchema = resolver(z.enum(['mobile', 'web']))
export const ServiceIdParamsSchema = resolver(z.string())
export const ServicesParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IntegrationIdParamsSchema = resolver(z.string())
export const IntegrationIdsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const LogEntryIsOverviewParamsSchema = resolver(z.stringbool().default(false))
export const SinceParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UntilParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UrlSlugParamsSchema = resolver(z.string())
export const DateRangeParamsSchema = resolver(z.literal('all'))
export const IncidentKeyParamsSchema = resolver(z.string())
export const IncidentServicesParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const IncidentAssignedToUserParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const IncidentUrgenciesParamsSchema = resolver(z.enum(['high', 'low']))
export const FromHeaderParamsSchema = resolver(z.email())
export const OptionalFromHeaderParamsSchema = resolver(z.email())
export const UserContactMethodIdParamsSchema = resolver(z.string())
export const UserNotificationRuleIdParamsSchema = resolver(z.string())
export const UserStatusUpdateNotificationRuleIdParamsSchema = resolver(z.string())
export const OncallHandoffNotificationRuleIdParamsSchema = resolver(z.string())
export const SessionIdParamsSchema = resolver(z.string())
export const TypeParamsSchema = resolver(z.string())
export const AlertKeyParamsSchema = resolver(z.string())
export const ResponsePlayIdParamsSchema = resolver(z.string())
export const QueryParamsSchema = resolver(z.string())
export const TagQueryParamsSchema = resolver(z.string())
export const AddonServicesParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const AddonFilterParamsSchema = resolver(z.enum(['full_page_addon', 'incident_show_addon']))
export const ChangeSinceParamsSchema = resolver(
  z.iso.datetime({ offset: true }).regex(/YYYY-MM-DDThh:mm:ssZ/),
)
export const ChangeUntilParamsSchema = resolver(
  z.iso.datetime({ offset: true }).regex(/YYYY-MM-DDThh:mm:ssZ/),
)
export const UserIdsEscalationPoliciesParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const ExtensionObjectIdParamsSchema = resolver(z.string())
export const ExtensionSchemaIdParamsSchema = resolver(z.string())
export const IncludeExtensionsParamsSchema = resolver(
  z.enum(['extension_objects', 'extension_schemas']),
)
export const IncludeExtensionsIdParamsSchema = resolver(
  z.enum(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
)
export const IncludeIncidentWorkflowChildrenParamsSchema = resolver(z.enum(['steps', 'team']))
export const StatusesIncidentsParamsSchema = resolver(
  z.enum(['triggered', 'acknowledged', 'resolved']),
)
export const SortByIncidentsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string())
        .max(2)
        .refine((val) => new Set(val).size === val.length),
    ),
  ),
)
export const IncludeIncidentsParamsSchema = resolver(
  z.enum([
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
  z.enum([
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
export const SinceIncidentsParamsSchema = resolver(z.string())
export const UntilIncidentsParamsSchema = resolver(z.string())
export const StatusesIncidentAlertsParamsSchema = resolver(z.enum(['triggered', 'resolved']))
export const SortByIncidentAlertsParamsSchema = resolver(
  z.enum([
    'created_at',
    'resolved_at',
    'created_at:asc',
    'created_at:desc',
    'resolved_at:asc',
    'resolved_at:desc',
  ]),
)
export const IncludeIncidentAlertsParamsSchema = resolver(
  z.enum(['services', 'first_trigger_log_entries', 'incidents']),
)
export const AlertIdParamsSchema = resolver(z.string())
export const StatusesIncidentCountParamsSchema = resolver(
  z.enum(['triggered', 'acknowledged', 'resolved', 'any', 'all']),
)
export const FilterMaintenanceWindowsParamsSchema = resolver(
  z.enum(['past', 'future', 'ongoing', 'open', 'all']),
)
export const SinceNotificationsParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UntilNotificationsParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const FilterNotificationsParamsSchema = resolver(
  z.enum(['sms_notification', 'email_notification', 'phone_notification', 'push_notification']),
)
export const IncludeNotificationsParamsSchema = resolver(z.literal('users'))
export const IncludeOncallsParamsSchema = resolver(
  z.enum(['escalation_policies', 'users', 'schedules']),
)
export const UserIdsOncallsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const EscalationPolicyIdsOncallsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const ScheduleIdsOncallsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const SinceOncallsParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UntilOncallsParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const EarliestOncallsParamsSchema = resolver(z.stringbool())
export const FilterForManualRunParamsSchema = resolver(z.stringbool())
export const RuleIdParamsSchema = resolver(z.string())
export const SinceSchedulesParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UntilSchedulesParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const EditableSchedulesParamsSchema = resolver(z.stringbool())
export const OverflowSchedulesParamsSchema = resolver(z.stringbool())
export const IncludeServicesParamsSchema = resolver(
  z.enum(['escalation_policies', 'teams', 'integrations', 'auto_pause_notifications_parameters']),
)
export const ServiceNameParamsSchema = resolver(z.string())
export const IncludeServicesIdParamsSchema = resolver(
  z.enum(['escalation_policies', 'teams', 'auto_pause_notifications_parameters', 'integrations']),
)
export const IncludeServicesIntegrationsParamsSchema = resolver(z.enum(['services', 'vendors']))
export const ReassignmentTeamParamsSchema = resolver(z.string())
export const IncludeNotificationRulesParamsSchema = resolver(z.literal('contact_methods'))
export const AdditionalDetailsParamsSchema = resolver(z.literal('incident'))
export const IncludeSchedulesParamsSchema = resolver(
  z.enum(['schedule_layers', 'overrides_subschedule', 'final_schedule']),
)
export const IncludeNextOncallForUserParamsSchema = resolver(z.string())
export const SortByEventOrchestrationParamsSchema = resolver(
  z
    .enum([
      'name:asc',
      'name:desc',
      'routes:asc',
      'routes:desc',
      'created_at:asc',
      'created_at:desc',
    ])
    .default('name:asc'),
)
export const EventOrchestrationIdParamsSchema = resolver(z.string())
export const EventOrchestrationIntegrationIdParamsSchema = resolver(z.string())
export const EventOrchestrationCacheVariableIdParamsSchema = resolver(z.string())
export const UrgencyParamsSchema = resolver(z.enum(['high', 'low', 'all']))
export const TemplateQueryParamsSchema = resolver(z.string())
export const TemplateTypeParamsSchema = resolver(z.string().default('status_update'))
export const SortByTemplateParamsSchema = resolver(
  z
    .enum(['name', 'name:asc', 'name:desc', 'created_at', 'created_at:asc', 'created_at:desc'])
    .default('created_at:asc'),
)
export const ScheduleIdParamsSchema = resolver(z.string())
export const ScheduleSinceParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ScheduleUntilParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const PausedIncidentReportsServiceIdParamsSchema = resolver(
  z.string().meta({ examples: ['P123456'] }),
)
export const PausedIncidentReportsSuspendedByParamsSchema = resolver(
  z.enum(['auto_pause', 'rules']),
)
export const TriggersFilterWorkflowIdParamsSchema = resolver(
  z.string().meta({ examples: ['P4RG7YW'] }),
)
export const TriggersFilterWorkflowNameContainsParamsSchema = resolver(
  z.string().meta({ examples: ['High Priority'] }),
)
export const TriggersFilterIncidentIdParamsSchema = resolver(
  z.string().meta({ examples: ['Q2LAR4ADCXC8IB'] }),
)
export const TriggersFilterServiceIdParamsSchema = resolver(
  z.string().meta({ examples: ['P4RG7YW'] }),
)
export const TriggersFilterTriggerTypeParamsSchema = resolver(
  z.enum(['manual', 'conditional', 'incident_type']),
)
export const TriggersFilterIsDisabledParamsSchema = resolver(z.stringbool())
export const TriggersPathTriggerIdParamsSchema = resolver(z.string())
export const TriggersPathServiceIdParamsSchema = resolver(z.string())
export const TriggersPathTriggerTypeParamsSchema = resolver(z.enum(['manual', 'conditional']))
export const TriggersSortByParamsSchema = resolver(
  z.enum([
    'workflow_id',
    'workflow_id asc',
    'workflow_id desc',
    'workflow_name',
    'workflow_name asc',
    'workflow_name desc',
  ]),
)
export const ActionsFilterKeywordParamsSchema = resolver(z.string().meta({ examples: ['slack'] }))
export const NoteIdParamsSchema = resolver(z.string())
export const EnablementFeatureNameParamsSchema = resolver(z.literal('aiops'))
export const IncludeCustomfieldsFieldParamsSchema = resolver(z.literal('field_options'))
export const IncludeCustomfieldsFieldConfigurationParamsSchema = resolver(z.literal('fields'))
export const FieldIdParamsSchema = resolver(z.string())
export const FieldOptionIdParamsSchema = resolver(z.string())
export const FieldConfigurationIdParamsSchema = resolver(z.string())
export const IncludeRulesetMigratedMetadataParamsSchema = resolver(z.literal('migrated_metadata'))
export const ActiveStandardParamsSchema = resolver(z.stringbool())
export const ResourceIdStandardParamsSchema = resolver(z.string())
export const ResourceTypeStandardParamsSchema = resolver(z.literal('technical_services'))
export const ResourceIdsStandardParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IdStandardParamsSchema = resolver(z.string())
export const QueryResourceTypeStandardParamsSchema = resolver(z.literal('technical_service'))
export const OffsetAfterParamsSchema = resolver(z.string())
export const OffsetBeforeParamsSchema = resolver(z.string())
export const StatusPageIdParamsSchema = resolver(z.string())
export const StatusPageTypeParamsSchema = resolver(
  z.enum(['public', 'private', 'audience_specific']),
)
export const StatusPageImpactIdParamsSchema = resolver(z.string())
export const StatusPageImpactPostTypeParamsSchema = resolver(z.enum(['incident', 'maintenance']))
export const StatusPagePostUpdateIdParamsSchema = resolver(z.string())
export const StatusPagePostUpdateReviewedStatusParamsSchema = resolver(
  z.enum(['approved', 'not_reviewed']),
)
export const StatusPagePostIdParamsSchema = resolver(z.string())
export const StatusPagePostTypeParamsSchema = resolver(z.enum(['incident', 'maintenance']))
export const StatusPagePostReviewedStatusParamsSchema = resolver(
  z.enum(['approved', 'not_reviewed']),
)
export const StatusPagePostStatusParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const StatusPagePostIncludeParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.literal('status_page_post_update')),
  ),
)
export const StatusPageServiceIdParamsSchema = resolver(z.string())
export const StatusPageSeverityIdParamsSchema = resolver(z.string())
export const StatusPageSeverityPostTypeParamsSchema = resolver(z.enum(['incident', 'maintenance']))
export const StatusPageStatusIdParamsSchema = resolver(z.string())
export const StatusPageStatusPostTypeParamsSchema = resolver(z.enum(['incident', 'maintenance']))
export const StatusPageSubscriptionIdParamsSchema = resolver(z.string())
export const StatusPageSubscriptionStatusParamsSchema = resolver(
  z.enum(['active', 'pending', 'suspended']),
)
export const StatusPageSubscriptionChannelParamsSchema = resolver(
  z.enum(['webhook', 'email', 'slack']),
)
export const ApplicationParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.string().meta({ examples: ['incident_workflows'] }))
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const WorkflowIntegrationsIntegrationIdParamsSchema = resolver(z.string())
export const NameParamsSchema = resolver(z.string().meta({ examples: ['PagerDuty'] }))
export const SreMemoriesServiceIdParamsSchema = resolver(z.string())
export const SreMemoriesIncidentIdParamsSchema = resolver(z.string())
export const SreMemoriesTypeParamsSchema = resolver(
  z.enum(['runbook', 'service_profile', 'incident_playbook']),
)
export const SreMemoriesLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  ),
)
export const ScheduleV3IdParamsSchema = resolver(z.string())
export const ScheduleV3RotationIdParamsSchema = resolver(z.string())
export const ScheduleV3EventIdParamsSchema = resolver(z.string())
export const ScheduleV3CustomShiftIdParamsSchema = resolver(z.string())
export const ScheduleV3OverrideIdParamsSchema = resolver(z.string())
export const ScheduleV3SinceParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ScheduleV3UntilParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ScheduleV3TimeZoneParamsSchema = resolver(z.string())
export const ScheduleV3OverflowParamsSchema = resolver(z.stringbool().default(false))
export const ScheduleV3IncludeParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['final_schedule', 'users'])),
  ),
)
export const ScheduleV3LimitRotationsEventsParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    )
    .default(100),
)
export const ScheduleV3LimitSchedulesParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(25),
)
export const ScheduleV3UserIdParamsSchema = resolver(z.string())
export const ScheduleV3OffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0),
)
export const ScheduleV3SinceRequiredParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ScheduleV3UntilRequiredParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const RecommendationActionsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.enum(['suppress', 'severity', 'priority']))
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const RecommendationLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(50),
    )
    .default(25),
)
export const RecommendationServiceIdQueryParamsSchema = resolver(z.string())
export const RecommendationServiceIdsParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).refine((val) => new Set(val).size === val.length),
  ),
)
export const RecommendationIdParamsSchema = resolver(z.string())
export const RecommendationRuleIdParamsSchema = resolver(z.string())
export const EventEnrichmentIdParamsSchema = resolver(z.string())
export const EnrichmentAssociationTypeParamsSchema = resolver(
  z.enum(['service', 'event_orchestration']),
)
export const EnrichmentIncludeParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.literal('privileges')),
  ),
)
export const EnrichmentSchemaIdParamsSchema = resolver(z.uuid())
export const EnrichmentRecordIdParamsSchema = resolver(z.string())
export const EnrichmentCsvFilenameParamsSchema = resolver(z.string())
export const EnrichmentRecordsLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(100),
)
export const EnrichmentRecordsCursorParamsSchema = resolver(z.string())
export const ServicenowIntegrationIdParamsSchema = resolver(z.string())
export const ServicenowTableIdParamsSchema = resolver(z.string())
export const ServicenowCredentialsIdParamsSchema = resolver(z.string())
export const ScribeTranscriptFormatParamsSchema = resolver(
  z.enum(['enhanced', 'raw']).default('enhanced'),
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
        z.object({
          cache_variable: z.xor([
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
        z.object({
          cache_variable: z.xor([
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
        z.xor([
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          z.lazy(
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
        z.xor([
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          ),
          z.lazy(
            () =>
              OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          ),
          z.lazy(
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
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the connection', readOnly: true })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the connection', readOnly: true })
              .exactOptional(),
            integration_id: z
              .string()
              .meta({
                description: 'The integration ID that this connection is associated with',
                readOnly: true,
              })
              .exactOptional(),
            name: z.string().meta({ description: 'The name given to the connection' }),
            service_url: z
              .string()
              .meta({
                description: 'The URL of the service that this connection is associated with',
              })
              .exactOptional(),
            external_id: z
              .string()
              .meta({
                description:
                  'The ID of the external system that this connection is used to connect to',
              })
              .exactOptional(),
            external_id_label: z
              .string()
              .meta({
                description:
                  'The label of the external system that this connection is used to connect to',
              })
              .exactOptional(),
            scopes: z
              .array(
                z.string().meta({ description: 'The scopes that this connection has access to' }),
              )
              .exactOptional(),
            is_default: z
              .boolean()
              .meta({
                description:
                  'Whether or not this connection is the default connection for this integration',
              })
              .exactOptional(),
            health: z
              .object({
                is_healthy: z
                  .boolean()
                  .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
                  .exactOptional(),
                health_message: z
                  .string()
                  .meta({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  })
                  .exactOptional(),
                last_checked_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The timestamp of the last health check', readOnly: true })
                  .exactOptional(),
              })
              .meta({ readOnly: true })
              .exactOptional(),
            configuration: z
              .object({})
              .meta({
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              })
              .exactOptional(),
            secrets: z
              .object({})
              .meta({
                description:
                  "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
              }),
            teams: z
              .array(
                z.object({
                  team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
                  type: z.literal('team_reference').exactOptional(),
                }),
              )
              .meta({
                description: 'The teams whose managers are allowed to use or edit this connection',
              })
              .exactOptional(),
            apps: z
              .array(
                z.object({
                  app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
                  type: z.literal('pd_app_reference').exactOptional(),
                }),
              )
              .meta({ description: 'The app IDs for this connection' })
              .exactOptional(),
          })
          .meta({ description: 'Create a new connection for a Workflow Integration' }),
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
        z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the connection', readOnly: true })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the connection', readOnly: true })
              .exactOptional(),
            integration_id: z
              .string()
              .meta({
                description: 'The integration ID that this connection is associated with',
                readOnly: true,
              })
              .exactOptional(),
            name: z.string().meta({ description: 'The name given to the connection' }),
            service_url: z
              .string()
              .meta({
                description: 'The URL of the service that this connection is associated with',
              })
              .exactOptional(),
            external_id: z
              .string()
              .meta({
                description:
                  'The ID of the external system that this connection is used to connect to',
              })
              .exactOptional(),
            external_id_label: z
              .string()
              .meta({
                description:
                  'The label of the external system that this connection is used to connect to',
              })
              .exactOptional(),
            scopes: z
              .array(
                z.string().meta({ description: 'The scopes that this connection has access to' }),
              )
              .exactOptional(),
            is_default: z
              .boolean()
              .meta({
                description:
                  'Whether or not this connection is the default connection for this integration',
              })
              .exactOptional(),
            health: z
              .object({
                is_healthy: z
                  .boolean()
                  .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
                  .exactOptional(),
                health_message: z
                  .string()
                  .meta({
                    description: 'A message describing the health of the connection',
                    readOnly: true,
                  })
                  .exactOptional(),
                last_checked_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The timestamp of the last health check', readOnly: true })
                  .exactOptional(),
              })
              .meta({ readOnly: true })
              .exactOptional(),
            configuration: z
              .object({})
              .meta({
                description:
                  "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
              })
              .exactOptional(),
            secrets: z
              .object({})
              .meta({
                description:
                  "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
              }),
            teams: z
              .array(
                z.object({
                  team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
                  type: z.literal('team_reference').exactOptional(),
                }),
              )
              .meta({
                description: 'The teams whose managers are allowed to use or edit this connection',
              })
              .exactOptional(),
            apps: z
              .array(
                z.object({
                  app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
                  type: z.literal('pd_app_reference').exactOptional(),
                }),
              )
              .meta({ description: 'The app IDs for this connection' })
              .exactOptional(),
          })
          .meta({ description: 'Update a connection for a Workflow Integration' }),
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
      schema: resolver(z.object({ event_enrichment: EventEnrichmentSchema })),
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
      schema: resolver(z.object({ event_enrichment: EventEnrichmentSchema })),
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
        z.object({ default: EventEnrichmentReferenceSchema.nullable().exactOptional() }),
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
      schema: resolver(z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })),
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
      schema: resolver(z.object({ associations: z.array(EventEnrichmentAssociationSchema) })),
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
      schema: resolver(z.object({ associations: z.array(EventEnrichmentAssociationSchema) })),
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
        z.object({
          integration_type: z
            .literal('CSV')
            .meta({
              description:
                'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
            })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Display name of the enrichment schema.' }),
          description: z
            .string()
            .max(2048)
            .meta({ description: 'Description of this set of enrichment data.' })
            .exactOptional(),
          fields: z
            .array(
              z.object({
                name: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'The name of the field. Must be unique within the schema (case-insensitive).',
                  }),
                type: z
                  .enum(['query', 'enriched'])
                  .meta({
                    description:
                      'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                  }),
              }),
            )
            .min(2)
            .max(25)
            .meta({
              description:
                'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
            }),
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
        z.object({
          file: z
            .file()
            .meta({
              description:
                'The CSV file to upload (max 10 MB). The schema name is derived from the filename.',
            }),
        }),
      ),
    },
    'text/csv': {
      schema: resolver(
        z
          .string()
          .meta({
            description:
              'The raw CSV content (max 10 MB). Provide the filename via the `filename` query parameter.',
          }),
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
        z.object({
          schema: z.object({
            name: z
              .string()
              .max(50)
              .meta({ description: 'Display name of the enrichment schema.' })
              .exactOptional(),
            description: z
              .string()
              .max(2048)
              .meta({ description: 'Description of this set of enrichment data.' })
              .exactOptional(),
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
        z.object({ file: z.file().meta({ description: 'The CSV file to upload (max 10 MB).' }) }),
      ),
    },
    'text/csv': {
      schema: resolver(
        z
          .string()
          .meta({
            description:
              'The raw CSV content (max 10 MB). Optionally provide the filename via the `filename` query parameter.',
          }),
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
        z.object({
          schema_id: z.uuid().meta({ description: 'The ID of the enrichment schema to query.' }),
          query: z
            .array(
              z.object({
                field: z.string().meta({ description: 'The query field name.' }),
                value: z.string().meta({ description: 'The value to match for this field.' }),
              }),
            )
            .min(1)
            .max(3)
            .meta({
              description:
                'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
            }),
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
        z.object({
          name: z.string().max(100).meta({ description: 'The name of the integration.' }),
          description: z
            .string()
            .max(500)
            .meta({ description: 'An optional description of the integration.' })
            .exactOptional(),
          cmdb_tables: z
            .array(ServiceNowTableInputSchema)
            .min(1)
            .max(8)
            .meta({
              description:
                'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
            }),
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
      schema: resolver(z.object({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(z.object({ cmdb_table: ServiceNowTableInputSchema })),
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
      schema: resolver(z.object({ credentials: ServiceNowCredentialsInputSchema })),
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
      schema: resolver(z.object({ credentials: ServiceNowCredentialsSchema })),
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
        z
          .object({
            error: z
              .object({
                code: z.int().meta({ readOnly: true }).exactOptional(),
                message: z
                  .string()
                  .meta({ description: 'Error message string', readOnly: true })
                  .exactOptional(),
                errors: z
                  .array(
                    z
                      .string()
                      .meta({ description: 'Human-readable error details', readOnly: true }),
                  )
                  .meta({ readOnly: true })
                  .exactOptional(),
              })
              .meta({ examples: [{ message: 'Not Found', code: 2100 }] })
              .exactOptional(),
          })
          .meta({ description: 'Generic error response from the PagerDuty API' }),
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
        z.object({
          cache_variables: z
            .array(
              z.union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            )
            .exactOptional(),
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
        z.object({
          cache_variable: z
            .xor([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ])
            .exactOptional(),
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
        z.xor([
          z.object({
            cache_variable_data: z
              .string()
              .meta({
                description:
                  'The string value to set on an external data cache variable configured with `data_type: string`.',
                examples: ['Hello World!'],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              })
              .exactOptional(),
          }),
          z.object({
            cache_variable_data: z
              .number()
              .meta({
                description:
                  'The number value to set on an external data cache variable configured with `data_type: number`.',
                examples: [45.678],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              })
              .exactOptional(),
          }),
          z.object({
            cache_variable_data: z
              .boolean()
              .meta({
                description:
                  'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
                examples: [true],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              })
              .exactOptional(),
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
        z.object({
          cache_variable: z
            .xor([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ])
            .exactOptional(),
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
        z.object({
          cache_variable: z
            .xor([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ])
            .exactOptional(),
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
        z.object({
          active: z
            .boolean()
            .meta({ description: 'The status of the service orchestration.' })
            .exactOptional(),
        }),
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
        z.object({
          recommended_rules: z.array(RecommendedRuleSchema).exactOptional(),
          next_cursor: z
            .string()
            .nullable()
            .meta({
              description:
                'Cursor to retrieve the next page of results. Null if there are no more results.',
            })
            .exactOptional(),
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
      schema: resolver(z.object({ status: z.literal('ok').exactOptional() })),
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
      schema: resolver(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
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
      schema: resolver(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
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
      schema: resolver(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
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
        z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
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
        z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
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
        z.object({
          associations: z.array(EventEnrichmentAssociationSchema).exactOptional(),
          limit: z.int().exactOptional(),
          offset: z.int().exactOptional(),
          more: z.boolean().exactOptional(),
          total: z.int().nullable().exactOptional(),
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
      schema: resolver(z.object({ status: z.literal('created').exactOptional() })),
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
        z.object({
          associations: z
            .array(
              z.object({
                status: z
                  .int()
                  .meta({
                    description: 'The HTTP status code for this individual association attempt.',
                  })
                  .exactOptional(),
                errors: z
                  .array(z.string())
                  .meta({ description: 'Error messages for this association attempt, if any.' })
                  .exactOptional(),
                association: z
                  .object({
                    type: z
                      .enum(['service_reference', 'event_orchestration_reference'])
                      .exactOptional(),
                    id: z.string().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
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
      schema: resolver(z.object({ status: z.literal('ok').exactOptional() })),
      examples: { response: { summary: 'Example Response', value: { status: 'ok' } } },
    },
  },
}
export const EnrichmentSchemaPostResponseResponse = {
  description: 'The enrichment schema was created successfully.',
  content: {
    'application/json': {
      schema: resolver(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              z.any().meta({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
      schema: resolver(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              z.any().meta({ description: 'Auto generated schema from CSV upload' }),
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
      schema: resolver(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              z.any().meta({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
        z.object({
          schemas: z
            .array(EnrichmentSchemaSchema)
            .meta({ description: 'The list of enrichment schemas.' })
            .exactOptional(),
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
      schema: resolver(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              z.any().meta({ description: 'Attaches SME and Runbook URLs to incidents' }),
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
      schema: resolver(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
      examples: {
        response: {
          summary: 'Example Response',
          value: {
            schema: resolver(
              z.any().meta({ description: 'Attaches SME and Runbook URLs to Incident' }),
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
        z.object({
          upload_id: z
            .uuid()
            .meta({ description: 'Unique identifier for the CSV upload operation.' })
            .exactOptional(),
          schema_id: z
            .uuid()
            .meta({ description: 'The schema the CSV data is being uploaded to.' })
            .exactOptional(),
          filename: z
            .string()
            .nullable()
            .meta({ description: 'Original filename of the uploaded CSV file.' })
            .exactOptional(),
          size_bytes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Size of the uploaded file in bytes.' })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'Status of the upload operation.' })
            .exactOptional(),
          accepted_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp when the upload was accepted.' })
            .exactOptional(),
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
        z.object({
          schema_id: z
            .uuid()
            .meta({ description: 'The schema the records belong to.' })
            .exactOptional(),
          records: z
            .array(EnrichmentRecordSchema)
            .meta({ description: 'The page of enrichment records.' })
            .exactOptional(),
          next_cursor: z
            .string()
            .nullable()
            .meta({
              description:
                'Cursor for fetching the next page, or `null` if there are no more pages.',
            })
            .exactOptional(),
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
      schema: resolver(z.object({ record: EnrichmentRecordSchema.exactOptional() })),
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
        z.object({
          records: z
            .array(EnrichmentRecordSchema)
            .meta({ description: 'The enrichment records matching the query.' })
            .exactOptional(),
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
      schema: resolver(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() })),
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
      schema: resolver(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() })),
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
        z.object({
          integrations: z
            .array(ServiceNowIntegrationSchema)
            .meta({ description: 'The list of ServiceNow enrichment integrations.' })
            .exactOptional(),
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
      schema: resolver(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() })),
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
      schema: resolver(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() })),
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
        z.object({
          status: z
            .string()
            .meta({ description: 'The outcome of the enable operation.' })
            .exactOptional(),
          message: z
            .string()
            .meta({ description: 'A human-readable message describing the result.' })
            .exactOptional(),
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
        z.object({
          enrichment_data: z
            .array(z.record(z.string(), z.string()))
            .meta({
              description:
                'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
            })
            .exactOptional(),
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
      schema: resolver(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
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
      schema: resolver(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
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
      schema: resolver(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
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
