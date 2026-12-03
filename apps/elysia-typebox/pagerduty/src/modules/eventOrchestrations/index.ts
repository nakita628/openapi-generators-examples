import { Elysia, t } from 'elysia'
import {
  FeatureEnablementSchema,
  OrchestrationSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  PaginationSchema,
  ServiceOrchestrationSchema,
} from '../../components/schemas'
import { EventOrchestrationsModel } from './model'

export const eventOrchestrations = new Elysia()
  .model({
    FeatureEnablement: FeatureEnablementSchema,
    Orchestration: OrchestrationSchema,
    OrchestrationCacheVariableExternalData: OrchestrationCacheVariableExternalDataSchema,
    OrchestrationCacheVariableRecentValue: OrchestrationCacheVariableRecentValueSchema,
    OrchestrationCacheVariableTriggerEventCount: OrchestrationCacheVariableTriggerEventCountSchema,
    OrchestrationGlobal: OrchestrationGlobalSchema,
    OrchestrationIntegration: OrchestrationIntegrationSchema,
    OrchestrationRouter: OrchestrationRouterSchema,
    OrchestrationUnrouted: OrchestrationUnroutedSchema,
    OrchestrationWarningIneligible: OrchestrationWarningIneligibleSchema,
    OrchestrationWarningInvalidData: OrchestrationWarningInvalidDataSchema,
    Pagination: PaginationSchema,
    ServiceOrchestration: ServiceOrchestrationSchema,
  })
  .get('/event_orchestrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventOrchestrationsModel.listEventOrchestrationsQuery,
    headers: EventOrchestrationsModel.listEventOrchestrationsHeaders,
    response: {
      200: EventOrchestrationsModel.listEventOrchestrationsResponse200,
      401: EventOrchestrationsModel.listEventOrchestrationsResponse401,
      403: EventOrchestrationsModel.listEventOrchestrationsResponse403,
      404: EventOrchestrationsModel.listEventOrchestrationsResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'List Event Orchestrations',
      description:
        "List all Global Event Orchestrations on an Account.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      operationId: 'listEventOrchestrations',
    },
  })
  .post('/event_orchestrations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EventOrchestrationsModel.postOrchestrationHeaders,
    body: EventOrchestrationsModel.postOrchestrationBody,
    response: {
      201: EventOrchestrationsModel.postOrchestrationResponse201,
      400: EventOrchestrationsModel.postOrchestrationResponse400,
      401: EventOrchestrationsModel.postOrchestrationResponse401,
      403: EventOrchestrationsModel.postOrchestrationResponse403,
      404: EventOrchestrationsModel.postOrchestrationResponse404,
      405: EventOrchestrationsModel.postOrchestrationResponse405,
      409: EventOrchestrationsModel.postOrchestrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Create an Orchestration',
      description:
        "Create a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'postOrchestration',
    },
  })
  .get('/event_orchestrations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchestrationParams,
    headers: EventOrchestrationsModel.getOrchestrationHeaders,
    response: {
      200: EventOrchestrationsModel.getOrchestrationResponse200,
      400: EventOrchestrationsModel.getOrchestrationResponse400,
      401: EventOrchestrationsModel.getOrchestrationResponse401,
      403: EventOrchestrationsModel.getOrchestrationResponse403,
      404: EventOrchestrationsModel.getOrchestrationResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get an Orchestration',
      description:
        "Get a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      operationId: 'getOrchestration',
    },
  })
  .put('/event_orchestrations/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchestrationParams,
    headers: EventOrchestrationsModel.updateOrchestrationHeaders,
    body: EventOrchestrationsModel.updateOrchestrationBody,
    response: {
      200: EventOrchestrationsModel.updateOrchestrationResponse200,
      400: EventOrchestrationsModel.updateOrchestrationResponse400,
      401: EventOrchestrationsModel.updateOrchestrationResponse401,
      403: EventOrchestrationsModel.updateOrchestrationResponse403,
      404: EventOrchestrationsModel.updateOrchestrationResponse404,
      405: EventOrchestrationsModel.updateOrchestrationResponse405,
      409: EventOrchestrationsModel.updateOrchestrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update an Orchestration',
      description:
        "Update a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'updateOrchestration',
    },
  })
  .delete('/event_orchestrations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.deleteOrchestrationParams,
    headers: EventOrchestrationsModel.deleteOrchestrationHeaders,
    response: {
      204: t.Void(),
      400: EventOrchestrationsModel.deleteOrchestrationResponse400,
      401: EventOrchestrationsModel.deleteOrchestrationResponse401,
      403: EventOrchestrationsModel.deleteOrchestrationResponse403,
      404: EventOrchestrationsModel.deleteOrchestrationResponse404,
      405: EventOrchestrationsModel.deleteOrchestrationResponse405,
      409: EventOrchestrationsModel.deleteOrchestrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Delete an Orchestration',
      description:
        "Delete a Global Event Orchestration.\n\nOnce deleted, you will no longer be able to ingest events into PagerDuty using this Orchestration's Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'deleteOrchestration',
    },
  })
  .get('/event_orchestrations/:id/integrations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.listOrchestrationIntegrationsParams,
    headers: EventOrchestrationsModel.listOrchestrationIntegrationsHeaders,
    response: {
      200: EventOrchestrationsModel.listOrchestrationIntegrationsResponse200,
      400: EventOrchestrationsModel.listOrchestrationIntegrationsResponse400,
      401: EventOrchestrationsModel.listOrchestrationIntegrationsResponse401,
      403: EventOrchestrationsModel.listOrchestrationIntegrationsResponse403,
      405: EventOrchestrationsModel.listOrchestrationIntegrationsResponse405,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'List Integrations for an Event Orchestration',
      description:
        'List the Integrations associated with this Event Orchestrations.\n\nYou can use a Routing Key from these Integrations to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      operationId: 'listOrchestrationIntegrations',
    },
  })
  .post('/event_orchestrations/:id/integrations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.postOrchestrationIntegrationParams,
    headers: EventOrchestrationsModel.postOrchestrationIntegrationHeaders,
    body: EventOrchestrationsModel.postOrchestrationIntegrationBody,
    response: {
      201: EventOrchestrationsModel.postOrchestrationIntegrationResponse201,
      400: EventOrchestrationsModel.postOrchestrationIntegrationResponse400,
      401: EventOrchestrationsModel.postOrchestrationIntegrationResponse401,
      403: EventOrchestrationsModel.postOrchestrationIntegrationResponse403,
      404: EventOrchestrationsModel.postOrchestrationIntegrationResponse404,
      405: EventOrchestrationsModel.postOrchestrationIntegrationResponse405,
      409: EventOrchestrationsModel.postOrchestrationIntegrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Create an Integration for an Event Orchestration',
      description:
        'Create an Integration associated with this Event Orchestration.\n\nYou can then use the Routing Key from this new Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      operationId: 'postOrchestrationIntegration',
    },
  })
  .get('/event_orchestrations/:id/integrations/:integration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchestrationIntegrationParams,
    headers: EventOrchestrationsModel.getOrchestrationIntegrationHeaders,
    response: {
      200: EventOrchestrationsModel.getOrchestrationIntegrationResponse200,
      400: EventOrchestrationsModel.getOrchestrationIntegrationResponse400,
      401: EventOrchestrationsModel.getOrchestrationIntegrationResponse401,
      403: EventOrchestrationsModel.getOrchestrationIntegrationResponse403,
      405: EventOrchestrationsModel.getOrchestrationIntegrationResponse405,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get an Integration for an Event Orchestration',
      description:
        'Get an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      operationId: 'getOrchestrationIntegration',
    },
  })
  .put(
    '/event_orchestrations/:id/integrations/:integration_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.updateOrchestrationIntegrationParams,
      headers: EventOrchestrationsModel.updateOrchestrationIntegrationHeaders,
      body: EventOrchestrationsModel.updateOrchestrationIntegrationBody,
      response: {
        200: EventOrchestrationsModel.updateOrchestrationIntegrationResponse200,
        400: EventOrchestrationsModel.updateOrchestrationIntegrationResponse400,
        401: EventOrchestrationsModel.updateOrchestrationIntegrationResponse401,
        403: EventOrchestrationsModel.updateOrchestrationIntegrationResponse403,
        404: EventOrchestrationsModel.updateOrchestrationIntegrationResponse404,
        405: EventOrchestrationsModel.updateOrchestrationIntegrationResponse405,
        409: EventOrchestrationsModel.updateOrchestrationIntegrationResponse409,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Update an Integration for an Event Orchestration',
        description:
          'Update an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
        operationId: 'updateOrchestrationIntegration',
      },
    },
  )
  .delete('/event_orchestrations/:id/integrations/:integration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.deleteOrchestrationIntegrationParams,
    headers: EventOrchestrationsModel.deleteOrchestrationIntegrationHeaders,
    response: {
      204: t.Void(),
      401: EventOrchestrationsModel.deleteOrchestrationIntegrationResponse401,
      403: EventOrchestrationsModel.deleteOrchestrationIntegrationResponse403,
      404: EventOrchestrationsModel.deleteOrchestrationIntegrationResponse404,
      405: EventOrchestrationsModel.deleteOrchestrationIntegrationResponse405,
      409: EventOrchestrationsModel.deleteOrchestrationIntegrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Delete an Integration for an Event Orchestration',
      description:
        'Delete an Integration and its associated Routing Key.\n\nOnce deleted, PagerDuty will drop all future events sent to PagerDuty using the Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      operationId: 'deleteOrchestrationIntegration',
    },
  })
  .post('/event_orchestrations/:id/integrations/migration', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.migrateOrchestrationIntegrationParams,
    headers: EventOrchestrationsModel.migrateOrchestrationIntegrationHeaders,
    body: EventOrchestrationsModel.migrateOrchestrationIntegrationBody,
    response: {
      200: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse200,
      400: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse400,
      401: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse401,
      403: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse403,
      404: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse404,
      405: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse405,
      409: EventOrchestrationsModel.migrateOrchestrationIntegrationResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Migrate an Integration from one Event Orchestration to another',
      description:
        "Move an Integration and its Routing Key from the Event Orchestration specified in the request payload, to the Event Orchestration specified in the request URL.\n\nAny future events sent to this Integration's Routing Key will be processed by this Event Orchestration's Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'migrateOrchestrationIntegration',
    },
  })
  .get('/event_orchestrations/:id/global', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchPathGlobalParams,
    headers: EventOrchestrationsModel.getOrchPathGlobalHeaders,
    response: {
      200: 'OrchestrationGlobal',
      400: EventOrchestrationsModel.getOrchPathGlobalResponse400,
      401: EventOrchestrationsModel.getOrchPathGlobalResponse401,
      403: EventOrchestrationsModel.getOrchPathGlobalResponse403,
      404: EventOrchestrationsModel.getOrchPathGlobalResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get the Global Orchestration for an Event Orchestration',
      description:
        'Get the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      operationId: 'getOrchPathGlobal',
    },
  })
  .put('/event_orchestrations/:id/global', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchPathGlobalParams,
    headers: EventOrchestrationsModel.updateOrchPathGlobalHeaders,
    body: 'OrchestrationGlobal',
    response: {
      200: EventOrchestrationsModel.updateOrchPathGlobalResponse200,
      400: EventOrchestrationsModel.updateOrchPathGlobalResponse400,
      401: EventOrchestrationsModel.updateOrchPathGlobalResponse401,
      403: EventOrchestrationsModel.updateOrchPathGlobalResponse403,
      404: EventOrchestrationsModel.updateOrchPathGlobalResponse404,
      405: EventOrchestrationsModel.updateOrchPathGlobalResponse405,
      409: EventOrchestrationsModel.updateOrchPathGlobalResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update the Global Orchestration for an Event Orchestration',
      description:
        'Update the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      operationId: 'updateOrchPathGlobal',
    },
  })
  .get('/event_orchestrations/:id/router', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchPathRouterParams,
    headers: EventOrchestrationsModel.getOrchPathRouterHeaders,
    response: {
      200: 'OrchestrationRouter',
      400: EventOrchestrationsModel.getOrchPathRouterResponse400,
      401: EventOrchestrationsModel.getOrchPathRouterResponse401,
      403: EventOrchestrationsModel.getOrchPathRouterResponse403,
      404: EventOrchestrationsModel.getOrchPathRouterResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get the Router for an Event Orchestration',
      description:
        "Get a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      operationId: 'getOrchPathRouter',
    },
  })
  .put('/event_orchestrations/:id/router', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchPathRouterParams,
    headers: EventOrchestrationsModel.updateOrchPathRouterHeaders,
    body: 'OrchestrationRouter',
    response: {
      200: EventOrchestrationsModel.updateOrchPathRouterResponse200,
      400: EventOrchestrationsModel.updateOrchPathRouterResponse400,
      401: EventOrchestrationsModel.updateOrchPathRouterResponse401,
      403: EventOrchestrationsModel.updateOrchPathRouterResponse403,
      404: EventOrchestrationsModel.updateOrchPathRouterResponse404,
      405: EventOrchestrationsModel.updateOrchPathRouterResponse405,
      409: EventOrchestrationsModel.updateOrchPathRouterResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update the Router for an Event Orchestration',
      description:
        "Update a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'updateOrchPathRouter',
    },
  })
  .get('/event_orchestrations/:id/unrouted', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchPathUnroutedParams,
    headers: EventOrchestrationsModel.getOrchPathUnroutedHeaders,
    response: {
      200: 'OrchestrationUnrouted',
      400: EventOrchestrationsModel.getOrchPathUnroutedResponse400,
      401: EventOrchestrationsModel.getOrchPathUnroutedResponse401,
      403: EventOrchestrationsModel.getOrchPathUnroutedResponse403,
      404: EventOrchestrationsModel.getOrchPathUnroutedResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get the Unrouted Orchestration for an Event Orchestration',
      description:
        "Get a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      operationId: 'getOrchPathUnrouted',
    },
  })
  .put('/event_orchestrations/:id/unrouted', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchPathUnroutedParams,
    headers: EventOrchestrationsModel.updateOrchPathUnroutedHeaders,
    body: 'OrchestrationUnrouted',
    response: {
      200: EventOrchestrationsModel.updateOrchPathUnroutedResponse200,
      400: EventOrchestrationsModel.updateOrchPathUnroutedResponse400,
      401: EventOrchestrationsModel.updateOrchPathUnroutedResponse401,
      403: EventOrchestrationsModel.updateOrchPathUnroutedResponse403,
      404: EventOrchestrationsModel.updateOrchPathUnroutedResponse404,
      405: EventOrchestrationsModel.updateOrchPathUnroutedResponse405,
      409: EventOrchestrationsModel.updateOrchPathUnroutedResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update the Unrouted Orchestration for an Event Orchestration',
      description:
        "Update a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      operationId: 'updateOrchPathUnrouted',
    },
  })
  .get('/event_orchestrations/services/:service_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchPathServiceParams,
    query: EventOrchestrationsModel.getOrchPathServiceQuery,
    headers: EventOrchestrationsModel.getOrchPathServiceHeaders,
    response: {
      200: 'ServiceOrchestration',
      400: EventOrchestrationsModel.getOrchPathServiceResponse400,
      401: EventOrchestrationsModel.getOrchPathServiceResponse401,
      403: EventOrchestrationsModel.getOrchPathServiceResponse403,
      404: EventOrchestrationsModel.getOrchPathServiceResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get the Service Orchestration for a Service',
      description:
        'Get a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getOrchPathService',
    },
  })
  .put('/event_orchestrations/services/:service_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchPathServiceParams,
    headers: EventOrchestrationsModel.updateOrchPathServiceHeaders,
    body: 'ServiceOrchestration',
    response: {
      200: EventOrchestrationsModel.updateOrchPathServiceResponse200,
      400: EventOrchestrationsModel.updateOrchPathServiceResponse400,
      401: EventOrchestrationsModel.updateOrchPathServiceResponse401,
      403: EventOrchestrationsModel.updateOrchPathServiceResponse403,
      404: EventOrchestrationsModel.updateOrchPathServiceResponse404,
      405: EventOrchestrationsModel.updateOrchPathServiceResponse405,
      409: EventOrchestrationsModel.updateOrchPathServiceResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update the Service Orchestration for a Service',
      description:
        'Update a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateOrchPathService',
    },
  })
  .get('/event_orchestrations/services/:service_id/active', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.getOrchActiveStatusParams,
    headers: EventOrchestrationsModel.getOrchActiveStatusHeaders,
    response: {
      200: EventOrchestrationsModel.getOrchActiveStatusResponse200,
      400: EventOrchestrationsModel.getOrchActiveStatusResponse400,
      401: EventOrchestrationsModel.getOrchActiveStatusResponse401,
      403: EventOrchestrationsModel.getOrchActiveStatusResponse403,
      404: EventOrchestrationsModel.getOrchActiveStatusResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Get the Service Orchestration active status for a Service',
      description:
        "Get a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n",
      operationId: 'getOrchActiveStatus',
    },
  })
  .put('/event_orchestrations/services/:service_id/active', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateOrchActiveStatusParams,
    headers: EventOrchestrationsModel.updateOrchActiveStatusHeaders,
    body: EventOrchestrationsModel.updateOrchActiveStatusBody,
    response: {
      200: EventOrchestrationsModel.updateOrchActiveStatusResponse200,
      400: EventOrchestrationsModel.updateOrchActiveStatusResponse400,
      401: EventOrchestrationsModel.updateOrchActiveStatusResponse401,
      403: EventOrchestrationsModel.updateOrchActiveStatusResponse403,
      404: EventOrchestrationsModel.updateOrchActiveStatusResponse404,
      405: EventOrchestrationsModel.updateOrchActiveStatusResponse405,
      409: EventOrchestrationsModel.updateOrchActiveStatusResponse409,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update the Service Orchestration active status for a Service',
      description:
        "Update a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n",
      operationId: 'updateOrchActiveStatus',
    },
  })
  .get('/event_orchestrations/:id/cache_variables', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.listCacheVarOnGlobalOrchParams,
    headers: EventOrchestrationsModel.listCacheVarOnGlobalOrchHeaders,
    response: {
      200: EventOrchestrationsModel.listCacheVarOnGlobalOrchResponse200,
      400: EventOrchestrationsModel.listCacheVarOnGlobalOrchResponse400,
      401: EventOrchestrationsModel.listCacheVarOnGlobalOrchResponse401,
      403: EventOrchestrationsModel.listCacheVarOnGlobalOrchResponse403,
      404: EventOrchestrationsModel.listCacheVarOnGlobalOrchResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'List Cache Variables for a Global Event Orchestration',
      description:
        'List Cache Variables for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      operationId: 'listCacheVarOnGlobalOrch',
    },
  })
  .post('/event_orchestrations/:id/cache_variables', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.createCacheVarOnGlobalOrchParams,
    headers: EventOrchestrationsModel.createCacheVarOnGlobalOrchHeaders,
    body: EventOrchestrationsModel.createCacheVarOnGlobalOrchBody,
    response: {
      200: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse200,
      400: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse400,
      401: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse401,
      403: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse403,
      404: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse404,
      405: EventOrchestrationsModel.createCacheVarOnGlobalOrchResponse405,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Create a Cache Variable for a Global Event Orchestration',
      description:
        'Create a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      operationId: 'createCacheVarOnGlobalOrch',
    },
  })
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.getCacheVarOnGlobalOrchParams,
      headers: EventOrchestrationsModel.getCacheVarOnGlobalOrchHeaders,
      response: {
        200: EventOrchestrationsModel.getCacheVarOnGlobalOrchResponse200,
        400: EventOrchestrationsModel.getCacheVarOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.getCacheVarOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.getCacheVarOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.getCacheVarOnGlobalOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Get a Cache Variable for a Global Event Orchestration',
        description:
          'Get a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
        operationId: 'getCacheVarOnGlobalOrch',
      },
    },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.updateCacheVarOnGlobalOrchParams,
      headers: EventOrchestrationsModel.updateCacheVarOnGlobalOrchHeaders,
      body: EventOrchestrationsModel.updateCacheVarOnGlobalOrchBody,
      response: {
        200: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse200,
        400: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse404,
        405: EventOrchestrationsModel.updateCacheVarOnGlobalOrchResponse405,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Update a Cache Variable for a Global Event Orchestration',
        description:
          'Update a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
        operationId: 'updateCacheVarOnGlobalOrch',
      },
    },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchParams,
      headers: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchHeaders,
      response: {
        204: t.Void(),
        400: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.deleteCacheVarOnGlobalOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Delete a Cache Variable for a Global Event Orchestration',
        description:
          'Delete a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
        operationId: 'deleteCacheVarOnGlobalOrch',
      },
    },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchParams,
      headers: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchHeaders,
      response: {
        200: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchResponse200,
        400: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.getExternalDataCacheVarDataOnGlobalOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Get Data for an External Data Cache Variable on a Global Event Orchestration',
        description:
          'Get the data for an `external_data` type Cache Variable on a Global Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
        operationId: 'getExternalDataCacheVarDataOnGlobalOrch',
      },
    },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchParams,
      headers: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchHeaders,
      body: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchBody,
      response: {
        200: t.Void(),
        400: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchResponse404,
        405: EventOrchestrationsModel.updateExternalDataCacheVarDataOnGlobalOrchResponse405,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Update Data for an External Data Cache Variable on a Global Event Orchestration',
        description:
          'Update data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
        operationId: 'updateExternalDataCacheVarDataOnGlobalOrch',
      },
    },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchParams,
      headers: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchHeaders,
      response: {
        204: t.Void(),
        400: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchResponse400,
        401: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchResponse401,
        403: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchResponse403,
        404: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnGlobalOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Delete Data for an External Data Cache Variable on a Global Event Orchestration',
        description:
          'Delete data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
        operationId: 'deleteExternalDataCacheVarDataOnGlobalOrch',
      },
    },
  )
  .get('/event_orchestrations/services/:service_id/cache_variables', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.listCacheVarOnServiceOrchParams,
    headers: EventOrchestrationsModel.listCacheVarOnServiceOrchHeaders,
    response: {
      200: EventOrchestrationsModel.listCacheVarOnServiceOrchResponse200,
      400: EventOrchestrationsModel.listCacheVarOnServiceOrchResponse400,
      401: EventOrchestrationsModel.listCacheVarOnServiceOrchResponse401,
      403: EventOrchestrationsModel.listCacheVarOnServiceOrchResponse403,
      404: EventOrchestrationsModel.listCacheVarOnServiceOrchResponse404,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'List Cache Variables for a Service Event Orchestration',
      description:
        'List Cache Variables for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listCacheVarOnServiceOrch',
    },
  })
  .post(
    '/event_orchestrations/services/:service_id/cache_variables',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.createCacheVarOnServiceOrchParams,
      headers: EventOrchestrationsModel.createCacheVarOnServiceOrchHeaders,
      body: EventOrchestrationsModel.createCacheVarOnServiceOrchBody,
      response: {
        200: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse200,
        400: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse400,
        401: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse401,
        403: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse403,
        404: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse404,
        405: EventOrchestrationsModel.createCacheVarOnServiceOrchResponse405,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Create a Cache Variable for a Service Event Orchestration',
        description:
          'Create a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
        operationId: 'createCacheVarOnServiceOrch',
      },
    },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.getCacheVarOnServiceOrchParams,
      headers: EventOrchestrationsModel.getCacheVarOnServiceOrchHeaders,
      response: {
        200: EventOrchestrationsModel.getCacheVarOnServiceOrchResponse200,
        400: EventOrchestrationsModel.getCacheVarOnServiceOrchResponse400,
        401: EventOrchestrationsModel.getCacheVarOnServiceOrchResponse401,
        403: EventOrchestrationsModel.getCacheVarOnServiceOrchResponse403,
        404: EventOrchestrationsModel.getCacheVarOnServiceOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Get a Cache Variable for a Service Event Orchestration',
        description:
          'Get a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
        operationId: 'getCacheVarOnServiceOrch',
      },
    },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.updateCacheVarOnServiceOrchParams,
      headers: EventOrchestrationsModel.updateCacheVarOnServiceOrchHeaders,
      body: EventOrchestrationsModel.updateCacheVarOnServiceOrchBody,
      response: {
        200: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse200,
        400: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse400,
        401: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse401,
        403: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse403,
        404: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse404,
        405: EventOrchestrationsModel.updateCacheVarOnServiceOrchResponse405,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Update a Cache Variable for a Service Event Orchestration',
        description:
          'Update a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
        operationId: 'updateCacheVarOnServiceOrch',
      },
    },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.deleteCacheVarOnServiceOrchParams,
      headers: EventOrchestrationsModel.deleteCacheVarOnServiceOrchHeaders,
      response: {
        204: t.Void(),
        400: EventOrchestrationsModel.deleteCacheVarOnServiceOrchResponse400,
        401: EventOrchestrationsModel.deleteCacheVarOnServiceOrchResponse401,
        403: EventOrchestrationsModel.deleteCacheVarOnServiceOrchResponse403,
        404: EventOrchestrationsModel.deleteCacheVarOnServiceOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Delete a Cache Variable for a Service Event Orchestration',
        description:
          'Delete a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
        operationId: 'deleteCacheVarOnServiceOrch',
      },
    },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchParams,
      headers: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchHeaders,
      response: {
        200: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchResponse200,
        400: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchResponse400,
        401: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchResponse401,
        403: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchResponse403,
        404: EventOrchestrationsModel.getExternalDataCacheVarDataOnServiceOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Get Data for an External Data Cache Variable on a Service Event Orchestration',
        description:
          'Get the data for an `external_data` type Cache Variable for a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.read`\n',
        operationId: 'getExternalDataCacheVarDataOnServiceOrch',
      },
    },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchParams,
      headers: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchHeaders,
      body: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchBody,
      response: {
        200: t.Void(),
        400: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchResponse400,
        401: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchResponse401,
        403: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchResponse403,
        404: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchResponse404,
        405: EventOrchestrationsModel.updateExternalDataCacheVarDataOnServiceOrchResponse405,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Update Data for an External Data Cache Variable on a Service Event Orchestration',
        description:
          'Update the data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
        operationId: 'updateExternalDataCacheVarDataOnServiceOrch',
      },
    },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchParams,
      headers: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchHeaders,
      response: {
        204: t.Void(),
        400: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchResponse400,
        401: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchResponse401,
        403: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchResponse403,
        404: EventOrchestrationsModel.deleteExternalDataCacheVarDataOnServiceOrchResponse404,
      },
      detail: {
        tags: ['Event Orchestrations'],
        summary: 'Delete Data for an External Data Cache Variable on a Service Event Orchestration',
        description:
          'Delete Data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
        operationId: 'deleteExternalDataCacheVarDataOnServiceOrch',
      },
    },
  )
  .get('/event_orchestrations/:id/enablements', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsParams,
    headers: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsHeaders,
    response: {
      200: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsResponse200,
      403: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsResponse403,
      404: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsResponse404,
      500: EventOrchestrationsModel.listEventOrchestrationFeatureEnablementsResponse500,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'List Enablements for an Event Orchestration',
      description:
        'List all feature enablement settings for an Event Orchestration. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every Event Orchestration will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      operationId: 'listEventOrchestrationFeatureEnablements',
    },
  })
  .put('/event_orchestrations/:id/enablements/:feature_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsParams,
    headers: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsHeaders,
    body: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsBody,
    response: {
      200: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsResponse200,
      400: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsResponse400,
      403: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsResponse403,
      404: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsResponse404,
      500: EventOrchestrationsModel.updateEventOrchestrationFeatureEnablementsResponse500,
    },
    detail: {
      tags: ['Event Orchestrations'],
      summary: 'Update an Enablement for an Event Orchestration',
      description:
        'Update the feature enablement setting for a specific product addon on an Event Orchestration. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      operationId: 'updateEventOrchestrationFeatureEnablements',
    },
  })
