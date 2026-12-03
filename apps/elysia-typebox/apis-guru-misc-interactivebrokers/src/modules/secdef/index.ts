import { Elysia, t } from 'elysia'
import { SecdefModel } from './model'

export const secdef = new Elysia().get('/secdef', ({ body }) => { throw new Error('Not implemented') }, {
  body: SecdefModel.getSecdefBody,
  response: {
    200: SecdefModel.getSecdefResponse200,
    202: t.Void(),
    204: t.Void(),
    400: t.Void(),
    401: t.Void(),
    403: t.Void(),
    408: t.Void(),
  },
  detail: {
    tags: ['Financial Instrument Definitions'],
    summary: 'Get security definition',
    description:
      'Fields that compose security definition. Allowed combinations,\n(1) type and symbol and currency, or\n(2) type, symbol, exchange, and currency, or\n(3) conid\n',
    operationId: 'getSecdef',
  },
})
