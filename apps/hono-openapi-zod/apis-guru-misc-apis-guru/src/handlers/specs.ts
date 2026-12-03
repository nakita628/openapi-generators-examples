import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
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
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        service: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['graph'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
