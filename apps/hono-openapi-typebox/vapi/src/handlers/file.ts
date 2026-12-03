import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateFileDTOSchema, FileSchema, UpdateFileDTOSchema } from '../components'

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

export const fileHandler = new Hono()
  .get(
    '/file',
    describeRoute({
      operationId: 'FileController_findAll',
      summary: 'List Files',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(FileSchema))) },
          },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          purpose: Type.Optional(
            Type.Union([
              Type.Literal('assistant'),
              Type.Literal('composer-attachment'),
              Type.Literal('knowledge-base-v2'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file',
    describeRoute({
      operationId: 'FileController_create',
      summary: 'Upload File',
      responses: {
        '201': {
          description: 'File uploaded successfully',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
        },
        '400': { description: 'Invalid file' },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('form', toStandardSchemaV1(CreateFileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_findOne',
      summary: 'Get File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_remove',
      summary: 'Delete File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_update',
      summary: 'Update File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateFileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
