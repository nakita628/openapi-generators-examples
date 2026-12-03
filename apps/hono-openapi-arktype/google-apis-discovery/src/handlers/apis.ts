import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis',
    describeRoute({
      description: 'Retrieve the list of APIs supported at this endpoint.',
      operationId: 'discovery.apis.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DirectoryListSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['apis'],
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
        'name?': 'string',
        'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:api/:version/rest',
    describeRoute({
      description: 'Retrieve the description of a particular version of an api.',
      operationId: 'discovery.apis.getRest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RestDescriptionSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['apis'],
    }),
    validator('param', type({ api: 'string', version: 'string' })),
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
