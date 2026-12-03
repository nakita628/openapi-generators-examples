import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LocationSchema, LocationsListResponseSchema } from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    describeRoute({
      description: 'Retrieves a list of locations for the user.',
      operationId: 'mirror.locations.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(LocationsListResponseSchema) } },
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
      tags: ['locations'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/:id',
    describeRoute({
      description: 'Gets a single location by ID.',
      operationId: 'mirror.locations.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(LocationSchema) } },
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
      tags: ['locations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
