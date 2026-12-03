import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsIdHandler,
  putProjectsIdHandler,
  deleteProjectsIdHandler,
  getProjectsIdApiKeysHandler,
  postProjectsIdApiKeysHandler,
  getProjectsIdBatchesHandler,
  getProjectsIdBgpConfigHandler,
  postProjectsIdBgpConfigsHandler,
  getProjectsIdBgpSessionsHandler,
  getProjectsIdCustomdataHandler,
  getProjectsIdDevicesHandler,
  postProjectsIdDevicesHandler,
  postProjectsIdDevicesBatchHandler,
  getProjectsIdEventsHandler,
  getProjectsIdFacilitiesHandler,
  getProjectsIdFirmwareSetsHandler,
  getProjectsIdGlobalBgpRangesHandler,
  getProjectsIdHardwareReservationsHandler,
  getProjectsIdIpsHandler,
  postProjectsIdIpsHandler,
  getProjectsIdLicensesHandler,
  postProjectsIdLicensesHandler,
  getProjectsIdPlansHandler,
  getProjectsIdSpotMarketRequestsHandler,
  postProjectsIdSpotMarketRequestsHandler,
  getProjectsIdSshKeysHandler,
  postProjectsIdSshKeysHandler,
  postProjectsIdTransfersHandler,
  getProjectsIdUsagesHandler,
  getProjectsIdVirtualNetworksHandler,
  postProjectsIdVirtualNetworksHandler,
  getProjectsIdVrfsHandler,
  postProjectsIdVrfsHandler,
  getProjectsProjectIdConnectionsHandler,
  postProjectsProjectIdConnectionsHandler,
  getProjectsProjectIdInvitationsHandler,
  postProjectsProjectIdInvitationsHandler,
  getProjectsProjectIdIpsIdCustomdataHandler,
  getProjectsProjectIdMembershipsHandler,
  getProjectsProjectIdMetalGatewaysHandler,
  postProjectsProjectIdMetalGatewaysHandler,
  getProjectsProjectIdSelfServiceReservationsHandler,
  postProjectsProjectIdSelfServiceReservationsHandler,
  getProjectsProjectIdSelfServiceReservationsIdHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id',
    getProjectsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:id',
    putProjectsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:id',
    deleteProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/api-keys',
    getProjectsIdApiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/api-keys',
    postProjectsIdApiKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/batches',
    getProjectsIdBatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/bgp-config',
    getProjectsIdBgpConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/bgp-configs',
    postProjectsIdBgpConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/bgp/sessions',
    getProjectsIdBgpSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/customdata',
    getProjectsIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/devices',
    getProjectsIdDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/devices',
    postProjectsIdDevicesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/devices/batch',
    postProjectsIdDevicesBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/events',
    getProjectsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/facilities',
    getProjectsIdFacilitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/firmware-sets',
    getProjectsIdFirmwareSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/global-bgp-ranges',
    getProjectsIdGlobalBgpRangesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/hardware-reservations',
    getProjectsIdHardwareReservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/ips',
    getProjectsIdIpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/ips',
    postProjectsIdIpsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/licenses',
    getProjectsIdLicensesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/licenses',
    postProjectsIdLicensesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/plans',
    getProjectsIdPlansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/spot-market-requests',
    getProjectsIdSpotMarketRequestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/spot-market-requests',
    postProjectsIdSpotMarketRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/ssh-keys',
    getProjectsIdSshKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/ssh-keys',
    postProjectsIdSshKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/transfers',
    postProjectsIdTransfersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/usages',
    getProjectsIdUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/virtual-networks',
    getProjectsIdVirtualNetworksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/virtual-networks',
    postProjectsIdVirtualNetworksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/vrfs',
    getProjectsIdVrfsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/vrfs',
    postProjectsIdVrfsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/connections',
    getProjectsProjectIdConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/connections',
    postProjectsProjectIdConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/invitations',
    getProjectsProjectIdInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/invitations',
    postProjectsProjectIdInvitationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/ips/:id/customdata',
    getProjectsProjectIdIpsIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/memberships',
    getProjectsProjectIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/metal-gateways',
    getProjectsProjectIdMetalGatewaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/metal-gateways',
    postProjectsProjectIdMetalGatewaysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/self-service/reservations',
    getProjectsProjectIdSelfServiceReservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/self-service/reservations',
    postProjectsProjectIdSelfServiceReservationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/self-service/reservations/:id',
    getProjectsProjectIdSelfServiceReservationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
