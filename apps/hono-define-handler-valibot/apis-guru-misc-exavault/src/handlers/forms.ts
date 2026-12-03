import { Hono } from 'hono'
import {
  getFormsHandler,
  getFormsEntriesIdHandler,
  deleteFormsEntriesIdHandler,
  getFormsIdHandler,
  patchFormsIdHandler,
} from '../routes'

export const formsHandler = new Hono()
  .get(
    '/forms',
    getFormsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forms/entries/:id',
    getFormsEntriesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/forms/entries/:id',
    deleteFormsEntriesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forms/:id',
    getFormsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/forms/:id',
    patchFormsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
