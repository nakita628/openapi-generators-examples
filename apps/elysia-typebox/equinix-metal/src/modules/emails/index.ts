import { Elysia, t } from 'elysia'
import {
  CreateEmailInputSchema,
  EmailSchema,
  ErrorSchema,
  UpdateEmailInputSchema,
} from '../../components/schemas'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .model({
    CreateEmailInput: CreateEmailInputSchema,
    Email: EmailSchema,
    Error: ErrorSchema,
    UpdateEmailInput: UpdateEmailInputSchema,
  })
  .post('/emails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEmailInput',
    response: { 201: 'Email', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'Create an email',
      description: 'Add a new email address to the current user.',
      operationId: 'createEmail',
    },
  })
  .get('/emails/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.findEmailByIdParams,
    response: { 200: 'Email', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'Retrieve an email',
      description: 'Provides one of the user’s emails.',
      operationId: 'findEmailById',
    },
  })
  .put('/emails/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.updateEmailParams,
    body: 'UpdateEmailInput',
    response: { 200: 'Email', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'Update the email',
      description: 'Updates the email.',
      operationId: 'updateEmail',
    },
  })
  .delete('/emails/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.deleteEmailParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'Delete the email',
      description: 'Deletes the email.',
      operationId: 'deleteEmail',
    },
  })
