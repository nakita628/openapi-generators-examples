import { Hono } from 'hono'
import { postPutDataLakeSettingsHandler } from '../routes'

export const putDataLakeSettingsHandler = new Hono().post(
  '/PutDataLakeSettings',
  postPutDataLakeSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
