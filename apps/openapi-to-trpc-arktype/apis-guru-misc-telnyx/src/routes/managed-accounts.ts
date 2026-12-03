import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateManagedAccountRequestSchema,
  ManagedAccountSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const managedAccountsRouter = t.router({
  getManagedAccounts: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[email][contains]?': 'string',
        'filter[email][eq]?': 'string',
        'sort?': "'created_at' | 'email'",
      }),
    )
    .output(type({ 'data?': type(ManagedAccountSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccounts: t.procedure
    .input(CreateManagedAccountRequestSchema)
    .output(type({ 'data?': ManagedAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedAccountsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ManagedAccountSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsDisable: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ManagedAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedAccountsIdActionsEnable: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ManagedAccountSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
