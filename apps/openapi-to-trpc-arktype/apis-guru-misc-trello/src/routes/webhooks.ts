import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooks: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhook: t.procedure
    .input(type({ idWebhook: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      type({
        idWebhook: 'string',
        key: 'string',
        token: 'string',
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(type({ idWebhook: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookActive: t.procedure
    .input(
      type({
        idWebhook: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookCallbackURL: t.procedure
    .input(
      type({
        idWebhook: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A valid URL that is reachable with a HEAD request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookDescription: t.procedure
    .input(
      type({
        idWebhook: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookIdModel: t.procedure
    .input(
      type({
        idWebhook: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('id of the model to be monitored'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookField: t.procedure
    .input(type({ idWebhook: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
