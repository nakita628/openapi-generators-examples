import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSnapshotSchema,
  PaginatedSnapshotsSchema,
  SnapshotDtoSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      type({
        'page?': 'number >= 1',
        'limit?': 'number >= 1 & number <= 200',
        'name?': 'string',
        'sort?': "'name' | 'state' | 'lastUsedAt' | 'createdAt'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PaginatedSnapshotsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshots: t.procedure
    .input(CreateSnapshotSchema)
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SnapshotDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSnapshotsIdBuildLogs: t.procedure
    .input(type({ id: 'string', 'follow?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsIdBuildLogsUrl: t.procedure
    .input(type({ id: 'string' }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdActivate: t.procedure
    .input(type({ id: 'string' }))
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdDeactivate: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
