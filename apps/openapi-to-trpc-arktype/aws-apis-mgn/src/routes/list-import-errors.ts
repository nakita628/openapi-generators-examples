import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListImportErrorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportErrorsRouter = t.router({
  postListImportErrors: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        importID: type('string')
          .and(/^import-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('List import errors request import id.'),
      }),
    )
    .output(ListImportErrorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
