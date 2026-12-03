import { Hono } from 'hono'
import {
  get20190925FunctionsFunctionNameEventInvokeConfigHandler,
  put20190925FunctionsFunctionNameEventInvokeConfigHandler,
  post20190925FunctionsFunctionNameEventInvokeConfigHandler,
  delete20190925FunctionsFunctionNameEventInvokeConfigHandler,
  get20190925FunctionsFunctionNameEventInvokeConfigListHandler,
} from '../routes'

export const _20190925Handler = new Hono()
  .get(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    get20190925FunctionsFunctionNameEventInvokeConfigHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    put20190925FunctionsFunctionNameEventInvokeConfigHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    post20190925FunctionsFunctionNameEventInvokeConfigHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    delete20190925FunctionsFunctionNameEventInvokeConfigHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2019-09-25/functions/:FunctionName/event-invoke-config/list',
    get20190925FunctionsFunctionNameEventInvokeConfigListHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
