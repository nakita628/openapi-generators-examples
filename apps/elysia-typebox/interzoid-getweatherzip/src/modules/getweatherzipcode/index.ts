import { Elysia, t } from 'elysia'
import { GetweatherzipcodeModel } from './model'

export const getweatherzipcode = new Elysia().get('/getweatherzipcode', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetweatherzipcodeModel.getweatherzipcodeQuery,
  response: {
    200: GetweatherzipcodeModel.getweatherzipcodeResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Weather by Zip Code'],
    summary: 'Gets current weather information for a US zip code',
    description: 'Use a US zip code to retrieve current weather information',
    operationId: 'getweatherzipcode',
  },
})
