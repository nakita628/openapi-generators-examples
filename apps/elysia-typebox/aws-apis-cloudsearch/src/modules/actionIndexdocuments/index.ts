import { Elysia, t } from 'elysia'
import { ActionIndexdocumentsModel } from './model'

export const actionIndexdocuments = new Elysia()
  .get('/#Action=IndexDocuments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionIndexdocumentsModel.GET_IndexDocumentsQuery,
    headers: ActionIndexdocumentsModel.GET_IndexDocumentsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
      operationId: 'GET_IndexDocuments',
    },
  })
  .post('/#Action=IndexDocuments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionIndexdocumentsModel.POST_IndexDocumentsQuery,
    headers: ActionIndexdocumentsModel.POST_IndexDocumentsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
      operationId: 'POST_IndexDocuments',
    },
  })
