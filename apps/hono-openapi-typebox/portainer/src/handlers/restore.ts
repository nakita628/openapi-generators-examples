import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BackupRestorePayloadSchema } from '../components'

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

export const restoreHandler = new Hono().post(
  '/restore',
  describeRoute({
    description:
      'Triggers a system restore using provided backup file\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)',
    operationId: 'Restore',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'Invalid request' },
      '403': { description: 'Access denied - invalid or missing setup token' },
      '500': { description: 'Server error' },
    },
    summary: 'Triggers a system restore using provided backup file',
    tags: ['backup'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-setup-token': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(BackupRestorePayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
