import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploadsPresign: t.procedure
    .output(
      type({
        fields: type({
          key: 'string',
          policy: 'string',
          'x-amz-algorithm': 'string',
          'x-amz-credential': 'string',
          'x-amz-date': 'string',
          'x-amz-signature': 'string',
          '+': 'reject',
        }),
        headers: type({}),
        'method?': "'post'",
        url: 'string',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
