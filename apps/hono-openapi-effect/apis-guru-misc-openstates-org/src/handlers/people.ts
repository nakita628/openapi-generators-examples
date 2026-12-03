import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  HTTPValidationErrorSchema,
  OrgClassificationSchema,
  PersonIncludeSchema,
  PersonListSchema,
} from '../components'

export const peopleHandler = new Hono().get(
  '/people',
  describeRoute({
    description:
      'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
    operationId: 'people_search_people_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PersonListSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'People Search',
    tags: ['people'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jurisdiction: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter by jurisdiction name or id.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter by name, case-insensitive match.' }),
        ),
        id: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
          .annotate({
            description: 'Filter by id, can be specified multiple times for multiple people.',
          }),
        org_classification: Schema.optionalKey(
          OrgClassificationSchema.annotate({ description: 'Filter by current role.' }),
        ),
        district: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter by district name.' }),
        ),
        include: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PersonIncludeSchema)),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
          .annotate({ description: 'Additional information to include in response.' }),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        apikey: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
