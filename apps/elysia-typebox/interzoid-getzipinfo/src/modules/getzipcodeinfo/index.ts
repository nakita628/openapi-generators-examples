import { Elysia, t } from 'elysia'
import { GetzipcodeinfoModel } from './model'

export const getzipcodeinfo = new Elysia().get('/getzipcodeinfo', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetzipcodeinfoModel.getzipcodeinfoQuery,
  response: {
    200: GetzipcodeinfoModel.getzipcodeinfoResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Detailed Zip Code Information'],
    summary: 'Gets detailed zip code information',
    description:
      'For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.',
    operationId: 'getzipcodeinfo',
  },
})
