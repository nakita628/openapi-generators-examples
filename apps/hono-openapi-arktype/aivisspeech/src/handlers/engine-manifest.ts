import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { EngineManifestSchema } from '../components'

export const engineManifestHandler = new Hono().get(
  '/engine_manifest',
  describeRoute({
    tags: ['その他'],
    summary: 'Engine Manifest',
    description: 'エンジンマニフェストを取得します。',
    operationId: 'engine_manifest',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(EngineManifestSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
