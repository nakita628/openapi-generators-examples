import { Hono } from 'hono'
import {
  getServicesIndexHandler,
  getServicesAddonNameHandler,
  getServicesAddonNameManifestHandler,
} from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    getServicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:addonName',
    getServicesAddonNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:addonName/manifest',
    getServicesAddonNameManifestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
