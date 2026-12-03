import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileMigrationEntitySchema } from '../components'

const t = initTRPC.create()

export const fileMigrationsRouter = t.router({
  getFileMigrationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(FileMigrationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
