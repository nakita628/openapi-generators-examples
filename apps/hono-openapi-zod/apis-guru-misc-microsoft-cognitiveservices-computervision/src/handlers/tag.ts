import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ComputerVisionErrorSchema, ImageUrlSchema, TagResultSchema } from '../components'

export const tagHandler = new Hono().post(
  '/tag',
  describeRoute({
    description:
      'This operation generates a list of words, or tags, that are relevant to the content of the supplied image. The Computer Vision API can return tags based on objects, living beings, scenery or actions found in images. Unlike categories, tags are not organized according to a hierarchical classification system, but correspond to image content. Tags may contain hints to avoid ambiguity or provide context, for example the tag "ascomycete" may be accompanied by the hint "fungus".\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'TagImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful TagImage request': {
                $ref: '#/components/examples/Successful_TagImage_request',
              },
            },
            schema: resolver(TagResultSchema),
          },
        },
        description: 'Image tags object.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    z.object({ language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional() }),
  ),
  validator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
