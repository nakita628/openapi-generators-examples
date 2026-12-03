import { Elysia, t } from 'elysia'
import { GetareacodeModel } from './model'

export const getareacode = new Elysia().get('/getareacode', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetareacodeModel.getareacodeQuery,
  response: {
    200: GetareacodeModel.getareacodeResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Area Code Information'],
    summary: 'Gets telephone area code information',
    description: 'Gets telephone area code information for a given area code.',
    operationId: 'getareacode',
  },
})
