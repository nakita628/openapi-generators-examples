import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeSystemManaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          onBehalfOfContentOwner: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
        }),
      ),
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
    validator('param', v.object({ jobId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
        }),
      ),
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
    validator('param', v.object({ jobId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
        }),
      ),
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
    validator('param', v.object({ jobId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          createdAfter: v.string(),
          onBehalfOfContentOwner: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          startTimeAtOrAfter: v.string(),
          startTimeBefore: v.string(),
        }),
      ),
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
    validator('param', v.object({ jobId: v.string(), reportId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
        }),
      ),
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
    validator('param', v.object({ resourceName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeSystemManaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          onBehalfOfContentOwner: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
