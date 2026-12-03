import { Elysia } from 'elysia'
import {
  DeleteEventsResponseSchema,
  ErrorContextSchema,
  ErrorEventSchema,
  ErrorGroupSchema,
  ErrorGroupStatsSchema,
  HttpRequestContextSchema,
  ListEventsResponseSchema,
  ListGroupStatsResponseSchema,
  ReportErrorEventResponseSchema,
  ReportedErrorEventSchema,
  ServiceContextSchema,
  SourceLocationSchema,
  SourceReferenceSchema,
  TimedCountSchema,
  TrackingIssueSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    DeleteEventsResponse: DeleteEventsResponseSchema,
    ErrorContext: ErrorContextSchema,
    ErrorEvent: ErrorEventSchema,
    ErrorGroup: ErrorGroupSchema,
    ErrorGroupStats: ErrorGroupStatsSchema,
    HttpRequestContext: HttpRequestContextSchema,
    ListEventsResponse: ListEventsResponseSchema,
    ListGroupStatsResponse: ListGroupStatsResponseSchema,
    ReportErrorEventResponse: ReportErrorEventResponseSchema,
    ReportedErrorEvent: ReportedErrorEventSchema,
    ServiceContext: ServiceContextSchema,
    SourceLocation: SourceLocationSchema,
    SourceReference: SourceReferenceSchema,
    TimedCount: TimedCountSchema,
    TrackingIssue: TrackingIssueSchema,
  })
  .get('/v1beta1/:projectName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsGroupsGetParams,
    query: V1beta1Model.clouderrorreportingProjectsGroupsGetQuery,
    response: { 200: 'ErrorGroup' },
    detail: {
      tags: ['projects'],
      description: 'Get the specified group.',
      operationId: 'clouderrorreporting.projects.groups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:projectName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsGroupsUpdateParams,
    query: V1beta1Model.clouderrorreportingProjectsGroupsUpdateQuery,
    body: 'ErrorGroup',
    response: { 200: 'ErrorGroup' },
    detail: {
      tags: ['projects'],
      description: 'Replace the data for the specified group. Fails if the group does not exist.',
      operationId: 'clouderrorreporting.projects.groups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:projectName/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsEventsListParams,
    query: V1beta1Model.clouderrorreportingProjectsEventsListQuery,
    response: { 200: 'ListEventsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the specified events.',
      operationId: 'clouderrorreporting.projects.events.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:projectName/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsDeleteEventsParams,
    query: V1beta1Model.clouderrorreportingProjectsDeleteEventsQuery,
    response: { 200: 'DeleteEventsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Deletes all error events of a given project.',
      operationId: 'clouderrorreporting.projects.deleteEvents',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:projectName/events:report', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsEventsReportParams,
    query: V1beta1Model.clouderrorreportingProjectsEventsReportQuery,
    body: 'ReportedErrorEvent',
    response: { 200: 'ReportErrorEventResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/{projectName}/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a global service built on Cloud Logging and doesn't analyze logs stored in regional log buckets or logs routed to other Google Cloud projects.",
      operationId: 'clouderrorreporting.projects.events.report',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:projectName/groupStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.clouderrorreportingProjectsGroupStatsListParams,
    query: V1beta1Model.clouderrorreportingProjectsGroupStatsListQuery,
    response: { 200: 'ListGroupStatsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the specified groups.',
      operationId: 'clouderrorreporting.projects.groupStats.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
