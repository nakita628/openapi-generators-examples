import { Hono } from 'hono'
import {
  getV1beta1OperationsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameDisableHandler,
  postV1beta1NameEnableHandler,
  getV1beta1ParentAdminOverridesHandler,
  postV1beta1ParentAdminOverridesHandler,
  getV1beta1ParentConsumerOverridesHandler,
  postV1beta1ParentConsumerOverridesHandler,
  getV1beta1ParentConsumerQuotaMetricsHandler,
  postV1beta1ParentConsumerQuotaMetricsImportAdminOverridesHandler,
  postV1beta1ParentConsumerQuotaMetricsImportConsumerOverridesHandler,
  getV1beta1ParentServicesHandler,
  postV1beta1ParentServicesBatchEnableHandler,
  postV1beta1ParentGenerateServiceIdentityHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/operations',
    getV1beta1OperationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:disable',
    postV1beta1NameDisableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:enable',
    postV1beta1NameEnableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/adminOverrides',
    getV1beta1ParentAdminOverridesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/adminOverrides',
    postV1beta1ParentAdminOverridesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/consumerOverrides',
    getV1beta1ParentConsumerOverridesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consumerOverrides',
    postV1beta1ParentConsumerOverridesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/consumerQuotaMetrics',
    getV1beta1ParentConsumerQuotaMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importAdminOverrides',
    postV1beta1ParentConsumerQuotaMetricsImportAdminOverridesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importConsumerOverrides',
    postV1beta1ParentConsumerQuotaMetricsImportConsumerOverridesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:parent/services',
    getV1beta1ParentServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/services:batchEnable',
    postV1beta1ParentServicesBatchEnableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:generateServiceIdentity',
    postV1beta1ParentGenerateServiceIdentityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
