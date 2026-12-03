import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          ImportId: type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
        }),
      )
      .output(ListImportFailuresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
