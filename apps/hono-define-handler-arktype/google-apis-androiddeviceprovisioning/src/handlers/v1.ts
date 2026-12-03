import { Hono } from 'hono'
import {
  getV1CustomersHandler,
  postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler,
  getV1PartnersPartnerIdCustomersHandler,
  postV1PartnersPartnerIdDevicesClaimHandler,
  postV1PartnersPartnerIdDevicesClaimAsyncHandler,
  postV1PartnersPartnerIdDevicesFindByIdentifierHandler,
  postV1PartnersPartnerIdDevicesFindByOwnerHandler,
  postV1PartnersPartnerIdDevicesUnclaimHandler,
  postV1PartnersPartnerIdDevicesUnclaimAsyncHandler,
  postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1ParentConfigurationsHandler,
  postV1ParentConfigurationsHandler,
  getV1ParentCustomersHandler,
  postV1ParentCustomersHandler,
  getV1ParentDevicesHandler,
  postV1ParentDevicesApplyConfigurationHandler,
  postV1ParentDevicesRemoveConfigurationHandler,
  postV1ParentDevicesUnclaimHandler,
  getV1ParentDpcsHandler,
  getV1ParentVendorsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/customers',
    getV1CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:metadataOwnerId/devices/:deviceId/metadata',
    postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadataHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/partners/:partnerId/customers',
    getV1PartnersPartnerIdCustomersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:claim',
    postV1PartnersPartnerIdDevicesClaimHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:claimAsync',
    postV1PartnersPartnerIdDevicesClaimAsyncHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:findByIdentifier',
    postV1PartnersPartnerIdDevicesFindByIdentifierHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:findByOwner',
    postV1PartnersPartnerIdDevicesFindByOwnerHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:unclaim',
    postV1PartnersPartnerIdDevicesUnclaimHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:unclaimAsync',
    postV1PartnersPartnerIdDevicesUnclaimAsyncHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/partners/:partnerId/devices:updateMetadataAsync',
    postV1PartnersPartnerIdDevicesUpdateMetadataAsyncHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/configurations',
    getV1ParentConfigurationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/configurations',
    postV1ParentConfigurationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/customers',
    getV1ParentCustomersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/customers',
    postV1ParentCustomersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/devices',
    getV1ParentDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/devices:applyConfiguration',
    postV1ParentDevicesApplyConfigurationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/devices:removeConfiguration',
    postV1ParentDevicesRemoveConfigurationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/devices:unclaim',
    postV1ParentDevicesUnclaimHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dpcs',
    getV1ParentDpcsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/vendors',
    getV1ParentVendorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
