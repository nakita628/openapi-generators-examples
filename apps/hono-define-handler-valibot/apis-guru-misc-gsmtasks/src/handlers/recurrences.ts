import { Hono } from 'hono'
import {
  getRecurrencesIndexHandler,
  postRecurrencesIndexHandler,
  getRecurrencesIdIndexHandler,
  putRecurrencesIdIndexHandler,
  patchRecurrencesIdIndexHandler,
} from '../routes'

export const recurrencesHandler = new Hono()
  .get(
    '/recurrences/',
    getRecurrencesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recurrences/',
    postRecurrencesIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recurrences/:id/',
    getRecurrencesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recurrences/:id/',
    putRecurrencesIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/recurrences/:id/',
    patchRecurrencesIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
