import { Hono } from 'hono'
import {
  getLabelsHandler,
  postLabelsHandler,
  getLabelsLabelIDHandler,
  deleteLabelsLabelIDHandler,
  patchLabelsLabelIDHandler,
} from '../routes'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    getLabelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/labels',
    postLabelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/:labelID',
    getLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/:labelID',
    deleteLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/labels/:labelID',
    patchLabelsLabelIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
