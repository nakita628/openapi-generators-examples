import { Hono } from 'hono'
import {
  getNotificationEndpointsHandler,
  postNotificationEndpointsHandler,
  getNotificationEndpointsEndpointIDHandler,
  putNotificationEndpointsEndpointIDHandler,
  deleteNotificationEndpointsEndpointIDHandler,
  patchNotificationEndpointsEndpointIDHandler,
  getNotificationEndpointsEndpointIDLabelsHandler,
  postNotificationEndpointsEndpointIDLabelsHandler,
  deleteNotificationEndpointsEndpointIDLabelsLabelIDHandler,
} from '../routes'

export const notificationEndpointsHandler = new Hono()
  .get(
    '/notificationEndpoints',
    getNotificationEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notificationEndpoints',
    postNotificationEndpointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notificationEndpoints/:endpointID',
    getNotificationEndpointsEndpointIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notificationEndpoints/:endpointID',
    putNotificationEndpointsEndpointIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notificationEndpoints/:endpointID',
    deleteNotificationEndpointsEndpointIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notificationEndpoints/:endpointID',
    patchNotificationEndpointsEndpointIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notificationEndpoints/:endpointID/labels',
    getNotificationEndpointsEndpointIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notificationEndpoints/:endpointID/labels',
    postNotificationEndpointsEndpointIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notificationEndpoints/:endpointID/labels/:labelID',
    deleteNotificationEndpointsEndpointIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
