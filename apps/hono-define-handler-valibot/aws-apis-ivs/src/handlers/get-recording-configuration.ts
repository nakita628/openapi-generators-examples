import { Hono } from 'hono'
import { postGetRecordingConfigurationHandler } from '../routes'

export const getRecordingConfigurationHandler = new Hono().post(
  '/GetRecordingConfiguration',
  postGetRecordingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
