import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VmResizeSchema } from '../components'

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

export const vmResizeHandler = new Hono().put(
  '/vm.resize',
  describeRoute({
    summary: 'Resize the VM',
    responses: {
      '204': { description: 'The VM instance was successfully resized.' },
      '404': { description: 'The VM instance could not be resized because it is not created.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
      '429': {
        description: 'The VM instance could not be resized because a cpu removal is still pending.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(VmResizeSchema)),
  (c) => { throw new Error('Not implemented') },
)
