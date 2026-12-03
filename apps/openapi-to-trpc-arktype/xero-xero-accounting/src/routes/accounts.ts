import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountSchema, AccountsSchema, AttachmentsSchema } from '../components'

const t = initTRPC.create()

export const AccountsRouter = t.router({
  getAccounts: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccounts: t.procedure
    .input(AccountSchema)
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountID: t.procedure
    .input(type({ AccountID: 'string.uuid' }))
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountID: t.procedure
    .input(type({ AccountID: 'string.uuid', 'Accounts?': type(AccountSchema).array() }))
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountID: t.procedure
    .input(type({ AccountID: 'string.uuid' }))
    .output(AccountsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachments: t.procedure
    .input(type({ AccountID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsAttachmentID: t.procedure
    .input(type({ AccountID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIDAttachmentsFileName: t.procedure
    .input(type({ AccountID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIDAttachmentsFileName: t.procedure
    .input(type({ AccountID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIDAttachmentsFileName: t.procedure
    .input(type({ AccountID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
