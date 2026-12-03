import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComprehendFlywheelArnSchema,
  DatasetFilterSchema,
  ListDatasetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDatasetsRouter = t.router({
  postXAmzTargetComprehend20171127ListDatasets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'FlywheelArn?': type(ComprehendFlywheelArnSchema).and(
          type('unknown').describe('The Amazon Resource Number (ARN) of the flywheel.'),
        ),
        'Filter?': type(DatasetFilterSchema).and(
          type('unknown').describe('Filters the datasets to be returned in the response.'),
        ),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
