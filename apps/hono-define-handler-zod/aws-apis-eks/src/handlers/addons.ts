import { Hono } from 'hono'
import {
  getAddonsConfigurationSchemasAddonNameAddonVersionHandler,
  getAddonsSupportedVersionsHandler,
} from '../routes'

export const addonsHandler = new Hono()
  .get(
    '/addons/configuration-schemas#addonName&addonVersion',
    getAddonsConfigurationSchemasAddonNameAddonVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addons/supported-versions',
    getAddonsSupportedVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
