import { Elysia, t } from 'elysia'
import { ActionUpdateaccountsendingenabledModel } from './model'

export const actionUpdateaccountsendingenabled = new Elysia()
  .get('/#Action=UpdateAccountSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateaccountsendingenabledModel.GET_UpdateAccountSendingEnabledQuery,
    headers: ActionUpdateaccountsendingenabledModel.GET_UpdateAccountSendingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateAccountSendingEnabled',
    },
  })
  .post('/#Action=UpdateAccountSendingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateaccountsendingenabledModel.POST_UpdateAccountSendingEnabledQuery,
    headers: ActionUpdateaccountsendingenabledModel.POST_UpdateAccountSendingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateAccountSendingEnabled',
    },
  })
