import { Hono } from 'hono'
import {
  getPrefetchSchedulePlaybackConfigurationNameNameHandler,
  postPrefetchSchedulePlaybackConfigurationNameNameHandler,
  deletePrefetchSchedulePlaybackConfigurationNameNameHandler,
  postPrefetchSchedulePlaybackConfigurationNameHandler,
} from '../routes'

export const prefetchScheduleHandler = new Hono()
  .get(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    getPrefetchSchedulePlaybackConfigurationNameNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    postPrefetchSchedulePlaybackConfigurationNameNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/prefetchSchedule/:PlaybackConfigurationName/:Name',
    deletePrefetchSchedulePlaybackConfigurationNameNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prefetchSchedule/:PlaybackConfigurationName',
    postPrefetchSchedulePlaybackConfigurationNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
