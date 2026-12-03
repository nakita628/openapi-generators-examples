import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorNotFoundSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
} from '../components'

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    describeRoute({
      description: 'Returns an array of ServiceCredentialType objects',
      operationId: 'listServiceCredentialTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceCredentialTypesCollectionSchema) },
          },
          description: 'ServiceCredentialTypes collection',
        },
      },
      summary: 'List ServiceCredentialTypes',
      tags: ['ServiceCredentialType'],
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
    '/service_credential_types/:id',
    describeRoute({
      description: 'Returns a ServiceCredentialType object',
      operationId: 'showServiceCredentialType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceCredentialTypeSchema) } },
          description: 'ServiceCredentialType info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceCredentialType',
      tags: ['ServiceCredentialType'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
