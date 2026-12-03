import { Elysia, t } from 'elysia'
import { ResolveModel } from './model'

export const resolve = new Elysia().get('/resolve', ({ query }) => { throw new Error('Not implemented') }, {
  query: ResolveModel.getResolveQuery,
  response: { 302: t.Void() },
  detail: {
    tags: ['miscellaneous'],
    summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
    operationId: 'getResolve',
    security: [{ AuthHeader: [], ClientId: [] }],
  },
})
