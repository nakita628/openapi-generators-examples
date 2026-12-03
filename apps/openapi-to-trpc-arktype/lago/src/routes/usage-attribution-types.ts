import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const usageAttributionTypesRouter = t.router({
  getUsageAttributionTypes: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'role?': UsageAttributionTypeRoleEnumSchema,
        'search_term?': 'string',
      }),
    )
    .output(UsageAttributionTypesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageAttributionTypes: t.procedure
    .input(UsageAttributionTypeCreateInputSchema)
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageAttributionTypesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(UsageAttributionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsageAttributionTypesCode: t.procedure
    .input(type({ code: 'string', usage_attribution_type: UsageAttributionTypeBaseInputSchema }))
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageAttributionTypesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
