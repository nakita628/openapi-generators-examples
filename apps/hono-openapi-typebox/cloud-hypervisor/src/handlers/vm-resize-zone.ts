import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VmResizeZoneSchema } from '../components'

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

export const vmResizeZoneHandler = new Hono().put(
  '/vm.resize-zone',
  describeRoute({
    summary: 'Resize a memory zone',
    responses: {
      '204': { description: 'The memory zone was successfully resized.' },
      '404': { description: 'The memory zone could not be resized because the VM is not created.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
      '500': { description: 'The memory zone could not be resized.' },
    },
  }),
  validator('json', toStandardSchemaV1(VmResizeZoneSchema)),
  (c) => { throw new Error('Not implemented') },
)
