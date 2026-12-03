import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PresetSchema } from '../components'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      PresetSchema.annotate({
        description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
