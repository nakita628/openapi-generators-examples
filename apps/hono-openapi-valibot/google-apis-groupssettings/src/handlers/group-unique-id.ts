import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GroupsSchema } from '../components'

export const groupUniqueIdHandler = new Hono()
  .get(
    '/:groupUniqueId',
    describeRoute({
      description: 'Gets one resource by id.',
      operationId: 'groupsSettings.groups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', v.object({ groupUniqueId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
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
  .put(
    '/:groupUniqueId',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'groupsSettings.groups.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', v.object({ groupUniqueId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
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
    validator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:groupUniqueId',
    describeRoute({
      description: 'Updates an existing resource. This method supports patch semantics.',
      operationId: 'groupsSettings.groups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', v.object({ groupUniqueId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.picklist(['atom', 'json']),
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
    validator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
