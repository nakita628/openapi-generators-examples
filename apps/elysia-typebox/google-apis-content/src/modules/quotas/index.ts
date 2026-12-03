import { Elysia } from 'elysia'
import { ListMethodQuotasResponseSchema, MethodQuotaSchema } from '../../components/schemas'
import { QuotasModel } from './model'

export const quotas = new Elysia()
  .model({
    ListMethodQuotasResponse: ListMethodQuotasResponseSchema,
    MethodQuota: MethodQuotaSchema,
  })
  .get('/:cssGroupId/quotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QuotasModel.contentQuotasListParams,
    query: QuotasModel.contentQuotasListQuery,
    response: { 200: 'ListMethodQuotasResponse' },
    detail: {
      tags: ['quotas'],
      description:
        'Lists the daily call quota and usage per method for your Merchant Center account.',
      operationId: 'content.quotas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
