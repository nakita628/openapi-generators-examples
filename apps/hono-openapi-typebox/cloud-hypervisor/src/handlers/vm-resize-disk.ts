import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VmResizeDiskSchema } from '../components'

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

export const vmResizeDiskHandler = new Hono().put(
  '/vm.resize-disk',
  describeRoute({
    summary: 'Resize a disk',
    description: 'Requires a booted VM.',
    responses: {
      '204': { description: 'The disk was successfully resized.' },
      '404': {
        description:
          'The disk could not be resized because the VM is not created, or no disk with the given identifier exists.',
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
      '500': { description: 'The disk could not be resized.' },
    },
  }),
  validator('json', toStandardSchemaV1(VmResizeDiskSchema)),
  (c) => { throw new Error('Not implemented') },
)
