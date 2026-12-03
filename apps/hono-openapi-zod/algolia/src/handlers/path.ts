import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponse,
  FeatureNotEnabledResponse,
  MethodNotAllowedResponse,
  IndexNotFoundResponse,
} from '../components'

export const pathHandler = new Hono()
  .get(
    '/:path',
    describeRoute({
      operationId: 'customGet',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    validator('query', z.object({ parameters: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    describeRoute({
      operationId: 'customPut',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    validator('query', z.object({ parameters: z.any().exactOptional() })),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    describeRoute({
      operationId: 'customPost',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    validator('query', z.object({ parameters: z.any().exactOptional() })),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    describeRoute({
      operationId: 'customDelete',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', z.object({ path: z.string().meta({ examples: ['/keys'] }) })),
    validator('query', z.object({ parameters: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
