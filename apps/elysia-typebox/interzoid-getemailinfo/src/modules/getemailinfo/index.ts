import { Elysia, t } from 'elysia'
import { GetemailinfoModel } from './model'

export const getemailinfo = new Elysia().get('/getemailinfo', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetemailinfoModel.getemailinfoQuery,
  response: {
    200: GetemailinfoModel.getemailinfoResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Email Address Information'],
    summary: 'Gets email validation information for an email address',
    description: 'Get email validation information and other demographics for an email address.',
    operationId: 'getemailinfo',
  },
})
