import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, PetsSchema } from '../components'

export const petsHandler = new Hono()
  .get(
    '/pets',
    describeRoute({
      operationId: 'listPets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PetsSchema) } },
          description: 'An paged array of pets',
          headers: {
            'x-next': {
              description: 'A link to the next page of responses',
              schema: { type: 'string' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unexpected error',
        },
      },
      summary: 'List all pets',
      tags: ['pets'],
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
      operationId: 'createPets',
      responses: {
        '201': { description: 'Null response' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unexpected error',
        },
      },
      summary: 'Create a pet',
      tags: ['pets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pets/:petId',
    describeRoute({
      operationId: 'showPetById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PetsSchema) } },
          description: 'Expected response to a valid request',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unexpected error',
        },
      },
      summary: 'Info for a specific pet',
      tags: ['pets'],
    }),
    validator('param', type({ petId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
