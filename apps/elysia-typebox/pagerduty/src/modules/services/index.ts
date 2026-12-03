import { Elysia, t } from 'elysia'
import {
  AddonReferenceSchema,
  AlertGroupingParametersSchema,
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  AutoPauseNotificationsParametersSchema,
  ChangeEventSchema,
  ContentBasedAlertGroupingConfigurationSchema,
  CursorPaginationSchema,
  EmailParserSchema,
  EscalationPolicyReferenceSchema,
  EventRuleActionsCommonSchema,
  FeatureEnablementSchema,
  FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
  IncidentUrgencyRuleSchema,
  IncidentUrgencyTypeSchema,
  IntegrationSchema,
  IntegrationReferenceSchema,
  MatchPredicateSchema,
  PaginationSchema,
  ReferenceSchema,
  ScheduledActionSchema,
  ServiceSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
  ServiceReferenceSchema,
  SupportHoursSchema,
  TeamReferenceSchema,
  TimeBasedAlertGroupingConfigurationSchema,
  VendorReferenceSchema,
} from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({
    AddonReference: AddonReferenceSchema,
    AlertGroupingParameters: AlertGroupingParametersSchema,
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    AutoPauseNotificationsParameters: AutoPauseNotificationsParametersSchema,
    ChangeEvent: ChangeEventSchema,
    ContentBasedAlertGroupingConfiguration: ContentBasedAlertGroupingConfigurationSchema,
    CursorPagination: CursorPaginationSchema,
    EmailParser: EmailParserSchema,
    EscalationPolicyReference: EscalationPolicyReferenceSchema,
    EventRuleActionsCommon: EventRuleActionsCommonSchema,
    FeatureEnablement: FeatureEnablementSchema,
    FlexibleTimeWindowIntelligentAlertGroupingConfig:
      FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
    IncidentUrgencyRule: IncidentUrgencyRuleSchema,
    IncidentUrgencyType: IncidentUrgencyTypeSchema,
    Integration: IntegrationSchema,
    IntegrationReference: IntegrationReferenceSchema,
    MatchPredicate: MatchPredicateSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    ScheduledAction: ScheduledActionSchema,
    Service: ServiceSchema,
    ServiceCustomFieldsFieldCreateModel: ServiceCustomFieldsFieldCreateModelSchema,
    ServiceCustomFieldsFieldOptionReadModel: ServiceCustomFieldsFieldOptionReadModelSchema,
    ServiceCustomFieldsFieldOptionUpdateModel: ServiceCustomFieldsFieldOptionUpdateModelSchema,
    ServiceCustomFieldsFieldReadModel: ServiceCustomFieldsFieldReadModelSchema,
    ServiceCustomFieldsFieldUpdateModel: ServiceCustomFieldsFieldUpdateModelSchema,
    ServiceCustomFieldsFieldValueReadModel: ServiceCustomFieldsFieldValueReadModelSchema,
    ServiceCustomFieldsFieldValueUpdateModel: ServiceCustomFieldsFieldValueUpdateModelSchema,
    ServiceEventRule: ServiceEventRuleSchema,
    ServiceReference: ServiceReferenceSchema,
    SupportHours: SupportHoursSchema,
    TeamReference: TeamReferenceSchema,
    TimeBasedAlertGroupingConfiguration: TimeBasedAlertGroupingConfigurationSchema,
    VendorReference: VendorReferenceSchema,
  })
  .get('/services', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.listServicesQuery,
    headers: ServicesModel.listServicesHeaders,
    response: {
      200: ServicesModel.listServicesResponse200,
      400: ServicesModel.listServicesResponse400,
      401: ServicesModel.listServicesResponse401,
      403: ServicesModel.listServicesResponse403,
    },
    detail: {
      tags: ['Services'],
      summary: 'List services',
      description:
        'List existing Services.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listServices',
    },
  })
  .post('/services', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServicesModel.createServiceHeaders,
    body: ServicesModel.createServiceBody,
    response: {
      201: ServicesModel.createServiceResponse201,
      400: ServicesModel.createServiceResponse400,
      401: ServicesModel.createServiceResponse401,
      402: ServicesModel.createServiceResponse402,
      403: ServicesModel.createServiceResponse403,
    },
    detail: {
      tags: ['Services'],
      summary: 'Create a service',
      description:
        'Create a new service.\n\nIf `status` is included in the request, it must have a value of `active` when creating a new service. If a different status is required, make a second request to update the service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 25,000 services per account. If the limit is reached, the API will respond with an error. There is also a limit of 100,000 open Incidents per Service. If the limit is reached and `auto_resolve_timeout` is disabled (set to 0 or null), the `auto_resolve_timeout` property will automatically be set to  84600 (1 day).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createService',
    },
  })
  .get('/services/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceParams,
    query: ServicesModel.getServiceQuery,
    headers: ServicesModel.getServiceHeaders,
    response: {
      200: ServicesModel.getServiceResponse200,
      400: ServicesModel.getServiceResponse400,
      401: ServicesModel.getServiceResponse401,
      403: ServicesModel.getServiceResponse403,
      404: ServicesModel.getServiceResponse404,
    },
    detail: {
      tags: ['Services'],
      summary: 'Get a service',
      description:
        'Get details about an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getService',
    },
  })
  .put('/services/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceParams,
    headers: ServicesModel.updateServiceHeaders,
    body: ServicesModel.updateServiceBody,
    response: {
      200: ServicesModel.updateServiceResponse200,
      401: ServicesModel.updateServiceResponse401,
      402: ServicesModel.updateServiceResponse402,
      403: ServicesModel.updateServiceResponse403,
      404: ServicesModel.updateServiceResponse404,
    },
    detail: {
      tags: ['Services'],
      summary: 'Update a service',
      description:
        'Update an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 100,000 open Incidents per Service. If the limit is reached and you disable `auto_resolve_timeout` (set to 0 or null), the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateService',
    },
  })
  .delete('/services/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteServiceParams,
    headers: ServicesModel.deleteServiceHeaders,
    response: {
      204: t.Void(),
      401: ServicesModel.deleteServiceResponse401,
      403: ServicesModel.deleteServiceResponse403,
    },
    detail: {
      tags: ['Services'],
      summary: 'Delete a service',
      description:
        "Delete an existing service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n",
      operationId: 'deleteService',
    },
  })
  .get('/services/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.listServiceAuditRecordsParams,
    query: ServicesModel.listServiceAuditRecordsQuery,
    headers: ServicesModel.listServiceAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: ServicesModel.listServiceAuditRecordsResponse400,
      401: ServicesModel.listServiceAuditRecordsResponse401,
      402: ServicesModel.listServiceAuditRecordsResponse402,
      403: ServicesModel.listServiceAuditRecordsResponse403,
      404: ServicesModel.listServiceAuditRecordsResponse404,
      429: ServicesModel.listServiceAuditRecordsResponse429,
      500: ServicesModel.listServiceAuditRecordsResponse500,
    },
    detail: {
      tags: ['Services'],
      summary: 'List audit records for a service',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listServiceAuditRecords',
    },
  })
  .get('/services/:id/change_events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.listServiceChangeEventsParams,
    query: ServicesModel.listServiceChangeEventsQuery,
    headers: ServicesModel.listServiceChangeEventsHeaders,
    response: {
      200: ServicesModel.listServiceChangeEventsResponse200,
      400: ServicesModel.listServiceChangeEventsResponse400,
      401: ServicesModel.listServiceChangeEventsResponse401,
      403: ServicesModel.listServiceChangeEventsResponse403,
      404: ServicesModel.listServiceChangeEventsResponse404,
    },
    detail: {
      tags: ['Change Events'],
      summary: 'List Change Events for a service',
      description:
        'List all of the existing Change Events for a service.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listServiceChangeEvents',
    },
  })
  .post('/services/:id/integrations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createServiceIntegrationParams,
    headers: ServicesModel.createServiceIntegrationHeaders,
    body: ServicesModel.createServiceIntegrationBody,
    response: {
      201: ServicesModel.createServiceIntegrationResponse201,
      400: ServicesModel.createServiceIntegrationResponse400,
      401: ServicesModel.createServiceIntegrationResponse401,
      403: ServicesModel.createServiceIntegrationResponse403,
      429: ServicesModel.createServiceIntegrationResponse429,
    },
    detail: {
      tags: ['Services'],
      summary: 'Create a new integration',
      description:
        'Create a new integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createServiceIntegration',
    },
  })
  .get('/services/:id/integrations/:integration_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceIntegrationParams,
    query: ServicesModel.getServiceIntegrationQuery,
    headers: ServicesModel.getServiceIntegrationHeaders,
    response: {
      200: ServicesModel.getServiceIntegrationResponse200,
      401: ServicesModel.getServiceIntegrationResponse401,
      403: ServicesModel.getServiceIntegrationResponse403,
      404: ServicesModel.getServiceIntegrationResponse404,
      429: ServicesModel.getServiceIntegrationResponse429,
    },
    detail: {
      tags: ['Services'],
      summary: 'View an integration',
      description:
        'Get details about an integration belonging to a service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getServiceIntegration',
    },
  })
  .put('/services/:id/integrations/:integration_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceIntegrationParams,
    headers: ServicesModel.updateServiceIntegrationHeaders,
    body: ServicesModel.updateServiceIntegrationBody,
    response: {
      200: ServicesModel.updateServiceIntegrationResponse200,
      400: ServicesModel.updateServiceIntegrationResponse400,
      401: ServicesModel.updateServiceIntegrationResponse401,
      403: ServicesModel.updateServiceIntegrationResponse403,
      404: ServicesModel.updateServiceIntegrationResponse404,
      429: ServicesModel.updateServiceIntegrationResponse429,
    },
    detail: {
      tags: ['Services'],
      summary: 'Update an existing integration',
      description:
        'Update an integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateServiceIntegration',
    },
  })
  .get('/services/:id/rules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.listServiceEventRulesParams,
    query: ServicesModel.listServiceEventRulesQuery,
    headers: ServicesModel.listServiceEventRulesHeaders,
    response: {
      200: ServicesModel.listServiceEventRulesResponse200,
      401: ServicesModel.listServiceEventRulesResponse401,
      403: ServicesModel.listServiceEventRulesResponse403,
      404: ServicesModel.listServiceEventRulesResponse404,
    },
    detail: {
      tags: ['Services'],
      summary: "List Service's Event Rules",
      description:
        'List Event Rules on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listServiceEventRules',
    },
  })
  .post('/services/:id/rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createServiceEventRuleParams,
    headers: ServicesModel.createServiceEventRuleHeaders,
    body: ServicesModel.createServiceEventRuleBody,
    response: {
      201: ServicesModel.createServiceEventRuleResponse201,
      400: ServicesModel.createServiceEventRuleResponse400,
      401: ServicesModel.createServiceEventRuleResponse401,
      403: ServicesModel.createServiceEventRuleResponse403,
      404: ServicesModel.createServiceEventRuleResponse404,
      409: ServicesModel.createServiceEventRuleResponse409,
    },
    detail: {
      tags: ['Services'],
      summary: 'Create an Event Rule on a Service',
      description:
        'Create a new Event Rule on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createServiceEventRule',
    },
  })
  .post('/services/:id/rules/convert', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.convertServiceEventRulesToEventOrchestrationParams,
    headers: ServicesModel.convertServiceEventRulesToEventOrchestrationHeaders,
    response: {
      200: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse200,
      400: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse400,
      401: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse401,
      403: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse403,
      404: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse404,
      405: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse405,
      409: ServicesModel.convertServiceEventRulesToEventOrchestrationResponse409,
    },
    detail: {
      tags: ['Services'],
      summary: "Convert a Service's Event Rules into Event Orchestration Rules",
      description:
        "Convert this Service's Event Rules into functionally equivalent Event Orchestration Rules.\n\nSending a request to this API endpoint has several effects:\n\n1. Automatically creates Event Orchestration Rules for this Service that will behave identically as this Service's currently configured Event Rules.\n2. Makes all existing Event Rules for this Service read-only. All future updates need to be made via the newly created Event Orchestration rules.\n\nSending a request to this API endpoint will **not** change how future events will be processed. If past events for this Service have been evaluated via Event Rules then new events sent to this Service will also continue to be evaluated via the (now read-only) Event Rules. To change this Service so that new events start being evaluated via the newly created Event Orchestration Rules use the [Update the Service Orchestration active status for a Service API](https://developer.pagerduty.com/api-reference/855659be83d9e-update-the-service-orchestration-active-status-for-a-service).\n\n> ### End-of-life\n> Event Rules will end-of-life soon. We highly recommend that you use this API to [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n",
      operationId: 'convertServiceEventRulesToEventOrchestration',
    },
  })
  .get('/services/:id/rules/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceEventRuleParams,
    headers: ServicesModel.getServiceEventRuleHeaders,
    response: {
      200: ServicesModel.getServiceEventRuleResponse200,
      400: ServicesModel.getServiceEventRuleResponse400,
      401: ServicesModel.getServiceEventRuleResponse401,
      403: ServicesModel.getServiceEventRuleResponse403,
      404: ServicesModel.getServiceEventRuleResponse404,
    },
    detail: {
      tags: ['Services'],
      summary: 'Get an Event Rule from a Service',
      description:
        'Get an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getServiceEventRule',
    },
  })
  .put('/services/:id/rules/:rule_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceEventRuleParams,
    headers: ServicesModel.updateServiceEventRuleHeaders,
    body: ServicesModel.updateServiceEventRuleBody,
    response: {
      200: ServicesModel.updateServiceEventRuleResponse200,
      400: ServicesModel.updateServiceEventRuleResponse400,
      401: ServicesModel.updateServiceEventRuleResponse401,
      403: ServicesModel.updateServiceEventRuleResponse403,
      404: ServicesModel.updateServiceEventRuleResponse404,
      405: ServicesModel.updateServiceEventRuleResponse405,
      409: ServicesModel.updateServiceEventRuleResponse409,
    },
    detail: {
      tags: ['Services'],
      summary: 'Update an Event Rule on a Service',
      description:
        'Update an Event Rule on a Service. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateServiceEventRule',
    },
  })
  .delete('/services/:id/rules/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteServiceEventRuleParams,
    headers: ServicesModel.deleteServiceEventRuleHeaders,
    response: {
      204: t.Void(),
      400: ServicesModel.deleteServiceEventRuleResponse400,
      401: ServicesModel.deleteServiceEventRuleResponse401,
      403: ServicesModel.deleteServiceEventRuleResponse403,
      404: ServicesModel.deleteServiceEventRuleResponse404,
      405: ServicesModel.deleteServiceEventRuleResponse405,
      409: ServicesModel.deleteServiceEventRuleResponse409,
    },
    detail: {
      tags: ['Services'],
      summary: 'Delete an Event Rule from a Service',
      description:
        'Delete an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'deleteServiceEventRule',
    },
  })
  .get('/services/custom_fields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.listServiceCustomFieldsQuery,
    headers: ServicesModel.listServiceCustomFieldsHeaders,
    response: {
      200: ServicesModel.listServiceCustomFieldsResponse200,
      400: ServicesModel.listServiceCustomFieldsResponse400,
      500: ServicesModel.listServiceCustomFieldsResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'List Fields',
      description:
        'List Custom Fields available for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'listServiceCustomFields',
    },
  })
  .post('/services/custom_fields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServicesModel.createServiceCustomFieldHeaders,
    body: ServicesModel.createServiceCustomFieldBody,
    response: {
      201: ServicesModel.createServiceCustomFieldResponse201,
      400: ServicesModel.createServiceCustomFieldResponse400,
      403: ServicesModel.createServiceCustomFieldResponse403,
      500: ServicesModel.createServiceCustomFieldResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'Create a Field',
      description:
        'Creates a new Custom Field for Services, along with the Field Options if provided.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'createServiceCustomField',
    },
  })
  .get('/services/custom_fields/:field_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceCustomFieldParams,
    query: ServicesModel.getServiceCustomFieldQuery,
    headers: ServicesModel.getServiceCustomFieldHeaders,
    response: {
      200: ServicesModel.getServiceCustomFieldResponse200,
      403: ServicesModel.getServiceCustomFieldResponse403,
      404: ServicesModel.getServiceCustomFieldResponse404,
      500: ServicesModel.getServiceCustomFieldResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'Get a Field',
      description:
        'Show detailed information about a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'getServiceCustomField',
    },
  })
  .put('/services/custom_fields/:field_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceCustomFieldParams,
    headers: ServicesModel.updateServiceCustomFieldHeaders,
    body: ServicesModel.updateServiceCustomFieldBody,
    response: {
      200: ServicesModel.updateServiceCustomFieldResponse200,
      400: ServicesModel.updateServiceCustomFieldResponse400,
      403: ServicesModel.updateServiceCustomFieldResponse403,
      404: ServicesModel.updateServiceCustomFieldResponse404,
      500: ServicesModel.updateServiceCustomFieldResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'Update a Field',
      description:
        'Update a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'updateServiceCustomField',
    },
  })
  .delete('/services/custom_fields/:field_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteServiceCustomFieldParams,
    headers: ServicesModel.deleteServiceCustomFieldHeaders,
    response: {
      204: t.Void(),
      400: ServicesModel.deleteServiceCustomFieldResponse400,
      403: ServicesModel.deleteServiceCustomFieldResponse403,
      404: ServicesModel.deleteServiceCustomFieldResponse404,
      500: ServicesModel.deleteServiceCustomFieldResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'Delete a Field',
      description:
        'Delete a Custom Field from Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'deleteServiceCustomField',
    },
  })
  .get('/services/custom_fields/:field_id/field_options', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.listServiceCustomFieldOptionsParams,
    headers: ServicesModel.listServiceCustomFieldOptionsHeaders,
    response: {
      200: ServicesModel.listServiceCustomFieldOptionsResponse200,
      400: ServicesModel.listServiceCustomFieldOptionsResponse400,
      403: ServicesModel.listServiceCustomFieldOptionsResponse403,
      404: ServicesModel.listServiceCustomFieldOptionsResponse404,
      500: ServicesModel.listServiceCustomFieldOptionsResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'List Field Options',
      description:
        'List all options for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'listServiceCustomFieldOptions',
    },
  })
  .post('/services/custom_fields/:field_id/field_options', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createServiceCustomFieldOptionParams,
    headers: ServicesModel.createServiceCustomFieldOptionHeaders,
    body: ServicesModel.createServiceCustomFieldOptionBody,
    response: {
      201: ServicesModel.createServiceCustomFieldOptionResponse201,
      400: ServicesModel.createServiceCustomFieldOptionResponse400,
      403: ServicesModel.createServiceCustomFieldOptionResponse403,
      404: ServicesModel.createServiceCustomFieldOptionResponse404,
      500: ServicesModel.createServiceCustomFieldOptionResponse500,
    },
    detail: {
      tags: ['Service Custom Fields'],
      summary: 'Create a Field Option',
      description:
        'Create a new option for the given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'createServiceCustomFieldOption',
    },
  })
  .get(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServiceCustomFieldOptionParams,
      headers: ServicesModel.getServiceCustomFieldOptionHeaders,
      response: {
        200: ServicesModel.getServiceCustomFieldOptionResponse200,
        400: ServicesModel.getServiceCustomFieldOptionResponse400,
        403: ServicesModel.getServiceCustomFieldOptionResponse403,
        404: ServicesModel.getServiceCustomFieldOptionResponse404,
        500: ServicesModel.getServiceCustomFieldOptionResponse500,
      },
      detail: {
        tags: ['Service Custom Fields'],
        summary: 'Get a Field Option',
        description:
          'Get a field option for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
        operationId: 'getServiceCustomFieldOption',
      },
    },
  )
  .put(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.updateServiceCustomFieldOptionParams,
      headers: ServicesModel.updateServiceCustomFieldOptionHeaders,
      body: ServicesModel.updateServiceCustomFieldOptionBody,
      response: {
        200: ServicesModel.updateServiceCustomFieldOptionResponse200,
        400: ServicesModel.updateServiceCustomFieldOptionResponse400,
        403: ServicesModel.updateServiceCustomFieldOptionResponse403,
        404: ServicesModel.updateServiceCustomFieldOptionResponse404,
        500: ServicesModel.updateServiceCustomFieldOptionResponse500,
      },
      detail: {
        tags: ['Service Custom Fields'],
        summary: 'Update a Field Option',
        description:
          'Update a field option for a given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'updateServiceCustomFieldOption',
      },
    },
  )
  .delete(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServiceCustomFieldOptionParams,
      headers: ServicesModel.deleteServiceCustomFieldOptionHeaders,
      response: {
        204: t.Void(),
        400: ServicesModel.deleteServiceCustomFieldOptionResponse400,
        403: ServicesModel.deleteServiceCustomFieldOptionResponse403,
        404: ServicesModel.deleteServiceCustomFieldOptionResponse404,
        500: ServicesModel.deleteServiceCustomFieldOptionResponse500,
      },
      detail: {
        tags: ['Service Custom Fields'],
        summary: 'Delete a Field Option',
        description: 'Delete a field option.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'deleteServiceCustomFieldOption',
      },
    },
  )
  .get('/services/:id/custom_fields/values', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getServiceCustomFieldValuesParams,
    headers: ServicesModel.getServiceCustomFieldValuesHeaders,
    response: {
      200: ServicesModel.getServiceCustomFieldValuesResponse200,
      403: ServicesModel.getServiceCustomFieldValuesResponse403,
      404: ServicesModel.getServiceCustomFieldValuesResponse404,
      500: ServicesModel.getServiceCustomFieldValuesResponse500,
    },
    detail: {
      tags: ['Services'],
      summary: 'Get Custom Field Values',
      description:
        'Get custom field values for a service.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getServiceCustomFieldValues',
    },
  })
  .put('/services/:id/custom_fields/values', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceCustomFieldValuesParams,
    headers: ServicesModel.updateServiceCustomFieldValuesHeaders,
    body: ServicesModel.updateServiceCustomFieldValuesBody,
    response: {
      201: ServicesModel.updateServiceCustomFieldValuesResponse201,
      400: ServicesModel.updateServiceCustomFieldValuesResponse400,
      403: ServicesModel.updateServiceCustomFieldValuesResponse403,
      404: ServicesModel.updateServiceCustomFieldValuesResponse404,
      500: ServicesModel.updateServiceCustomFieldValuesResponse500,
    },
    detail: {
      tags: ['Services'],
      summary: 'Update Custom Field Values',
      description:
        'Set custom field values for a service.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateServiceCustomFieldValues',
    },
  })
  .get('/services/:id/enablements', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.listServiceFeatureEnablementsParams,
    headers: ServicesModel.listServiceFeatureEnablementsHeaders,
    response: {
      200: ServicesModel.listServiceFeatureEnablementsResponse200,
      403: ServicesModel.listServiceFeatureEnablementsResponse403,
      404: ServicesModel.listServiceFeatureEnablementsResponse404,
      500: ServicesModel.listServiceFeatureEnablementsResponse500,
    },
    detail: {
      tags: ['Services'],
      summary: 'Get Enablements for a Service',
      description:
        'List all feature enablement settings for a service. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every service will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listServiceFeatureEnablements',
    },
  })
  .put('/services/:id/enablements/:feature_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.updateServiceFeatureEnablementParams,
    headers: ServicesModel.updateServiceFeatureEnablementHeaders,
    body: ServicesModel.updateServiceFeatureEnablementBody,
    response: {
      200: ServicesModel.updateServiceFeatureEnablementResponse200,
      400: ServicesModel.updateServiceFeatureEnablementResponse400,
      403: ServicesModel.updateServiceFeatureEnablementResponse403,
      404: ServicesModel.updateServiceFeatureEnablementResponse404,
      500: ServicesModel.updateServiceFeatureEnablementResponse500,
    },
    detail: {
      tags: ['Services'],
      summary: 'Update an Enablement for a Service',
      description:
        'Update the feature enablement setting for a specific product addon on a service. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateServiceFeatureEnablement',
    },
  })
