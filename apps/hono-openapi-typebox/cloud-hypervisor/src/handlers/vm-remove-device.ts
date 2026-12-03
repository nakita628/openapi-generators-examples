import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VmRemoveDeviceSchema } from '../components'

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

export const vmRemoveDeviceHandler = new Hono().put(
  '/vm.remove-device',
  describeRoute({
    summary: 'Remove a device from the VM',
    responses: {
      '204': { description: 'The device was successfully removed from the VM instance.' },
      '404': {
        description:
          'The device could not be removed because the VM is not created, or no device with the given identifier exists.',
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  validator('json', toStandardSchemaV1(VmRemoveDeviceSchema)),
  (c) => { throw new Error('Not implemented') },
)
