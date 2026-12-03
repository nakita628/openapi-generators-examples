import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeLDAPSSettingsResultSchema,
  DirectoryIdSchema,
  LDAPSTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeLDAPSSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeLDAPSSettings: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe('The identifier of the directory.'),
        ),
        'Type?': type(LDAPSTypeSchema).and(
          type('unknown').describe(
            'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
          ),
        ),
      }),
    )
    .output(DescribeLDAPSSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
