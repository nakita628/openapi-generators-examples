import { Hono } from 'hono'
import { postRestapisModeImportHandler } from '../routes'

export const restapisModeImportHandler = new Hono().post(
  '/restapis#mode=import',
  postRestapisModeImportHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
