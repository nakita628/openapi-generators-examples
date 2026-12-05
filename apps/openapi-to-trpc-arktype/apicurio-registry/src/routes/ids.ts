import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArtifactReferenceSchema, ReferenceTypeSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIdsGlobalIdsGlobalId: t.procedure
    .input(
      type({
        globalId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dereference?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentHashesContentHashReferences: t.procedure
    .input(type({ contentHash: 'string' }))
    .output(type(ArtifactReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentIdsContentIdReferences: t.procedure
    .input(
      type({
        contentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(ArtifactReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsGlobalIdsGlobalIdReferences: t.procedure
    .input(
      type({
        globalId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'refType?': ReferenceTypeSchema,
      }),
    )
    .output(type(ArtifactReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentIdsContentId: t.procedure
    .input(
      type({
        contentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentHashesContentHash: t.procedure.input(type({ contentHash: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
