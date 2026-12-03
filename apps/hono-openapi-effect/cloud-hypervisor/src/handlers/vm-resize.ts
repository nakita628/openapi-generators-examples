import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmResizeSchema } from '../components'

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
  validator('json', Schema.toStandardSchemaV1(VmResizeSchema)),
  (c) => { throw new Error('Not implemented') },
)
