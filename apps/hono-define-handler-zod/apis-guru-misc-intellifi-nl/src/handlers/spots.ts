import { Hono } from 'hono'
import {
  getSpotsHandler,
  getSpotsIdHandler,
  putSpotsIdHandler,
  getSpotsIdSetsHandler,
  postSpotsIdSetsHandler,
  getSpotsIdSetsSetIdHandler,
  putSpotsIdSetsSetIdHandler,
} from '../routes'

export const spotsHandler = new Hono()
  .get(
    '/spots',
    getSpotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spots/:id',
    getSpotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spots/:id',
    putSpotsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spots/:id/sets',
    getSpotsIdSetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spots/:id/sets',
    postSpotsIdSetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spots/:id/sets/:setId',
    getSpotsIdSetsSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spots/:id/sets/:setId',
    putSpotsIdSetsSetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
