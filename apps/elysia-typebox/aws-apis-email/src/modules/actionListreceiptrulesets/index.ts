import { Elysia, t } from 'elysia'
import { ActionListreceiptrulesetsModel } from './model'

export const actionListreceiptrulesets = new Elysia()
  .get('/#Action=ListReceiptRuleSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListreceiptrulesetsModel.GET_ListReceiptRuleSetsQuery,
    headers: ActionListreceiptrulesetsModel.GET_ListReceiptRuleSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the receipt rule sets that exist under your AWS account in the current AWS Region. If there are additional receipt rule sets to be retrieved, you will receive a <code>NextToken</code> that you can provide to the next call to <code>ListReceiptRuleSets</code> to retrieve the additional entries.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListReceiptRuleSets',
    },
  })
  .post('/#Action=ListReceiptRuleSets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListreceiptrulesetsModel.POST_ListReceiptRuleSetsQuery,
    headers: ActionListreceiptrulesetsModel.POST_ListReceiptRuleSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the receipt rule sets that exist under your AWS account in the current AWS Region. If there are additional receipt rule sets to be retrieved, you will receive a <code>NextToken</code> that you can provide to the next call to <code>ListReceiptRuleSets</code> to retrieve the additional entries.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListReceiptRuleSets',
    },
  })
