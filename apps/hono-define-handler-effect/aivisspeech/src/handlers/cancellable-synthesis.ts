import { Hono } from 'hono'
import { postCancellableSynthesisHandler } from '../routes'

export const cancellableSynthesisHandler = new Hono().post(
  '/cancellable_synthesis',
  postCancellableSynthesisHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
