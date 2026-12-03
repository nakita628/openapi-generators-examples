import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FormShowSchema, FormsIndexSchema } from '../components'

export const formsHandler = new Hono()
  .get(
    '/forms',
    describeRoute({
      description:
        'Returns an index of all available VA forms. Optionally, pass a query parameter to filter forms by form number or title.',
      operationId: 'findForms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({ data: z.array(FormsIndexSchema) })) },
          },
          description: 'VA Forms index response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Invalid authentication credentials'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['API rate limit exceeded'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Returns all VA Forms and their last revision date',
      tags: ['Forms'],
    }),
    validator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    describeRoute({
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({ data: FormShowSchema })) } },
          description: 'VA Form Show response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Invalid authentication credentials'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z
                        .string()
                        .meta({ examples: ['Form not found'] })
                        .exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['API rate limit exceeded'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Find form by form name',
      tags: ['Forms'],
    }),
    validator('param', z.object({ form_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
