import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PersonDetailsSchema, CreditCastSchema, CreditCrewSchema } from '../components'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    describeRoute({
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned person',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonDetailsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [287] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/person/:personId/combined_credits',
    describeRoute({
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned combined credits',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cast: Schema.optionalKey(Schema.Array(CreditCastSchema)),
                    crew: Schema.optionalKey(Schema.Array(CreditCrewSchema)),
                    id: Schema.optionalKey(Schema.Number),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [287] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
