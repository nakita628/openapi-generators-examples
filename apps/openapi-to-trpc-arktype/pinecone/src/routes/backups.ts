import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexFromBackupResponseSchema,
  DeletionProtectionSchema,
  IndexTagsSchema,
} from '../components'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'paginationToken?': 'string',
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(type({ backup_id: 'string' }))
    .output(BackupModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure.input(type({ backup_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupsBackupIdCreateIndex: t.procedure
    .input(
      type({
        backup_id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
          .describe(
            "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
          ),
        'tags?': IndexTagsSchema,
        'deletion_protection?': DeletionProtectionSchema,
      }),
    )
    .output(CreateIndexFromBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
