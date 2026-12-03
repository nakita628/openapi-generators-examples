import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentIdSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTableUpdateId: t.procedure
    .input(
      type({
        table: 'string',
        id: DocumentIdSchema,
        doc: type('unknown').describe(
          'Object containing the new document data to replace the existing one.',
        ),
      }),
    )
    .output(UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
