import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageAttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionPublishRouter = t.router({
  getActionPublish: t.procedure
    .input(
      type({
        'TopicArn?': 'string',
        'TargetArn?': 'string',
        'PhoneNumber?': 'string',
        Message: 'string',
        'Subject?': 'string',
        'MessageStructure?': 'string',
        'MessageAttributes?': type({ '[string]': MessageAttributeValueSchema }),
        'MessageDeduplicationId?': 'string',
        'MessageGroupId?': 'string',
        Action: "'Publish'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublish: t.procedure
    .input(type({ Action: "'Publish'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
