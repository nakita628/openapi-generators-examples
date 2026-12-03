import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            file: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
          }),
        ),
        v.description('A pptx or xlsx object from which to start creation of a story'),
      ),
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
      v.partial(
        v.object({
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
