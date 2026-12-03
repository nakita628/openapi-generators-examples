import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const santaPostureProvidersRouter = t.router({
  getSantaPostureProviders: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SantaPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SantaPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSantaPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        santa_posture_provider: type({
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
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSantaPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSantaPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        santa_posture_provider: type({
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
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
