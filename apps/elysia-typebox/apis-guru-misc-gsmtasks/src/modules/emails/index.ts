import { Elysia, t } from 'elysia'
import { EmailSchema, EmailStateEnumSchema, PatchedEmailSchema } from '../../components/schemas'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .model({
    Email: EmailSchema,
    EmailStateEnum: EmailStateEnumSchema,
    PatchedEmail: PatchedEmailSchema,
  })
  .get('/emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emails_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['emails'], operationId: 'emails_list', security: [{ tokenAuth: [] }] },
  })
  .post('/emails', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emails_createQuery,
    body: 'Email',
    response: { 201: t.Void() },
    detail: { tags: ['emails'], operationId: 'emails_create', security: [{ tokenAuth: [] }] },
  })
  .get('/emails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emails_retrieveParams,
    query: EmailsModel.emails_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['emails'], operationId: 'emails_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/emails/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emails_updateParams,
    query: EmailsModel.emails_updateQuery,
    body: 'Email',
    response: { 200: t.Void() },
    detail: { tags: ['emails'], operationId: 'emails_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/emails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emails_destroyParams,
    query: EmailsModel.emails_destroyQuery,
    response: { 204: t.Void() },
    detail: { tags: ['emails'], operationId: 'emails_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/emails/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emails_partial_updateParams,
    query: EmailsModel.emails_partial_updateQuery,
    body: 'PatchedEmail',
    response: { 200: t.Void() },
    detail: {
      tags: ['emails'],
      operationId: 'emails_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/emails/:id/resend', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emails_resend_createParams,
    query: EmailsModel.emails_resend_createQuery,
    body: 'Email',
    response: { 200: t.Void() },
    detail: {
      tags: ['emails'],
      operationId: 'emails_resend_create',
      security: [{ tokenAuth: [] }],
    },
  })
