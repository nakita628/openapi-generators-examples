import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataRetentionAtomModelSchema, DataRetentionModelSchema } from '../components'

const t = initTRPC.create()

export const dataRetentionSettingsRouter = t.router({
  getDataRetentionSettings: t.procedure.output(type(DataRetentionModelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataRetentionSettingsLevelId: t.procedure
    .input(type({ level: 'string', id: 'string' }))
    .output(DataRetentionModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataRetentionSettingsLevelId: t.procedure
    .input(type({ level: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataRetentionSettingsLevelId: t.procedure
    .input(
      type({
        level: 'string',
        id: 'string',
        'settings?': type(DataRetentionAtomModelSchema).array(),
      }),
    )
    .output(DataRetentionModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
