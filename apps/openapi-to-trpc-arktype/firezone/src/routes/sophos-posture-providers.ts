import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SophosPostureProviderListResponseSchema,
  SophosPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sophosPostureProvidersRouter = t.router({
  getSophosPostureProviders: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SophosPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSophosPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SophosPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSophosPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        sophos_posture_provider: type({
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
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSophosPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSophosPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        sophos_posture_provider: type({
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
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
