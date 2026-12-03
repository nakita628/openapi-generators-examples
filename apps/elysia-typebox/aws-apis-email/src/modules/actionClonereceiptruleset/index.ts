import { Elysia, t } from 'elysia'
import { ActionClonereceiptrulesetModel } from './model'

export const actionClonereceiptruleset = new Elysia()
  .get('/#Action=CloneReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionClonereceiptrulesetModel.GET_CloneReceiptRuleSetQuery,
    headers: ActionClonereceiptrulesetModel.GET_CloneReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CloneReceiptRuleSet',
    },
  })
  .post('/#Action=CloneReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionClonereceiptrulesetModel.POST_CloneReceiptRuleSetQuery,
    headers: ActionClonereceiptrulesetModel.POST_CloneReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CloneReceiptRuleSet',
    },
  })
