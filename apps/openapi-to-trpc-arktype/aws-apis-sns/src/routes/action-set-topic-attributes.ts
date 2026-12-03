import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetTopicAttributesRouter = t.router({
  getActionSetTopicAttributes: t.procedure
    .input(
      type({
        TopicArn: 'string',
        AttributeName: 'string',
        'AttributeValue?': 'string',
        Action: "'SetTopicAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTopicAttributes: t.procedure
    .input(type({ Action: "'SetTopicAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
