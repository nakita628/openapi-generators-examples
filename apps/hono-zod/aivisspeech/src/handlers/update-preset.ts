import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PresetSchema } from '../components'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  sValidator(
    'json',
    PresetSchema.meta({
      description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
