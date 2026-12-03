import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'parent?': 'string',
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'updateMask?': 'string',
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
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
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
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
