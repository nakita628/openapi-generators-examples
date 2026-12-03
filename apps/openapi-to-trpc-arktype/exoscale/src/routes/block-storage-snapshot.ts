import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const blockStorageSnapshotRouter = t.router({
  getBlockStorageSnapshotId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(BlockStorageSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageSnapshotId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Snapshot name'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlockStorageSnapshotId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorageSnapshot: t.procedure
    .output(type({ 'block-storage-snapshots?': type(BlockStorageSnapshotSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
