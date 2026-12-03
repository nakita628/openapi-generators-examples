import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PresetSchema } from '../components'

export const addPresetHandler = new Hono().post(
  '/add_preset',
  sValidator(
    'json',
    v.pipe(
      PresetSchema,
      v.description(
        '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
