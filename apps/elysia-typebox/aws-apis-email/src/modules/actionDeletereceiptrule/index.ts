import { Elysia, t } from 'elysia'
import { ActionDeletereceiptruleModel } from './model'

export const actionDeletereceiptrule = new Elysia()
  .get('/#Action=DeleteReceiptRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptruleModel.GET_DeleteReceiptRuleQuery,
    headers: ActionDeletereceiptruleModel.GET_DeleteReceiptRuleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteReceiptRule',
    },
  })
  .post('/#Action=DeleteReceiptRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptruleModel.POST_DeleteReceiptRuleQuery,
    headers: ActionDeletereceiptruleModel.POST_DeleteReceiptRuleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified receipt rule.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteReceiptRule',
    },
  })
