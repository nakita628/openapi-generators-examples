import { Hono } from 'hono'
import { postApikeysModeImportFormatHandler } from '../routes'

export const apikeysModeImportFormatHandler = new Hono().post(
  '/apikeys#mode=import&format',
  postApikeysModeImportFormatHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
