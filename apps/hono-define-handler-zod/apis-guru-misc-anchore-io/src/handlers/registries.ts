import { Hono } from 'hono'
import {
  getRegistriesHandler,
  postRegistriesHandler,
  getRegistriesRegistryHandler,
  putRegistriesRegistryHandler,
  deleteRegistriesRegistryHandler,
} from '../routes'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    getRegistriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registries',
    postRegistriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registries/:registry',
    getRegistriesRegistryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/registries/:registry',
    putRegistriesRegistryHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registries/:registry',
    deleteRegistriesRegistryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
