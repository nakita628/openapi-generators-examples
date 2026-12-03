import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  HTTPValidationErrorSchema,
  JurisdictionSchema,
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
} from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    describeRoute({
      description:
        'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
      operationId: 'jurisdiction_list_jurisdictions_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JurisdictionListSchema)),
            },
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
      summary: 'Jurisdiction List',
      tags: ['jurisdictions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          classification: Schema.optionalKey(
            JurisdictionClassificationSchema.annotate({
              description: 'Filter returned jurisdictions by type.',
            }),
          ),
          include: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(JurisdictionIncludeSchema)),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(52))),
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
  .get(
    '/jurisdictions/:jurisdiction_id',
    describeRoute({
      description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
      operationId: 'jurisdiction_detail_jurisdictions__jurisdiction_id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JurisdictionSchema)) },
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
      summary: 'Jurisdiction Detail',
      tags: ['jurisdictions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jurisdiction_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(JurisdictionIncludeSchema)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Jurisdiction response.' }),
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
