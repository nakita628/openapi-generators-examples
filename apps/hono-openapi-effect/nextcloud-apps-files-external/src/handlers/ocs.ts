import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MountSchema, OCSMetaSchema } from '../components'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/files_external/api/v1/mounts',
  describeRoute({
    operationId: 'api-get-user-mounts',
    summary: 'Get the mount points visible for this user',
    tags: ['api'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'User mounts returned',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(MountSchema) }),
                }),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
