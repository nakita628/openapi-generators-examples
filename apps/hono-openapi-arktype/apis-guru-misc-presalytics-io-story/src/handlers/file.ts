import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'form',
      type({
        'file?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }).describe('A pptx or xlsx object from which to start creation of a story'),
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
    validator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
