import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainNameSchema,
  NameSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
  WorkflowTypeInfosSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListWorkflowTypesRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListWorkflowTypes: t.procedure
    .input(
      type({
        'maximumPageSize?': 'string',
        'nextPageToken?': 'string',
        domain: type(DomainNameSchema).and(
          type('unknown').describe(
            'The name of the domain in which the workflow types have been registered.',
          ),
        ),
        'name?': type(NameSchema).and(
          type('unknown').describe('If specified, lists the workflow type with this name.'),
        ),
        registrationStatus: type(RegistrationStatusSchema).and(
          type('unknown').describe(
            'Specifies the registration status of the workflow types to list.',
          ),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
          ),
        ),
      }),
    )
    .output(WorkflowTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
