import { Elysia, t } from 'elysia'
import {
  ActionCombineSchema,
  ActionSendSchema,
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  ErrorResponseSchema,
  GetAllActionsResponseSchema,
  KeySchema,
} from '../../components/schemas'
import { ActionsModel } from './model'

export const actions = new Elysia()
  .model({
    ActionCombine: ActionCombineSchema,
    ActionSend: ActionSendSchema,
    AddActionAliasRequest: AddActionAliasRequestSchema,
    AddActionCombineRequest: AddActionCombineRequestSchema,
    AddActionDaemonRequest: AddActionDaemonRequestSchema,
    AddActionForwardRequest: AddActionForwardRequestSchema,
    AddActionReplyAllRequest: AddActionReplyAllRequestSchema,
    AddActionReplyRequest: AddActionReplyRequestSchema,
    AddActionResponse: AddActionResponseSchema,
    AddActionSendRequest: AddActionSendRequestSchema,
    AddActionSmsRequest: AddActionSmsRequestSchema,
    AddActionWebhookRequest: AddActionWebhookRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllActionsResponse: GetAllActionsResponseSchema,
    Key: KeySchema,
  })
  .get('/actions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllActionsResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['actions'],
      summary: 'Get all actions for the user',
      operationId: 'getAllActions',
    },
  })
  .post('/actions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ActionsModel.addActionBody,
    response: { 201: 'AddActionResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['actions'], summary: 'Add an action', operationId: 'addAction' },
  })
  .put('/actions/:action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.updateActionParams,
    body: ActionsModel.updateActionBody,
    response: { 200: 'Key', 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['actions'], summary: 'Update an action key', operationId: 'updateAction' },
  })
  .delete('/actions/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.deleteActionParams,
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['actions'], summary: 'Delete an action', operationId: 'deleteAction' },
  })
