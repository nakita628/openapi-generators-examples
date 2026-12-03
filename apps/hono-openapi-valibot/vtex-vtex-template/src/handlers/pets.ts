import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
    validator('param', v.object({ petId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
