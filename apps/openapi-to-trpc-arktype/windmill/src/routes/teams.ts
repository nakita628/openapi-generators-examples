import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const teamsRouter = t.router({
  postTeamsActivities: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The ID of the Teams conversation/activity'),
        'success?': type('boolean').describe('Used for styling the card conditionally'),
        text: type('string').describe('The message text to be sent in the Teams card'),
        'card_block?': type({}).describe('The card block to be sent in the Teams card'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
