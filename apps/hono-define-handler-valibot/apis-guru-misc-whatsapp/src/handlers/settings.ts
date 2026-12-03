import { Hono } from 'hono'
import {
  postSettingsAccountTwoStepHandler,
  deleteSettingsAccountTwoStepHandler,
  getSettingsApplicationHandler,
  deleteSettingsApplicationHandler,
  patchSettingsApplicationHandler,
  getSettingsApplicationMediaProvidersHandler,
  postSettingsApplicationMediaProvidersHandler,
  deleteSettingsApplicationMediaProvidersProviderNameHandler,
  postSettingsBackupHandler,
  getSettingsBusinessProfileHandler,
  postSettingsBusinessProfileHandler,
  getSettingsProfileAboutHandler,
  patchSettingsProfileAboutHandler,
  getSettingsProfilePhotoHandler,
  postSettingsProfilePhotoHandler,
  deleteSettingsProfilePhotoHandler,
  postSettingsRestoreHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .post(
    '/settings/account/two-step',
    postSettingsAccountTwoStepHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/account/two-step',
    deleteSettingsAccountTwoStepHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/application',
    getSettingsApplicationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/application',
    deleteSettingsApplicationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/application',
    patchSettingsApplicationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/application/media/providers',
    getSettingsApplicationMediaProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/application/media/providers',
    postSettingsApplicationMediaProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/application/media/providers/:ProviderName',
    deleteSettingsApplicationMediaProvidersProviderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/backup',
    postSettingsBackupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/business/profile',
    getSettingsBusinessProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/business/profile',
    postSettingsBusinessProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/profile/about',
    getSettingsProfileAboutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/profile/about',
    patchSettingsProfileAboutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/profile/photo',
    getSettingsProfilePhotoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/profile/photo',
    postSettingsProfilePhotoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/profile/photo',
    deleteSettingsProfilePhotoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/restore',
    postSettingsRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
