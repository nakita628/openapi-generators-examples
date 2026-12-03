import { Elysia, t } from 'elysia'
import { ActionSetactivereceiptrulesetModel } from './model'

export const actionSetactivereceiptruleset = new Elysia()
  .get('/#Action=SetActiveReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetactivereceiptrulesetModel.GET_SetActiveReceiptRuleSetQuery,
    headers: ActionSetactivereceiptrulesetModel.GET_SetActiveReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_SetActiveReceiptRuleSet',
    },
  })
  .post('/#Action=SetActiveReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetactivereceiptrulesetModel.POST_SetActiveReceiptRuleSetQuery,
    headers: ActionSetactivereceiptrulesetModel.POST_SetActiveReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_SetActiveReceiptRuleSet',
    },
  })
