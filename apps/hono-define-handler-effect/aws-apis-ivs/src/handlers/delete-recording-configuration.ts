import { Hono } from 'hono'
import { postDeleteRecordingConfigurationHandler } from '../routes'

export const deleteRecordingConfigurationHandler = new Hono().post(
  '/DeleteRecordingConfiguration',
  postDeleteRecordingConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
