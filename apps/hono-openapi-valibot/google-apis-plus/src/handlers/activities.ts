import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActivitySchema,
  ActivityFeedSchema,
  CommentFeedSchema,
  PeopleFeedSchema,
} from '../components'

export const activitiesHandler = new Hono()
  .get(
    '/activities',
    describeRoute({
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.activities.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ActivityFeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
      tags: ['activities'],
    }),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        query: v.string(),
        language: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(20),
          ),
        ),
        orderBy: v.optional(v.picklist(['best', 'recent'])),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activities/:activityId',
    describeRoute({
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.activities.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ActivitySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
      tags: ['activities'],
    }),
    validator('param', v.object({ activityId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activities/:activityId/comments',
    describeRoute({
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.comments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentFeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
      tags: ['comments'],
    }),
    validator('param', v.object({ activityId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(500),
          ),
          pageToken: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activities/:activityId/people/:collection',
    describeRoute({
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.people.listByActivity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeopleFeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
      tags: ['people'],
    }),
    validator(
      'param',
      v.object({ activityId: v.string(), collection: v.picklist(['plusoners', 'resharers']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
