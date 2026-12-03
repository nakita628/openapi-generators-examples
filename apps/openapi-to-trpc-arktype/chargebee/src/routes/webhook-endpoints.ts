import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookEndpointSchema } from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  postWebhookEndpointsWebhookEndpointIdDelete: t.procedure
    .input(type({ 'webhook-endpoint-id': 'string' }))
    .output(
      type({
        webhook_endpoint: WebhookEndpointSchema.describe(
          'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpointsWebhookEndpointId: t.procedure
    .input(type({ 'webhook-endpoint-id': 'string' }))
    .output(
      type({
        webhook_endpoint: WebhookEndpointSchema.describe(
          'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpointsWebhookEndpointId: t.procedure
    .input(type({ 'webhook-endpoint-id': 'string' }))
    .output(
      type({
        webhook_endpoint: WebhookEndpointSchema.describe(
          'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpoints: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            webhook_endpoint: WebhookEndpointSchema.describe(
              'Resource object representing webhook_endpoint',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpoints: t.procedure
    .output(
      type({
        webhook_endpoint: WebhookEndpointSchema.describe(
          'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
