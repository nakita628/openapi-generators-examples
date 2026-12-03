import { Hono } from 'hono'
import {
  postProdInputDevicesInputDeviceIdAcceptHandler,
  postProdBatchDeleteHandler,
  postProdBatchStartHandler,
  postProdBatchStopHandler,
  getProdChannelsChannelIdScheduleHandler,
  putProdChannelsChannelIdScheduleHandler,
  deleteProdChannelsChannelIdScheduleHandler,
  postProdInputDevicesInputDeviceIdCancelHandler,
  postProdClaimDeviceHandler,
  getProdChannelsHandler,
  postProdChannelsHandler,
  getProdInputsHandler,
  postProdInputsHandler,
  getProdInputSecurityGroupsHandler,
  postProdInputSecurityGroupsHandler,
  getProdMultiplexesHandler,
  postProdMultiplexesHandler,
  getProdMultiplexesMultiplexIdProgramsHandler,
  postProdMultiplexesMultiplexIdProgramsHandler,
  postProdInputsInputIdPartnersHandler,
  getProdTagsResourceArnHandler,
  postProdTagsResourceArnHandler,
  getProdChannelsChannelIdHandler,
  putProdChannelsChannelIdHandler,
  deleteProdChannelsChannelIdHandler,
  getProdInputsInputIdHandler,
  putProdInputsInputIdHandler,
  deleteProdInputsInputIdHandler,
  getProdInputSecurityGroupsInputSecurityGroupIdHandler,
  putProdInputSecurityGroupsInputSecurityGroupIdHandler,
  deleteProdInputSecurityGroupsInputSecurityGroupIdHandler,
  getProdMultiplexesMultiplexIdHandler,
  putProdMultiplexesMultiplexIdHandler,
  deleteProdMultiplexesMultiplexIdHandler,
  getProdMultiplexesMultiplexIdProgramsProgramNameHandler,
  putProdMultiplexesMultiplexIdProgramsProgramNameHandler,
  deleteProdMultiplexesMultiplexIdProgramsProgramNameHandler,
  getProdReservationsReservationIdHandler,
  putProdReservationsReservationIdHandler,
  deleteProdReservationsReservationIdHandler,
  deleteProdTagsResourceArnTagKeysHandler,
  getProdInputDevicesInputDeviceIdHandler,
  putProdInputDevicesInputDeviceIdHandler,
  getProdInputDevicesInputDeviceIdThumbnailDataAcceptHandler,
  getProdOfferingsOfferingIdHandler,
  getProdInputDeviceTransfersTransferTypeHandler,
  getProdInputDevicesHandler,
  getProdOfferingsHandler,
  getProdReservationsHandler,
  postProdOfferingsOfferingIdPurchaseHandler,
  postProdInputDevicesInputDeviceIdRebootHandler,
  postProdInputDevicesInputDeviceIdRejectHandler,
  postProdChannelsChannelIdStartHandler,
  postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowHandler,
  postProdMultiplexesMultiplexIdStartHandler,
  postProdChannelsChannelIdStopHandler,
  postProdMultiplexesMultiplexIdStopHandler,
  postProdInputDevicesInputDeviceIdTransferHandler,
  putProdChannelsChannelIdChannelClassHandler,
} from '../routes'

export const prodHandler = new Hono()
  .post(
    '/prod/inputDevices/:inputDeviceId/accept',
    postProdInputDevicesInputDeviceIdAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/batch/delete',
    postProdBatchDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/batch/start',
    postProdBatchStartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/batch/stop',
    postProdBatchStopHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/channels/:channelId/schedule',
    getProdChannelsChannelIdScheduleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/channels/:channelId/schedule',
    putProdChannelsChannelIdScheduleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/channels/:channelId/schedule',
    deleteProdChannelsChannelIdScheduleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/cancel',
    postProdInputDevicesInputDeviceIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/claimDevice',
    postProdClaimDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/channels',
    getProdChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/channels',
    postProdChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputs',
    getProdInputsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputs',
    postProdInputsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputSecurityGroups',
    getProdInputSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputSecurityGroups',
    postProdInputSecurityGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/multiplexes',
    getProdMultiplexesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/multiplexes',
    postProdMultiplexesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs',
    getProdMultiplexesMultiplexIdProgramsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/multiplexes/:multiplexId/programs',
    postProdMultiplexesMultiplexIdProgramsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputs/:inputId/partners',
    postProdInputsInputIdPartnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/tags/:resource-arn',
    getProdTagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/tags/:resource-arn',
    postProdTagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/channels/:channelId',
    getProdChannelsChannelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/channels/:channelId',
    putProdChannelsChannelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/channels/:channelId',
    deleteProdChannelsChannelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputs/:inputId',
    getProdInputsInputIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/inputs/:inputId',
    putProdInputsInputIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/inputs/:inputId',
    deleteProdInputsInputIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    getProdInputSecurityGroupsInputSecurityGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    putProdInputSecurityGroupsInputSecurityGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/inputSecurityGroups/:inputSecurityGroupId',
    deleteProdInputSecurityGroupsInputSecurityGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/multiplexes/:multiplexId',
    getProdMultiplexesMultiplexIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/multiplexes/:multiplexId',
    putProdMultiplexesMultiplexIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/multiplexes/:multiplexId',
    deleteProdMultiplexesMultiplexIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    getProdMultiplexesMultiplexIdProgramsProgramNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    putProdMultiplexesMultiplexIdProgramsProgramNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/prod/multiplexes/:multiplexId/programs/:programName',
    deleteProdMultiplexesMultiplexIdProgramsProgramNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/reservations/:reservationId',
    getProdReservationsReservationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/reservations/:reservationId',
    putProdReservationsReservationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/reservations/:reservationId',
    deleteProdReservationsReservationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/prod/tags/:resource-arn#tagKeys',
    deleteProdTagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputDevices/:inputDeviceId',
    getProdInputDevicesInputDeviceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/inputDevices/:inputDeviceId',
    putProdInputDevicesInputDeviceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputDevices/:inputDeviceId/thumbnailData#accept',
    getProdInputDevicesInputDeviceIdThumbnailDataAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/offerings/:offeringId',
    getProdOfferingsOfferingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputDeviceTransfers#transferType',
    getProdInputDeviceTransfersTransferTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/inputDevices',
    getProdInputDevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/offerings',
    getProdOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prod/reservations',
    getProdReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/offerings/:offeringId/purchase',
    postProdOfferingsOfferingIdPurchaseHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reboot',
    postProdInputDevicesInputDeviceIdRebootHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/reject',
    postProdInputDevicesInputDeviceIdRejectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/channels/:channelId/start',
    postProdChannelsChannelIdStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/startInputDeviceMaintenanceWindow',
    postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/prod/multiplexes/:multiplexId/start',
    postProdMultiplexesMultiplexIdStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/channels/:channelId/stop',
    postProdChannelsChannelIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/multiplexes/:multiplexId/stop',
    postProdMultiplexesMultiplexIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/prod/inputDevices/:inputDeviceId/transfer',
    postProdInputDevicesInputDeviceIdTransferHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prod/channels/:channelId/channelClass',
    putProdChannelsChannelIdChannelClassHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
