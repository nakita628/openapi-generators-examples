import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../components'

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

export const tenantHandler = new Hono()
  .delete(
    '/tenant',
    describeRoute({
      operationId: 'delete_tenant_resource',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['tenant'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenant/activate',
    describeRoute({
      operationId: 'patch_activate_tenant_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TenantModelGetSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '405': { description: 'Invalid input' },
      },
      tags: ['tenant'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TenantModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
