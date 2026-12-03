import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hash?': 'string',
      }),
    ),
    validator('form', type({ file: type('File').describe('The file to be uploaded') })),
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
    validator('query', type({ fileIdOrUrl: 'string' })),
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
      type({
        fileId: 'string',
        'validSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        url: 'string',
        'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
