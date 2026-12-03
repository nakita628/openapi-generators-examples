import { Elysia, t } from 'elysia'
import {
  _401ResponseSchema,
  _403ResponseSchema,
  MessengerAccountResponseSchema,
} from '../../components/schemas'
import { MessengerModel } from './model'

export const messenger = new Elysia()
  .model({
    _401Response: _401ResponseSchema,
    _403Response: _403ResponseSchema,
    MessengerAccountResponse: MessengerAccountResponseSchema,
  })
  .post('/messenger', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessengerModel.CreateMessengerAccountBody,
    response: {
      201: 'MessengerAccountResponse',
      400: MessengerModel.CreateMessengerAccountResponse400,
      401: '_401Response',
      403: '_403Response',
    },
    detail: {
      tags: ['Facebook Messenger'],
      summary: 'Create a Messenger account',
      operationId: 'CreateMessengerAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
  .get('/messenger/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessengerModel.GetMessengerAccountParams,
    response: { 200: 'MessengerAccountResponse', 401: '_401Response', 404: t.Void() },
    detail: {
      tags: ['Facebook Messenger'],
      summary: 'Retrieve a Messenger account',
      operationId: 'GetMessengerAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
  .delete('/messenger/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessengerModel.DeleteMessengerAccountParams,
    response: { 204: t.Void(), 401: '_401Response', 403: '_403Response', 404: t.Void() },
    detail: {
      tags: ['Facebook Messenger'],
      summary: 'Delete a Messenger account',
      operationId: 'DeleteMessengerAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
  .patch('/messenger/:external_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessengerModel.UpdateMessengerAccountParams,
    body: MessengerModel.UpdateMessengerAccountBody,
    response: {
      200: MessengerModel.UpdateMessengerAccountResponse200,
      400: MessengerModel.UpdateMessengerAccountResponse400,
      401: '_401Response',
      403: '_403Response',
      404: t.Void(),
    },
    detail: {
      tags: ['Facebook Messenger'],
      summary: 'Update a Messenger account',
      operationId: 'UpdateMessengerAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
