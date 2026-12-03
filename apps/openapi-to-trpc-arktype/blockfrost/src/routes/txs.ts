import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TxContentCborSchema,
  TxContentDelegationsSchema,
  TxContentMetadataCborSchema,
  TxContentMetadataSchema,
  TxContentMirsSchema,
  TxContentPoolCertsSchema,
  TxContentPoolRetiresSchema,
  TxContentRedeemersSchema,
  TxContentRequiredSignersSchema,
  TxContentSchema,
  TxContentStakeAddrSchema,
  TxContentUtxoSchema,
  TxContentWithdrawalsSchema,
} from '../components'

const t = initTRPC.create()

export const txsRouter = t.router({
  getTxsHash: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashUtxos: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentUtxoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashStakes: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentStakeAddrSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashDelegations: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashWithdrawals: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMirs: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentMirsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolUpdates: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentPoolCertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolRetires: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentPoolRetiresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadata: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadataCbor: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentMetadataCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRedeemers: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentRedeemersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRequiredSigners: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentRequiredSignersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashCbor: t.procedure
    .input(type({ hash: 'string' }))
    .output(TxContentCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
