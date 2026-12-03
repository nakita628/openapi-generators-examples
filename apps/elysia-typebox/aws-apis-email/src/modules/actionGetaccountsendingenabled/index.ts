import { Elysia, t } from 'elysia'
import { ActionGetaccountsendingenabledModel } from './model'

export const actionGetaccountsendingenabled = new Elysia()
  .get('/#Action=GetAccountSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountsendingenabledModel.GET_GetAccountSendingEnabledQuery,
    headers: ActionGetaccountsendingenabledModel.GET_GetAccountSendingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_GetAccountSendingEnabled',
    },
  })
  .post('/#Action=GetAccountSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountsendingenabledModel.POST_GetAccountSendingEnabledQuery,
    headers: ActionGetaccountsendingenabledModel.POST_GetAccountSendingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_GetAccountSendingEnabled',
    },
  })
