import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AwsAccountIdListSchema,
  DescribeImagePermissionsResultSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type(NameSchema).and(
          type('unknown').describe(
            'The name of the private image for which to describe permissions. The image must be one that you own. ',
          ),
        ),
        'SharedAwsAccountIds?': type(AwsAccountIdListSchema).and(
          type('unknown').describe(
            'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
          ),
        ),
      }),
    )
    .output(DescribeImagePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
