import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConnectErrorSchema,
  VersionV1VersionRequestSchema,
  VersionV1VersionResponseSchema,
} from '../components'

export const versionV1VersionHandler = new Hono().post(
  '/version.v1.Version/Version',
  describeRoute({
    tags: ['version.v1.Version'],
    summary: 'Version',
    operationId: 'version.v1.Version.Version',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VersionV1VersionResponseSchema)),
          },
        },
      },
      default: {
        description: 'Error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'connect-protocol-version': Schema.String.check(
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
          .pipe(Schema.decodeTo(Schema.Literal(1)))
          .annotate({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ description: 'Define the timeout, in ms' }),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(VersionV1VersionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
