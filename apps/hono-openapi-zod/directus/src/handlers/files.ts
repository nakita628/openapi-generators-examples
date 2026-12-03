import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  UnauthorizedErrorResponse,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      summary: 'List Files',
      description: 'List the files.',
      tags: ['Files'],
      operationId: 'getFiles',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(FilesSchema).exactOptional(),
                  meta: MetadataSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      summary: 'Create a File',
      description: 'Create a new file',
      tags: ['Files'],
      operationId: 'createFile',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FilesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('json', z.object({ data: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files',
    describeRoute({
      summary: 'Delete Multiple Files',
      description: 'Delete multiple existing files.',
      tags: ['Files'],
      operationId: 'deleteFiles',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files',
    describeRoute({
      summary: 'Update Multiple Files',
      description: 'Update multiple files at the same time.',
      tags: ['Files'],
      operationId: 'updateFiles',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(FilesSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        data: z.object({ data: z.string().exactOptional() }).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id',
    describeRoute({
      summary: 'Retrieve a Files',
      description: 'Retrieve a single file by unique identifier.',
      tags: ['Files'],
      operationId: 'getFile',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FilesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:id',
    describeRoute({
      summary: 'Delete a File',
      description: 'Delete an existing file.',
      tags: ['Files'],
      operationId: 'deleteFile',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:id',
    describeRoute({
      summary: 'Update a File',
      description: "Update an existing file, and/or replace it's file contents.",
      tags: ['Files'],
      operationId: 'updateFile',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: FilesSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        title: z
          .string()
          .meta({
            description:
              'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
            examples: ['User Avatar'],
          })
          .exactOptional(),
        filename_download: z
          .string()
          .meta({ description: 'Preferred filename when file is downloaded.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description for the file.' })
          .exactOptional(),
        folder: z
          .xor([z.string(), FoldersSchema])
          .nullable()
          .meta({ description: 'Virtual folder where this file resides in.', examples: [null] })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Tags for the file. Is automatically populated based on Exif data for images.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
