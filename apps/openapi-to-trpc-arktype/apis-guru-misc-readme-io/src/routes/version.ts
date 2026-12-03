import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVersion: t.procedure.input(VersionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVersionVersionId: t.procedure.input(type({ versionId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVersionVersionId: t.procedure
    .input(
      type({
        versionId: 'string',
        'codename?': type('string').describe('Dubbed name of version'),
        from: type('string').describe('Semantic Version to use as the base fork'),
        'is_beta?': 'boolean',
        'is_deprecated?': type('boolean').describe(
          'Should this be deprecated? Only allowed in PUT operations',
        ),
        'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
        'is_stable?': type('boolean').describe('Should this be the **main** version'),
        version: type('string').describe('Semantic Version'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionVersionId: t.procedure.input(type({ versionId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
