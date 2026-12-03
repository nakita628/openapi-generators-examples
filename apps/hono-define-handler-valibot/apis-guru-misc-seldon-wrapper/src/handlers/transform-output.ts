import { Hono } from 'hono'
import { getTransformOutputHandler, postTransformOutputHandler } from '../routes'

export const transformOutputHandler = new Hono()
  .get(
    '/transform-output',
    getTransformOutputHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transform-output',
    postTransformOutputHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
