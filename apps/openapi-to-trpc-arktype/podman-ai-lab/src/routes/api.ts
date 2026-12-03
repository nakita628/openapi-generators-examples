import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChatRequestSchema,
  ChatResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure.output(type({ version: 'string', '+': 'reject' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTags: t.procedure.output(ListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPull: t.procedure.input(PullRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiShow: t.procedure
    .input(ShowRequestSchema)
    .output(ShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGenerate: t.procedure
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChat: t.procedure
    .input(ChatRequestSchema)
    .output(ChatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPs: t.procedure.output(ProcessResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
