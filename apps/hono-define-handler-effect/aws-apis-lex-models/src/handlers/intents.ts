import { Hono } from 'hono'
import {
  postIntentsNameVersionsHandler,
  deleteIntentsNameHandler,
  getIntentsNameVersionsVersionHandler,
  deleteIntentsNameVersionsVersionHandler,
  getIntentsNameVersionsIndexHandler,
  getIntentsIndexHandler,
  putIntentsNameVersionsLATESTHandler,
} from '../routes'

export const intentsHandler = new Hono()
  .post(
    '/intents/:name/versions',
    postIntentsNameVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/intents/:name',
    deleteIntentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intents/:name/versions/:version',
    getIntentsNameVersionsVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/intents/:name/versions/:version',
    deleteIntentsNameVersionsVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intents/:name/versions/',
    getIntentsNameVersionsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intents/',
    getIntentsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/intents/:name/versions/$LATEST',
    putIntentsNameVersionsLATESTHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
