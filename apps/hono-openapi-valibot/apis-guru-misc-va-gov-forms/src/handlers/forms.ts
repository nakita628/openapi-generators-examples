import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.object({ data: v.array(FormsIndexSchema) })) },
          },
          description: 'VA Forms index response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Invalid authentication credentials'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['API rate limit exceeded'] }),
                    ),
                  }),
                ),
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
    validator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    describeRoute({
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({ data: FormShowSchema })) } },
          description: 'VA Form Show response',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Invalid authentication credentials'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.partial(
                      v.object({
                        message: v.pipe(v.string(), v.metadata({ examples: ['Form not found'] })),
                      }),
                    ),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['API rate limit exceeded'] }),
                    ),
                  }),
                ),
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
    validator('param', v.object({ form_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
