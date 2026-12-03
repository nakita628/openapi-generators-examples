import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotCopyGrantRouter = t.router({
  getActionCreateSnapshotCopyGrant: t.procedure
    .input(
      type({
        SnapshotCopyGrantName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateSnapshotCopyGrant'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotCopyGrant: t.procedure
    .input(type({ Action: "'CreateSnapshotCopyGrant'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
