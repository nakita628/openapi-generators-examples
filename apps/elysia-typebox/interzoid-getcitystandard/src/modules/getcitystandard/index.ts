import { Elysia, t } from 'elysia'
import { GetcitystandardModel } from './model'

export const getcitystandard = new Elysia().get('/getcitystandard', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcitystandardModel.getcitystandardQuery,
  response: {
    200: GetcitystandardModel.getcitystandardResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['City Data Standardization'],
    summary: 'Gets a city name standard for US and international cities',
    description:
      'Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.',
    operationId: 'getcitystandard',
  },
})
