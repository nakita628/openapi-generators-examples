import { Elysia, t } from 'elysia'
import { ActionGetsendquotaModel } from './model'

export const actionGetsendquota = new Elysia()
  .get('/#Action=GetSendQuota', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsendquotaModel.GET_GetSendQuotaQuery,
    headers: ActionGetsendquotaModel.GET_GetSendQuotaHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_GetSendQuota',
    },
  })
  .post('/#Action=GetSendQuota', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsendquotaModel.POST_GetSendQuotaQuery,
    headers: ActionGetsendquotaModel.POST_GetSendQuotaHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_GetSendQuota',
    },
  })
