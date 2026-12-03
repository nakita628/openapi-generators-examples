import { Hono } from 'hono'
import {
  getV1betaAccountSummariesHandler,
  getV1betaAccountsHandler,
  postV1betaAccountsProvisionAccountTicketHandler,
  getV1betaPropertiesHandler,
  postV1betaPropertiesHandler,
  postV1betaAccountSearchChangeHistoryEventsHandler,
  postV1betaEntityRunAccessReportHandler,
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  postV1betaNameArchiveHandler,
  getV1betaParentConversionEventsHandler,
  postV1betaParentConversionEventsHandler,
  getV1betaParentCustomDimensionsHandler,
  postV1betaParentCustomDimensionsHandler,
  getV1betaParentCustomMetricsHandler,
  postV1betaParentCustomMetricsHandler,
  getV1betaParentDataStreamsHandler,
  postV1betaParentDataStreamsHandler,
  getV1betaParentFirebaseLinksHandler,
  postV1betaParentFirebaseLinksHandler,
  getV1betaParentGoogleAdsLinksHandler,
  postV1betaParentGoogleAdsLinksHandler,
  getV1betaParentMeasurementProtocolSecretsHandler,
  postV1betaParentMeasurementProtocolSecretsHandler,
  postV1betaPropertyAcknowledgeUserDataCollectionHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accountSummaries',
    getV1betaAccountSummariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/accounts',
    getV1betaAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/accounts:provisionAccountTicket',
    postV1betaAccountsProvisionAccountTicketHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/properties',
    getV1betaPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/properties',
    postV1betaPropertiesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:account:searchChangeHistoryEvents',
    postV1betaAccountSearchChangeHistoryEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:entity:runAccessReport',
    postV1betaEntityRunAccessReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:archive',
    postV1betaNameArchiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/conversionEvents',
    getV1betaParentConversionEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/conversionEvents',
    postV1betaParentConversionEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/customDimensions',
    getV1betaParentCustomDimensionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/customDimensions',
    postV1betaParentCustomDimensionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/customMetrics',
    getV1betaParentCustomMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/customMetrics',
    postV1betaParentCustomMetricsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/dataStreams',
    getV1betaParentDataStreamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/dataStreams',
    postV1betaParentDataStreamsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/firebaseLinks',
    getV1betaParentFirebaseLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/firebaseLinks',
    postV1betaParentFirebaseLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/googleAdsLinks',
    getV1betaParentGoogleAdsLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/googleAdsLinks',
    postV1betaParentGoogleAdsLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/measurementProtocolSecrets',
    getV1betaParentMeasurementProtocolSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/measurementProtocolSecrets',
    postV1betaParentMeasurementProtocolSecretsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:property:acknowledgeUserDataCollection',
    postV1betaPropertyAcknowledgeUserDataCollectionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
