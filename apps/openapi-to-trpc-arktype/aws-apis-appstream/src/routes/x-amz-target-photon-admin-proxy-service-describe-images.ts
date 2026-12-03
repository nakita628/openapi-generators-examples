import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnListSchema,
  DescribeImagesResultSchema,
  StringListSchema,
  VisibilityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImagesRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Names?': type(StringListSchema).and(
          type('unknown').describe('The names of the public or private images to describe.'),
        ),
        'Arns?': type(ArnListSchema).and(
          type('unknown').describe(
            'The ARNs of the public, private, and shared images to describe.',
          ),
        ),
        'Type?': type(VisibilityTypeSchema).and(
          type('unknown').describe('The type of image (public, private, or shared) to describe. '),
        ),
      }),
    )
    .output(DescribeImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
