import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const keyframeAnalysisHandler = new Hono().get(
  '/keyframe_analysis',
  describeRoute({
    tags: ['Camera'],
    summary: 'Keyframe Analysis',
    description:
      "**Access:** Admin role required.\n\nProbe a camera's record stream and classify its keyframe spacing.\n\nDetects smart/+ codecs and long/variable GOPs that degrade recording.",
    operationId: 'keyframe_analysis_keyframe_analysis_get',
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
        camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
