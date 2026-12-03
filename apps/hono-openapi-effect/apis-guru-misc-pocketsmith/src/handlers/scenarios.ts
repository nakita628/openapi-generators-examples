import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { EventSchema, _403Response, _404Response, _409Response, _422Response } from '../components'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Lists events belonging to a scenario by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List events in scenario.',
      tags: ['Events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, end_date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Creates an event in a scenario by its ID.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '422': _422Response,
      },
      summary: 'Create event in scenario',
      tags: ['Events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            jsonSchemaExamples: [11.5],
          }),
          category_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The unique identifier of the category for the event.',
            jsonSchemaExamples: [42],
          }),
          date: Schema.String.annotate({
            description: 'The starting date of the event.',
            jsonSchemaExamples: ['2020-10-27'],
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the event.',
              jsonSchemaExamples: ['New beers for sampling over the weekends.'],
            }),
          ),
          repeat_interval: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description: 'The repeat interval of the event.',
              jsonSchemaExamples: [1],
            }),
          repeat_type: Schema.Literals([
            'once',
            'daily',
            'weekly',
            'fortnightly',
            'monthly',
            'yearly',
            'each weekday',
          ]).annotate({
            description: 'The repeat type of the event.',
            jsonSchemaExamples: ['weekly'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
