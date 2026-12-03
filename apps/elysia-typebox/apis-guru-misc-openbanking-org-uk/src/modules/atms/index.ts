import { Elysia, t } from 'elysia'
import { AtmsModel } from './model'

export const atms = new Elysia()
  .get('/atms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AtmsModel.getAtmsHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      408: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['ATM'],
      description: 'Gets a list of all `ATM` objects.',
      operationId: 'getAtms',
    },
  })
  .head('/atms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AtmsModel.headAtmsHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['ATM'],
      description: 'Gets header information on the current set of `ATM` data',
      operationId: 'headAtms',
    },
  })
