import { Hono } from 'hono'
import {
  getLabelsIndexHandler,
  postLabelsIndexHandler,
  getLabelsIdIndexHandler,
  putLabelsIdIndexHandler,
  deleteLabelsIdIndexHandler,
  patchLabelsIdIndexHandler,
} from '../routes'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    getLabelsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/labels/',
    postLabelsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/:id/',
    getLabelsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:id/',
    putLabelsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/:id/',
    deleteLabelsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/labels/:id/',
    patchLabelsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
