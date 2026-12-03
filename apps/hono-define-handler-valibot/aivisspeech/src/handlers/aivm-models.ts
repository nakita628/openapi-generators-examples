import { Hono } from 'hono'
import {
  getAivmModelsHandler,
  postAivmModelsInstallHandler,
  getAivmModelsAivmModelUuidHandler,
  postAivmModelsAivmModelUuidLoadHandler,
  postAivmModelsAivmModelUuidUnloadHandler,
  postAivmModelsAivmModelUuidUpdateHandler,
  deleteAivmModelsAivmModelUuidUninstallHandler,
} from '../routes'

export const aivmModelsHandler = new Hono()
  .get(
    '/aivm_models',
    getAivmModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aivm_models/install',
    postAivmModelsInstallHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    getAivmModelsAivmModelUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    postAivmModelsAivmModelUuidLoadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    postAivmModelsAivmModelUuidUnloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    postAivmModelsAivmModelUuidUpdateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    deleteAivmModelsAivmModelUuidUninstallHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
