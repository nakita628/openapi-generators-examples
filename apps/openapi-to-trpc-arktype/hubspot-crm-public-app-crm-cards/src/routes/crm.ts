import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CardActionsSchema,
  CardDisplayBodySchema,
  CardFetchBodyPatchSchema,
  CardFetchBodySchema,
  CardMigrateViewsResponseSchema,
  IntegratorCardPayloadResponseSchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsCardsDev202609SampleResponse: t.procedure
    .output(IntegratorCardPayloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppId: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(PublicCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        actions: CardActionsSchema,
        display: CardDisplayBodySchema,
        fetch: CardFetchBodySchema,
        title: type('string').describe(
          'The top-level title for this card. Displayed to users in the CRM UI.',
        ),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppIdViewsMigrate: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        allowDuplicateAppCardIds: type('boolean').describe(
          'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
        ),
        appCardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
          ),
        'helpdeskAppCardId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
          ),
        legacyCrmCardId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
          ),
        'tabAppCardId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CardMigrateViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        cardId: 'string',
      }),
    )
    .output(PublicCardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        cardId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        cardId: 'string',
        'actions?': CardActionsSchema,
        'display?': CardDisplayBodySchema,
        'fetch?': CardFetchBodyPatchSchema,
        'title?': type('string').describe(
          'The top-level title for this card. Displayed to users in the CRM UI.',
        ),
      }),
    )
    .output(PublicCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
