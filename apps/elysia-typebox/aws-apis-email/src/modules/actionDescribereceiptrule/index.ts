import { Elysia, t } from 'elysia'
import { ActionDescribereceiptruleModel } from './model'

export const actionDescribereceiptrule = new Elysia()
  .get('/#Action=DescribeReceiptRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereceiptruleModel.GET_DescribeReceiptRuleQuery,
    headers: ActionDescribereceiptruleModel.GET_DescribeReceiptRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DescribeReceiptRule',
    },
  })
  .post('/#Action=DescribeReceiptRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereceiptruleModel.POST_DescribeReceiptRuleQuery,
    headers: ActionDescribereceiptruleModel.POST_DescribeReceiptRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DescribeReceiptRule',
    },
  })
