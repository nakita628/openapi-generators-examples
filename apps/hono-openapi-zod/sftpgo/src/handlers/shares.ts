import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ compress: z.stringbool().default(true).exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({
        filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.file())
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '206': {
          description: 'successful operation',
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ path: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(DirEntrySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ path: z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string(), fileName: z.string() })),
    validator(
      'header',
      z.object({
        'x-sftpgo-mtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
