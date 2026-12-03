import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeLaunchConfigurationTemplatesRouter = t.router({
  postDescribeLaunchConfigurationTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'launchConfigurationTemplateIDs?': type(type(LaunchConfigurationTemplateIDSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          ),
      }),
    )
    .output(DescribeLaunchConfigurationTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
