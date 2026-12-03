import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressInfoResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ntp1Router = t.router({
  getNtp1AddressinfoAddress: t.procedure
    .input(type({ address: 'string' }))
    .output(GetAddressInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Broadcast: t.procedure
    .input(BroadcastTxRequestSchema)
    .output(BroadcastTxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Burntoken: t.procedure
    .input(BurnTokenRequestSchema)
    .output(BurnTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Issue: t.procedure
    .input(IssueTokenRequestSchema)
    .output(IssueTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Sendtoken: t.procedure
    .input(SendTokenRequestSchema)
    .output(SendTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1StakeholdersTokenid: t.procedure
    .input(type({ tokenid: 'string' }))
    .output(GetTokenHoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenidTokensymbol: t.procedure
    .input(type({ tokensymbol: 'string' }))
    .output(GetTokenIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenmetadataTokenid: t.procedure
    .input(type({ tokenid: 'string', 'verbosity?': 'number' }))
    .output(GetTokenMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenmetadataTokenidUtxo: t.procedure
    .input(type({ tokenid: 'string', utxo: 'string', 'verbosity?': 'number' }))
    .output(GetTokenMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TransactioninfoTxid: t.procedure
    .input(type({ txid: 'string' }))
    .output(GetTransactionInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
