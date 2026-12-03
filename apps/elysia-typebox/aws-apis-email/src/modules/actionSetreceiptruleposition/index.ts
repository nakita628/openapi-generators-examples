import { Elysia, t } from 'elysia'
import { ActionSetreceiptrulepositionModel } from './model'

export const actionSetreceiptruleposition = new Elysia()
  .get('/#Action=SetReceiptRulePosition', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetreceiptrulepositionModel.GET_SetReceiptRulePositionQuery,
    headers: ActionSetreceiptrulepositionModel.GET_SetReceiptRulePositionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_SetReceiptRulePosition',
    },
  })
  .post('/#Action=SetReceiptRulePosition', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetreceiptrulepositionModel.POST_SetReceiptRulePositionQuery,
    headers: ActionSetreceiptrulepositionModel.POST_SetReceiptRulePositionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_SetReceiptRulePosition',
    },
  })
