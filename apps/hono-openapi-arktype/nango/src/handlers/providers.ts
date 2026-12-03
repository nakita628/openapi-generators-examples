import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ProviderTemplateFunctionSchema,
  ProviderSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
} from '../components'

export const providersHandler = new Hono()
  .get(
    '/providers',
    describeRoute({
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      responses: {
        '200': {
          description: 'Successfully returned a list of available providers',
          content: {
            'application/json': { schema: resolver(type({ data: type(ProviderSchema).array() })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider',
    describeRoute({
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      responses: {
        '200': {
          description: 'Successfully returned a specific provider',
          content: { 'application/json': { schema: resolver(type({ data: ProviderSchema })) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider/templates',
    describeRoute({
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      responses: {
        '200': {
          description: "Successfully returned the provider's template functions",
          content: {
            'application/json': {
              schema: resolver(type({ data: type(ProviderTemplateFunctionSchema).array() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
