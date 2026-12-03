import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema } from '../components'

export const policyHandler = new Hono().post(
  '/policy/acknowledge',
  describeRoute({
    tags: ['Policy'],
    summary: 'Acknowledge Policy Changes',
    description: 'Accept/acknowledge changes to platform policy.',
    operationId: 'acknowledge_policy_changes_acknowledge_policy_changes',
    responses: {
      '204': { description: 'Success' },
      default: {
        description: 'An error occurred.',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
    security: [{ 'Session Token': [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
