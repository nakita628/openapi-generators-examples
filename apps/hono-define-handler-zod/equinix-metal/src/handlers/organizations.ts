import { Hono } from 'hono'
import {
  getOrganizationsHandler,
  postOrganizationsHandler,
  getOrganizationsIdHandler,
  putOrganizationsIdHandler,
  deleteOrganizationsIdHandler,
  getOrganizationsIdCapacityHandler,
  getOrganizationsIdCapacityMetrosHandler,
  getOrganizationsIdCustomdataHandler,
  getOrganizationsIdDevicesHandler,
  getOrganizationsIdEventsHandler,
  getOrganizationsIdFacilitiesHandler,
  getOrganizationsIdFirmwareSetsHandler,
  getOrganizationsIdInvitationsHandler,
  postOrganizationsIdInvitationsHandler,
  getOrganizationsIdInvoicesHandler,
  getOrganizationsIdOperatingSystemsHandler,
  getOrganizationsIdPaymentMethodsHandler,
  postOrganizationsIdPaymentMethodsHandler,
  getOrganizationsIdPlansHandler,
  getOrganizationsIdProjectsHandler,
  postOrganizationsIdProjectsHandler,
  getOrganizationsIdTransfersHandler,
  getOrganizationsOrganizationIdConnectionsHandler,
  postOrganizationsOrganizationIdConnectionsHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id',
    getOrganizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:id',
    putOrganizationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id',
    deleteOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/capacity',
    getOrganizationsIdCapacityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/capacity/metros',
    getOrganizationsIdCapacityMetrosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/customdata',
    getOrganizationsIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/devices',
    getOrganizationsIdDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/events',
    getOrganizationsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/facilities',
    getOrganizationsIdFacilitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/firmware-sets',
    getOrganizationsIdFirmwareSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/invitations',
    getOrganizationsIdInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/invitations',
    postOrganizationsIdInvitationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/invoices',
    getOrganizationsIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/operating-systems',
    getOrganizationsIdOperatingSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/payment-methods',
    getOrganizationsIdPaymentMethodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/payment-methods',
    postOrganizationsIdPaymentMethodsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/plans',
    getOrganizationsIdPlansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/projects',
    getOrganizationsIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/projects',
    postOrganizationsIdProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/transfers',
    getOrganizationsIdTransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/connections',
    getOrganizationsOrganizationIdConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/connections',
    postOrganizationsOrganizationIdConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
