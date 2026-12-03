import { Hono } from 'hono'
import { getLabelsHandler, postLabelsHandler } from '../routes'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    getLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/labels',
    postLabelsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
