import { Hono } from 'hono'
import {
  getStudiosHandler,
  getStudiosNameHandler,
  getStudiosNameImagesImageTypeHandler,
  headStudiosNameImagesImageTypeHandler,
  getStudiosNameImagesImageTypeImageIndexHandler,
  headStudiosNameImagesImageTypeImageIndexHandler,
} from '../routes'

export const studiosHandler = new Hono()
  .get(
    '/Studios',
    getStudiosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Studios/:name',
    getStudiosNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Studios/:name/Images/:imageType',
    getStudiosNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Studios/:name/Images/:imageType',
    headStudiosNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Studios/:name/Images/:imageType/:imageIndex',
    getStudiosNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Studios/:name/Images/:imageType/:imageIndex',
    headStudiosNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
