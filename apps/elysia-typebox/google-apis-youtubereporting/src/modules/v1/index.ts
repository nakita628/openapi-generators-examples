import { Elysia } from 'elysia'
import {
  EmptySchema,
  GdataBlobstore2InfoSchema,
  GdataCompositeMediaSchema,
  GdataContentTypeInfoSchema,
  GdataDiffChecksumsResponseSchema,
  GdataDiffDownloadResponseSchema,
  GdataDiffUploadRequestSchema,
  GdataDiffUploadResponseSchema,
  GdataDiffVersionResponseSchema,
  GdataDownloadParametersSchema,
  GdataMediaSchema,
  GdataObjectIdSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListReportTypesResponseSchema,
  ListReportsResponseSchema,
  ReportSchema,
  ReportTypeSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    GdataBlobstore2Info: GdataBlobstore2InfoSchema,
    GdataCompositeMedia: GdataCompositeMediaSchema,
    GdataContentTypeInfo: GdataContentTypeInfoSchema,
    GdataDiffChecksumsResponse: GdataDiffChecksumsResponseSchema,
    GdataDiffDownloadResponse: GdataDiffDownloadResponseSchema,
    GdataDiffUploadRequest: GdataDiffUploadRequestSchema,
    GdataDiffUploadResponse: GdataDiffUploadResponseSchema,
    GdataDiffVersionResponse: GdataDiffVersionResponseSchema,
    GdataDownloadParameters: GdataDownloadParametersSchema,
    GdataMedia: GdataMediaSchema,
    GdataObjectId: GdataObjectIdSchema,
    Job: JobSchema,
    ListJobsResponse: ListJobsResponseSchema,
    ListReportTypesResponse: ListReportTypesResponseSchema,
    ListReportsResponse: ListReportsResponseSchema,
    Report: ReportSchema,
    ReportType: ReportTypeSchema,
  })
  .get('/v1/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.youtubereportingJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['jobs'],
      description: 'Lists jobs.',
      operationId: 'youtubereporting.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .post('/v1/jobs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.youtubereportingJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      description: 'Creates a job and returns it.',
      operationId: 'youtubereporting.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.youtubereportingJobsGetParams,
    query: V1Model.youtubereportingJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      description: 'Gets a job.',
      operationId: 'youtubereporting.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .delete('/v1/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.youtubereportingJobsDeleteParams,
    query: V1Model.youtubereportingJobsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['jobs'],
      description: 'Deletes a job.',
      operationId: 'youtubereporting.jobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1/jobs/:jobId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.youtubereportingJobsReportsListParams,
    query: V1Model.youtubereportingJobsReportsListQuery,
    response: { 200: 'ListReportsResponse' },
    detail: {
      tags: ['jobs'],
      description:
        'Lists reports created by a specific job. Returns NOT_FOUND if the job does not exist.',
      operationId: 'youtubereporting.jobs.reports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1/jobs/:jobId/reports/:reportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.youtubereportingJobsReportsGetParams,
    query: V1Model.youtubereportingJobsReportsGetQuery,
    response: { 200: 'Report' },
    detail: {
      tags: ['jobs'],
      description: 'Gets the metadata of a specific report.',
      operationId: 'youtubereporting.jobs.reports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1/media/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.youtubereportingMediaDownloadParams,
    query: V1Model.youtubereportingMediaDownloadQuery,
    response: { 200: 'GdataMedia' },
    detail: {
      tags: ['media'],
      description:
        'Method for media download. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
      operationId: 'youtubereporting.media.download',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
  .get('/v1/reportTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.youtubereportingReportTypesListQuery,
    response: { 200: 'ListReportTypesResponse' },
    detail: {
      tags: ['reportTypes'],
      description: 'Lists report types.',
      operationId: 'youtubereporting.reportTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics-monetary.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/yt-analytics.readonly'],
        },
      ],
    },
  })
