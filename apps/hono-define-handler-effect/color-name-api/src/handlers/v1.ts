import { Hono } from 'hono'
import {
  getV1DocsIndexHandler,
  getV1IndexHandler,
  getV1NamesIndexHandler,
  getV1ListsIndexHandler,
  getV1SwatchIndexHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/docs/',
    getV1DocsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/',
    getV1IndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/names/',
    getV1NamesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/lists/',
    getV1ListsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/swatch/',
    getV1SwatchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
