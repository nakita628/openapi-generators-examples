import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ petId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
