import { Hono } from 'hono'
import { getTransformInputHandler, postTransformInputHandler } from '../routes'

export const transformInputHandler = new Hono()
  .get(
    '/transform-input',
    getTransformInputHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transform-input',
    postTransformInputHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
