import { Elysia, t } from 'elysia'
import { ActionReorderreceiptrulesetModel } from './model'

export const actionReorderreceiptruleset = new Elysia()
  .get('/#Action=ReorderReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReorderreceiptrulesetModel.GET_ReorderReceiptRuleSetQuery,
    headers: ActionReorderreceiptrulesetModel.GET_ReorderReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ReorderReceiptRuleSet',
    },
  })
  .post('/#Action=ReorderReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReorderreceiptrulesetModel.POST_ReorderReceiptRuleSetQuery,
    headers: ActionReorderreceiptrulesetModel.POST_ReorderReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ReorderReceiptRuleSet',
    },
  })
