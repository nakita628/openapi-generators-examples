import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  ChangeEventSchema,
  FeatureEnablementSchema,
  IntegrationSchema,
  PaginationSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
  ServiceSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      type({
        'query?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'time_zone?': 'string',
        'sort_by?': "'name' | 'name:asc' | 'name:desc'",
        'include[]?':
          "'escalation_policies' | 'teams' | 'integrations' | 'auto_pause_notifications_parameters'",
        'name?': 'string',
      }),
    )
    .output(type(PaginationSchema).and(type({ services: type(ServiceSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(type({ service: ServiceSchema }))
    .output(type({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?':
          "'escalation_policies' | 'teams' | 'auto_pause_notifications_parameters' | 'integrations'",
      }),
    )
    .output(type({ service: ServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(type({ id: 'string', service: ServiceSchema }))
    .output(type({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesIdAuditRecords: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdChangeEvents: t.procedure
    .input(
      type({
        id: 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'integration_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(type({ 'change_events?': type(ChangeEventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdIntegrations: t.procedure
    .input(type({ id: 'string', integration: IntegrationSchema }))
    .output(type({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdIntegrationsIntegrationId: t.procedure
    .input(type({ id: 'string', integration_id: 'string', 'include[]?': "'services' | 'vendors'" }))
    .output(type({ integration: IntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdIntegrationsIntegrationId: t.procedure
    .input(type({ id: 'string', integration_id: 'string', integration: IntegrationSchema }))
    .output(type({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRules: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        'include[]?': "'migrated_metadata'",
      }),
    )
    .output(
      type(
        type(PaginationSchema).and(
          type({
            'migrated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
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
              "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_status?': type("'completed'").describe(
              "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_to?': type({
              'id?': 'string',
              'type?': type('string').describe(
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              ),
              'self?': type('string.url').describe(
                'The API show URL at which the object is accessible',
              ),
            }).describe(
              "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_via?': type("'API' | 'UI'").describe(
              'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
            ),
          }),
        ),
      ).and(
        type({
          'rules?': type(ServiceEventRuleSchema)
            .array()
            .describe('The paginated list of Event Rules of the Service.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRules: t.procedure
    .input(type({ id: 'string', rule: ServiceEventRuleSchema }))
    .output(type({ 'rule?': ServiceEventRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRulesConvert: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'convert_status?': type('string').describe(
          'Did PagerDuty successfully create equivalent Event Orchestration rules',
        ),
        'converted_to?': type('string.url').describe(
          'the API URL at which the newly created Event Orchestration rules are accessible',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string' }))
    .output(type({ 'rule?': ServiceEventRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string', 'rule?': ServiceEventRuleSchema }))
    .output(type({ 'rule?': ServiceEventRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFields: t.procedure
    .input(type({ 'include[]?': "'field_options'" }))
    .output(type({ 'fields?': type(ServiceCustomFieldsFieldReadModelSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFields: t.procedure
    .input(type({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(type({ field: ServiceCustomFieldsFieldReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string', 'include[]?': "'field_options'" }))
    .output(type({ 'field?': ServiceCustomFieldsFieldReadModelSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string', field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(type({ 'field?': ServiceCustomFieldsFieldReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(type({ field_id: 'string' }))
    .output(type({ 'field_options?': type(ServiceCustomFieldsFieldOptionReadModelSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      type({ field_id: 'string', field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema }),
    )
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(type({ field_id: 'string', field_option_id: 'string' }))
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      type({
        field_id: 'string',
        field_option_id: 'string',
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(type({ field_id: 'string', field_option_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdCustomFieldsValues: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'custom_fields?': type(ServiceCustomFieldsFieldValueReadModelSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdCustomFieldsValues: t.procedure
    .input(
      type({
        id: 'string',
        custom_fields: type(ServiceCustomFieldsFieldValueUpdateModelSchema).array(),
      }),
    )
    .output(type({ custom_fields: type(ServiceCustomFieldsFieldValueReadModelSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdEnablements: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'enablements?': type(FeatureEnablementSchema)
          .array()
          .describe('Array of feature enablement settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdEnablementsFeatureName: t.procedure
    .input(type({ id: 'string', feature_name: "'aiops'", enablement: FeatureEnablementSchema }))
    .output(type({ 'enablement?': FeatureEnablementSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
