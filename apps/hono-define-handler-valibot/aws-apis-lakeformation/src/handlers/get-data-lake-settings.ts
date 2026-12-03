import { Hono } from 'hono'
import { postGetDataLakeSettingsHandler } from '../routes'

export const getDataLakeSettingsHandler = new Hono().post(
  '/GetDataLakeSettings',
  postGetDataLakeSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
