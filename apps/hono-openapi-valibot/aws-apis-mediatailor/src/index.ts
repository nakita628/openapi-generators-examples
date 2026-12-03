import { Hono } from 'hono'
import {
  alertsResourceArnHandler,
  channelHandler,
  channelsHandler,
  configureLogsHandler,
  playbackConfigurationHandler,
  playbackConfigurationsHandler,
  prefetchScheduleHandler,
  sourceLocationHandler,
  sourceLocationsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', alertsResourceArnHandler)
  .route('/', channelHandler)
  .route('/', channelsHandler)
  .route('/', configureLogsHandler)
  .route('/', playbackConfigurationHandler)
  .route('/', playbackConfigurationsHandler)
  .route('/', prefetchScheduleHandler)
  .route('/', sourceLocationHandler)
  .route('/', sourceLocationsHandler)
  .route('/', tagsHandler)

export default app
