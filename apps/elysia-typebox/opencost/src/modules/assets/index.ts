import { Elysia, t } from 'elysia'
import { AssetSchema, AssetsResponseSchema, WindowSchema } from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({ Asset: AssetSchema, AssetsResponse: AssetsResponseSchema, Window: WindowSchema })
  .get('/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.getAssetsQuery,
    response: { 200: 'AssetsResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'query for underlying infrastructure assets',
      description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
      operationId: 'getAssets',
    },
  })
