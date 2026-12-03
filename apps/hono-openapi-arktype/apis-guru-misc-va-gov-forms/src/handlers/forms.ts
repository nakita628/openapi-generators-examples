import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': {
              schema: resolver(type({ data: type(FormsIndexSchema).array() })),
            },
          },
          description: 'VA Forms index response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Unauthorized',
        },
        '429': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Returns all VA Forms and their last revision date',
      tags: ['Forms'],
    }),
    validator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forms/:form_name',
    describeRoute({
      description: 'Returns a single form and the full revision history',
      operationId: 'findFormByFormName',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ data: FormShowSchema })) } },
          description: 'VA Form Show response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type({ errors: type(type({ 'message?': 'string' })).array() })),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Too many requests',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Find form by form name',
      tags: ['Forms'],
    }),
    validator('param', type({ form_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
