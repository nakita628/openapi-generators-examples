import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  data: type(CatalogProviderSchema).array(),
                  pagination: type({
                    total: 'number.integer',
                    page: 'number.integer',
                    limit: 'number.integer',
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
      type({
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'application/json': { schema: resolver(type({ data: CatalogProviderSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ provider: 'string' })),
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
                type({
                  data: type(CatalogFunctionSchema).array(),
                  pagination: type({
                    total: 'number.integer',
                    page: 'number.integer',
                    limit: 'number.integer',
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
    validator('param', type({ provider: 'string' })),
    validator(
      'query',
      type({
        'type?': "'sync' | 'tool'",
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
            'application/json': { schema: resolver(type({ data: CatalogFunctionDetailSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ provider: 'string', name: 'string' })),
    validator('query', type({ 'type?': "'sync' | 'tool'" })),
    (c) => { throw new Error('Not implemented') },
  )
