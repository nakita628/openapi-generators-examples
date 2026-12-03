import { Hono } from 'hono'
import {
  getAnythingNumbersHandler,
  getAnythingStringsHandler,
  getAnythingJsonschemaFormatsHandler,
  getAnythingOasFormatsHandler,
  getAnythingBooleansHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/numbers',
    getAnythingNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/strings',
    getAnythingStringsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/jsonschema-formats',
    getAnythingJsonschemaFormatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/oas-formats',
    getAnythingOasFormatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/booleans',
    getAnythingBooleansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
