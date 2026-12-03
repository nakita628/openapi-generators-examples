import { Hono } from 'hono'
import { getPlaybackConfigurationsHandler } from '../routes'

export const playbackConfigurationsHandler = new Hono().get(
  '/playbackConfigurations',
  getPlaybackConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
