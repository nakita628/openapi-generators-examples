import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
    .input(type(AddMediaIntentHandlingInvocationSchema).array())
    .output(type(AddMediaIntentHandlingInvocationResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentPlayMedia: t.procedure
    .input(type(PlayMediaIntentHandlingInvocationSchema).array())
    .output(type(PlayMediaIntentHandlingInvocationResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentUpdateMediaAffinity: t.procedure
    .input(type(UpdateMediaAffinityIntentHandlingInvocationSchema).array())
    .output(type(UpdateMediaAffinityIntentHandlingInvocationResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
