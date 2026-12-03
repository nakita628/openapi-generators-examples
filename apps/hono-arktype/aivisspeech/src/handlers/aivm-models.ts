import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const aivmModelsHandler = new Hono()
  .get('/aivm_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/aivm_models/install',
    sValidator(
      'form',
      type({
        'file?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('File'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('AIVMX ファイル (`.aivmx`)'),
        'url?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('AIVMX ファイルの URL'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    sValidator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    sValidator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    sValidator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    sValidator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    sValidator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
