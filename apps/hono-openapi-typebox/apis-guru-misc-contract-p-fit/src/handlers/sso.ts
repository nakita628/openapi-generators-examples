import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SsoConfigModelSchema, SsoConfigModelGetSchema, SsoModelSchema } from '../components'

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

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    describeRoute({
      operationId: 'get_sso_config_resources',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SsoConfigModelGetSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['sso'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    describeRoute({
      operationId: 'post_sso_config_resources',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['sso'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SsoConfigModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    describeRoute({
      description:
        'Return the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'delete_sso_config_resources',
      responses: {
        '204': { description: 'No content' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get integration attributes',
      tags: ['sso'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sso_config_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/login',
    describeRoute({
      operationId: 'post_oauth_login_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['sso'],
    }),
    validator('json', toStandardSchemaV1(SsoModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
