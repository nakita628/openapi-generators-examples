import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, DiskConfigSchema } from '../components'

export const vmAddDiskHandler = new Hono().put(
  '/vm.add-disk',
  describeRoute({
    summary: 'Add a new disk to the VM',
    responses: {
      '200': {
        description: 'The new disk was successfully added to the VM instance.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PciDeviceInfoSchema)) },
        },
      },
      '204': { description: 'The new disk was successfully (cold) added to the VM instance.' },
      '400': {
        description: 'The new disk could not be added because the configuration is not valid.',
      },
      '404': { description: 'The new disk could not be added because the VM is not created.' },
      '409': {
        description:
          'The new disk could not be added because a device with the same identifier already exists, or because the operation conflicts with the current state of the VM.',
      },
      '500': { description: 'The new disk could not be added to the VM instance.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DiskConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
