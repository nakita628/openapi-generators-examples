import { initTRPC, TRPCError } from '@trpc/server'
import {
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserFinancialDataRefreshRequestSchema,
  UserFinancialDataRefreshResponseSchema,
  UserGetRequestSchema,
  UserGetResponseSchema,
  UserIdentityRemoveRequestSchema,
  UserIdentityRemoveResponseSchema,
  UserItemsAssociateRequestSchema,
  UserItemsAssociateResponseSchema,
  UserItemsGetRequestSchema,
  UserItemsGetResponseSchema,
  UserItemsRemoveRequestSchema,
  UserItemsRemoveResponseSchema,
  UserProductsTerminateRequestSchema,
  UserProductsTerminateResponseSchema,
  UserRemoveRequestSchema,
  UserRemoveResponseSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenCreateResponseSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserThirdPartyTokenRemoveResponseSchema,
  UserTransactionsRefreshRequestSchema,
  UserTransactionsRefreshResponseSchema,
  UserTransferLimitsGetRequestSchema,
  UserTransferLimitsGetResponseSchema,
  UserUpdateRequestSchema,
  UserUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserTransactionsRefresh: t.procedure
    .input(UserTransactionsRefreshRequestSchema)
    .output(UserTransactionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFinancialDataRefresh: t.procedure
    .input(UserFinancialDataRefreshRequestSchema)
    .output(UserFinancialDataRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserCreate: t.procedure
    .input(UserCreateRequestSchema)
    .output(UserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGet: t.procedure
    .input(UserGetRequestSchema)
    .output(UserGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdentityRemove: t.procedure
    .input(UserIdentityRemoveRequestSchema)
    .output(UserIdentityRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUpdate: t.procedure
    .input(UserUpdateRequestSchema)
    .output(UserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRemove: t.procedure
    .input(UserRemoveRequestSchema)
    .output(UserRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProductsTerminate: t.procedure
    .input(UserProductsTerminateRequestSchema)
    .output(UserProductsTerminateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTransferLimitsGet: t.procedure
    .input(UserTransferLimitsGetRequestSchema)
    .output(UserTransferLimitsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsGet: t.procedure
    .input(UserItemsGetRequestSchema)
    .output(UserItemsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsAssociate: t.procedure
    .input(UserItemsAssociateRequestSchema)
    .output(UserItemsAssociateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsRemove: t.procedure
    .input(UserItemsRemoveRequestSchema)
    .output(UserItemsRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserThirdPartyTokenCreate: t.procedure
    .input(UserThirdPartyTokenCreateRequestSchema)
    .output(UserThirdPartyTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserThirdPartyTokenRemove: t.procedure
    .input(UserThirdPartyTokenRemoveRequestSchema)
    .output(UserThirdPartyTokenRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
