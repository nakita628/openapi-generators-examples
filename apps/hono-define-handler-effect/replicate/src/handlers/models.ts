import { Hono } from 'hono'
import {
  getModelsHandler,
  postModelsHandler,
  getModelsModelOwnerModelNameHandler,
  deleteModelsModelOwnerModelNameHandler,
  patchModelsModelOwnerModelNameHandler,
  getModelsModelOwnerModelNameExamplesHandler,
  postModelsModelOwnerModelNamePredictionsHandler,
  getModelsModelOwnerModelNameReadmeHandler,
  getModelsModelOwnerModelNameVersionsHandler,
  getModelsModelOwnerModelNameVersionsVersionIdHandler,
  deleteModelsModelOwnerModelNameVersionsVersionIdHandler,
  postModelsModelOwnerModelNameVersionsVersionIdTrainingsHandler,
} from '../routes'

export const modelsHandler = new Hono()
  .get(
    '/models',
    getModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models',
    postModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:model_owner/:model_name',
    getModelsModelOwnerModelNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:model_owner/:model_name',
    deleteModelsModelOwnerModelNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:model_owner/:model_name',
    patchModelsModelOwnerModelNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:model_owner/:model_name/examples',
    getModelsModelOwnerModelNameExamplesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/:model_owner/:model_name/predictions',
    postModelsModelOwnerModelNamePredictionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:model_owner/:model_name/readme',
    getModelsModelOwnerModelNameReadmeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:model_owner/:model_name/versions',
    getModelsModelOwnerModelNameVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:model_owner/:model_name/versions/:version_id',
    getModelsModelOwnerModelNameVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:model_owner/:model_name/versions/:version_id',
    deleteModelsModelOwnerModelNameVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/:model_owner/:model_name/versions/:version_id/trainings',
    postModelsModelOwnerModelNameVersionsVersionIdTrainingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
