import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, DeviceConfigSchema } from '../components'

export const vmAddDeviceHandler = new Hono().put(
  '/vm.add-device',
  describeRoute({
    summary: 'Add a new device to the VM',
    responses: {
      '200': {
        description: 'The new device was successfully added to the VM instance.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PciDeviceInfoSchema)) },
        },
      },
      '204': { description: 'The new device was successfully (cold) added to the VM instance.' },
      '400': {
        description: 'The new device could not be added because the configuration is not valid.',
      },
      '404': { description: 'The new device could not be added to the VM instance.' },
      '409': {
        description:
          'The new device could not be added because a device with the same identifier or path already exists, or because the operation conflicts with the current state of the VM.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DeviceConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
