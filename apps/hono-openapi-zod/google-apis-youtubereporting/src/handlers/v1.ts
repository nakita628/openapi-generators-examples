import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptySchema,
  GdataMediaSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListReportTypesResponseSchema,
  ListReportsResponseSchema,
  ReportSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/jobs',
    describeRoute({
      description: 'Lists jobs.',
      operationId: 'youtubereporting.jobs.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListJobsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeSystemManaged: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/jobs',
    describeRoute({
      description: 'Creates a job and returns it.',
      operationId: 'youtubereporting.jobs.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
    validator('json', JobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/:jobId',
    describeRoute({
      description: 'Gets a job.',
      operationId: 'youtubereporting.jobs.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator('param', z.object({ jobId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/jobs/:jobId',
    describeRoute({
      description: 'Deletes a job.',
      operationId: 'youtubereporting.jobs.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator('param', z.object({ jobId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/:jobId/reports',
    describeRoute({
      description:
        'Lists reports created by a specific job. Returns NOT_FOUND if the job does not exist.',
      operationId: 'youtubereporting.jobs.reports.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListReportsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator('param', z.object({ jobId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startTimeAtOrAfter: z.string().exactOptional(),
        startTimeBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/:jobId/reports/:reportId',
    describeRoute({
      description: 'Gets the metadata of a specific report.',
      operationId: 'youtubereporting.jobs.reports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['jobs'],
    }),
    validator('param', z.object({ jobId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/media/:resourceName',
    describeRoute({
      description:
        'Method for media download. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
      operationId: 'youtubereporting.media.download',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GdataMediaSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['media'],
    }),
    validator('param', z.object({ resourceName: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reportTypes',
    describeRoute({
      description: 'Lists report types.',
      operationId: 'youtubereporting.reportTypes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListReportTypesResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['reportTypes'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeSystemManaged: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
