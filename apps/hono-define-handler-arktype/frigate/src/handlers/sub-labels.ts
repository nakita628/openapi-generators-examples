import { Hono } from 'hono'
import { getSubLabelsHandler } from '../routes'

export const subLabelsHandler = new Hono().get(
  '/sub_labels',
  getSubLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
