import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConnectErrorSchema,
  QueryV1QueryRequestSchema,
  QueryV1QueryResponseSchema,
} from '../components'

export const queryV1QueryFrontendServiceHandler = new Hono().post(
  '/query.v1.QueryFrontendService/Query',
  describeRoute({
    tags: ['query.v1.QueryFrontendService'],
    summary: 'Query',
    operationId: 'query.v1.QueryFrontendService.Query',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(QueryV1QueryResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(QueryV1QueryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
