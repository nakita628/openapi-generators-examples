import { Hono } from 'hono'
import { getUtilsConvertLegacyIdIdHandler } from '../routes'

export const utilsHandler = new Hono().get(
  '/utils/convert-legacy-id/:id',
  getUtilsConvertLegacyIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
