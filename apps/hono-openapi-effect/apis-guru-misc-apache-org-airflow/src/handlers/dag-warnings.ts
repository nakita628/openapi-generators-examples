import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DagWarningCollectionSchema,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const dagWarningsHandler = new Hono().get(
  '/dagWarnings',
  describeRoute({
    operationId: 'get_dag_warnings',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DagWarningCollectionSchema)),
          },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'List dag warnings',
    tags: ['DagWarning'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.optionalKey(Schema.String),
        warning_type: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        offset: Schema.optionalKey(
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        order_by: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
