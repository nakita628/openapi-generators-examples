import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
