import { Elysia } from 'elysia'
import {
  ComputerVisionErrorSchema,
  ImageMetadataSchema,
  ImageTagSchema,
  ImageUrlSchema,
  TagResultSchema,
} from '../../components/schemas'
import { TagModel } from './model'

export const tag = new Elysia()
  .model({
    ComputerVisionError: ComputerVisionErrorSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageTag: ImageTagSchema,
    ImageUrl: ImageUrlSchema,
    TagResult: TagResultSchema,
  })
  .post('/tag', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TagModel.TagImageQuery,
    body: 'ImageUrl',
    response: { 200: 'TagResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation generates a list of words, or tags, that are relevant to the content of the supplied image. The Computer Vision API can return tags based on objects, living beings, scenery or actions found in images. Unlike categories, tags are not organized according to a hierarchical classification system, but correspond to image content. Tags may contain hints to avoid ambiguity or provide context, for example the tag "ascomycete" may be accompanied by the hint "fungus".\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'TagImage',
    },
  })
