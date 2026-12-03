import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RebootandFactoryResetRequestSchema } from '../components'

export const rebootHandler = new Hono().post(
  '/reboot',
  describeRoute({
    deprecated: false,
    description:
      'This can simply reboot the device (`params: "now"`) or factory reset the device (`params: "fdr"`).',
    operationId: 'RebootandFactoryReset',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(z.object({})) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Reboot and Factory Reset',
    tags: ['Device Settings'],
  }),
  validator('json', RebootandFactoryResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
