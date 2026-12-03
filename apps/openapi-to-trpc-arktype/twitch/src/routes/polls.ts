import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  GetPollsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pollsRouter = t.router({
  getPolls: t.procedure
    .input(
      type({ broadcaster_id: 'string', 'id?': 'string[]', 'first?': 'string', 'after?': 'string' }),
    )
    .output(GetPollsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolls: t.procedure
    .input(CreatePollBodySchema)
    .output(CreatePollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolls: t.procedure
    .input(EndPollBodySchema)
    .output(EndPollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
