import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          parent: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string() })),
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
          updateMask: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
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
    validator('param', v.object({ parent: v.string() })),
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
          filter: v.string(),
          orderBy: v.string(),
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
    validator('param', v.object({ parent: v.string() })),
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
