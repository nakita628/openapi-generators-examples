import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(ImageDescriptionSchema),
          },
        },
        description: 'Image description object.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    v.object({
      maxCandidates: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
      descriptionExclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Celebrities', 'Landmarks'])),
        ),
      ),
    }),
  ),
  validator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
