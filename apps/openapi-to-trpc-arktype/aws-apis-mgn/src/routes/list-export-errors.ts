import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListExportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportErrorsRouter = t.router({
  postListExportErrors: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        exportID: type('string')
          .and(/^export-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('List export errors request export id.'),
      }),
    )
    .output(ListExportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
