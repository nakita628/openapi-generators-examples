import { Elysia, t } from 'elysia'
import { ActionDescribeactivereceiptrulesetModel } from './model'

export const actionDescribeactivereceiptruleset = new Elysia()
  .get('/#Action=DescribeActiveReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeactivereceiptrulesetModel.GET_DescribeActiveReceiptRuleSetQuery,
    headers: ActionDescribeactivereceiptrulesetModel.GET_DescribeActiveReceiptRuleSetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DescribeActiveReceiptRuleSet',
    },
  })
  .post('/#Action=DescribeActiveReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeactivereceiptrulesetModel.POST_DescribeActiveReceiptRuleSetQuery,
    headers: ActionDescribeactivereceiptrulesetModel.POST_DescribeActiveReceiptRuleSetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DescribeActiveReceiptRuleSet',
    },
  })
