import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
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
      v.partial(
        v.object({
          isPrivate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hash: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The file to be uploaded')) }),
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
    validator('query', v.object({ fileIdOrUrl: v.string() })),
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
      v.object({
        fileId: v.string(),
        validSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    validator(
      'query',
      v.object({
        url: v.string(),
        isPrivate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
