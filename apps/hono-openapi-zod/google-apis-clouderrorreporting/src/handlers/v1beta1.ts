import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteEventsResponseSchema,
  ErrorGroupSchema,
  ListEventsResponseSchema,
  ListGroupStatsResponseSchema,
  ReportErrorEventResponseSchema,
  ReportedErrorEventSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:groupName',
    describeRoute({
      description: 'Get the specified group.',
      operationId: 'clouderrorreporting.projects.groups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ErrorGroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ groupName: z.string() })),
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
  .put(
    '/v1beta1/:name',
    describeRoute({
      description: 'Replace the data for the specified group. Fails if the group does not exist.',
      operationId: 'clouderrorreporting.projects.groups.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ErrorGroupSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ name: z.string() })),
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
    validator('json', ErrorGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:projectName/events',
    describeRoute({
      description: 'Lists the specified events.',
      operationId: 'clouderrorreporting.projects.events.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListEventsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ projectName: z.string() })),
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
        groupId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:projectName/events',
    describeRoute({
      description: 'Deletes all error events of a given project.',
      operationId: 'clouderrorreporting.projects.deleteEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteEventsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ projectName: z.string() })),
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
  .post(
    '/v1beta1/:projectName/events:report',
    describeRoute({
      description:
        "Report an individual error event and record the event to a log. This endpoint accepts **either** an OAuth token, **or** an [API key](https://support.google.com/cloud/answer/6158862) for authentication. To use an API key, append it to the URL as the value of a `key` parameter. For example: `POST https://clouderrorreporting.googleapis.com/v1beta1/{projectName}/events:report?key=123ABC456` **Note:** [Error Reporting] (https://cloud.google.com/error-reporting) is a global service built on Cloud Logging and doesn't analyze logs stored in regional log buckets or logs routed to other Google Cloud projects.",
      operationId: 'clouderrorreporting.projects.events.report',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportErrorEventResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ projectName: z.string() })),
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
    validator('json', ReportedErrorEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:projectName/groupStats',
    describeRoute({
      description: 'Lists the specified groups.',
      operationId: 'clouderrorreporting.projects.groupStats.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListGroupStatsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', z.object({ projectName: z.string() })),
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
        alignment: z
          .enum([
            'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
            'ALIGNMENT_EQUAL_ROUNDED',
            'ALIGNMENT_EQUAL_AT_END',
          ])
          .exactOptional(),
        alignmentTime: z.string().exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order: z
          .enum([
            'GROUP_ORDER_UNSPECIFIED',
            'COUNT_DESC',
            'LAST_SEEN_DESC',
            'CREATED_DESC',
            'AFFECTED_USERS_DESC',
          ])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
        timedCountDuration: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
