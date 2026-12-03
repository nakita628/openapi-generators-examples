import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddMediaIntentHandlingInvocationResponseSchema,
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from '../components'

const t = initTRPC.create()

export const intentRouter = t.router({
  postIntentAddMedia: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(AddMediaIntentHandlingInvocationSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddMediaIntentHandlingInvocationResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentPlayMedia: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(PlayMediaIntentHandlingInvocationSchema)))
    .output(
      Schema.toStandardSchemaV1(Schema.Array(PlayMediaIntentHandlingInvocationResponseSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentUpdateMediaAffinity: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
