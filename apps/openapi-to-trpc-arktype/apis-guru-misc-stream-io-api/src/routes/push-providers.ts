import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListPushProvidersResponseSchema,
  ResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pushProvidersRouter = t.router({
  getPushProviders: t.procedure.output(ListPushProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPushProviders: t.procedure
    .input(UpsertPushProviderRequestSchema)
    .output(UpsertPushProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePushProvidersTypeName: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
