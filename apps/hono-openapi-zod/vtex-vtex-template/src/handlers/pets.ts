import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ petId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
