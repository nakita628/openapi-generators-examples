import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  describeRoute({
    tags: ['Camera'],
    summary: 'Reolink Detect',
    description:
      "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
    operationId: 'reolink_detect_reolink_detect_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        host: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        username: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        password: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
