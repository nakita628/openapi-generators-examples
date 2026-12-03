import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FileUploadSchema,
  StoryResponse,
  UnprocessableEntityResponse,
  UnsupportedMediaTypeResponse,
} from '../components'

export const fileHandler = new Hono()
  .post(
    '/file',
    describeRoute({
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      operationId: 'story_post_file',
      responses: {
        '200': StoryResponse,
        '415': UnsupportedMediaTypeResponse,
        '422': UnprocessableEntityResponse,
      },
      summary: 'Story: Upload a File',
      tags: ['Story'],
    }),
    validator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    validator(
      'form',
      z
        .object({
          file: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .exactOptional(),
        })
        .meta({ description: 'A pptx or xlsx object from which to start creation of a story' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file/json',
    describeRoute({
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      operationId: 'story_post_file_json',
      responses: {
        '200': StoryResponse,
        '415': UnsupportedMediaTypeResponse,
        '422': UnprocessableEntityResponse,
      },
      summary: 'Story: Upload a File (base64)',
      tags: ['Story'],
    }),
    validator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    validator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
