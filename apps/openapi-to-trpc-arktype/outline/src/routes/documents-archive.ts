import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsArchiveRouter = t.router({
  postDocumentsArchive: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
