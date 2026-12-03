import { Elysia, t } from 'elysia'
import { ActionDeletereceiptrulesetModel } from './model'

export const actionDeletereceiptruleset = new Elysia()
  .get('/#Action=DeleteReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptrulesetModel.GET_DeleteReceiptRuleSetQuery,
    headers: ActionDeletereceiptrulesetModel.GET_DeleteReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteReceiptRuleSet',
    },
  })
  .post('/#Action=DeleteReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereceiptrulesetModel.POST_DeleteReceiptRuleSetQuery,
    headers: ActionDeletereceiptrulesetModel.POST_DeleteReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteReceiptRuleSet',
    },
  })
