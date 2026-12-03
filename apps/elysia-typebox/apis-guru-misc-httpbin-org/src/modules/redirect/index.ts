import { Elysia, t } from 'elysia'
import { RedirectModel } from './model'

export const redirect = new Elysia().get('/redirect/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: RedirectModel.getRedirectByNParams,
  response: { 302: t.Void() },
  detail: { tags: ['Redirects'], summary: '302 Redirects n times.', operationId: 'getRedirectByN' },
})
