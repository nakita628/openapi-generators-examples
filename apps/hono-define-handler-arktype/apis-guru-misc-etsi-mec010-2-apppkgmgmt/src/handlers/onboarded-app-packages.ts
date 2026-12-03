import { Hono } from 'hono'
import {
  getOnboardedAppPackagesAppDIdAppdHandler,
  getOnboardedAppPackagesAppDIdPackageContentHandler,
  putOnboardedAppPackagesAppDIdPackageContentHandler,
} from '../routes'

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    getOnboardedAppPackagesAppDIdAppdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/onboarded_app_packages/:appDId/package_content',
    getOnboardedAppPackagesAppDIdPackageContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    putOnboardedAppPackagesAppDIdPackageContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
