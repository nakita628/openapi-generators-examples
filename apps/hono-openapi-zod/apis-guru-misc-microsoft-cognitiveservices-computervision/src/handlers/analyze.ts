import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(ImageAnalysisSchema),
          },
        },
        description:
          'The response include the extracted features in JSON format. Here is the definitions for enumeration types:\r\n ClipartType\r\n Non - clipart = 0, ambiguous = 1, normal - clipart = 2, good - clipart = 3. LineDrawingTypeNon - LineDrawing = 0, LineDrawing = 1.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    z.object({
      visualFeatures: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
        )
        .exactOptional(),
      details: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Celebrities', 'Landmarks'])),
        )
        .exactOptional(),
      language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
      descriptionExclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Celebrities', 'Landmarks'])),
        )
        .exactOptional(),
    }),
  ),
  validator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
