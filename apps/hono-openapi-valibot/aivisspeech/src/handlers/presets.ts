import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(PresetSchema)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
