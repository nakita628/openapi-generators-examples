import { Hono } from 'hono'
import {
  getPlaybackConfigurationNameHandler,
  deletePlaybackConfigurationNameHandler,
  putPlaybackConfigurationHandler,
} from '../routes'

export const playbackConfigurationHandler = new Hono()
  .get(
    '/playbackConfiguration/:Name',
    getPlaybackConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/playbackConfiguration/:Name',
    deletePlaybackConfigurationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playbackConfiguration',
    putPlaybackConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
