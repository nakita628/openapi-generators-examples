import { Elysia, t } from 'elysia'
import {
  AutoForwardSchema,
  AutoReplySchema,
  CreateMailboxRequestSchema,
  MailboxSchema,
  MailboxDetailSchema,
  UpdateMailboxPasswordRequestSchema,
} from '../../components/schemas'
import { MailboxesModel } from './model'

export const mailboxes = new Elysia()
  .model({
    AutoForward: AutoForwardSchema,
    AutoReply: AutoReplySchema,
    CreateMailboxRequest: CreateMailboxRequestSchema,
    Mailbox: MailboxSchema,
    MailboxDetail: MailboxDetailSchema,
    UpdateMailboxPasswordRequest: UpdateMailboxPasswordRequestSchema,
  })
  .get('/mailboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: MailboxesModel.GetMailboxesQuery,
    response: { 200: MailboxesModel.GetMailboxesResponse200 },
    detail: {
      tags: ['Mailboxes'],
      summary: 'Gets your mailboxes.',
      description: 'Currently only supports getting the mailboxes filtered by domain name.',
      operationId: 'GetMailboxes',
    },
  })
  .post('/mailboxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMailboxRequest',
    response: { 201: t.Void() },
    detail: { tags: ['Mailboxes'], summary: 'Create a new mailbox.', operationId: 'CreateMailbox' },
  })
  .get('/mailboxes/:mailboxName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailboxesModel.GetMailboxParams,
    query: MailboxesModel.GetMailboxQuery,
    response: { 200: 'MailboxDetail' },
    detail: { tags: ['Mailboxes'], summary: 'Get a specific mailbox', operationId: 'GetMailbox' },
  })
  .delete('/mailboxes/:mailboxName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MailboxesModel.DeleteMailboxParams,
    query: MailboxesModel.DeleteMailboxQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['Mailboxes'], summary: 'Delete a mailbox', operationId: 'DeleteMailbox' },
  })
  .put('/mailboxes/:mailboxName/autoforward', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailboxesModel.ConfigureMailboxAutoForwardParams,
    query: MailboxesModel.ConfigureMailboxAutoForwardQuery,
    body: 'AutoForward',
    response: { 204: t.Void() },
    detail: {
      tags: ['Mailboxes'],
      summary: 'Configure auto-forward for mailbox',
      operationId: 'ConfigureMailboxAutoForward',
    },
  })
  .put('/mailboxes/:mailboxName/autoreply', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailboxesModel.ConfigureMailboxAutoReplyParams,
    query: MailboxesModel.ConfigureMailboxAutoReplyQuery,
    body: 'AutoReply',
    response: { 204: t.Void() },
    detail: {
      tags: ['Mailboxes'],
      summary: 'Configure auto-reply for mailbox',
      operationId: 'ConfigureMailboxAutoReply',
    },
  })
  .put('/mailboxes/:mailboxName/password', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MailboxesModel.ChangeMailboxPasswordParams,
    query: MailboxesModel.ChangeMailboxPasswordQuery,
    body: 'UpdateMailboxPasswordRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Mailboxes'],
      summary: 'Change password for mailbox',
      operationId: 'ChangeMailboxPassword',
    },
  })
