import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          countryCode: v.string(),
          direction: v.picklist(['asc', 'desc']),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          idIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          orderBy: v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder']),
          orgId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          providerRegion: v.string(),
          slug: v.string(),
          slugIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          orgId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
