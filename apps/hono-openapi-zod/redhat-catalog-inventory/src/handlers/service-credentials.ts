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
      tags: ['ServiceCredential'],
      summary: 'List ServiceCredentials',
      operationId: 'listServiceCredentials',
      description: 'Returns an array of ServiceCredential objects',
      responses: {
        '200': {
          description: 'ServiceCredentials collection',
          content: { 'application/json': { schema: resolver(ServiceCredentialsCollectionSchema) } },
        },
      },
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
      tags: ['ServiceCredential'],
      summary: 'Show an existing ServiceCredential',
      operationId: 'showServiceCredential',
      description: 'Returns a ServiceCredential object',
      responses: {
        '200': {
          description: 'ServiceCredential info',
          content: { 'application/json': { schema: resolver(ServiceCredentialSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
