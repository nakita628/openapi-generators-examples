import { Hono } from 'hono'
import {
  postTrackingV0TrackersTrackerNameConsumersHandler,
  postTrackingV0TrackersTrackerNameDeletePositionsHandler,
  postTrackingV0TrackersTrackerNameGetPositionsHandler,
  postTrackingV0TrackersTrackerNamePositionsHandler,
  postTrackingV0TrackersHandler,
  getTrackingV0TrackersTrackerNameHandler,
  deleteTrackingV0TrackersTrackerNameHandler,
  patchTrackingV0TrackersTrackerNameHandler,
  deleteTrackingV0TrackersTrackerNameConsumersConsumerArnHandler,
  getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestHandler,
  postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsHandler,
  postTrackingV0TrackersTrackerNameListPositionsHandler,
  postTrackingV0TrackersTrackerNameListConsumersHandler,
  postTrackingV0ListTrackersHandler,
} from '../routes'

export const trackingHandler = new Hono()
  .post(
    '/tracking/v0/trackers/:TrackerName/consumers',
    postTrackingV0TrackersTrackerNameConsumersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/delete-positions',
    postTrackingV0TrackersTrackerNameDeletePositionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/get-positions',
    postTrackingV0TrackersTrackerNameGetPositionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/positions',
    postTrackingV0TrackersTrackerNamePositionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracking/v0/trackers',
    postTrackingV0TrackersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking/v0/trackers/:TrackerName',
    getTrackingV0TrackersTrackerNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tracking/v0/trackers/:TrackerName',
    deleteTrackingV0TrackersTrackerNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking/v0/trackers/:TrackerName',
    patchTrackingV0TrackersTrackerNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tracking/v0/trackers/:TrackerName/consumers/:ConsumerArn',
    deleteTrackingV0TrackersTrackerNameConsumersConsumerArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/tracking/v0/trackers/:TrackerName/devices/:DeviceId/positions/latest',
    getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/devices/:DeviceId/list-positions',
    postTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/list-positions',
    postTrackingV0TrackersTrackerNameListPositionsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/list-consumers',
    postTrackingV0TrackersTrackerNameListConsumersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/tracking/v0/list-trackers',
    postTrackingV0ListTrackersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
