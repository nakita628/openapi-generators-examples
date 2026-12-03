import { Hono } from 'hono'
import {
  getLabelsIdHandler,
  putLabelsIdHandler,
  deleteLabelsIdHandler,
  putLabelsIdFieldHandler,
  postLabelsHandler,
} from '../routes'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    getLabelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:id',
    putLabelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/:id',
    deleteLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:id/:field',
    putLabelsIdFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/labels',
    postLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
