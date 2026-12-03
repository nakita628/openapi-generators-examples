import { Hono } from 'hono'
import {
  putConfigureLogsChannelHandler,
  putConfigureLogsPlaybackConfigurationHandler,
} from '../routes'

export const configureLogsHandler = new Hono()
  .put(
    '/configureLogs/channel',
    putConfigureLogsChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/configureLogs/playbackConfiguration',
    putConfigureLogsPlaybackConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
