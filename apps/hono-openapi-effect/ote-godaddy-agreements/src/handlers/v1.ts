import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, ErrorLimitSchema, LegalAgreementSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  describeRoute({
    operationId: 'get',
    responses: {
      '200': {
        content: {
          'application/javascript': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
          },
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
          },
          'text/javascript': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
          },
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema))),
          },
        },
        description: 'Request was successful',
      },
      '400': {
        content: {
          'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Request was malformed',
      },
      '401': {
        content: {
          'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authentication info not sent or invalid',
      },
      '403': {
        content: {
          'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authenticated user is not allowed access',
      },
      '429': {
        content: {
          'application/javascript': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
          },
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
        },
        description: 'Too many requests received within interval',
      },
      '500': {
        content: {
          'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Internal server error',
      },
    },
    summary: 'Retrieve Legal Agreements for provided agreements keys',
    tags: ['v1'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keys: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-private-label-id': Schema.optionalKey(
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
            .check(Schema.isInt()),
        ),
        'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
