import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAssetResponseSchema,
  DeleteAssetResponseSchema,
  DescribeAssetResponseSchema,
  ListAssetsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': 'string',
        'packagingGroupId?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(
      type({
        id: type('string').describe('The unique identifier for the Asset.'),
        packagingGroupId: type('string').describe('The ID of the PackagingGroup for the Asset.'),
        'resourceId?': type('string').describe('The resource ID to include in SPEKE key requests.'),
        sourceArn: type('string').describe('ARN of the source object in S3.'),
        sourceRoleArn: type('string').describe(
          'The IAM role ARN used to access the source S3 bucket.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DescribeAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
