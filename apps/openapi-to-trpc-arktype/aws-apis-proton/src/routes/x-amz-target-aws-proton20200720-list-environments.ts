import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironments: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'environmentTemplates?': type(EnvironmentTemplateFilterListSchema).and(
          type('unknown').describe('An array of the versions of the environment template.'),
        ),
      }),
    )
    .output(ListEnvironmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
