import { Elysia, t } from 'elysia'
import { RelativeRedirectModel } from './model'

export const relativeRedirect = new Elysia().get('/relative-redirect/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: RelativeRedirectModel.getRelativeRedirectByNParams,
  response: { 302: t.Void() },
  detail: {
    tags: ['Redirects'],
    summary: 'Relatively 302 Redirects n times.',
    operationId: 'getRelativeRedirectByN',
  },
})
