import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

const t = initTRPC.create()

export const namespaceRouter = t.router({
  postNamespace: t.procedure
    .input(type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamespaceNamespaceName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        namespaceName: 'string',
      }),
    )
    .output(NamespaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNamespaceNamespaceName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        namespaceName: 'string',
        'Capabilities?': NamespaceCapabilitiesSchema,
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Description?': 'string',
        'Meta?': type({ '[string]': 'string' }),
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Name?': 'string',
        'Quota?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNamespaceNamespaceName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        namespaceName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
