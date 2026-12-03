import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defenderPostureProvidersRouter = t.router({
  getDefenderPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(DefenderPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDefenderPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        defender_posture_provider: type({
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
    .output(DefenderPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(DefenderPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDefenderPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        defender_posture_provider: type({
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
    .output(DefenderPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderPostureProviders: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(DefenderPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
