import { Hono } from 'hono'
import { postMultiSynthesisHandler } from '../routes'

export const multiSynthesisHandler = new Hono().post(
  '/multi_synthesis',
  postMultiSynthesisHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
