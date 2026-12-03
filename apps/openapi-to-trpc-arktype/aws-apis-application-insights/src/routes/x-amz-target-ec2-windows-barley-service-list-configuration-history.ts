import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationEventStatusSchema,
  EndTimeSchema,
  ListConfigurationHistoryResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ResourceGroupName?': type(ResourceGroupNameSchema).and(
          type('unknown').describe('Resource group to which the application belongs. '),
        ),
        'StartTime?': type(StartTimeSchema).and(
          type('unknown').describe('The start time of the event. '),
        ),
        'EndTime?': type(EndTimeSchema).and(type('unknown').describe('The end time of the event.')),
        'EventStatus?': type(ConfigurationEventStatusSchema).and(
          type('unknown').describe(
            'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
          ),
        ),
      }),
    )
    .output(ListConfigurationHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
