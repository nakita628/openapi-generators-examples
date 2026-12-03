import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttlePathMappingsRouter = t.router({
  getShuttlePathMappings: t.procedure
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
    .output(ShuttlePathMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttlePathMappings: t.procedure
    .input(ShuttlePathMappingCreateRequestSchema)
    .output(ShuttlePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(type({ shuttle_path_mapping_id: 'string' }))
    .output(ShuttlePathMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(
      type({
        shuttle_path_mapping_id: 'string',
        'is_path_skipped?': type('boolean').describe(
          'Whether this source path should be skipped during the migration.',
        ),
        'source?': type(ShuttlePathMappingLocationInputSchema).and(
          type('unknown').describe('The source location to migrate from.'),
        ),
        'target?': type(ShuttlePathMappingTargetLocationInputSchema)
          .or(
            type(type({ '+': 'reject' }))
              .or('null')
              .describe('The definition for a null schema type in OpenAPI `3.0`.'),
          )
          .describe(
            'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
          ),
      }),
    )
    .output(ShuttlePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(type({ shuttle_path_mapping_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
