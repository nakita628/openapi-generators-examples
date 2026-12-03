import { Hono } from 'hono'
import {
  getModelsHandler,
  postModelsHandler,
  optionsModelsHandler,
  getModelsModelIdHandler,
  deleteModelsModelIdHandler,
  optionsModelsModelIdHandler,
  patchModelsModelIdHandler,
  getModelsModelIdDataBundlesHandler,
  postModelsModelIdDataBundlesHandler,
  optionsModelsModelIdDataBundlesHandler,
  deleteModelsModelIdDataBundlesDataBundleIdHandler,
  optionsModelsModelIdDataBundlesDataBundleIdHandler,
  patchModelsModelIdDataBundlesDataBundleIdHandler,
  getModelsModelIdTrainingsHandler,
  postModelsModelIdTrainingsHandler,
  optionsModelsModelIdTrainingsHandler,
  optionsModelsModelIdTrainingsTrainingIdHandler,
  patchModelsModelIdTrainingsTrainingIdHandler,
} from '../routes'

export const modelsHandler = new Hono()
  .get(
    '/models',
    getModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models',
    postModelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models',
    optionsModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:modelId',
    getModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:modelId',
    deleteModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models/:modelId',
    optionsModelsModelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:modelId',
    patchModelsModelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:modelId/dataBundles',
    getModelsModelIdDataBundlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/:modelId/dataBundles',
    postModelsModelIdDataBundlesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models/:modelId/dataBundles',
    optionsModelsModelIdDataBundlesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    deleteModelsModelIdDataBundlesDataBundleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    optionsModelsModelIdDataBundlesDataBundleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    patchModelsModelIdDataBundlesDataBundleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:modelId/trainings',
    getModelsModelIdTrainingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/:modelId/trainings',
    postModelsModelIdTrainingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models/:modelId/trainings',
    optionsModelsModelIdTrainingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    optionsModelsModelIdTrainingsTrainingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    patchModelsModelIdTrainingsTrainingIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
