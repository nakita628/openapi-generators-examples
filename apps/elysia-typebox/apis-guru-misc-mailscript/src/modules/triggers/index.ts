import { Elysia, t } from 'elysia'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  CriteriaSchema,
  CriteriaOperandSchema,
  ErrorResponseSchema,
  GetAllTriggersResponseSchema,
  TriggerSchema,
} from '../../components/schemas'
import { TriggersModel } from './model'

export const triggers = new Elysia()
  .model({
    AddTriggerRequest: AddTriggerRequestSchema,
    AddTriggerResponse: AddTriggerResponseSchema,
    Criteria: CriteriaSchema,
    CriteriaOperand: CriteriaOperandSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllTriggersResponse: GetAllTriggersResponseSchema,
    Trigger: TriggerSchema,
  })
  .get('/triggers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllTriggersResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['triggers'],
      summary: 'Get all triggers you have access to',
      operationId: 'getAllTriggers',
    },
  })
  .post('/triggers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddTriggerRequest',
    response: { 201: 'AddTriggerResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['triggers'], summary: 'Setup a trigger', operationId: 'addTrigger' },
  })
  .put('/triggers/:trigger', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TriggersModel.updateTriggerParams,
    body: 'AddTriggerRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['triggers'], summary: 'Update a trigger', operationId: 'updateTrigger' },
  })
  .delete('/triggers/:trigger', ({ params }) => { throw new Error('Not implemented') }, {
    params: TriggersModel.deleteTriggerParams,
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['triggers'], summary: 'Delete a trigger', operationId: 'deleteTrigger' },
  })
