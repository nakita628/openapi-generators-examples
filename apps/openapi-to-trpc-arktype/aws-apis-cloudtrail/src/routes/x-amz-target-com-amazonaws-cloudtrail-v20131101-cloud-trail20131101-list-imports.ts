import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventDataStoreArnSchema,
  ImportStatusSchema,
  ListImportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImports: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'Destination?': type(EventDataStoreArnSchema).and(
            type('unknown').describe(' The ARN of the destination event data store. '),
          ),
          'ImportStatus?': type(ImportStatusSchema).and(
            type('unknown').describe(' The status of the import. '),
          ),
        }),
      )
      .output(ListImportsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
