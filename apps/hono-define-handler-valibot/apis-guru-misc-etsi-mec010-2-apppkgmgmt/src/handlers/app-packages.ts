import { Hono } from 'hono'
import {
  getAppPackagesHandler,
  postAppPackagesHandler,
  getAppPackagesAppPkgIdHandler,
  deleteAppPackagesAppPkgIdHandler,
  patchAppPackagesAppPkgIdHandler,
  getAppPackagesAppPkgIdAppdHandler,
  getAppPackagesAppPkgIdPackageContentHandler,
  putAppPackagesAppPkgIdPackageContentHandler,
} from '../routes'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
    getAppPackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app_packages',
    postAppPackagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app_packages/:appPkgId',
    getAppPackagesAppPkgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app_packages/:appPkgId',
    deleteAppPackagesAppPkgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/app_packages/:appPkgId',
    patchAppPackagesAppPkgIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app_packages/:appPkgId/appd',
    getAppPackagesAppPkgIdAppdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app_packages/:appPkgId/package_content',
    getAppPackagesAppPkgIdPackageContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    putAppPackagesAppPkgIdPackageContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
