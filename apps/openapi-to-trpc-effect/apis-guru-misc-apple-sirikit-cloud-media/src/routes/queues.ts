import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  postQueuesPlayMedia: t.procedure
    .input(Schema.toStandardSchemaV1(PlayMediaRequestSchema))
    .output(Schema.toStandardSchemaV1(QueueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesUpdateActivity: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateActivityRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
