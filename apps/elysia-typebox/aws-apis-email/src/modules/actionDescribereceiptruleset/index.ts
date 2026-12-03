import { Elysia, t } from 'elysia'
import { ActionDescribereceiptrulesetModel } from './model'

export const actionDescribereceiptruleset = new Elysia()
  .get('/#Action=DescribeReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereceiptrulesetModel.GET_DescribeReceiptRuleSetQuery,
    headers: ActionDescribereceiptrulesetModel.GET_DescribeReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DescribeReceiptRuleSet',
    },
  })
  .post('/#Action=DescribeReceiptRuleSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereceiptrulesetModel.POST_DescribeReceiptRuleSetQuery,
    headers: ActionDescribereceiptrulesetModel.POST_DescribeReceiptRuleSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DescribeReceiptRuleSet',
    },
  })
