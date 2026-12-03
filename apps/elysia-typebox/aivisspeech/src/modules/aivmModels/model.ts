import { t, type UnwrapSchema } from 'elysia'
import { AivmInfoSchema } from '../../components/schemas'

export const AivmModelsModel = {
  get_installed_aivm_infosResponse200: t.Record(t.String(), AivmInfoSchema, {
    title: 'Response Get Installed Aivm Infos Aivm Models Get',
  }),
  install_modelBody: t.Form(
    {
      file: t.Optional(
        t.Union([t.File(), t.Null()], { title: 'File', description: 'AIVMX ファイル (`.aivmx`)' }),
      ),
      url: t.Optional(
        t.Union([t.String(), t.Null()], { title: 'Url', description: 'AIVMX ファイルの URL' }),
      ),
    },
    { title: 'Body_install_model_aivm_models_install_post' },
  ),
  get_aivm_infoParams: t.Object({
    aivm_model_uuid: t.String({
      title: 'Aivm Model Uuid',
      description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
    }),
  }),
  load_modelParams: t.Object({
    aivm_model_uuid: t.String({
      title: 'Aivm Model Uuid',
      description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
    }),
  }),
  unload_modelParams: t.Object({
    aivm_model_uuid: t.String({
      title: 'Aivm Model Uuid',
      description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
    }),
  }),
  update_modelParams: t.Object({
    aivm_model_uuid: t.String({
      title: 'Aivm Model Uuid',
      description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
    }),
  }),
  uninstall_modelParams: t.Object({
    aivm_model_uuid: t.String({
      title: 'Aivm Model Uuid',
      description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
    }),
  }),
} as const

export type AivmModelsModel = {
  [k in keyof typeof AivmModelsModel]: UnwrapSchema<(typeof AivmModelsModel)[k]>
}
