import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PciDeviceInfoSchema, VdpaConfigSchema } from '../components'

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

export const vmAddVdpaHandler = new Hono().put(
  '/vm.add-vdpa',
  describeRoute({
    summary: 'Add a new vDPA device to the VM',
    responses: {
      '200': {
        description: 'The new vDPA device was successfully added to the VM instance.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PciDeviceInfoSchema)) },
        },
      },
      '204': {
        description: 'The new vDPA device was successfully (cold) added to the VM instance.',
      },
      '400': {
        description:
          'The new vDPA device could not be added because the configuration is not valid.',
      },
      '404': {
        description: 'The new vDPA device could not be added because the VM is not created.',
      },
      '409': {
        description:
          'The new vDPA device could not be added because a device with the same identifier already exists, or because the operation conflicts with the current state of the VM.',
      },
      '500': { description: 'The new vDPA device could not be added to the VM instance.' },
    },
  }),
  validator('json', toStandardSchemaV1(VdpaConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
