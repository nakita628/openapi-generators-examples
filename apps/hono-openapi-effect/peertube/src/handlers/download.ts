import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { UUIDv4Schema, ShortUUIDSchema } from '../components'

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  describeRoute({
    operationId: 'downloadVideoFile',
    tags: ['Video Download'],
    summary: 'Download video file',
    description:
      'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
    responses: {
      '200': { description: 'successful operation' },
      '403': {
        description:
          '**PeerTube >= 9.0** remote video that does not respect follow constraints (see `does_not_respect_follow_constraints` error code)',
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        videoIdOrUUID: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .annotate({ jsonSchemaExamples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        videoFileIds: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
        videoFileToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
