import { Hono } from 'hono'
import { postMockFailHandler, postMockMirrorBodyHandler } from '../routes'

export const mockHandler = new Hono()
  .post(
    '/mock/fail',
    postMockFailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mock/mirror-body',
    postMockMirrorBodyHandler(async (c) => { throw new Error('Not implemented') }),
  )
