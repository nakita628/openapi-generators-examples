import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmRemoveDeviceSchema } from '../components'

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
  validator('json', Schema.toStandardSchemaV1(VmRemoveDeviceSchema)),
  (c) => { throw new Error('Not implemented') },
)
