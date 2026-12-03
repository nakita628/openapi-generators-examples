import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PresetSchema } from '../components'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  sValidator(
    'json',
    v.pipe(
      PresetSchema,
      v.description('更新するプリセット。プリセットIDが更新対象と一致している必要があります。'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
