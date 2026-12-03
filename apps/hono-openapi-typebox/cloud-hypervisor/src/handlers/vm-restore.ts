import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RestoreConfigSchema } from '../components'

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

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  describeRoute({
    summary: 'Restore a VM from a snapshot.',
    responses: {
      '204': { description: 'The VM instance was successfully restored.' },
      '400': {
        description: 'The VM could not be restored because the restore configuration is not valid.',
      },
      '404': {
        description: 'The VM instance could not be restored because it is already created.',
      },
      '409': {
        description:
          'The VM could not be restored because a device with the same identifier or path already exists, or because the operation conflicts with the current state of the VM.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(RestoreConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
