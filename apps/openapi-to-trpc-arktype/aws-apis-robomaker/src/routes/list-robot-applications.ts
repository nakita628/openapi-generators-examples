import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListRobotApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const listRobotApplicationsRouter = t.router({
  postListRobotApplications: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'versionQualifier?': type('string')
          .and(/ALL/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The version qualifier of the robot application.'),
        'filters?': type(type(FilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          ),
      }),
    )
    .output(ListRobotApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
