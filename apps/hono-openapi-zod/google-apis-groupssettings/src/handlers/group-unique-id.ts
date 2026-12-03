import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ groupUniqueId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ groupUniqueId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ groupUniqueId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', GroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
