import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityTypeInfosSchema,
  DomainNameSchema,
  NameSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListActivityTypesRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListActivityTypes: t.procedure
    .input(
      type({
        'maximumPageSize?': 'string',
        'nextPageToken?': 'string',
        domain: type(DomainNameSchema).and(
          type('unknown').describe(
            'The name of the domain in which the activity types have been registered.',
          ),
        ),
        'name?': type(NameSchema).and(
          type('unknown').describe(
            'If specified, only lists the activity types that have this name.',
          ),
        ),
        registrationStatus: type(RegistrationStatusSchema).and(
          type('unknown').describe(
            'Specifies the registration status of the activity types to list.',
          ),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
          ),
        ),
      }),
    )
    .output(ActivityTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
