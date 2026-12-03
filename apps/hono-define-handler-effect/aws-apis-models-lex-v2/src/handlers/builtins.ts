import { Hono } from 'hono'
import {
  postBuiltinsLocalesLocaleIdIntentsIndexHandler,
  postBuiltinsLocalesLocaleIdSlottypesIndexHandler,
} from '../routes'

export const builtinsHandler = new Hono()
  .post(
    '/builtins/locales/:localeId/intents/',
    postBuiltinsLocalesLocaleIdIntentsIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/builtins/locales/:localeId/slottypes/',
    postBuiltinsLocalesLocaleIdSlottypesIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
