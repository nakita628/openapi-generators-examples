import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  FormattedApiStackRegionSchema,
  GetStackRegions200ResponseSchema,
} from '../components'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    describeRoute({
      operationId: 'getStackRegions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetStackRegions200ResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      z.object({
        countryCode: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
        providerRegion: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    describeRoute({
      operationId: 'getClosestStackRegion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiStackRegionSchema) } },
          description: 'OK',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      z.object({
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
