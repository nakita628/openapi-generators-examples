import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BodyInstallModelAivmModelsInstallPostSchema } from '../components'

export const aivmModelsHandler = new Hono()
  .get('/aivm_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/aivm_models/install',
    tbValidator('form', BodyInstallModelAivmModelsInstallPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    tbValidator(
      'param',
      Type.Object({
        aivm_model_uuid: Type.String({
          description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    tbValidator(
      'param',
      Type.Object({
        aivm_model_uuid: Type.String({
          description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    tbValidator(
      'param',
      Type.Object({
        aivm_model_uuid: Type.String({
          description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    tbValidator(
      'param',
      Type.Object({
        aivm_model_uuid: Type.String({
          description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    tbValidator(
      'param',
      Type.Object({
        aivm_model_uuid: Type.String({
          description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
