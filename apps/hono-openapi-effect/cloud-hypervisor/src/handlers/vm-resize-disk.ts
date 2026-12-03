import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmResizeDiskSchema } from '../components'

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
  validator('json', Schema.toStandardSchemaV1(VmResizeDiskSchema)),
  (c) => { throw new Error('Not implemented') },
)
