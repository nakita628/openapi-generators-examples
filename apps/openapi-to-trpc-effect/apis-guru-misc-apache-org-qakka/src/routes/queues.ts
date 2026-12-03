import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(Schema.toStandardSchemaV1(ApiResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQueues: t.procedure.output(Schema.toStandardSchemaV1(ApiResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQueuesQueueName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String,
          confirm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesQueueNameConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameDataQueueMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String,
          count: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesQueueNameMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String,
          regions: Schema.optionalKey(Schema.String),
          delay: Schema.optionalKey(Schema.String),
          expiration: Schema.optionalKey(Schema.String),
          contentType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesQueueNameMessagesQueueMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
