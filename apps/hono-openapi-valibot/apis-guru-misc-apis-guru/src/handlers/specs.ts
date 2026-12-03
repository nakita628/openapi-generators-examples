import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APISchema } from '../components'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is no serviceName.',
      operationId: 'getAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APISchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API',
      tags: ['APIs'],
    }),
    validator(
      'param',
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is a serviceName.',
      operationId: 'getServiceAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APISchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API with a serviceName.',
      tags: ['APIs'],
    }),
    validator(
      'param',
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        service: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['graph'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
