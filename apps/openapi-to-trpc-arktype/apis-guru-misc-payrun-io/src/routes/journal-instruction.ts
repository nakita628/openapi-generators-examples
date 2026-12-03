import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JournalInstructionSchema } from '../components'

const t = initTRPC.create()

export const JournalInstructionRouter = t.router({
  getJournalInstructionJournalInstructionId: t.procedure
    .input(type({ JournalInstructionId: 'string' }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJournalInstructionJournalInstructionId: t.procedure
    .input(type({ JournalInstructionId: 'string' }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJournalInstructionJournalInstructionId: t.procedure
    .input(type({ JournalInstructionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
