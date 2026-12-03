import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalFolderPaths: t.procedure
    .output(
      type({ '[string]': 'string[][]' }).describe(
        'Map of folder type name to list of path entries',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInternalLogsRaw: t.procedure
    .output(
      type({
        'entries?': type(
          type({
            'm?': type('string').describe('Message'),
            't?': type('number').describe('Timestamp'),
          }),
        ).array(),
        'size?': type({ 'cols?': 'number.integer', 'rows?': 'number.integer' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInternalLogsSubscribe: t.procedure
    .input(
      type({
        clientId: type('string').describe('WebSocket client ID'),
        enabled: type('boolean').describe('Enable or disable log streaming for this client'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
