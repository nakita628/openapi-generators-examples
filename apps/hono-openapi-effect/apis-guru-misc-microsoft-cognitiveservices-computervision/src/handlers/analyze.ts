import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ComputerVisionErrorSchema, ImageAnalysisSchema, ImageUrlSchema } from '../components'

export const analyzeHandler = new Hono().post(
  '/analyze',
  describeRoute({
    description:
      'This operation extracts a rich set of visual features based on the image content.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL. Within your request, there is an optional parameter to allow you to choose which features to return. By default, image categories are returned in the response.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'AnalyzeImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful AnalyzeImage request': {
                $ref: '#/components/examples/Successful_AnalyzeImage_request',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(ImageAnalysisSchema)),
          },
        },
        description:
          'The response include the extracted features in JSON format. Here is the definitions for enumeration types:\r\n ClipartType\r\n Non - clipart = 0, ambiguous = 1, normal - clipart = 2, good - clipart = 3. LineDrawingTypeNon - LineDrawing = 0, LineDrawing = 1.',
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
        visualFeatures: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'ImageType',
                  'Faces',
                  'Adult',
                  'Categories',
                  'Color',
                  'Tags',
                  'Description',
                  'Objects',
                  'Brands',
                ]),
              ),
            ),
          ),
        ),
        details: Schema.optionalKey(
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
