import { Hono } from 'hono'
import {
  put20171031FunctionsFunctionNameConcurrencyHandler,
  delete20171031FunctionsFunctionNameConcurrencyHandler,
} from '../routes'

export const _20171031Handler = new Hono()
  .put(
    '/2017-10-31/functions/:FunctionName/concurrency',
    put20171031FunctionsFunctionNameConcurrencyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-10-31/functions/:FunctionName/concurrency',
    delete20171031FunctionsFunctionNameConcurrencyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
