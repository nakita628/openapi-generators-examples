import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookEventWithCursorSchema, WebhookWithCursorSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
        'ownerId?': 'string[]',
      }),
    )
    .output(type(WebhookWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      type({
        ownerId: type('string').describe(
          'The ID of the owner (team or personal user) whose resources should be returned',
        ),
        url: 'string',
        name: 'string',
        enabled: 'boolean',
        eventFilter: type(
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        )
          .array()
          .describe(
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          ),
      }),
    )
    .output(
      type({
        id: Paths1webhooks1WebhookIdParameters0Schema,
        url: 'string',
        name: 'string',
        secret: 'string',
        enabled: 'boolean',
        eventFilter:
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) }))
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: type('string').and(/^whk-[0-9a-z]{20}$/),
        'name?': 'string',
        'url?': 'string',
        'enabled?': 'boolean',
        'eventFilter?':
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEvents: t.procedure
    .input(
      type({
        'sentBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sentAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
        'cursor?': 'string',
      }),
    )
    .output(type(WebhookEventWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
