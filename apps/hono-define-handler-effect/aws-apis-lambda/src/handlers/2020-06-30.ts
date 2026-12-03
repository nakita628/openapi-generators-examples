import { Hono } from 'hono'
import {
  get20200630FunctionsFunctionNameCodeSigningConfigHandler,
  put20200630FunctionsFunctionNameCodeSigningConfigHandler,
  delete20200630FunctionsFunctionNameCodeSigningConfigHandler,
} from '../routes'

export const _20200630Handler = new Hono()
  .get(
    '/2020-06-30/functions/:FunctionName/code-signing-config',
    get20200630FunctionsFunctionNameCodeSigningConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-06-30/functions/:FunctionName/code-signing-config',
    put20200630FunctionsFunctionNameCodeSigningConfigHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-06-30/functions/:FunctionName/code-signing-config',
    delete20200630FunctionsFunctionNameCodeSigningConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
