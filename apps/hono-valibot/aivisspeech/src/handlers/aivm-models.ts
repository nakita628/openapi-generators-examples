import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const aivmModelsHandler = new Hono()
  .get('/aivm_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/aivm_models/install',
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.union([
              v.file(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('AIVMX ファイル (`.aivmx`)'),
          ),
          url: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('AIVMX ファイルの URL'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    sValidator(
      'param',
      v.object({
        aivm_model_uuid: v.pipe(
          v.string(),
          v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    sValidator(
      'param',
      v.object({
        aivm_model_uuid: v.pipe(
          v.string(),
          v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    sValidator(
      'param',
      v.object({
        aivm_model_uuid: v.pipe(
          v.string(),
          v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    sValidator(
      'param',
      v.object({
        aivm_model_uuid: v.pipe(
          v.string(),
          v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    sValidator(
      'param',
      v.object({
        aivm_model_uuid: v.pipe(
          v.string(),
          v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
