import { Elysia, t } from 'elysia'
import { QuotasModel } from './model'

export const quotas = new Elysia().get('/quotas', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: QuotasModel.GetQuotasQuery,
  headers: QuotasModel.GetQuotasHeaders,
  response: {
    200: QuotasModel.GetQuotasResponse200,
    400: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: { tags: ['Enterprise'], operationId: 'GetQuotas', security: [{ 'X-Nomad-Token': [] }] },
})
