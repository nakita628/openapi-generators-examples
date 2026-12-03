import { Hono } from 'hono'
import { postSynthesisHandler } from '../routes'

export const synthesisHandler = new Hono().post(
  '/synthesis',
  postSynthesisHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
