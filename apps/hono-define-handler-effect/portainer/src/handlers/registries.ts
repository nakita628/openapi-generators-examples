import { Hono } from 'hono'
import {
  getRegistriesHandler,
  postRegistriesHandler,
  getRegistriesIdHandler,
  putRegistriesIdHandler,
  deleteRegistriesIdHandler,
  postRegistriesIdConfigureHandler,
  postRegistriesPingHandler,
} from '../routes'

export const registriesHandler = new Hono()
  .get(
    '/registries',
    getRegistriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registries',
    postRegistriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registries/:id',
    getRegistriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/registries/:id',
    putRegistriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registries/:id',
    deleteRegistriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registries/:id/configure',
    postRegistriesIdConfigureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registries/ping',
    postRegistriesPingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
