import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const aivmModelsHandler = new Hono()
  .get('/aivm_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/aivm_models/install',
    sValidator(
      'form',
      z.object({
        file: z
          .union([z.file(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'AIVMX ファイル (`.aivmx`)' })
          .exactOptional(),
        url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'AIVMX ファイルの URL' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    sValidator(
      'param',
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    sValidator(
      'param',
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    sValidator(
      'param',
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    sValidator(
      'param',
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    sValidator(
      'param',
      z.object({
        aivm_model_uuid: z
          .string()
          .meta({ description: 'AIVM マニフェスト記載の音声合成モデルの UUID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
