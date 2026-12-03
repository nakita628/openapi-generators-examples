import { Elysia, t } from 'elysia'
import { ActionListreceiptfiltersModel } from './model'

export const actionListreceiptfilters = new Elysia()
  .get('/#Action=ListReceiptFilters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListreceiptfiltersModel.GET_ListReceiptFiltersQuery,
    headers: ActionListreceiptfiltersModel.GET_ListReceiptFiltersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListReceiptFilters',
    },
  })
  .post('/#Action=ListReceiptFilters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListreceiptfiltersModel.POST_ListReceiptFiltersQuery,
    headers: ActionListreceiptfiltersModel.POST_ListReceiptFiltersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListReceiptFilters',
    },
  })
