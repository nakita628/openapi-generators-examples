import { Elysia } from 'elysia'
import {
  AudienceExportSchema,
  ListAudienceExportsResponseSchema,
  OperationSchema,
  StatusSchema,
  V1betaAudienceDimensionSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    AudienceExport: AudienceExportSchema,
    ListAudienceExportsResponse: ListAudienceExportsResponseSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    V1betaAudienceDimension: V1betaAudienceDimensionSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsdataPropertiesAudienceExportsGetParams,
    query: V1betaModel.analyticsdataPropertiesAudienceExportsGetQuery,
    response: { 200: 'AudienceExport' },
    detail: {
      tags: ['properties'],
      description:
        'Gets configuration metadata about a specific audience export. This method can be used to understand an audience export after it has been created. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.',
      operationId: 'analyticsdata.properties.audienceExports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/audienceExports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsdataPropertiesAudienceExportsListParams,
    query: V1betaModel.analyticsdataPropertiesAudienceExportsListQuery,
    response: { 200: 'ListAudienceExportsResponse' },
    detail: {
      tags: ['properties'],
      description:
        'Lists all audience exports for a property. This method can be used for you to find and reuse existing audience exports rather than creating unnecessary new audience exports. The same audience can have multiple audience exports that represent the export of users that were in an audience on different days. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.',
      operationId: 'analyticsdata.properties.audienceExports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/audienceExports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.analyticsdataPropertiesAudienceExportsCreateParams,
    query: V1betaModel.analyticsdataPropertiesAudienceExportsCreateQuery,
    body: 'AudienceExport',
    response: { 200: 'Operation' },
    detail: {
      tags: ['properties'],
      description:
        "Creates an audience export for later retrieval. This method quickly returns the audience export's resource name and initiates a long running asynchronous request to form an audience export. To export the users in an audience export, first create the audience export through this method and then send the audience resource name to the `QueryAudienceExport` method. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. An audience export is a snapshot of the users currently in the audience at the time of audience export creation. Creating audience exports for one audience on different days will return different results as users enter and exit the audience. Audiences in Google Analytics 4 allow you to segment your users in the ways that are important to your business. To learn more, see https://support.google.com/analytics/answer/9267572. Audience exports contain the users in each audience. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.",
      operationId: 'analyticsdata.properties.audienceExports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
