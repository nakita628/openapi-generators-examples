import { Elysia, t } from 'elysia'
import { ActionCreatereceiptrulesetModel } from './model'

export const actionCreatereceiptruleset = new Elysia()
  .get('/#Action=CreateReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereceiptrulesetModel.GET_CreateReceiptRuleSetQuery,
    headers: ActionCreatereceiptrulesetModel.GET_CreateReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an empty receipt rule set.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateReceiptRuleSet',
    },
  })
  .post('/#Action=CreateReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereceiptrulesetModel.POST_CreateReceiptRuleSetQuery,
    headers: ActionCreatereceiptrulesetModel.POST_CreateReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an empty receipt rule set.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateReceiptRuleSet',
    },
  })
