import { Elysia, t } from 'elysia'
import { ActionDeletereceiptfilterModel } from './model'

export const actionDeletereceiptfilter = new Elysia()
  .get('/#Action=DeleteReceiptFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptfilterModel.GET_DeleteReceiptFilterQuery,
    headers: ActionDeletereceiptfilterModel.GET_DeleteReceiptFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteReceiptFilter',
    },
  })
  .post('/#Action=DeleteReceiptFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptfilterModel.POST_DeleteReceiptFilterQuery,
    headers: ActionDeletereceiptfilterModel.POST_DeleteReceiptFilterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteReceiptFilter',
    },
  })
