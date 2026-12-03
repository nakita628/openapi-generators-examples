import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'countryCode?': 'string',
        'direction?': "'asc' | 'desc'",
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?': "'id' | 'createdAt' | 'updatedAt' | 'sortOrder'",
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
        'providerRegion?': 'string',
        'slug?': 'string',
        'slugIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
