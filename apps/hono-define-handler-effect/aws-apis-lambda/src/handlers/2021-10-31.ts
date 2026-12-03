import { Hono } from 'hono'
import {
  get20211031FunctionsFunctionNameUrlHandler,
  put20211031FunctionsFunctionNameUrlHandler,
  post20211031FunctionsFunctionNameUrlHandler,
  delete20211031FunctionsFunctionNameUrlHandler,
  get20211031FunctionsFunctionNameUrlsHandler,
} from '../routes'

export const _20211031Handler = new Hono()
  .get(
    '/2021-10-31/functions/:FunctionName/url',
    get20211031FunctionsFunctionNameUrlHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2021-10-31/functions/:FunctionName/url',
    put20211031FunctionsFunctionNameUrlHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2021-10-31/functions/:FunctionName/url',
    post20211031FunctionsFunctionNameUrlHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2021-10-31/functions/:FunctionName/url',
    delete20211031FunctionsFunctionNameUrlHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2021-10-31/functions/:FunctionName/urls',
    get20211031FunctionsFunctionNameUrlsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
