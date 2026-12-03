import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PetsSchema)) },
          },
        },
        default: {
          description: 'unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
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
      summary: 'Create a pet',
      operationId: 'createPets',
      tags: ['pets'],
      responses: {
        '201': { description: 'Null response' },
        default: {
          description: 'unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PetsSchema)) },
          },
        },
        default: {
          description: 'unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ petId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
