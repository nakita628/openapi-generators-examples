import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientAuthenticationTypeSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DirectoryIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsRouter =
  t.router({
    postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          DirectoryId: type(DirectoryIdSchema).and(
            type('unknown').describe(
              'The identifier of the directory for which to retrieve information.',
            ),
          ),
          'Type?': type(ClientAuthenticationTypeSchema).and(
            type('unknown').describe(
              'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
            ),
          ),
        }),
      )
      .output(DescribeClientAuthenticationSettingsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
