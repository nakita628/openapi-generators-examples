import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VmInfoSchema } from '../components'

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

export const vmInfoHandler = new Hono().get(
  '/vm.info',
  describeRoute({
    summary:
      'Returns general information about the cloud-hypervisor Virtual Machine (VM) instance.',
    responses: {
      '200': {
        description: 'The VM information',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(VmInfoSchema)) } },
      },
      '404': { description: 'The VM information is not available because the VM is not created.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
