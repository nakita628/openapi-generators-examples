import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PresetSchema } from '../components'

export const presetsHandler = new Hono().get(
  '/presets',
  describeRoute({
    tags: ['プリセット'],
    summary: 'エンジンが保持しているプリセットの設定を取得する',
    description: 'エンジンが保持しているプリセットの設定を返します。',
    operationId: 'get_presets',
    responses: {
      '200': {
        description: 'プリセットのリスト',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresetSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
