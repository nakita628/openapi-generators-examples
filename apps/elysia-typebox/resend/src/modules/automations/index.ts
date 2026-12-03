import { Elysia } from 'elysia'
import {
  AutomationSchema,
  AutomationConnectionSchema,
  AutomationListItemSchema,
  AutomationRunSchema,
  AutomationRunListItemSchema,
  AutomationRunStepSchema,
  AutomationStepSchema,
  AutomationStepResponseSchema,
  CancelAutomationRunResponseSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  PatchAutomationRequestSchema,
  PatchAutomationResponseSchema,
  StopAutomationResponseSchema,
} from '../../components/schemas'
import { AutomationsModel } from './model'

export const automations = new Elysia()
  .model({
    Automation: AutomationSchema,
    AutomationConnection: AutomationConnectionSchema,
    AutomationListItem: AutomationListItemSchema,
    AutomationRun: AutomationRunSchema,
    AutomationRunListItem: AutomationRunListItemSchema,
    AutomationRunStep: AutomationRunStepSchema,
    AutomationStep: AutomationStepSchema,
    AutomationStepResponse: AutomationStepResponseSchema,
    CancelAutomationRunResponse: CancelAutomationRunResponseSchema,
    CreateAutomationRequest: CreateAutomationRequestSchema,
    CreateAutomationResponse: CreateAutomationResponseSchema,
    DeleteAutomationResponse: DeleteAutomationResponseSchema,
    DuplicateAutomationResponse: DuplicateAutomationResponseSchema,
    ListAutomationRunsResponse: ListAutomationRunsResponseSchema,
    ListAutomationsResponse: ListAutomationsResponseSchema,
    PatchAutomationRequest: PatchAutomationRequestSchema,
    PatchAutomationResponse: PatchAutomationResponseSchema,
    StopAutomationResponse: StopAutomationResponseSchema,
  })
  .get('/automations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationsModel.automationsListQuery,
    response: { 200: 'ListAutomationsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Retrieve a list of automations',
      operationId: 'automations/list',
    },
  })
  .post('/automations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAutomationRequest',
    response: { 201: 'CreateAutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Create an automation',
      operationId: 'automations/create',
    },
  })
  .get('/automations/:automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsGetParams,
    response: { 200: 'Automation' },
    detail: {
      tags: ['Automations'],
      summary: 'Retrieve a single automation',
      operationId: 'automations/get',
    },
  })
  .delete('/automations/:automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsRemoveParams,
    response: { 200: 'DeleteAutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Delete an automation',
      operationId: 'automations/remove',
    },
  })
  .patch('/automations/:automation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsUpdateParams,
    body: 'PatchAutomationRequest',
    response: { 200: 'PatchAutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Update an automation',
      operationId: 'automations/update',
    },
  })
  .post('/automations/:automation_id/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsDuplicateParams,
    response: { 201: 'DuplicateAutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Duplicate an automation',
      operationId: 'automations/duplicate',
    },
  })
  .post('/automations/:automation_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsStopParams,
    response: { 200: 'StopAutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Stop an automation',
      operationId: 'automations/stop',
    },
  })
  .get('/automations/:automation_id/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsListRunsParams,
    query: AutomationsModel.automationsListRunsQuery,
    response: { 200: 'ListAutomationRunsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Retrieve a list of automation runs',
      operationId: 'automations/list-runs',
    },
  })
  .get('/automations/:automation_id/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsGetRunParams,
    response: { 200: 'AutomationRun' },
    detail: {
      tags: ['Automations'],
      summary: 'Retrieve a single automation run',
      operationId: 'automations/get-run',
    },
  })
  .post('/automations/:automation_id/runs/:run_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationsModel.automationsCancelRunParams,
    response: { 200: 'CancelAutomationRunResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Cancel an automation run',
      description:
        'Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.',
      operationId: 'automations/cancel-run',
    },
  })
