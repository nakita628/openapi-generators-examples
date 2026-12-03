import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ComputerVisionErrorSchema, ImageDescriptionSchema, ImageUrlSchema } from '../components'

export const describeHandler = new Hono().post(
  '/describe',
  describeRoute({
    description:
      'This operation generates a description of an image in human readable language with complete sentences. The description is based on a collection of content tags, which are also returned by the operation. More than one description can be generated for each image. Descriptions are ordered by their confidence score. Descriptions may include results from celebrity and landmark domain models, if applicable.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'DescribeImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful DescribeImage request': {
                $ref: '#/components/examples/Successful_DescribeImage_request',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(ImageDescriptionSchema)),
          },
        },
        description: 'Image description object.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ComputerVisionErrorSchema)),
          },
        },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxCandidates: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ),
        descriptionExclude: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['Celebrities', 'Landmarks']))),
          ),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
