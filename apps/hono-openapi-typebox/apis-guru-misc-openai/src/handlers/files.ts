import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFileRequestSchema,
  DeleteFileResponseSchema,
  ListFilesResponseSchema,
  OpenAIFileSchema,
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
      operationId: 'listFiles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListFilesResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of files that belong to the user's organization.",
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      operationId: 'createFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OpenAIFileSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Upload a file that contains document(s) to be used across various endpoints/features. Currently, the size of all the files uploaded by one organization can be up to 1 GB. Please contact us if you need to increase the storage limit.\n',
      tags: ['OpenAI'],
    }),
    validator('form', toStandardSchemaV1(CreateFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    describeRoute({
      operationId: 'retrieveFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OpenAIFileSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a specific file.',
      tags: ['OpenAI'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    describeRoute({
      operationId: 'deleteFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteFileResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete a file.',
      tags: ['OpenAI'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    describeRoute({
      operationId: 'downloadFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
      },
      summary: 'Returns the contents of the specified file',
      tags: ['OpenAI'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ file_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
