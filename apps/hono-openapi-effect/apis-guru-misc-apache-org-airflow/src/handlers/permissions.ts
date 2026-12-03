import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActionCollectionSchema,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const permissionsHandler = new Hono().get(
  '/permissions',
  describeRoute({
    description: 'Get a list of permissions.\n\n*New in version 2.1.0*\n',
    operationId: 'get_permissions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActionCollectionSchema)),
          },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'List permissions',
    tags: ['Permission'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
