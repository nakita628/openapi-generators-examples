import { Elysia, t } from 'elysia'
import {
  AivmInfoSchema,
  AivmManifestSchema,
  AivmManifestSpeakerSchema,
  AivmManifestSpeakerStyleSchema,
  AivmManifestVoiceSampleSchema,
  HTTPValidationErrorSchema,
  LibrarySpeakerSchema,
  ModelArchitectureSchema,
  ModelFormatSchema,
  SpeakerSchema,
  SpeakerInfoSchema,
  SpeakerStyleSchema,
  SpeakerSupportedFeaturesSchema,
  StyleInfoSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AivmModelsModel } from './model'

export const aivmModels = new Elysia()
  .model({
    AivmInfo: AivmInfoSchema,
    AivmManifest: AivmManifestSchema,
    AivmManifestSpeaker: AivmManifestSpeakerSchema,
    AivmManifestSpeakerStyle: AivmManifestSpeakerStyleSchema,
    AivmManifestVoiceSample: AivmManifestVoiceSampleSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    LibrarySpeaker: LibrarySpeakerSchema,
    ModelArchitecture: ModelArchitectureSchema,
    ModelFormat: ModelFormatSchema,
    Speaker: SpeakerSchema,
    SpeakerInfo: SpeakerInfoSchema,
    SpeakerStyle: SpeakerStyleSchema,
    SpeakerSupportedFeatures: SpeakerSupportedFeaturesSchema,
    StyleInfo: StyleInfoSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/aivm_models', () => { throw new Error('Not implemented') }, {
    response: { 200: AivmModelsModel.get_installed_aivm_infosResponse200 },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: 'インストール済みのすべての音声合成モデルの情報を取得する',
      description: 'インストール済みのすべての音声合成モデルの情報を返します。',
      operationId: 'get_installed_aivm_infos',
    },
  })
  .post('/aivm_models/install', ({ body }) => { throw new Error('Not implemented') }, {
    body: AivmModelsModel.install_modelBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '音声合成モデルをインストールする',
      description:
        '音声合成モデルをインストールします。<br>\nファイルからインストールする場合は `file` を指定してください。<br>\nURL からインストールする場合は `url` を指定してください。',
      operationId: 'install_model',
    },
  })
  .get('/aivm_models/:aivm_model_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AivmModelsModel.get_aivm_infoParams,
    response: { 200: 'AivmInfo', 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルの情報を取得する',
      description: '指定された音声合成モデルの情報を取得します。',
      operationId: 'get_aivm_info',
    },
  })
  .post('/aivm_models/:aivm_model_uuid/load', ({ params }) => { throw new Error('Not implemented') }, {
    params: AivmModelsModel.load_modelParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをロードする',
      description:
        '指定された音声合成モデルをロードします。すでにロード済みの場合は何も行われません。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
      operationId: 'load_model',
    },
  })
  .post('/aivm_models/:aivm_model_uuid/unload', ({ params }) => { throw new Error('Not implemented') }, {
    params: AivmModelsModel.unload_modelParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンロードする',
      description: '指定された音声合成モデルをアンロードします。',
      operationId: 'unload_model',
    },
  })
  .post('/aivm_models/:aivm_model_uuid/update', ({ params }) => { throw new Error('Not implemented') }, {
    params: AivmModelsModel.update_modelParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルを更新する',
      description:
        'AivisHub から指定された音声合成モデルの一番新しいバージョンをダウンロードし、\nインストール済みの音声合成モデルへ上書き更新します。',
      operationId: 'update_model',
    },
  })
  .delete('/aivm_models/:aivm_model_uuid/uninstall', ({ params }) => { throw new Error('Not implemented') }, {
    params: AivmModelsModel.uninstall_modelParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンインストールする',
      description: '指定された音声合成モデルをアンインストールします。',
      operationId: 'uninstall_model',
    },
  })
