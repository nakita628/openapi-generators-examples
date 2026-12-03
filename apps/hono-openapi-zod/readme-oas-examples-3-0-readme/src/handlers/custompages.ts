import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CustomPageSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
  ErrorCUSTOMPAGEINVALIDResponse,
  ErrorCUSTOMPAGENOTFOUNDResponse,
} from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    describeRoute({
      operationId: 'getCustomPages',
      summary: 'Get custom pages',
      description: 'Returns a list of custom pages.',
      tags: ['Custom Pages'],
      responses: {
        '200': {
          description: 'The list of custom pages.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custompages',
    describeRoute({
      operationId: 'createCustomPage',
      summary: 'Create custom page',
      description: 'Create a new custom page inside of this project.',
      tags: ['Custom Pages'],
      responses: {
        '201': { description: 'The custom page was successfully created.' },
        '400': ErrorCUSTOMPAGEINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custompages/:slug',
    describeRoute({
      operationId: 'getCustomPage',
      summary: 'Get custom page',
      description: 'Returns the custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '200': { description: 'The custom page exists and has been returned.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custompages/:slug',
    describeRoute({
      operationId: 'updateCustomPage',
      summary: 'Update custom page',
      description: 'Update a custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '200': { description: 'The custom page was successfully updated.' },
        '400': ErrorCUSTOMPAGEINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', z.object({ slug: z.string() })),
    validator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    describeRoute({
      operationId: 'deleteCustomPage',
      summary: 'Delete custom page',
      description: 'Delete the custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '204': { description: 'The custom page was successfully updated.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
