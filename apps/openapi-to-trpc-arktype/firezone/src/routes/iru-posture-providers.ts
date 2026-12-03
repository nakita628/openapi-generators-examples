import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const iruPostureProvidersRouter = t.router({
  getIruPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(IruPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIruPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        iru_posture_provider: type({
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
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIruPostureProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIruPostureProvidersId: t.procedure
    .input(
      type({
        id: 'string',
        iru_posture_provider: type({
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
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruPostureProviders: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(IruPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
