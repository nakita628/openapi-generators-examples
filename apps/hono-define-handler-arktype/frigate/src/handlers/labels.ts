import { Hono } from 'hono'
import { getLabelsHandler } from '../routes'

export const labelsHandler = new Hono().get(
  '/labels',
  getLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
