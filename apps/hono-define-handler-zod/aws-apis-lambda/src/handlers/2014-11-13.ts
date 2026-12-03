import { Hono } from 'hono'
import { post20141113FunctionsFunctionNameInvokeAsyncIndexHandler } from '../routes'

export const _20141113Handler = new Hono().post(
  '/2014-11-13/functions/:FunctionName/invoke-async/',
  post20141113FunctionsFunctionNameInvokeAsyncIndexHandler(
    async (c, { param, header, json }) => { throw new Error('Not implemented') },
  ),
)
