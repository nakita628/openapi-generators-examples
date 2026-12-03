import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttachmentSchema,
  AttachmentsListResponseSchema,
  TimelineItemSchema,
  TimelineListResponseSchema,
} from '../components'

export const timelineHandler = new Hono()
  .get(
    '/timeline',
    describeRoute({
      description: 'Retrieves a list of timeline items for the authenticated user.',
      operationId: 'mirror.timeline.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TimelineListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bundleId: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['displayTime', 'writeTime']).exactOptional(),
        pageToken: z.string().exactOptional(),
        pinnedOnly: z.stringbool().exactOptional(),
        sourceItemId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timeline',
    describeRoute({
      description: 'Inserts a new item into the timeline.',
      operationId: 'mirror.timeline.insert',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TimelineItemSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timeline/:id',
    describeRoute({
      description: 'Gets a single timeline item by ID.',
      operationId: 'mirror.timeline.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TimelineItemSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timeline/:id',
    describeRoute({
      description: 'Updates a timeline item in place.',
      operationId: 'mirror.timeline.update',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TimelineItemSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/timeline/:id',
    describeRoute({
      description: 'Deletes a timeline item.',
      operationId: 'mirror.timeline.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/timeline/:id',
    describeRoute({
      description: 'Updates a timeline item in place. This method supports patch semantics.',
      operationId: 'mirror.timeline.patch',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TimelineItemSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', TimelineItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timeline/:itemId/attachments',
    describeRoute({
      description: 'Returns a list of attachments for a timeline item.',
      operationId: 'mirror.timeline.attachments.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AttachmentsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ itemId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timeline/:itemId/attachments',
    describeRoute({
      description: 'Adds a new attachment to a timeline item.',
      operationId: 'mirror.timeline.attachments.insert',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AttachmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ itemId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timeline/:itemId/attachments/:attachmentId',
    describeRoute({
      description: 'Retrieves an attachment on a timeline item by item ID and attachment ID.',
      operationId: 'mirror.timeline.attachments.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AttachmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ itemId: z.string(), attachmentId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/timeline/:itemId/attachments/:attachmentId',
    describeRoute({
      description: 'Deletes an attachment from a timeline item.',
      operationId: 'mirror.timeline.attachments.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['timeline'],
    }),
    validator('param', z.object({ itemId: z.string(), attachmentId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
