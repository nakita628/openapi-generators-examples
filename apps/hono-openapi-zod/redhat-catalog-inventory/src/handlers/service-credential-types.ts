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
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
