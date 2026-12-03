import { Elysia, t } from 'elysia'
import { GlobalpageloadModel } from './model'

export const globalpageload = new Elysia().get('/globalpageload', ({ query }) => { throw new Error('Not implemented') }, {
  query: GlobalpageloadModel.globalpageloadQuery,
  response: {
    200: GlobalpageloadModel.globalpageloadResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Page Load Performance Time'],
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    description: 'Gets page load performance from a specified geography\n',
    operationId: 'globalpageload',
  },
})
