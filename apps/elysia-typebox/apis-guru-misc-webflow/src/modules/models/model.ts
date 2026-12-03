import { t, type UnwrapSchema } from 'elysia'

export const ModelsModel = {
  getModelsQuery: t.Object({
    owner: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postModelsHeaders: t.Object({ 'content-type': t.String() }),
  getModelsByModelIdParams: t.Object({ modelId: t.String() }),
  deleteModelsByModelIdParams: t.Object({ modelId: t.String() }),
  optionsModelsByModelIdParams: t.Object({ modelId: t.String() }),
  patchModelsByModelIdParams: t.Object({ modelId: t.String() }),
  patchModelsByModelIdHeaders: t.Object({ 'content-type': t.String() }),
  getModelsByModelIdDataBundlesParams: t.Object({ modelId: t.String() }),
  getModelsByModelIdDataBundlesQuery: t.Object({
    status: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postModelsByModelIdDataBundlesParams: t.Object({ modelId: t.String() }),
  postModelsByModelIdDataBundlesHeaders: t.Object({ 'content-type': t.String() }),
  optionsModelsByModelIdDataBundlesParams: t.Object({ modelId: t.String() }),
  deleteModelsByModelIdDataBundlesByDataBundleIdParams: t.Object({
    dataBundleId: t.String(),
    modelId: t.String(),
  }),
  optionsModelsByModelIdDataBundlesByDataBundleIdParams: t.Object({
    dataBundleId: t.String(),
    modelId: t.String(),
  }),
  patchModelsByModelIdDataBundlesByDataBundleIdParams: t.Object({
    dataBundleId: t.String(),
    modelId: t.String(),
  }),
  patchModelsByModelIdDataBundlesByDataBundleIdHeaders: t.Object({ 'content-type': t.String() }),
  getModelsByModelIdTrainingsParams: t.Object({ modelId: t.String() }),
  getModelsByModelIdTrainingsQuery: t.Object({
    status: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postModelsByModelIdTrainingsParams: t.Object({ modelId: t.String() }),
  postModelsByModelIdTrainingsHeaders: t.Object({ 'content-type': t.String() }),
  optionsModelsByModelIdTrainingsParams: t.Object({ modelId: t.String() }),
  optionsModelsByModelIdTrainingsByTrainingIdParams: t.Object({
    modelId: t.String(),
    trainingId: t.String(),
  }),
  patchModelsByModelIdTrainingsByTrainingIdParams: t.Object({
    modelId: t.String(),
    trainingId: t.String(),
  }),
  patchModelsByModelIdTrainingsByTrainingIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type ModelsModel = { [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]> }
