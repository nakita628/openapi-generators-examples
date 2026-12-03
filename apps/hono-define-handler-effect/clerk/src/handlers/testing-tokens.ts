import { Hono } from 'hono'
import { postTestingTokensHandler } from '../routes'

export const testingTokensHandler = new Hono().post(
  '/testing_tokens',
  postTestingTokensHandler(async (c) => { throw new Error('Not implemented') }),
)
