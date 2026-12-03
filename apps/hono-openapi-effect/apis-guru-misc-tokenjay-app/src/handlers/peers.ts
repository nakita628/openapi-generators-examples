import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NodePeerSchema } from '../components'

export const peersHandler = new Hono().get(
  '/peers/list',
  describeRoute({
    operationId: 'getPeersList',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NodePeerSchema))) },
        },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Not Found',
      },
      '409': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Conflict',
      },
    },
    summary: 'Lists known peers sorted by block height',
    tags: ['peerDetection'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        unreachable: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        closedApi: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
