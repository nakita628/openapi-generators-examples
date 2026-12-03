import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DatastoreFilterSchema, ListFHIRDatastoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRDatastoresRouter = t.router({
  postXAmzTargetHealthLakeListFHIRDatastores: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DatastoreFilterSchema).and(
          type('unknown').describe('Lists all filters associated with a FHIR Data Store request.'),
        ),
      }),
    )
    .output(ListFHIRDatastoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
