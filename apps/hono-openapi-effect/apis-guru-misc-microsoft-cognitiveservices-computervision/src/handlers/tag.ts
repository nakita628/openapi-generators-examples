import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(TagResultSchema)),
          },
        },
        description: 'Image tags object.',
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
        language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
