import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const documentsDeleteRouter = t.router({
  postDocumentsDelete: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'permanent?': type('boolean').describe(
          'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
        ),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
