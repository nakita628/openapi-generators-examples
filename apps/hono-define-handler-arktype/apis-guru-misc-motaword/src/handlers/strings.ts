import { Hono } from 'hono'
import {
  getStringsHandler,
  putStringsHandler,
  postStringsHandler,
  postStringsLanguageCodePackageHandler,
  getStringsLanguageCodePackageStatusHandler,
} from '../routes'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    getStringsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/strings',
    putStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/strings',
    postStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/strings/:languageCode/package',
    postStringsLanguageCodePackageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/strings/:languageCode/package/status',
    getStringsLanguageCodePackageStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
