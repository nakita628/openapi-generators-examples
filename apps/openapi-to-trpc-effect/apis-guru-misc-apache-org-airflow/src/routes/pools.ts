import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PoolCollectionSchema, PoolSchema } from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPools: t.procedure
    .input(Schema.toStandardSchemaV1(PoolSchema))
    .output(Schema.toStandardSchemaV1(PoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(PoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoolsPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          update_mask: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the pool.\n\n*New in version 2.3.0*\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of pool.' })),
          occupied_slots: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of slots used by running/queued tasks at the moment.',
              readOnly: true,
            }),
          ),
          open_slots: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of free slots at the moment.',
              readOnly: true,
            }),
          ),
          queued_slots: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of slots used by queued tasks at the moment.',
              readOnly: true,
            }),
          ),
          slots: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
            }),
          ),
          used_slots: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of slots used by running tasks at the moment.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
