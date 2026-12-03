import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  data: v.array(CatalogProviderSchema),
                  pagination: v.object({
                    total: v.pipe(v.number(), v.integer()),
                    page: v.pipe(v.number(), v.integer()),
                    limit: v.pipe(v.number(), v.integer()),
                  }),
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
      v.object({
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.pipe(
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
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
            'application/json': { schema: resolver(v.object({ data: CatalogProviderSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ provider: v.string() })),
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
                v.object({
                  data: v.array(CatalogFunctionSchema),
                  pagination: v.object({
                    total: v.pipe(v.number(), v.integer()),
                    page: v.pipe(v.number(), v.integer()),
                    limit: v.pipe(v.number(), v.integer()),
                  }),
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
    validator('param', v.object({ provider: v.string() })),
    validator(
      'query',
      v.object({
        type: v.optional(v.picklist(['sync', 'tool'])),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.pipe(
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
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
              schema: resolver(v.object({ data: CatalogFunctionDetailSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ provider: v.string(), name: v.string() })),
    validator('query', v.partial(v.object({ type: v.picklist(['sync', 'tool']) }))),
    (c) => { throw new Error('Not implemented') },
  )
