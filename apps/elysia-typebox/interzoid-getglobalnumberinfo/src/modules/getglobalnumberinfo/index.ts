import { Elysia, t } from 'elysia'
import { GetglobalnumberinfoModel } from './model'

export const getglobalnumberinfo = new Elysia().get('/getglobalnumberinfo', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetglobalnumberinfoModel.getglobalnumberinfoQuery,
  response: {
    200: GetglobalnumberinfoModel.getglobalnumberinfoResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Global Phone Number Information'],
    summary: 'Get demographic information for a global telephone number',
    description:
      'Get demographic information for a global telephone number, including city and country information, primary languages spoken, and mobile device identification.',
    operationId: 'getglobalnumberinfo',
  },
})
