import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorNotFoundSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
} from '../components'

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      operationId: 'listServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      responses: {
        '200': {
          description: 'ServiceCredentialTypes collection',
          content: {
            'application/json': { schema: resolver(ServiceCredentialTypesCollectionSchema) },
          },
        },
      },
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
    '/service_credential_types/:id',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      operationId: 'showServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      responses: {
        '200': {
          description: 'ServiceCredentialType info',
          content: { 'application/json': { schema: resolver(ServiceCredentialTypeSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
