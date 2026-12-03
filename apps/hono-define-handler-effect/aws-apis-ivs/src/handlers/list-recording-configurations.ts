import { Hono } from 'hono'
import { postListRecordingConfigurationsHandler } from '../routes'

export const listRecordingConfigurationsHandler = new Hono().post(
  '/ListRecordingConfigurations',
  postListRecordingConfigurationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
