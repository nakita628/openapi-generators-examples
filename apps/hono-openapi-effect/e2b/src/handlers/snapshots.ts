import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SnapshotInfoSchema, _401Response, _429Response, _500Response } from '../components'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  describeRoute({
    summary: 'List snapshots',
    description: 'List all snapshots for the team',
    tags: ['snapshots'],
    security: [
      { ApiKeyAuth: [] },
      { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
      { AdminApiKeyAuth: [], AdminTeamAuth: [] },
      { AdminJWTAuth: [], AdminTeamAuth: [] },
    ],
    responses: {
      '200': {
        description: 'Successfully returned snapshots',
        headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SnapshotInfoSchema))),
          },
        },
      },
      '401': _401Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sandboxID: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter snapshots by source sandbox ID' }),
        ),
        name: Schema.optionalKey(Schema.String),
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
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
