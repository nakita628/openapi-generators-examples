import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleTargetSubjectInputSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSubjectMappingsRouter = t.router({
  getShuttleSubjectMappings: t.procedure
    .input(
      type({
        job_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(ShuttleSubjectMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSubjectMappings: t.procedure
    .input(ShuttleSubjectMappingCreateRequestSchema)
    .output(ShuttleSubjectMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(type({ shuttle_subject_mapping_id: 'string' }))
    .output(ShuttleSubjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(
      type({
        shuttle_subject_mapping_id: 'string',
        'is_subject_skipped?': type('boolean').describe(
          'Whether this subject should be skipped during the migration.',
        ),
        'target?': type(ShuttleTargetSubjectInputSchema)
          .or(
            type(type({ '+': 'reject' }))
              .or('null')
              .describe('The definition for a null schema type in OpenAPI `3.0`.'),
          )
          .describe(
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
          ),
      }),
    )
    .output(ShuttleSubjectMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(type({ shuttle_subject_mapping_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
