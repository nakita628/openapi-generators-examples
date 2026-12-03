import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditContextStringSchema,
  GetTemporaryGlueTableCredentialsResponseSchema,
  PermissionSchema,
  PermissionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const GetTemporaryGlueTableCredentialsRouter = t.router({
  postGetTemporaryGlueTableCredentials: t.procedure
    .input(
      type({
        TableArn: type('string').describe(
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
        ),
        'Permissions?': type(PermissionSchema)
          .array()
          .describe(
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          ),
        'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
          'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        ),
        'AuditContext?': type({
          'AdditionalAuditContext?': type(AuditContextStringSchema).and(
            type('unknown').describe(
              "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
            ),
          ),
        }).describe('A structure used to include auditing information on the privileged API. '),
        SupportedPermissionTypes: type(type(PermissionTypeSchema).array())
          .and(type('1 <= unknown[] <= 255'))
          .describe(
            'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
          ),
      }),
    )
    .output(GetTemporaryGlueTableCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
