import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttributeValueSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTopicRouter = t.router({
  getActionCreateTopic: t.procedure
    .input(
      type({
        Name: 'string',
        'Attributes?': type({ '[string]': AttributeValueSchema }),
        'Tags?': type(TagSchema).array(),
        'DataProtectionPolicy?': 'string',
        Action: "'CreateTopic'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTopic: t.procedure
    .input(type({ Action: "'CreateTopic'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
