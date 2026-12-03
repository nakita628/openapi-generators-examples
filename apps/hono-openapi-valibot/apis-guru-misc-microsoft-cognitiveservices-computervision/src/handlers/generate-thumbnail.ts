import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ComputerVisionErrorSchema, ImageUrlSchema } from '../components'

export const generateThumbnailHandler = new Hono().post(
  '/generateThumbnail',
  describeRoute({
    description:
      'This operation generates a thumbnail image with the user-specified width and height. By default, the service analyzes the image, identifies the region of interest (ROI), and generates smart cropping coordinates based on the ROI. Smart cropping helps when you specify an aspect ratio that differs from that of the input image.\r\nA successful response contains the thumbnail image binary. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, InvalidThumbnailSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
    operationId: 'GenerateThumbnail',
    responses: {
      '200': {
        content: {
          'application/octet-stream': {
            examples: {
              'Successful GenerateThumbnail request': {
                $ref: '#/components/examples/Successful_GenerateThumbnail_request',
              },
            },
            schema: resolver(v.file()),
          },
        },
        description: 'The generated thumbnail in binary format.',
      },
      default: {
        content: { 'application/octet-stream': { schema: resolver(ComputerVisionErrorSchema) } },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    v.object({
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1024),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1024),
      ),
      smartCropping: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  validator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
