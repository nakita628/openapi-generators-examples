import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) })),
    validator('query', v.partial(v.object({ parameters: v.any() }))),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) })),
    validator('query', v.partial(v.object({ parameters: v.any() }))),
    validator('json', v.object({})),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) })),
    validator('query', v.partial(v.object({ parameters: v.any() }))),
    validator('json', v.object({})),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator('param', v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) })),
    validator('query', v.partial(v.object({ parameters: v.any() }))),
    (c) => { throw new Error('Not implemented') },
  )
