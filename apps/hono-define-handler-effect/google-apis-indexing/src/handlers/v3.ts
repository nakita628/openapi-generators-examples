import { Hono } from 'hono'
import {
  getV3UrlNotificationsMetadataHandler,
  postV3UrlNotificationsPublishHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/urlNotifications/metadata',
    getV3UrlNotificationsMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/urlNotifications:publish',
    postV3UrlNotificationsPublishHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
