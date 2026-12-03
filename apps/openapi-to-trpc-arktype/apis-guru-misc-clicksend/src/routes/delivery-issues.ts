import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deliveryIssuesRouter = t.router({
  getDeliveryIssues: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeliveryIssues: t.procedure
    .input(
      type({
        'client_comments?': type('string').describe("The user's comments."),
        description: type('string').describe('The description of the message.'),
        email_address: type('string').describe("The user's email address."),
        message_id: type('string').describe('The message id of the message.'),
        type: type('string').describe(
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
