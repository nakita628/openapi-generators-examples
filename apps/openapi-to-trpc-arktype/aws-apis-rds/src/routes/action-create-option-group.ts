import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOptionGroupRouter = t.router({
  getActionCreateOptionGroup: t.procedure
    .input(
      type({
        OptionGroupName: 'string',
        EngineName: 'string',
        MajorEngineVersion: 'string',
        OptionGroupDescription: 'string',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateOptionGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOptionGroup: t.procedure
    .input(type({ Action: "'CreateOptionGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
