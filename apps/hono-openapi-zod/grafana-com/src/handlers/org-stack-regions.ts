import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      regionSlugOrId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
