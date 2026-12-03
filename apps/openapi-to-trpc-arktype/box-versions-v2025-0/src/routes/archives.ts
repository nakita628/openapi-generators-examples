import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArchiveSchema, ArchivesSchema } from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(ArchivesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchives: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
        'storage_policy_id?': type('string').describe(
          'The ID of the storage policy that the archive is assigned to.',
        ),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArchivesArchiveId: t.procedure
    .input(
      type({
        archive_id: 'string',
        'name?': type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesArchiveId: t.procedure.input(type({ archive_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
