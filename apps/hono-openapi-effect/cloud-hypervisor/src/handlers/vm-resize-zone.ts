import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmResizeZoneSchema } from '../components'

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
  validator('json', Schema.toStandardSchemaV1(VmResizeZoneSchema)),
  (c) => { throw new Error('Not implemented') },
)
