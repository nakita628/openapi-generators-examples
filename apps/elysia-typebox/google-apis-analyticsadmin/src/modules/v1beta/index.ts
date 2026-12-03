import { Elysia } from 'elysia'
import {
  GoogleAnalyticsAdminV1betaAccountSchema,
  GoogleAnalyticsAdminV1betaAccountSummarySchema,
  GoogleAnalyticsAdminV1betaConversionEventSchema,
  GoogleAnalyticsAdminV1betaCustomDimensionSchema,
  GoogleAnalyticsAdminV1betaCustomMetricSchema,
  GoogleAnalyticsAdminV1betaDataStreamSchema,
  GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
  GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
  GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
  GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
  GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
  GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
  GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
  GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
  GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
  GoogleAnalyticsAdminV1betaPropertySchema,
  GoogleAnalyticsAdminV1betaPropertySummarySchema,
  GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema,
  GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    GoogleAnalyticsAdminV1betaAccount: GoogleAnalyticsAdminV1betaAccountSchema,
    GoogleAnalyticsAdminV1betaAccountSummary: GoogleAnalyticsAdminV1betaAccountSummarySchema,
    GoogleAnalyticsAdminV1betaConversionEvent: GoogleAnalyticsAdminV1betaConversionEventSchema,
    GoogleAnalyticsAdminV1betaCustomDimension: GoogleAnalyticsAdminV1betaCustomDimensionSchema,
    GoogleAnalyticsAdminV1betaCustomMetric: GoogleAnalyticsAdminV1betaCustomMetricSchema,
    GoogleAnalyticsAdminV1betaDataStream: GoogleAnalyticsAdminV1betaDataStreamSchema,
    GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData:
      GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
    GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData:
      GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
    GoogleAnalyticsAdminV1betaDataStreamWebStreamData:
      GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
    GoogleAnalyticsAdminV1betaFirebaseLink: GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
    GoogleAnalyticsAdminV1betaGoogleAdsLink: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
    GoogleAnalyticsAdminV1betaListAccountSummariesResponse:
      GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
    GoogleAnalyticsAdminV1betaListAccountsResponse:
      GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
    GoogleAnalyticsAdminV1betaListConversionEventsResponse:
      GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
    GoogleAnalyticsAdminV1betaListCustomDimensionsResponse:
      GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
    GoogleAnalyticsAdminV1betaListCustomMetricsResponse:
      GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
    GoogleAnalyticsAdminV1betaListDataStreamsResponse:
      GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
    GoogleAnalyticsAdminV1betaListFirebaseLinksResponse:
      GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
    GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse:
      GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
    GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse:
      GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
    GoogleAnalyticsAdminV1betaListPropertiesResponse:
      GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
    GoogleAnalyticsAdminV1betaMeasurementProtocolSecret:
      GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
    GoogleAnalyticsAdminV1betaProperty: GoogleAnalyticsAdminV1betaPropertySchema,
    GoogleAnalyticsAdminV1betaPropertySummary: GoogleAnalyticsAdminV1betaPropertySummarySchema,
    GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest:
      GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema,
    GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse:
      GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .get('/v1beta/accountSummaries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.analyticsadminAccountSummariesListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListAccountSummariesResponse' },
    detail: {
      tags: ['accountSummaries'],
      description: 'Returns summaries of all accounts accessible by the caller.',
      operationId: 'analyticsadmin.accountSummaries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1beta/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.analyticsadminAccountsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListAccountsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns all accounts accessible by the caller. Note that these accounts might not currently have GA4 properties. Soft-deleted (ie: "trashed") accounts are excluded by default. Returns an empty list if no relevant accounts are found.',
      operationId: 'analyticsadmin.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/accounts:provisionAccountTicket', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.analyticsadminAccountsProvisionAccountTicketQuery,
    body: 'GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest',
    response: { 200: 'GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Requests a ticket for creating an account.',
      operationId: 'analyticsadmin.accounts.provisionAccountTicket',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/properties', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.analyticsadminPropertiesListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListPropertiesResponse' },
    detail: {
      tags: ['properties'],
      description:
        'Returns child Properties under the specified parent Account. Only "GA4" properties will be returned. Properties will be excluded if the caller does not have access. Soft-deleted (ie: "trashed") properties are excluded by default. Returns an empty list if no relevant properties are found.',
      operationId: 'analyticsadmin.properties.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/properties', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.analyticsadminPropertiesCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaProperty',
    response: { 200: 'GoogleAnalyticsAdminV1betaProperty' },
    detail: {
      tags: ['properties'],
      description: 'Creates an "GA4" property with the specified location and attributes.',
      operationId: 'analyticsadmin.properties.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsGetParams,
    query: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsGetQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaMeasurementProtocolSecret' },
    detail: {
      tags: ['properties'],
      description: 'Lookup for a single "GA4" MeasurementProtocolSecret.',
      operationId: 'analyticsadmin.properties.dataStreams.measurementProtocolSecrets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesGoogleAdsLinksDeleteParams,
    query: V1betaModel.analyticsadminPropertiesGoogleAdsLinksDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['properties'],
      description: 'Deletes a GoogleAdsLink on a property',
      operationId: 'analyticsadmin.properties.googleAdsLinks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesGoogleAdsLinksPatchParams,
    query: V1betaModel.analyticsadminPropertiesGoogleAdsLinksPatchQuery,
    body: 'GoogleAnalyticsAdminV1betaGoogleAdsLink',
    response: { 200: 'GoogleAnalyticsAdminV1betaGoogleAdsLink' },
    detail: {
      tags: ['properties'],
      description: 'Updates a GoogleAdsLink on a property',
      operationId: 'analyticsadmin.properties.googleAdsLinks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/conversionEvents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesConversionEventsListParams,
    query: V1betaModel.analyticsadminPropertiesConversionEventsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListConversionEventsResponse' },
    detail: {
      tags: ['properties'],
      description:
        'Returns a list of conversion events in the specified parent property. Returns an empty list if no conversion events are found.',
      operationId: 'analyticsadmin.properties.conversionEvents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/conversionEvents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesConversionEventsCreateParams,
    query: V1betaModel.analyticsadminPropertiesConversionEventsCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaConversionEvent',
    response: { 200: 'GoogleAnalyticsAdminV1betaConversionEvent' },
    detail: {
      tags: ['properties'],
      description: 'Creates a conversion event with the specified attributes.',
      operationId: 'analyticsadmin.properties.conversionEvents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/customDimensions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesCustomDimensionsListParams,
    query: V1betaModel.analyticsadminPropertiesCustomDimensionsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListCustomDimensionsResponse' },
    detail: {
      tags: ['properties'],
      description: 'Lists CustomDimensions on a property.',
      operationId: 'analyticsadmin.properties.customDimensions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/customDimensions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesCustomDimensionsCreateParams,
    query: V1betaModel.analyticsadminPropertiesCustomDimensionsCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaCustomDimension',
    response: { 200: 'GoogleAnalyticsAdminV1betaCustomDimension' },
    detail: {
      tags: ['properties'],
      description: 'Creates a CustomDimension.',
      operationId: 'analyticsadmin.properties.customDimensions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/customMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesCustomMetricsListParams,
    query: V1betaModel.analyticsadminPropertiesCustomMetricsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListCustomMetricsResponse' },
    detail: {
      tags: ['properties'],
      description: 'Lists CustomMetrics on a property.',
      operationId: 'analyticsadmin.properties.customMetrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/customMetrics', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesCustomMetricsCreateParams,
    query: V1betaModel.analyticsadminPropertiesCustomMetricsCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaCustomMetric',
    response: { 200: 'GoogleAnalyticsAdminV1betaCustomMetric' },
    detail: {
      tags: ['properties'],
      description: 'Creates a CustomMetric.',
      operationId: 'analyticsadmin.properties.customMetrics.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/dataStreams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesDataStreamsListParams,
    query: V1betaModel.analyticsadminPropertiesDataStreamsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListDataStreamsResponse' },
    detail: {
      tags: ['properties'],
      description: 'Lists DataStreams on a property.',
      operationId: 'analyticsadmin.properties.dataStreams.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/dataStreams', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesDataStreamsCreateParams,
    query: V1betaModel.analyticsadminPropertiesDataStreamsCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaDataStream',
    response: { 200: 'GoogleAnalyticsAdminV1betaDataStream' },
    detail: {
      tags: ['properties'],
      description: 'Creates a DataStream.',
      operationId: 'analyticsadmin.properties.dataStreams.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/firebaseLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesFirebaseLinksListParams,
    query: V1betaModel.analyticsadminPropertiesFirebaseLinksListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListFirebaseLinksResponse' },
    detail: {
      tags: ['properties'],
      description:
        'Lists FirebaseLinks on a property. Properties can have at most one FirebaseLink.',
      operationId: 'analyticsadmin.properties.firebaseLinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/firebaseLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesFirebaseLinksCreateParams,
    query: V1betaModel.analyticsadminPropertiesFirebaseLinksCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaFirebaseLink',
    response: { 200: 'GoogleAnalyticsAdminV1betaFirebaseLink' },
    detail: {
      tags: ['properties'],
      description: 'Creates a FirebaseLink. Properties can have at most one FirebaseLink.',
      operationId: 'analyticsadmin.properties.firebaseLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/googleAdsLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesGoogleAdsLinksListParams,
    query: V1betaModel.analyticsadminPropertiesGoogleAdsLinksListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse' },
    detail: {
      tags: ['properties'],
      description: 'Lists GoogleAdsLinks on a property.',
      operationId: 'analyticsadmin.properties.googleAdsLinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/googleAdsLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesGoogleAdsLinksCreateParams,
    query: V1betaModel.analyticsadminPropertiesGoogleAdsLinksCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaGoogleAdsLink',
    response: { 200: 'GoogleAnalyticsAdminV1betaGoogleAdsLink' },
    detail: {
      tags: ['properties'],
      description: 'Creates a GoogleAdsLink.',
      operationId: 'analyticsadmin.properties.googleAdsLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/measurementProtocolSecrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsListParams,
    query: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsListQuery,
    response: { 200: 'GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse' },
    detail: {
      tags: ['properties'],
      description: 'Returns child MeasurementProtocolSecrets under the specified parent Property.',
      operationId: 'analyticsadmin.properties.dataStreams.measurementProtocolSecrets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/measurementProtocolSecrets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsCreateParams,
    query: V1betaModel.analyticsadminPropertiesDataStreamsMeasurementProtocolSecretsCreateQuery,
    body: 'GoogleAnalyticsAdminV1betaMeasurementProtocolSecret',
    response: { 200: 'GoogleAnalyticsAdminV1betaMeasurementProtocolSecret' },
    detail: {
      tags: ['properties'],
      description: 'Creates a measurement protocol secret.',
      operationId: 'analyticsadmin.properties.dataStreams.measurementProtocolSecrets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
