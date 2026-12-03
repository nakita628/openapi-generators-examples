import { Elysia } from 'elysia'
import { GetMetastoreSummaryResponseSchema } from '../../components/schemas'
import { MetastoreSummaryModel } from './model'

export const metastoreSummary = new Elysia()
  .model({ GetMetastoreSummaryResponse: GetMetastoreSummaryResponseSchema })
  .get('/metastore_summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetMetastoreSummaryResponse' },
    detail: {
      tags: ['Metastores'],
      summary: 'Get metastore summary',
      description:
        'Gets information about the metastore hosted by this Unity Catalog service (currently the service hosts only one metastore)\n',
      operationId: 'summary',
    },
  })
