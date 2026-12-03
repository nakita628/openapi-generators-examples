import { initTRPC } from '@trpc/server'
import { ledgersRouter } from './ledgers'
import { journalS3ExportsRouter } from './journal-s3-exports'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  ledgers: ledgersRouter,
  journalS3Exports: journalS3ExportsRouter,
  tags: tagsRouter,
})
