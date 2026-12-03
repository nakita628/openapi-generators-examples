import { Elysia, t } from 'elysia'
import { GetglobaltimeModel } from './model'

export const getglobaltime = new Elysia().get('/getglobaltime', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetglobaltimeModel.getglobaltimeQuery,
  response: {
    200: GetglobaltimeModel.getglobaltimeResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Current Global Time'],
    summary: 'Gets the current time for a global locale',
    description:
      'Gets the current time for a global locale (city, state, region, or country such as Chicago, London, Paris, Seoul, Spain, Buenos Aires, Hawaii, Moscow, Tokyo, Hanoi, etc.)',
    operationId: 'getglobaltime',
  },
})
