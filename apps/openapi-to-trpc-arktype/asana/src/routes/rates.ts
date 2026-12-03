import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ratesRouter = t.router({
  getRates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'parent?': 'string',
        'resource?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type("'offset' | 'path' | 'uri'").array(),
      }),
    )
    .output(
      type({ 'data?': type(RateOrPlaceholderCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
        'data?': RateRequestSchema,
      }),
    )
    .output(type({ 'data?': RateResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatesRateGid: t.procedure
    .input(
      type({
        rate_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': RateResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRatesRateGid: t.procedure
    .input(
      type({
        rate_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
        'data?': RateUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': RateResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRatesRateGid: t.procedure
    .input(type({ rate_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
