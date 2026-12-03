import { Hono } from 'hono'
import {
  getSystemInfoHandler,
  postSystemAlertHandler,
  getSystemFunctionsHandler,
  putSystemFunctionsHandler,
  postSystemFunctionsHandler,
  deleteSystemFunctionsHandler,
  postSystemScaleFunctionFunctionNameHandler,
  getSystemFunctionFunctionNameHandler,
  getSystemSecretsHandler,
  putSystemSecretsHandler,
  postSystemSecretsHandler,
  deleteSystemSecretsHandler,
  getSystemLogsHandler,
  getSystemNamespacesHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/system/info',
    getSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/alert',
    postSystemAlertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/functions',
    getSystemFunctionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system/functions',
    putSystemFunctionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/functions',
    postSystemFunctionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/system/functions',
    deleteSystemFunctionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/scale-function/:functionName',
    postSystemScaleFunctionFunctionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/function/:functionName',
    getSystemFunctionFunctionNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/secrets',
    getSystemSecretsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system/secrets',
    putSystemSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/secrets',
    postSystemSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/system/secrets',
    deleteSystemSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/logs',
    getSystemLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/namespaces',
    getSystemNamespacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
