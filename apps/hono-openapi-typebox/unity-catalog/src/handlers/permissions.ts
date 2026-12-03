import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SecurableTypeSchema, UpdatePermissionsSchema, PermissionsListSchema } from '../components'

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

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    describeRoute({
      tags: ['Grants'],
      operationId: 'get',
      summary: 'Get permissions',
      description: 'Gets the permissions for a securable.\n',
      responses: {
        '200': {
          description: 'The permissions list for securable was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionsListSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ securable_type: SecurableTypeSchema, full_name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ principal: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    describeRoute({
      tags: ['Grants'],
      operationId: 'update',
      summary: 'Update a permission',
      description: 'Updates the permissions for a securable.\n',
      responses: {
        '200': {
          description: 'The permissions list for securable was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionsListSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ securable_type: SecurableTypeSchema, full_name: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
