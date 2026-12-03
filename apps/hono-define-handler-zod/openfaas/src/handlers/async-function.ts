import { Hono } from 'hono'
import {
  postAsyncFunctionFunctionNameHandler,
  postAsyncFunctionFunctionNameNamespaceHandler,
} from '../routes'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    postAsyncFunctionFunctionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/async-function/:functionName.:namespace',
    postAsyncFunctionFunctionNameNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
