import { Elysia } from 'elysia'
import { PresetSchema } from '../../components/schemas'
import { PresetsModel } from './model'

export const presets = new Elysia()
  .model({ Preset: PresetSchema })
  .get('/presets', () => { throw new Error('Not implemented') }, {
    response: { 200: PresetsModel.get_presetsResponse200 },
    detail: {
      tags: ['プリセット'],
      summary: 'エンジンが保持しているプリセットの設定を取得する',
      description: 'エンジンが保持しているプリセットの設定を返します。',
      operationId: 'get_presets',
    },
  })
