import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { QuerySchema, RunQueryRequestSchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query',
    describeRoute({
      description: 'Creates a query.',
      operationId: 'doubleclickbidmanager.queries.createquery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuerySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
      tags: ['queries'],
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
        asynchronous: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/:queryId',
    describeRoute({
      description: 'Retrieves a stored query.',
      operationId: 'doubleclickbidmanager.queries.getquery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuerySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
      tags: ['queries'],
    }),
    validator('param', z.object({ queryId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/:queryId',
    describeRoute({
      description: 'Runs a stored query to generate a report.',
      operationId: 'doubleclickbidmanager.queries.runquery',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
      tags: ['queries'],
    }),
    validator('param', z.object({ queryId: z.string() })),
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
        asynchronous: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', RunQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/query/:queryId',
    describeRoute({
      description: 'Deletes a stored query as well as the associated stored reports.',
      operationId: 'doubleclickbidmanager.queries.deletequery',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
      tags: ['queries'],
    }),
    validator('param', z.object({ queryId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
