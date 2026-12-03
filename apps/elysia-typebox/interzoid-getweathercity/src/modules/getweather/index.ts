import { Elysia, t } from 'elysia'
import { GetweatherModel } from './model'

export const getweather = new Elysia().get('/getweather', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetweatherModel.getweatherQuery,
  response: {
    200: GetweatherModel.getweatherResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Weather by City and State'],
    summary: 'Gets current weather information for a US city and state',
    description: 'Use city and state to retrieve current US weather information.',
    operationId: 'getweather',
  },
})
