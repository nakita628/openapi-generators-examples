import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CatalogProviderSchema,
  CatalogFunctionSchema,
  CatalogFunctionDetailSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
} from '../components'

export const catalogHandler = new Hono()
  .get(
    '/catalog/providers',
    describeRoute({
      summary: 'Search the catalog providers',
      description:
        'Returns the APIs Nango supports, with what an agent needs to pick one and set it up. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the matching providers',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(CatalogProviderSchema),
                  pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider',
    describeRoute({
      summary: 'Get a catalog provider',
      description:
        'Returns one provider from the catalog by its slug. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the provider',
          content: {
            'application/json': { schema: resolver(z.object({ data: CatalogProviderSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions',
    describeRoute({
      summary: "List a catalog provider's functions",
      description:
        'Returns the prebuilt functions Nango offers for a provider. Requires an environment API key.',
      responses: {
        '200': {
          description: "Successfully returned the provider's functions, sorted by name",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(CatalogFunctionSchema),
                  pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ provider: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['sync', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions/:name',
    describeRoute({
      summary: 'Get a catalog function',
      description:
        'Returns one prebuilt function with its input and output schemas. Requires an environment API key.',
      responses: {
        '200': {
          description: 'Successfully returned the function',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CatalogFunctionDetailSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ provider: z.string(), name: z.string() })),
    validator('query', z.object({ type: z.enum(['sync', 'tool']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
