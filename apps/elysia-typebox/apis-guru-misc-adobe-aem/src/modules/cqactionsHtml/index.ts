import { Elysia, t } from 'elysia'
import { CqactionsHtmlModel } from './model'

export const cqactionsHtml = new Elysia().post('/.cqactions.html', ({ query }) => { throw new Error('Not implemented') }, {
  query: CqactionsHtmlModel.postCqActionsQuery,
  response: { default: t.Void() },
  detail: { tags: ['cq'], operationId: 'postCqActions' },
})
