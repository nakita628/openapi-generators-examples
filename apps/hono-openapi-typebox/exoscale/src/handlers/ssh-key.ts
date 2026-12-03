import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SshKeySchema, OperationSchema } from '../components'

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

export const sshKeyHandler = new Hono()
  .get(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SshKeySchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve SSH key details',
      operationId: 'get-ssh-key',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a SSH key',
      operationId: 'delete-ssh-key',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-key',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ 'ssh-keys': Type.Optional(Type.Array(SshKeySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List SSH keys',
      operationId: 'list-ssh-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-key',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Import SSH key',
      operationId: 'register-ssh-key',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$',
            description: 'SSH key name',
          }),
          'public-key': Type.String({ description: 'Public key value' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
