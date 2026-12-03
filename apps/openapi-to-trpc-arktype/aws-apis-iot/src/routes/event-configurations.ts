import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationSchema,
  DescribeEventConfigurationsResponseSchema,
  UpdateEventConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsRouter = t.router({
  getEventConfigurations: t.procedure
    .output(DescribeEventConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurations: t.procedure
    .input(
      type({
        'eventConfigurations?': type({ '[string]': ConfigurationSchema }).describe(
          'The new event configuration values.',
        ),
      }),
    )
    .output(UpdateEventConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
