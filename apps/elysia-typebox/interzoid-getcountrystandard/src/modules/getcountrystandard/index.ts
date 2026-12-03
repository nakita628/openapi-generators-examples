import { Elysia, t } from 'elysia'
import { GetcountrystandardModel } from './model'

export const getcountrystandard = new Elysia().get('/getcountrystandard', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcountrystandardModel.getcountrystandardQuery,
  response: {
    200: GetcountrystandardModel.getcountrystandardResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Country Name Standardization'],
    summary: 'Gets country name standard',
    description:
      'Gets a pre-selected country name standard for various permutations of a given country name.',
    operationId: 'getcountrystandard',
  },
})
