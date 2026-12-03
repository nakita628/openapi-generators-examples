import { t, type UnwrapSchema } from 'elysia'
import {
  ChangeEventSchema,
  FeatureEnablementSchema,
  IntegrationSchema,
  PaginationSchema,
  ServiceSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
} from '../../components/schemas'

export const ServicesModel = {
  listServicesQuery: t.Object({
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    time_zone: t.Optional(t.String()),
    sort_by: t.Optional(t.UnionEnum(['name', 'name:asc', 'name:desc'], { default: 'name' })),
    'include[]': t.Optional(
      t.UnionEnum(
        ['escalation_policies', 'teams', 'integrations', 'auto_pause_notifications_parameters'],
        { default: undefined },
      ),
    ),
    name: t.Optional(t.String()),
  }),
  listServicesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServicesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ services: t.Array(ServiceSchema) }),
  ]),
  listServicesResponse400: t.Unknown(),
  listServicesResponse401: t.Unknown(),
  listServicesResponse403: t.Unknown(),
  createServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceBody: t.Object({ service: ServiceSchema }),
  createServiceResponse201: t.Object({ service: ServiceSchema }),
  createServiceResponse400: t.Unknown(),
  createServiceResponse401: t.Unknown(),
  createServiceResponse402: t.Unknown(),
  createServiceResponse403: t.Unknown(),
  getServiceParams: t.Object({ id: t.String() }),
  getServiceQuery: t.Object({
    'include[]': t.Optional(
      t.UnionEnum(
        ['escalation_policies', 'teams', 'auto_pause_notifications_parameters', 'integrations'],
        { default: undefined },
      ),
    ),
  }),
  getServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceResponse200: t.Object({ service: ServiceSchema }),
  getServiceResponse400: t.Unknown(),
  getServiceResponse401: t.Unknown(),
  getServiceResponse403: t.Unknown(),
  getServiceResponse404: t.Unknown(),
  updateServiceParams: t.Object({ id: t.String() }),
  updateServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceBody: t.Object({ service: ServiceSchema }),
  updateServiceResponse200: t.Object({ service: ServiceSchema }),
  updateServiceResponse401: t.Unknown(),
  updateServiceResponse402: t.Unknown(),
  updateServiceResponse403: t.Unknown(),
  updateServiceResponse404: t.Unknown(),
  deleteServiceParams: t.Object({ id: t.String() }),
  deleteServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceResponse401: t.Unknown(),
  deleteServiceResponse403: t.Unknown(),
  listServiceAuditRecordsParams: t.Object({ id: t.String() }),
  listServiceAuditRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
  }),
  listServiceAuditRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceAuditRecordsResponse400: t.Unknown(),
  listServiceAuditRecordsResponse401: t.Unknown(),
  listServiceAuditRecordsResponse402: t.Unknown(),
  listServiceAuditRecordsResponse403: t.Unknown(),
  listServiceAuditRecordsResponse404: t.Unknown(),
  listServiceAuditRecordsResponse429: t.Unknown(),
  listServiceAuditRecordsResponse500: t.Unknown(),
  listServiceChangeEventsParams: t.Object({ id: t.String() }),
  listServiceChangeEventsQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'integration_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  listServiceChangeEventsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceChangeEventsResponse200: t.Object({
    change_events: t.Optional(t.Array(ChangeEventSchema)),
  }),
  listServiceChangeEventsResponse400: t.Unknown(),
  listServiceChangeEventsResponse401: t.Unknown(),
  listServiceChangeEventsResponse403: t.Unknown(),
  listServiceChangeEventsResponse404: t.Unknown(),
  createServiceIntegrationParams: t.Object({ id: t.String() }),
  createServiceIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceIntegrationBody: t.Object({ integration: IntegrationSchema }),
  createServiceIntegrationResponse201: t.Object({ integration: IntegrationSchema }),
  createServiceIntegrationResponse400: t.Unknown(),
  createServiceIntegrationResponse401: t.Unknown(),
  createServiceIntegrationResponse403: t.Unknown(),
  createServiceIntegrationResponse429: t.Unknown(),
  getServiceIntegrationParams: t.Object({ id: t.String(), integration_id: t.String() }),
  getServiceIntegrationQuery: t.Object({
    'include[]': t.Optional(t.UnionEnum(['services', 'vendors'], { default: undefined })),
  }),
  getServiceIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceIntegrationResponse200: t.Object({ integration: IntegrationSchema }),
  getServiceIntegrationResponse401: t.Unknown(),
  getServiceIntegrationResponse403: t.Unknown(),
  getServiceIntegrationResponse404: t.Unknown(),
  getServiceIntegrationResponse429: t.Unknown(),
  updateServiceIntegrationParams: t.Object({ id: t.String(), integration_id: t.String() }),
  updateServiceIntegrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceIntegrationBody: t.Object({ integration: IntegrationSchema }),
  updateServiceIntegrationResponse200: t.Object({ integration: IntegrationSchema }),
  updateServiceIntegrationResponse400: t.Unknown(),
  updateServiceIntegrationResponse401: t.Unknown(),
  updateServiceIntegrationResponse403: t.Unknown(),
  updateServiceIntegrationResponse404: t.Unknown(),
  updateServiceIntegrationResponse429: t.Unknown(),
  listServiceEventRulesParams: t.Object({ id: t.String() }),
  listServiceEventRulesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'include[]': t.Optional(t.Literal('migrated_metadata')),
  }),
  listServiceEventRulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceEventRulesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      migrated_at: t.ReadonlyOptional(
        t.Date({
          description:
            "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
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
              "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            readOnly: true,
          },
        ),
      ),
      migrated_status: t.ReadonlyOptional(
        t.Literal('completed', {
          description:
            "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
          readOnly: true,
        }),
      ),
      migrated_to: t.ReadonlyOptional(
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
              "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
            readOnly: true,
          },
        ),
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
      rules: t.Optional(
        t.Array(ServiceEventRuleSchema, {
          description: 'The paginated list of Event Rules of the Service.',
        }),
      ),
    }),
  ]),
  listServiceEventRulesResponse401: t.Unknown(),
  listServiceEventRulesResponse403: t.Unknown(),
  listServiceEventRulesResponse404: t.Unknown(),
  createServiceEventRuleParams: t.Object({ id: t.String() }),
  createServiceEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceEventRuleBody: t.Object({ rule: ServiceEventRuleSchema }),
  createServiceEventRuleResponse201: t.Object({ rule: t.Optional(ServiceEventRuleSchema) }),
  createServiceEventRuleResponse400: t.Unknown(),
  createServiceEventRuleResponse401: t.Unknown(),
  createServiceEventRuleResponse403: t.Unknown(),
  createServiceEventRuleResponse404: t.Unknown(),
  createServiceEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  convertServiceEventRulesToEventOrchestrationParams: t.Object({ id: t.String() }),
  convertServiceEventRulesToEventOrchestrationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  convertServiceEventRulesToEventOrchestrationResponse200: t.Object({
    convert_status: t.ReadonlyOptional(
      t.String({
        description: 'Did PagerDuty successfully create equivalent Event Orchestration rules',
        readOnly: true,
      }),
    ),
    converted_to: t.ReadonlyOptional(
      t.String({
        format: 'url',
        description:
          'the API URL at which the newly created Event Orchestration rules are accessible',
        readOnly: true,
      }),
    ),
  }),
  convertServiceEventRulesToEventOrchestrationResponse400: t.Object(
    {
      error: t.ReadonlyOptional(
        t.Object(
          {
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(
                t.Object(
                  {
                    rule_id: t.ReadonlyOptional(
                      t.String({
                        description:
                          "The ID of the Service Event Rule that couldn't be successfully converted.",
                        readOnly: true,
                      }),
                    ),
                    position: t.ReadonlyOptional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          "The position of the Service Event Rule that couldn't be successfully converted.",
                        readOnly: true,
                      }),
                    ),
                    messages: t.ReadonlyOptional(
                      t.Array(t.String({ readOnly: true }), {
                        description:
                          "Human friendly explanations of why this Event Rule couldn't be converted into an equivalent Event Orchestration Rule.",
                        readOnly: true,
                      }),
                    ),
                  },
                  { description: 'Convertion error Details', readOnly: true },
                ),
                { readOnly: true },
              ),
            ),
          },
          { readOnly: true },
        ),
      ),
    },
    { readOnly: true },
  ),
  convertServiceEventRulesToEventOrchestrationResponse401: t.Unknown(),
  convertServiceEventRulesToEventOrchestrationResponse403: t.Unknown(),
  convertServiceEventRulesToEventOrchestrationResponse404: t.Unknown(),
  convertServiceEventRulesToEventOrchestrationResponse405: t.Unknown(),
  convertServiceEventRulesToEventOrchestrationResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getServiceEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  getServiceEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceEventRuleResponse200: t.Object({ rule: t.Optional(ServiceEventRuleSchema) }),
  getServiceEventRuleResponse400: t.Unknown(),
  getServiceEventRuleResponse401: t.Unknown(),
  getServiceEventRuleResponse403: t.Unknown(),
  getServiceEventRuleResponse404: t.Unknown(),
  updateServiceEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  updateServiceEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceEventRuleBody: t.Object({
    rule: t.Optional(ServiceEventRuleSchema),
    rule_id: t.String({ description: 'The id of the Event Rule to update on the Service.' }),
  }),
  updateServiceEventRuleResponse200: t.Object({ rule: t.Optional(ServiceEventRuleSchema) }),
  updateServiceEventRuleResponse400: t.Unknown(),
  updateServiceEventRuleResponse401: t.Unknown(),
  updateServiceEventRuleResponse403: t.Unknown(),
  updateServiceEventRuleResponse404: t.Unknown(),
  updateServiceEventRuleResponse405: t.Unknown(),
  updateServiceEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  deleteServiceEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  deleteServiceEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceEventRuleResponse400: t.Unknown(),
  deleteServiceEventRuleResponse401: t.Unknown(),
  deleteServiceEventRuleResponse403: t.Unknown(),
  deleteServiceEventRuleResponse404: t.Unknown(),
  deleteServiceEventRuleResponse405: t.Unknown(),
  deleteServiceEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  listServiceCustomFieldsQuery: t.Object({ 'include[]': t.Optional(t.Literal('field_options')) }),
  listServiceCustomFieldsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceCustomFieldsResponse200: t.Object({
    fields: t.Optional(t.Array(ServiceCustomFieldsFieldReadModelSchema)),
  }),
  listServiceCustomFieldsResponse400: t.Unknown(),
  listServiceCustomFieldsResponse500: t.Unknown(),
  createServiceCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceCustomFieldBody: t.Object({ field: ServiceCustomFieldsFieldCreateModelSchema }),
  createServiceCustomFieldResponse201: t.Object({ field: ServiceCustomFieldsFieldReadModelSchema }),
  createServiceCustomFieldResponse400: t.Unknown(),
  createServiceCustomFieldResponse403: t.Unknown(),
  createServiceCustomFieldResponse500: t.Unknown(),
  getServiceCustomFieldParams: t.Object({ field_id: t.String() }),
  getServiceCustomFieldQuery: t.Object({ 'include[]': t.Optional(t.Literal('field_options')) }),
  getServiceCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceCustomFieldResponse200: t.Object({
    field: t.Optional(ServiceCustomFieldsFieldReadModelSchema),
  }),
  getServiceCustomFieldResponse403: t.Unknown(),
  getServiceCustomFieldResponse404: t.Unknown(),
  getServiceCustomFieldResponse500: t.Unknown(),
  updateServiceCustomFieldParams: t.Object({ field_id: t.String() }),
  updateServiceCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceCustomFieldBody: t.Object({ field: ServiceCustomFieldsFieldUpdateModelSchema }),
  updateServiceCustomFieldResponse200: t.Object({
    field: t.Optional(ServiceCustomFieldsFieldReadModelSchema),
  }),
  updateServiceCustomFieldResponse400: t.Unknown(),
  updateServiceCustomFieldResponse403: t.Unknown(),
  updateServiceCustomFieldResponse404: t.Unknown(),
  updateServiceCustomFieldResponse500: t.Unknown(),
  deleteServiceCustomFieldParams: t.Object({ field_id: t.String() }),
  deleteServiceCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceCustomFieldResponse400: t.Unknown(),
  deleteServiceCustomFieldResponse403: t.Unknown(),
  deleteServiceCustomFieldResponse404: t.Unknown(),
  deleteServiceCustomFieldResponse500: t.Unknown(),
  listServiceCustomFieldOptionsParams: t.Object({ field_id: t.String() }),
  listServiceCustomFieldOptionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceCustomFieldOptionsResponse200: t.Object({
    field_options: t.Optional(t.Array(ServiceCustomFieldsFieldOptionReadModelSchema)),
  }),
  listServiceCustomFieldOptionsResponse400: t.Unknown(),
  listServiceCustomFieldOptionsResponse403: t.Unknown(),
  listServiceCustomFieldOptionsResponse404: t.Unknown(),
  listServiceCustomFieldOptionsResponse500: t.Unknown(),
  createServiceCustomFieldOptionParams: t.Object({ field_id: t.String() }),
  createServiceCustomFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceCustomFieldOptionBody: t.Object({
    field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
  }),
  createServiceCustomFieldOptionResponse201: t.Object({
    field_option: t.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
  }),
  createServiceCustomFieldOptionResponse400: t.Unknown(),
  createServiceCustomFieldOptionResponse403: t.Unknown(),
  createServiceCustomFieldOptionResponse404: t.Unknown(),
  createServiceCustomFieldOptionResponse500: t.Unknown(),
  getServiceCustomFieldOptionParams: t.Object({
    field_id: t.String(),
    field_option_id: t.String(),
  }),
  getServiceCustomFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceCustomFieldOptionResponse200: t.Object({
    field_option: t.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
  }),
  getServiceCustomFieldOptionResponse400: t.Unknown(),
  getServiceCustomFieldOptionResponse403: t.Unknown(),
  getServiceCustomFieldOptionResponse404: t.Unknown(),
  getServiceCustomFieldOptionResponse500: t.Unknown(),
  updateServiceCustomFieldOptionParams: t.Object({
    field_id: t.String(),
    field_option_id: t.String(),
  }),
  updateServiceCustomFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceCustomFieldOptionBody: t.Object({
    field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
  }),
  updateServiceCustomFieldOptionResponse200: t.Object({
    field_option: t.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
  }),
  updateServiceCustomFieldOptionResponse400: t.Unknown(),
  updateServiceCustomFieldOptionResponse403: t.Unknown(),
  updateServiceCustomFieldOptionResponse404: t.Unknown(),
  updateServiceCustomFieldOptionResponse500: t.Unknown(),
  deleteServiceCustomFieldOptionParams: t.Object({
    field_id: t.String(),
    field_option_id: t.String(),
  }),
  deleteServiceCustomFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceCustomFieldOptionResponse400: t.Unknown(),
  deleteServiceCustomFieldOptionResponse403: t.Unknown(),
  deleteServiceCustomFieldOptionResponse404: t.Unknown(),
  deleteServiceCustomFieldOptionResponse500: t.Unknown(),
  getServiceCustomFieldValuesParams: t.Object({ id: t.String() }),
  getServiceCustomFieldValuesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getServiceCustomFieldValuesResponse200: t.Object({
    custom_fields: t.Optional(t.Array(ServiceCustomFieldsFieldValueReadModelSchema)),
  }),
  getServiceCustomFieldValuesResponse403: t.Unknown(),
  getServiceCustomFieldValuesResponse404: t.Unknown(),
  getServiceCustomFieldValuesResponse500: t.Unknown(),
  updateServiceCustomFieldValuesParams: t.Object({ id: t.String() }),
  updateServiceCustomFieldValuesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceCustomFieldValuesBody: t.Object({
    custom_fields: t.Array(ServiceCustomFieldsFieldValueUpdateModelSchema),
  }),
  updateServiceCustomFieldValuesResponse201: t.Object({
    custom_fields: t.Array(ServiceCustomFieldsFieldValueReadModelSchema),
  }),
  updateServiceCustomFieldValuesResponse400: t.Unknown(),
  updateServiceCustomFieldValuesResponse403: t.Unknown(),
  updateServiceCustomFieldValuesResponse404: t.Unknown(),
  updateServiceCustomFieldValuesResponse500: t.Unknown(),
  listServiceFeatureEnablementsParams: t.Object({ id: t.String() }),
  listServiceFeatureEnablementsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listServiceFeatureEnablementsResponse200: t.Object({
    enablements: t.Optional(
      t.Array(FeatureEnablementSchema, { description: 'Array of feature enablement settings.' }),
    ),
  }),
  listServiceFeatureEnablementsResponse403: t.Unknown(),
  listServiceFeatureEnablementsResponse404: t.Unknown(),
  listServiceFeatureEnablementsResponse500: t.Unknown(),
  updateServiceFeatureEnablementParams: t.Object({
    id: t.String(),
    feature_name: t.Literal('aiops'),
  }),
  updateServiceFeatureEnablementHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateServiceFeatureEnablementBody: t.Object({ enablement: FeatureEnablementSchema }),
  updateServiceFeatureEnablementResponse200: t.Object({
    enablement: t.Optional(FeatureEnablementSchema),
  }),
  updateServiceFeatureEnablementResponse400: t.Unknown(),
  updateServiceFeatureEnablementResponse403: t.Unknown(),
  updateServiceFeatureEnablementResponse404: t.Unknown(),
  updateServiceFeatureEnablementResponse500: t.Unknown(),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
