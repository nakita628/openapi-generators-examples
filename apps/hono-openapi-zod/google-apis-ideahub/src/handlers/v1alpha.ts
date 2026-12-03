import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleSearchIdeahubV1alphaIdeaActivitySchema,
  GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
  GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
  GoogleSearchIdeahubV1alphaTopicStateSchema,
} from '../components'

export const v1alphaHandler = new Hono()
  .get(
    '/v1alpha/ideas',
    describeRoute({
      description: 'List ideas for a given Creator and filter and sort options.',
      operationId: 'ideahub.ideas.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSearchIdeahubV1alphaListIdeasResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['ideas'],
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1alpha/:name',
    describeRoute({
      description: 'Update a topic state resource.',
      operationId: 'ideahub.platforms.properties.topicStates.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleSearchIdeahubV1alphaTopicStateSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['platforms'],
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
        updateMask: z.string().exactOptional(),
      }),
    ),
    validator('json', GoogleSearchIdeahubV1alphaTopicStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1alpha/:parent/ideaActivities',
    describeRoute({
      description: 'Creates an idea activity entry.',
      operationId: 'ideahub.platforms.properties.ideaActivities.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleSearchIdeahubV1alphaIdeaActivitySchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['platforms'],
    }),
    validator('param', z.object({ parent: z.string() })),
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
    validator('json', GoogleSearchIdeahubV1alphaIdeaActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1alpha/:parent/ideas',
    describeRoute({
      description: 'List ideas for a given Creator and filter and sort options.',
      operationId: 'ideahub.platforms.properties.ideas.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSearchIdeahubV1alphaListIdeasResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['platforms'],
    }),
    validator('param', z.object({ parent: z.string() })),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
  .get(
    '/v1alpha/:parent/locales',
    describeRoute({
      description: 'Returns which locales ideas are available in for a given Creator.',
      operationId: 'ideahub.platforms.properties.locales.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['platforms'],
    }),
    validator('param', z.object({ parent: z.string() })),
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
