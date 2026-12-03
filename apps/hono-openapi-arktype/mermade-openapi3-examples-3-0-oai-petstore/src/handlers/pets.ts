import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PetsSchema, ErrorSchema } from '../components'

export const petsHandler = new Hono()
  .get(
    '/pets',
    describeRoute({
      summary: 'List all pets',
      operationId: 'listPets',
      tags: ['pets'],
      responses: {
        '200': {
          description: 'An paged array of pets',
          headers: {
            'x-next': {
              description: 'A link to the next page of responses',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(PetsSchema) } },
        },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pets',
    describeRoute({
      summary: 'Create a pet',
      operationId: 'createPets',
      tags: ['pets'],
      responses: {
        '201': { description: 'Null response' },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pets/:petId',
    describeRoute({
      summary: 'Info for a specific pet',
      operationId: 'showPetById',
      tags: ['pets'],
      responses: {
        '200': {
          description: 'Expected response to a valid request',
          content: { 'application/json': { schema: resolver(PetsSchema) } },
        },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ petId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
