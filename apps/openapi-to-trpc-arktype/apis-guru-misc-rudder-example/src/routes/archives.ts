import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchivesExport: t.procedure
    .input(
      type({
        'rules?': 'unknown[]',
        'directives?': 'unknown[]',
        'techniques?': 'unknown[]',
        'groups?': 'unknown[]',
        'include?': type(
          "'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'",
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesImport: t.procedure
    .output(
      type({
        action: type("'import'").describe('The id of the action'),
        data: type({ 'archiveImported?': 'boolean' }).describe(
          'Details about archive import process',
        ),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
