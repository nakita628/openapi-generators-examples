import { Hono } from 'hono'
import {
  postIdentitypoolsIdentityPoolIdBulkpublishHandler,
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler,
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler,
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler,
  getIdentitypoolsIdentityPoolIdHandler,
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdHandler,
  postIdentitypoolsIdentityPoolIdGetBulkPublishDetailsHandler,
  getIdentitypoolsIdentityPoolIdEventsHandler,
  postIdentitypoolsIdentityPoolIdEventsHandler,
  getIdentitypoolsIdentityPoolIdConfigurationHandler,
  postIdentitypoolsIdentityPoolIdConfigurationHandler,
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsHandler,
  getIdentitypoolsHandler,
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsHandler,
  postIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceHandler,
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler,
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler,
} from '../routes'

export const identitypoolsHandler = new Hono()
  .post(
    '/identitypools/:IdentityPoolId/bulkpublish',
    postIdentitypoolsIdentityPoolIdBulkpublishHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/identitypools/:IdentityPoolId',
    getIdentitypoolsIdentityPoolIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId',
    getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identitypools/:IdentityPoolId/getBulkPublishDetails',
    postIdentitypoolsIdentityPoolIdGetBulkPublishDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/events',
    getIdentitypoolsIdentityPoolIdEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identitypools/:IdentityPoolId/events',
    postIdentitypoolsIdentityPoolIdEventsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/configuration',
    getIdentitypoolsIdentityPoolIdConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identitypools/:IdentityPoolId/configuration',
    postIdentitypoolsIdentityPoolIdConfigurationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/identitypools',
    getIdentitypoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    postIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
