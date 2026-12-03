import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  postQuota: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Description?': 'string',
        'Limits?': type(QuotaLimitSchema).array(),
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotaSpecName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        specName: 'string',
      }),
    )
    .output(QuotaSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotaSpecName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        specName: 'string',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Description?': 'string',
        'Limits?': type(QuotaLimitSchema).array(),
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotaSpecName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        specName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
