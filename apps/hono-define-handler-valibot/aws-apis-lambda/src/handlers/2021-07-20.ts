import { Hono } from 'hono'
import {
  get20210720FunctionsFunctionNameRuntimeManagementConfigHandler,
  put20210720FunctionsFunctionNameRuntimeManagementConfigHandler,
} from '../routes'

export const _20210720Handler = new Hono()
  .get(
    '/2021-07-20/functions/:FunctionName/runtime-management-config',
    get20210720FunctionsFunctionNameRuntimeManagementConfigHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2021-07-20/functions/:FunctionName/runtime-management-config',
    put20210720FunctionsFunctionNameRuntimeManagementConfigHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
