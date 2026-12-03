import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const indexPhpHandler = new Hono().get(
  '/index.php/settings/admin/log/download',
  describeRoute({
    operationId: 'log_settings-download',
    summary: 'download logfile',
    description: 'This endpoint requires admin access',
    tags: ['log_settings'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Logfile returned',
        headers: {
          'Content-Disposition': {
            schema: { type: 'string', enum: ['attachment; filename="nextcloud.log"'] },
          },
        },
        content: {
          'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
          },
        },
      },
      '403': {
        description: 'Logged in account must be an admin',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
