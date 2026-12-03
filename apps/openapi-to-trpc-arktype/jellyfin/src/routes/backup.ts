import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const BackupRouter = t.router({
  getBackup: t.procedure.output(type(BackupManifestDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupCreate: t.procedure
    .input(BackupOptionsDtoSchema.describe('Defines the optional contents of the backup archive.'))
    .output(BackupManifestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupManifest: t.procedure
    .input(type({ path: 'string' }))
    .output(BackupManifestDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupRestore: t.procedure
    .input(
      BackupRestoreRequestDtoSchema.describe('Defines properties used to start a restore process.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
