import { Hono } from 'hono'
import { getSegmentsHandler } from '../routes'

export const segmentsHandler = new Hono().get(
  '/segments',
  getSegmentsHandler(async (c) => { throw new Error('Not implemented') }),
)
