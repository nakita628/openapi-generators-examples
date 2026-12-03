import { Hono } from 'hono'
import {
  getRoomsHandler,
  postRoomsHandler,
  getRoomsAccountProfileHandler,
  patchRoomsAccountProfileHandler,
  getRoomsAccountSettingsHandler,
  patchRoomsAccountSettingsHandler,
  getRoomsDigitalSignageHandler,
  patchRoomsEventsHandler,
  getRoomsLocationsHandler,
  postRoomsLocationsHandler,
  getRoomsLocationsStructureHandler,
  patchRoomsLocationsStructureHandler,
  getRoomsLocationsLocationIdHandler,
  patchRoomsLocationsLocationIdHandler,
  putRoomsLocationsLocationIdLocationHandler,
  getRoomsLocationsLocationIdSettingsHandler,
  patchRoomsLocationsLocationIdSettingsHandler,
  patchRoomsIdEventsHandler,
  getRoomsRoomIdHandler,
  deleteRoomsRoomIdHandler,
  patchRoomsRoomIdHandler,
  getRoomsRoomIdDevicesHandler,
  putRoomsRoomIdDevicesDeviceIdAppVersionHandler,
  putRoomsRoomIdLocationHandler,
  getRoomsRoomIdSettingsHandler,
  patchRoomsRoomIdSettingsHandler,
} from '../routes'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    getRoomsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rooms',
    postRoomsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/account_profile',
    getRoomsAccountProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/account_profile',
    patchRoomsAccountProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/account_settings',
    getRoomsAccountSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/account_settings',
    patchRoomsAccountSettingsHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/digital_signage',
    getRoomsDigitalSignageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/events',
    patchRoomsEventsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/locations',
    getRoomsLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rooms/locations',
    postRoomsLocationsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/locations/structure',
    getRoomsLocationsStructureHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/locations/structure',
    patchRoomsLocationsStructureHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/locations/:locationId',
    getRoomsLocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/locations/:locationId',
    patchRoomsLocationsLocationIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rooms/locations/:locationId/location',
    putRoomsLocationsLocationIdLocationHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/locations/:locationId/settings',
    getRoomsLocationsLocationIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/locations/:locationId/settings',
    patchRoomsLocationsLocationIdSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/:id/events',
    patchRoomsIdEventsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/:roomId',
    getRoomsRoomIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rooms/:roomId',
    deleteRoomsRoomIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/:roomId',
    patchRoomsRoomIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/:roomId/devices',
    getRoomsRoomIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rooms/:roomId/devices/:deviceId/app_version',
    putRoomsRoomIdDevicesDeviceIdAppVersionHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rooms/:roomId/location',
    putRoomsRoomIdLocationHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rooms/:roomId/settings',
    getRoomsRoomIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rooms/:roomId/settings',
    patchRoomsRoomIdSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
