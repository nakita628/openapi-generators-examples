import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

export const fileActionsHandler = new Hono()
  .post(
    '/file_actions/begin_upload/:path',
    describeRoute({
      description: 'Begin file upload',
      operationId: 'FileActionBeginUpload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(FileUploadPartEntitySchema)) },
          },
          description: 'The FileActions object.',
          'x-ms-summary': 'The FileActions object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Begin file upload',
      tags: ['file_actions'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({
        mkdir_parents: z
          .stringbool()
          .meta({ description: 'Create parent directories if they do not exist?' })
          .exactOptional(),
        part: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Part if uploading a part.' })
          .exactOptional(),
        parts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'How many parts to fetch?' })
          .exactOptional(),
        ref: z.string().exactOptional(),
        restart: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'File byte offset to restart from.' })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
          })
          .exactOptional(),
        with_rename: z
          .stringbool()
          .meta({ description: 'Allow file rename instead of overwrite?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/copy/:path',
    describeRoute({
      description: 'Copy file/folder',
      operationId: 'FileActionCopy',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileActionEntitySchema) } },
          description: 'The FileActions object.',
          'x-ms-summary': 'The FileActions object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Copy file/folder',
      tags: ['file_actions'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({
        destination: z.string().meta({ description: 'Copy destination path.' }),
        structure: z.stringbool().meta({ description: 'Copy structure only?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_actions/metadata/:path',
    describeRoute({
      description: 'Find file/folder by path',
      operationId: 'FileActionFind',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileEntitySchema) } },
          description: 'The FileActions object.',
          'x-ms-summary': 'The FileActions object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Find file/folder by path',
      tags: ['file_actions'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        preview_size: z.string().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/move/:path',
    describeRoute({
      description: 'Move file/folder',
      operationId: 'FileActionMove',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileActionEntitySchema) } },
          description: 'The FileActions object.',
          'x-ms-summary': 'The FileActions object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Move file/folder',
      tags: ['file_actions'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({ destination: z.string().meta({ description: 'Move destination path.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
