import { Elysia, t } from 'elysia'
import {
  CursorPaginationSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowTriggerSchema,
  PaginationSchema,
  ReferenceSchema,
} from '../../components/schemas'
import { IncidentWorkflowsModel } from './model'

export const incidentWorkflows = new Elysia()
  .model({
    CursorPagination: CursorPaginationSchema,
    IncidentWorkflow: IncidentWorkflowSchema,
    IncidentWorkflowAction: IncidentWorkflowActionSchema,
    IncidentWorkflowInstance: IncidentWorkflowInstanceSchema,
    IncidentWorkflowTrigger: IncidentWorkflowTriggerSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
  })
  .get('/incident_workflows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentWorkflowsModel.listIncidentWorkflowsQuery,
    headers: IncidentWorkflowsModel.listIncidentWorkflowsHeaders,
    response: {
      200: IncidentWorkflowsModel.listIncidentWorkflowsResponse200,
      400: IncidentWorkflowsModel.listIncidentWorkflowsResponse400,
      401: IncidentWorkflowsModel.listIncidentWorkflowsResponse401,
      402: IncidentWorkflowsModel.listIncidentWorkflowsResponse402,
      403: IncidentWorkflowsModel.listIncidentWorkflowsResponse403,
      429: IncidentWorkflowsModel.listIncidentWorkflowsResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'List Incident Workflows',
      description:
        'List existing Incident Workflows.\n\nThis is the best method to use to list all Incident Workflows in your account. If your use case requires listing Incident Workflows associated with a particular Service, you can use the "List Triggers" method to find Incident Workflows configured to start for Incidents in a given Service.\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'listIncidentWorkflows',
    },
  })
  .post('/incident_workflows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IncidentWorkflowsModel.postIncidentWorkflowHeaders,
    body: IncidentWorkflowsModel.postIncidentWorkflowBody,
    response: {
      201: IncidentWorkflowsModel.postIncidentWorkflowResponse201,
      400: IncidentWorkflowsModel.postIncidentWorkflowResponse400,
      401: IncidentWorkflowsModel.postIncidentWorkflowResponse401,
      402: IncidentWorkflowsModel.postIncidentWorkflowResponse402,
      403: IncidentWorkflowsModel.postIncidentWorkflowResponse403,
      429: IncidentWorkflowsModel.postIncidentWorkflowResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Create an Incident Workflow',
      description:
        'Create a new Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'postIncidentWorkflow',
    },
  })
  .get('/incident_workflows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.getIncidentWorkflowParams,
    headers: IncidentWorkflowsModel.getIncidentWorkflowHeaders,
    response: {
      201: IncidentWorkflowsModel.getIncidentWorkflowResponse201,
      400: IncidentWorkflowsModel.getIncidentWorkflowResponse400,
      401: IncidentWorkflowsModel.getIncidentWorkflowResponse401,
      402: IncidentWorkflowsModel.getIncidentWorkflowResponse402,
      403: IncidentWorkflowsModel.getIncidentWorkflowResponse403,
      404: IncidentWorkflowsModel.getIncidentWorkflowResponse404,
      429: IncidentWorkflowsModel.getIncidentWorkflowResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Get an Incident Workflow',
      description:
        'Get an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'getIncidentWorkflow',
    },
  })
  .put('/incident_workflows/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.putIncidentWorkflowParams,
    headers: IncidentWorkflowsModel.putIncidentWorkflowHeaders,
    body: IncidentWorkflowsModel.putIncidentWorkflowBody,
    response: {
      200: IncidentWorkflowsModel.putIncidentWorkflowResponse200,
      400: IncidentWorkflowsModel.putIncidentWorkflowResponse400,
      401: IncidentWorkflowsModel.putIncidentWorkflowResponse401,
      402: IncidentWorkflowsModel.putIncidentWorkflowResponse402,
      403: IncidentWorkflowsModel.putIncidentWorkflowResponse403,
      404: IncidentWorkflowsModel.putIncidentWorkflowResponse404,
      429: IncidentWorkflowsModel.putIncidentWorkflowResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Update an Incident Workflow',
      description:
        'Update an Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'putIncidentWorkflow',
    },
  })
  .delete('/incident_workflows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.deleteIncidentWorkflowParams,
    headers: IncidentWorkflowsModel.deleteIncidentWorkflowHeaders,
    response: {
      200: t.Void(),
      400: IncidentWorkflowsModel.deleteIncidentWorkflowResponse400,
      401: IncidentWorkflowsModel.deleteIncidentWorkflowResponse401,
      402: IncidentWorkflowsModel.deleteIncidentWorkflowResponse402,
      403: IncidentWorkflowsModel.deleteIncidentWorkflowResponse403,
      404: IncidentWorkflowsModel.deleteIncidentWorkflowResponse404,
      429: IncidentWorkflowsModel.deleteIncidentWorkflowResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Delete an Incident Workflow',
      description:
        'Delete an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'deleteIncidentWorkflow',
    },
  })
  .post('/incident_workflows/:id/instances', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.createIncidentWorkflowInstanceParams,
    headers: IncidentWorkflowsModel.createIncidentWorkflowInstanceHeaders,
    body: IncidentWorkflowsModel.createIncidentWorkflowInstanceBody,
    response: {
      201: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse201,
      400: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse400,
      401: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse401,
      402: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse402,
      403: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse403,
      404: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse404,
      429: IncidentWorkflowsModel.createIncidentWorkflowInstanceResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Start an Incident Workflow Instance',
      description:
        'Start an Instance of an Incident Workflow. Sometimes referred to as "triggering a workflow on an incident."\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows:instances.write`\n',
      operationId: 'createIncidentWorkflowInstance',
    },
  })
  .get('/incident_workflows/actions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentWorkflowsModel.listIncidentWorkflowActionsQuery,
    headers: IncidentWorkflowsModel.listIncidentWorkflowActionsHeaders,
    response: {
      200: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse200,
      400: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse400,
      401: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse401,
      402: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse402,
      403: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse403,
      429: IncidentWorkflowsModel.listIncidentWorkflowActionsResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'List Actions',
      description:
        'List Incident Workflow Actions\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'listIncidentWorkflowActions',
    },
  })
  .get('/incident_workflows/actions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.getIncidentWorkflowActionParams,
    headers: IncidentWorkflowsModel.getIncidentWorkflowActionHeaders,
    response: {
      200: IncidentWorkflowsModel.getIncidentWorkflowActionResponse200,
      400: IncidentWorkflowsModel.getIncidentWorkflowActionResponse400,
      401: IncidentWorkflowsModel.getIncidentWorkflowActionResponse401,
      402: IncidentWorkflowsModel.getIncidentWorkflowActionResponse402,
      403: IncidentWorkflowsModel.getIncidentWorkflowActionResponse403,
      429: IncidentWorkflowsModel.getIncidentWorkflowActionResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Get an Action',
      description:
        'Get an Incident Workflow Action\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'getIncidentWorkflowAction',
    },
  })
  .get('/incident_workflows/triggers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentWorkflowsModel.listIncidentWorkflowTriggersQuery,
    headers: IncidentWorkflowsModel.listIncidentWorkflowTriggersHeaders,
    response: {
      200: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse200,
      400: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse400,
      401: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse401,
      402: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse402,
      403: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse403,
      429: IncidentWorkflowsModel.listIncidentWorkflowTriggersResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'List Triggers',
      description:
        'List existing Incident Workflow Triggers\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'listIncidentWorkflowTriggers',
    },
  })
  .post('/incident_workflows/triggers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IncidentWorkflowsModel.createIncidentWorkflowTriggerHeaders,
    body: IncidentWorkflowsModel.createIncidentWorkflowTriggerBody,
    response: {
      201: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse201,
      400: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse400,
      401: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse401,
      402: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse402,
      403: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse403,
      404: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse404,
      429: IncidentWorkflowsModel.createIncidentWorkflowTriggerResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Create a Trigger',
      description:
        'Create new Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'createIncidentWorkflowTrigger',
    },
  })
  .get('/incident_workflows/triggers/:trigger_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.getIncidentWorkflowTriggerParams,
    headers: IncidentWorkflowsModel.getIncidentWorkflowTriggerHeaders,
    response: {
      200: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse200,
      400: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse400,
      401: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse401,
      402: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse402,
      403: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse403,
      429: IncidentWorkflowsModel.getIncidentWorkflowTriggerResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Get a Trigger',
      description:
        'Retrieve an existing Incident Workflows Trigger\n\nScoped OAuth requires: `incident_workflows.read`\n',
      operationId: 'getIncidentWorkflowTrigger',
    },
  })
  .put('/incident_workflows/triggers/:trigger_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.updateIncidentWorkflowTriggerParams,
    headers: IncidentWorkflowsModel.updateIncidentWorkflowTriggerHeaders,
    body: IncidentWorkflowsModel.updateIncidentWorkflowTriggerBody,
    response: {
      200: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse200,
      400: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse400,
      401: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse401,
      402: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse402,
      403: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse403,
      404: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse404,
      429: IncidentWorkflowsModel.updateIncidentWorkflowTriggerResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Update a Trigger',
      description:
        'Update an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'updateIncidentWorkflowTrigger',
    },
  })
  .delete('/incident_workflows/triggers/:trigger_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerParams,
    headers: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerHeaders,
    response: {
      204: t.Void(),
      400: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse400,
      401: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse401,
      402: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse402,
      403: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse403,
      404: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse404,
      429: IncidentWorkflowsModel.deleteIncidentWorkflowTriggerResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Delete a Trigger',
      description:
        'Delete an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'deleteIncidentWorkflowTrigger',
    },
  })
  .post('/incident_workflows/triggers/:trigger_id/services', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerParams,
    headers: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerHeaders,
    body: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerBody,
    response: {
      201: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse201,
      400: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse400,
      401: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse401,
      402: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse402,
      403: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse403,
      404: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse404,
      429: IncidentWorkflowsModel.associateServiceToIncidentWorkflowTriggerResponse429,
    },
    detail: {
      tags: ['Incident Workflows'],
      summary: 'Associate a Trigger and Service',
      description:
        'Associate a Service with an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      operationId: 'associateServiceToIncidentWorkflowTrigger',
    },
  })
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerParams,
      headers: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerHeaders,
      response: {
        201: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse201,
        400: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse400,
        401: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse401,
        402: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse402,
        403: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse403,
        404: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse404,
        429: IncidentWorkflowsModel.deleteServiceFromIncidentWorkflowTriggerResponse429,
      },
      detail: {
        tags: ['Incident Workflows'],
        summary: 'Dissociate a Trigger and Service',
        description:
          'Remove a an existing Service from an Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
        operationId: 'deleteServiceFromIncidentWorkflowTrigger',
      },
    },
  )
