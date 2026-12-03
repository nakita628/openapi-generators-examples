import { Elysia, t } from 'elysia'
import { InfoModel } from './model'

export const info = new Elysia().get('/info', ({ query }) => { throw new Error('Not implemented') }, {
  query: InfoModel.getInfoQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns a collection of statistics about the site.\n \nData to facilitate per-site customization, discover related sites, and aggregate statistics is all returned by this method.\n \nThis data is cached very aggressively, by design. Query sparingly, ideally no more than once an hour.\n \nThis method returns an info object.\n',
    operationId: 'getInfo',
  },
})
