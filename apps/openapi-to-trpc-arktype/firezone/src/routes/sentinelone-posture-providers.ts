import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sentinelonePostureProvidersRouter = t.router({
  getSentinelonePostureProviders: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SentinelOnePostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentinelonePostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SentinelOnePostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSentinelonePostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        sentinelone_posture_provider: type({
          'is_disabled?': type('boolean').describe(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe("Name shown to admins, unique across the account's posture providers"),
          '+': 'reject',
        }),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentinelonePostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSentinelonePostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        sentinelone_posture_provider: type({
          'is_disabled?': type('boolean').describe(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe("Name shown to admins, unique across the account's posture providers"),
          '+': 'reject',
        }),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
