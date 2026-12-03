import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEventSubscriptionRouter = t.router({
  getActionCreateEventSubscription: t.procedure
    .input(
      type({
        SubscriptionName: 'string',
        SnsTopicArn: 'string',
        'SourceType?': 'string',
        'EventCategories?': type(type(StringSchema).and('unknown')).array(),
        'SourceIds?': type(type(StringSchema).and('unknown')).array(),
        'Enabled?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateEventSubscription'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEventSubscription: t.procedure
    .input(type({ Action: "'CreateEventSubscription'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
