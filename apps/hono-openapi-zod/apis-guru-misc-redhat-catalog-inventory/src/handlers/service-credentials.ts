import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorNotFoundSchema,
  ServiceCredentialSchema,
  ServiceCredentialsCollectionSchema,
} from '../components'

export const serviceCredentialsHandler = new Hono()
  .get(
    '/service_credentials',
    describeRoute({
      description: 'Returns an array of ServiceCredential objects',
      operationId: 'listServiceCredentials',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceCredentialsCollectionSchema) } },
          description: 'ServiceCredentials collection',
        },
      },
      summary: 'List ServiceCredentials',
      tags: ['ServiceCredential'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_credentials/:id',
    describeRoute({
      description: 'Returns a ServiceCredential object',
      operationId: 'showServiceCredential',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceCredentialSchema) } },
          description: 'ServiceCredential info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceCredential',
      tags: ['ServiceCredential'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
