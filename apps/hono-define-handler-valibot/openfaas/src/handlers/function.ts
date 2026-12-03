import { Hono } from 'hono'
import {
  postFunctionFunctionNameHandler,
  postFunctionFunctionNameNamespaceHandler,
} from '../routes'

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    postFunctionFunctionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/function/:functionName.:namespace',
    postFunctionFunctionNameNamespaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
