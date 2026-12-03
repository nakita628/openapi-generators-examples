import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  GetOrgStackRegions200ResponseSchema,
} from '../components'

export const orgStackRegionsHandler = new Hono().get(
  '/org-stack-regions',
  describeRoute({
    operationId: 'getOrgStackRegions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetOrgStackRegions200ResponseSchema) } },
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
    tags: ['org-stack-regions'],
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
        regionSlugOrId: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
