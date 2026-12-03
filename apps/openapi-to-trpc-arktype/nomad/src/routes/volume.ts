import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CSIVolumeSchema } from '../components'

const t = initTRPC.create()

export const volumeRouter = t.router({
  getVolumeCsiVolumeId: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        volumeId: 'string',
      }),
    )
    .output(CSIVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeId: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        volumeId: 'string',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
        'Volumes?': type(CSIVolumeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeId: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        volumeId: 'string',
        'force?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumeCsiVolumeIdAction: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        volumeId: 'string',
        action: 'string',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
        'Volumes?': type(CSIVolumeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumeCsiVolumeIdAction: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        volumeId: 'string',
        'node?': 'string',
        action: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
