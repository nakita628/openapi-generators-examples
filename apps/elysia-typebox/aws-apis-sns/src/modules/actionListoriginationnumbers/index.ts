import { Elysia, t } from 'elysia'
import { ActionListoriginationnumbersModel } from './model'

export const actionListoriginationnumbers = new Elysia()
  .get('/#Action=ListOriginationNumbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListoriginationnumbersModel.GET_ListOriginationNumbersQuery,
    headers: ActionListoriginationnumbersModel.GET_ListOriginationNumbersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      operationId: 'GET_ListOriginationNumbers',
    },
  })
  .post('/#Action=ListOriginationNumbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListoriginationnumbersModel.POST_ListOriginationNumbersQuery,
    headers: ActionListoriginationnumbersModel.POST_ListOriginationNumbersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      operationId: 'POST_ListOriginationNumbers',
    },
  })
