import { Hono } from 'hono'
import {
  getBuiltinsIntentsSignatureHandler,
  getBuiltinsIntentsIndexHandler,
  getBuiltinsSlottypesIndexHandler,
} from '../routes'

export const builtinsHandler = new Hono()
  .get(
    '/builtins/intents/:signature',
    getBuiltinsIntentsSignatureHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/builtins/intents/',
    getBuiltinsIntentsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/builtins/slottypes/',
    getBuiltinsSlottypesIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
