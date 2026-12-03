import { Hono } from 'hono'
import {
  getRegistersSourceLanguageHandler,
  getRegistersSourceRegisterLanguageTargetRegisterLanguageHandler,
} from '../routes'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    getRegistersSourceLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registers/:source_register_language/:target_register_language',
    getRegistersSourceRegisterLanguageTargetRegisterLanguageHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
