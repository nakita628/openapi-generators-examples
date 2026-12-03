import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, VmAddUserDeviceSchema } from '../components'

export const vmAddUserDeviceHandler = new Hono().put(
  '/vm.add-user-device',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PciDeviceInfoSchema)) },
        },
        description: 'The new device was successfully added to the VM instance.',
      },
      '204': { description: 'The new device was successfully (cold) added to the VM instance.' },
      '400': {
        description: 'The new device could not be added because the configuration is not valid.',
      },
      '404': { description: 'The new device could not be added to the VM instance.' },
      '409': {
        description:
          'The new device could not be added because a device with the same identifier already exists, or because the operation conflicts with the current state of the VM.',
      },
    },
    summary: 'Add a new userspace device to the VM',
  }),
  validator('json', Schema.toStandardSchemaV1(VmAddUserDeviceSchema)),
  (c) => { throw new Error('Not implemented') },
)
