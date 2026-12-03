import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, PetsSchema } from '../components'

export const petsHandler = new Hono()
  .get(
    '/pets',
    describeRoute({
      operationId: 'listPets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PetsSchema)) },
          },
          description: 'An paged array of pets',
          headers: {
            'x-next': {
              description: 'A link to the next page of responses',
              schema: { type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unexpected error',
        },
      },
      summary: 'List all pets',
      tags: ['pets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PetsSchema)) },
          },
          description: 'Expected response to a valid request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unexpected error',
        },
      },
      summary: 'Info for a specific pet',
      tags: ['pets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ petId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
