import { Elysia } from 'elysia'
import { QuotaSchema } from '../../components/schemas'
import { QuotaModel } from './model'

export const quota = new Elysia()
  .model({ Quota: QuotaSchema })
  .get('/quota/:entity', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotaModel.getQuotaParams,
    response: { 200: 'Quota' },
    detail: { tags: ['quotas'], summary: 'Retrieve Resource Quota', operationId: 'get-quota' },
  })
  .get('/quota', () => { throw new Error('Not implemented') }, {
    response: { 200: QuotaModel.listQuotasResponse200 },
    detail: {
      tags: ['quotas', 'ccm'],
      summary: 'List Organization Quotas',
      operationId: 'list-quotas',
    },
  })
