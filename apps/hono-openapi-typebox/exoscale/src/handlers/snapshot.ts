import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SnapshotSchema, OperationSchema } from '../components'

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

export const snapshotHandler = new Hono()
  .post(
    '/snapshot/:id:export',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Export a Snapshot',
      operationId: 'export-snapshot',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshot/:id',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SnapshotSchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve Snapshot details',
      operationId: 'get-snapshot',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshot/:id',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Snapshot',
      operationId: 'delete-snapshot',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshot',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ snapshots: Type.Optional(Type.Array(SnapshotSchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Snapshots',
      operationId: 'list-snapshots',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshot/:id:promote',
    describeRoute({
      tags: ['snapshot', 'template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Promote a Snapshot to a Template',
      operationId: 'promote-snapshot-to-template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
          description: Type.Optional(
            Type.String({ maxLength: 4096, description: 'Template description' }),
          ),
          'default-user': Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
          ),
          'ssh-key-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable SSH key-based login in the template' }),
          ),
          'password-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable password-based login in the template' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
