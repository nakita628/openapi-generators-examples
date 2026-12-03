import { Hono } from 'hono'
import {
  getExperimentsIdHandler,
  deleteExperimentsIdHandler,
  getExperimentsHandler,
  postExperimentsHandler,
} from '../routes'

export const experimentsHandler = new Hono()
  .get(
    '/experiments/:id',
    getExperimentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/experiments/:id',
    deleteExperimentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/experiments',
    getExperimentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/experiments',
    postExperimentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
