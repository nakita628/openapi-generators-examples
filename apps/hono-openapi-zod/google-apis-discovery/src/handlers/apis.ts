import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        name: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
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
    validator('param', z.object({ api: z.string(), version: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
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
