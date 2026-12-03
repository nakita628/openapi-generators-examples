import { Elysia, t } from 'elysia'
import { AbsoluteRedirectModel } from './model'

export const absoluteRedirect = new Elysia().get('/absolute-redirect/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: AbsoluteRedirectModel.getAbsoluteRedirectByNParams,
  response: { 302: t.Void() },
  detail: {
    tags: ['Redirects'],
    summary: 'Absolutely 302 Redirects n times.',
    operationId: 'getAbsoluteRedirectByN',
  },
})
