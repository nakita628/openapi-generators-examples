import { Hono } from 'hono'
import { getUtilityLicenseTypesHandler, getUtilityLicensingModelsHandler } from '../routes'

export const utilityHandler = new Hono()
  .get(
    '/utility/licenseTypes',
    getUtilityLicenseTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/utility/licensingModels',
    getUtilityLicensingModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
