import { Hono } from 'hono'
import { getSegmentsHandler } from '../routes'

export const segmentsHandler = new Hono().get(
  '/_segments',
  getSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
