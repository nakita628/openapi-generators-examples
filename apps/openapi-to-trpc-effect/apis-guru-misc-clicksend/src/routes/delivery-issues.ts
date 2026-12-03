import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const deliveryIssuesRouter = t.router({
  getDeliveryIssues: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeliveryIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_comments: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's comments." }),
          ),
          description: Schema.String.annotate({ description: 'The description of the message.' }),
          email_address: Schema.String.annotate({ description: "The user's email address." }),
          message_id: Schema.String.annotate({ description: 'The message id of the message.' }),
          type: Schema.String.annotate({
            description:
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
