import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  UnauthorizedErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(FilesSchema)),
                    meta: Type.Optional(MetadataSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          groupBy: Type.Optional(Type.Array(Type.String())),
          export: Type.Optional(
            Type.Union([
              Type.Literal('csv'),
              Type.Literal('csv_utf8'),
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('yaml'),
            ]),
          ),
          backlink: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          meta: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
            ]),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(FilesSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.String()) }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(FilesSchema)) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(Type.Object({ data: Type.Optional(Type.String()) })),
          keys: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(FilesSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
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
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(FilesSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(
            Type.String({
              description:
                'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
              examples: ['User Avatar'],
            }),
          ),
          filename_download: Type.Optional(
            Type.String({ description: 'Preferred filename when file is downloaded.' }),
          ),
          description: Type.Optional(
            Type.Union([Type.String({ description: 'Description for the file.' }), Type.Null()]),
          ),
          folder: Type.Optional(
            Type.Union([
              Type.Union([Type.String(), FoldersSchema], {
                description: 'Virtual folder where this file resides in.',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Tags for the file. Is automatically populated based on Exif data for images.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
