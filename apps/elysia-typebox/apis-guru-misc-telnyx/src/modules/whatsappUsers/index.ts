import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  UpdateUserRequestSchema,
  WhatsAppUserSchema,
} from '../../components/schemas'
import { WhatsappUsersModel } from './model'

export const whatsappUsers = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    WhatsAppUser: WhatsAppUserSchema,
  })
  .get('/whatsapp_users/:whatsapp_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappUsersModel.getUserParams,
    response: { 200: WhatsappUsersModel.getUserResponse200, default: 'Errors' },
    detail: {
      tags: ['WhatsApp Users'],
      summary: 'Get User',
      description: 'Retrieve WhatsApp user information.',
      operationId: 'getUser',
    },
  })
  .patch('/whatsapp_users/:whatsapp_user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WhatsappUsersModel.updateWhatsAppWebhookParams,
    body: 'UpdateUserRequest',
    response: { 204: t.Void(), default: 'Errors' },
    detail: {
      tags: ['WhatsApp Users'],
      summary: 'Update WhatsApp User',
      description: 'Update webhook URL used for a given WhatsApp user.',
      operationId: 'updateWhatsAppWebhook',
    },
  })
