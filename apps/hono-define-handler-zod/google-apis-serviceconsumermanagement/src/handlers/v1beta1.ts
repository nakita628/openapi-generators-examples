import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1ParentConsumerQuotaMetricsHandler,
  postV1beta1ParentConsumerQuotaMetricsImportProducerOverridesHandler,
  getV1beta1ParentProducerOverridesHandler,
  postV1beta1ParentProducerOverridesHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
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
  .get(
    '/v1beta1/:parent/consumerQuotaMetrics',
    getV1beta1ParentConsumerQuotaMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/consumerQuotaMetrics:importProducerOverrides',
    postV1beta1ParentConsumerQuotaMetricsImportProducerOverridesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:parent/producerOverrides',
    getV1beta1ParentProducerOverridesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/producerOverrides',
    postV1beta1ParentProducerOverridesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
