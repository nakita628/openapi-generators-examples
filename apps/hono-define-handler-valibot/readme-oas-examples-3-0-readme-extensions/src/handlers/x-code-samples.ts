import { Hono } from 'hono'
import { getXCodeSamplesHandler, postXCodeSamplesHandler } from '../routes'

export const xCodeSamplesHandler = new Hono()
  .get(
    '/x-code-samples',
    getXCodeSamplesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/x-code-samples',
    postXCodeSamplesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
