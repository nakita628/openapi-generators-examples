import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirEntrySchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  RequestEntityTooLargeResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const sharesHandler = new Hono()
  .get(
    '/shares/:id',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['public shares'],
      summary: 'Download shared files and folders as a single zip file',
      description:
        'A zip file, containing the shared files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip. The share must be defined with the read scope and the associated user must have list and download permissions',
      operationId: 'get_share',
      responses: {
        '200': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        compress: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['public shares'],
      summary: 'Upload one or more files to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload permission',
      operationId: 'upload_to_share',
      responses: {
        '201': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          filenames: v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: { type: 'string', format: 'binary' },
              minItems: 1,
              uniqueItems: true,
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/files',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['public shares'],
      summary: 'Download a single file',
      description:
        'Returns the file contents as response body. The share must have exactly one path defined and it must be a directory for this to work',
      operationId: 'download_share_file',
      responses: {
        '200': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '206': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/dirs',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['public shares'],
      summary: 'Read directory contents',
      description:
        'Returns the contents of the specified directory for the specified share. The share must have exactly one path defined and it must be a directory for this to work',
      operationId: 'get_share_dir_contents',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(v.array(DirEntrySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ path: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id/:fileName',
    describeRoute({
      security: [{ BasicAuth: [] }],
      tags: ['public shares'],
      summary: 'Upload a single file to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload/overwrite permissions',
      operationId: 'upload_single_to_share',
      responses: {
        '201': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ id: v.string(), fileName: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-sftpgo-mtime': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
