import { Hono } from 'hono'
import { postCreateRecordingConfigurationHandler } from '../routes'

export const createRecordingConfigurationHandler = new Hono().post(
  '/CreateRecordingConfiguration',
  postCreateRecordingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
