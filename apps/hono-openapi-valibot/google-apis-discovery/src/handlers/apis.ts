import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          name: v.string(),
          preferred: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ api: v.string(), version: v.string() })),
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
