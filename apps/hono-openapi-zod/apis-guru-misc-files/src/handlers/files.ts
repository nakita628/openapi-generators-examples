import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileEntitySchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/files/:path',
    describeRoute({
      description: 'Download file',
      operationId: 'FileDownload',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileEntitySchema) } },
          description: 'The Files object.',
          'x-ms-summary': 'The Files object.',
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
      summary: 'Download file',
      tags: ['files'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:path',
    describeRoute({
      description: 'Upload file',
      operationId: 'PostFilesPath',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileEntitySchema) } },
          description: 'The Files object.',
          'x-ms-summary': 'The Files object.',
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
      summary: 'Upload file',
      tags: ['files'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({
        action: z
          .string()
          .meta({
            description:
              'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
          })
          .exactOptional(),
        'etags[etag]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'etag identifier.' }),
        'etags[part]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({ description: 'Part number.' }),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Length of file.' })
          .exactOptional(),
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
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided modification time.' })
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
          .meta({ description: 'Size of file.' })
          .exactOptional(),
        structure: z
          .string()
          .meta({ description: 'If copying folder, copy just the structure?' })
          .exactOptional(),
        with_rename: z
          .stringbool()
          .meta({ description: 'Allow file rename instead of overwrite?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:path',
    describeRoute({
      description: 'Delete file/folder',
      operationId: 'DeleteFilesPath',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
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
      summary: 'Delete file/folder',
      tags: ['files'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator('query', z.object({ recursive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:path',
    describeRoute({
      description: 'Update file/folder metadata',
      operationId: 'PatchFilesPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileEntitySchema) } },
          description: 'The Files object.',
          'x-ms-summary': 'The Files object.',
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
      summary: 'Update file/folder metadata',
      tags: ['files'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({
        priority_color: z
          .string()
          .meta({ description: 'Priority/Bookmark color of file.', examples: ['red'] })
          .exactOptional(),
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Modified time of file.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
