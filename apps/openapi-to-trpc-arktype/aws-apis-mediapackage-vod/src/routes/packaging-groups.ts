import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigureLogsResponseSchema,
  CreatePackagingGroupResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribePackagingGroupResponseSchema,
  ListPackagingGroupsResponseSchema,
  StringSchema,
  UpdatePackagingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const packagingGroupsRouter = t.router({
  putPackagingGroupsIdConfigureLogs: t.procedure
    .input(
      type({
        id: 'string',
        'egressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure egress access logging.'),
      }),
    )
    .output(ConfigureLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroups: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPackagingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagingGroups: t.procedure
    .input(
      type({
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
            ),
          ),
        }).describe('CDN Authorization credentials'),
        'egressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure egress access logging.'),
        id: type('string').describe('The ID of the PackagingGroup.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreatePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DescribePackagingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPackagingGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
            ),
          ),
        }).describe('CDN Authorization credentials'),
      }),
    )
    .output(UpdatePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagingGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
