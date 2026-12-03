import { Elysia } from 'elysia'
import { NiBasicStatusSchema, NiResponseJsonBasicSchema } from '../../components/schemas'
import { BasicModel } from './model'

export const basic = new Elysia()
  .model({ NiBasicStatus: NiBasicStatusSchema, NiResponseJsonBasic: NiResponseJsonBasicSchema })
  .get('/basic/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BasicModel.getNumberInsightBasicParams,
    query: BasicModel.getNumberInsightBasicQuery,
    response: { 200: 'NiResponseJsonBasic' },
    detail: {
      tags: [],
      summary: 'Basic Number Insight',
      description:
        'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightBasic',
    },
  })
