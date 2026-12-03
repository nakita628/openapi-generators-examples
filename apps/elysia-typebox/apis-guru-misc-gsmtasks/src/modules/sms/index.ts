import { Elysia, t } from 'elysia'
import { EmailStateEnumSchema, PatchedSMSSchema, SMSSchema } from '../../components/schemas'
import { SmsModel } from './model'

export const sms = new Elysia()
  .model({ EmailStateEnum: EmailStateEnumSchema, PatchedSMS: PatchedSMSSchema, SMS: SMSSchema })
  .get('/sms', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmsModel.sms_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_list', security: [{ tokenAuth: [] }] },
  })
  .post('/sms', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SmsModel.sms_createQuery,
    body: 'SMS',
    response: { 201: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_create', security: [{ tokenAuth: [] }] },
  })
  .get('/sms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SmsModel.sms_retrieveParams,
    query: SmsModel.sms_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/sms/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.sms_updateParams,
    query: SmsModel.sms_updateQuery,
    body: 'SMS',
    response: { 200: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/sms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SmsModel.sms_destroyParams,
    query: SmsModel.sms_destroyQuery,
    response: { 204: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/sms/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.sms_partial_updateParams,
    query: SmsModel.sms_partial_updateQuery,
    body: 'PatchedSMS',
    response: { 200: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_partial_update', security: [{ tokenAuth: [] }] },
  })
  .post('/sms/:id/resend', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SmsModel.sms_resend_createParams,
    query: SmsModel.sms_resend_createQuery,
    body: 'SMS',
    response: { 200: t.Void() },
    detail: { tags: ['sms'], operationId: 'sms_resend_create', security: [{ tokenAuth: [] }] },
  })
