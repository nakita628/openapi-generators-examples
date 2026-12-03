import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileSchema, FileDownloadSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(FileSchema) } }, description: 'OK' },
      },
      summary: 'Returns a paginated list of files',
      tags: ['files : Upload files '],
    }),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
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
  .post(
    '/files',
    describeRoute({
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days. \n- This method is called on behalf of a developer.\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(FileSchema) } }, description: 'OK' },
      },
      summary: 'Uploads a file.',
      tags: ['files : Upload files '],
    }),
    validator(
      'query',
      z.object({ isPrivate: z.stringbool().exactOptional(), hash: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({ file: z.file().meta({ description: 'The file to be uploaded' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/byIdOrUrl',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(FileSchema) } }, description: 'OK' },
      },
      summary: 'Get the details for a file.',
      tags: ['files : Upload files '],
    }),
    validator('query', z.object({ fileIdOrUrl: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/download',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The file was not found' },
        default: {
          content: { '*/*': { schema: resolver(FileDownloadSchema) } },
          description: 'OK',
        },
      },
      summary:
        'A signed URL for downloading a private file can be returned by providing the fileId.',
      tags: ['files : Upload files '],
    }),
    validator(
      'query',
      z.object({
        fileId: z.string(),
        validSeconds: z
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
  .post(
    '/files/url',
    describeRoute({
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days.\n- This method is called on behalf of a developer.\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(FileSchema) } }, description: 'OK' },
      },
      summary: 'Uploads a file from a URL',
      tags: ['files : Upload files '],
    }),
    validator('query', z.object({ url: z.string(), isPrivate: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
