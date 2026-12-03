import { Hono } from 'hono'
import { getBinQuerybuilderJsonHandler, postBinQuerybuilderJsonHandler } from '../routes'

export const binHandler = new Hono()
  .get(
    '/bin/querybuilder.json',
    getBinQuerybuilderJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bin/querybuilder.json',
    postBinQuerybuilderJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
