import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ValueStringListSchema,
  PermissionSchema,
  AuditContextStringSchema,
  PermissionTypeSchema,
} from '../components'

export const getTemporaryGluePartitionCredentialsHandler = new Hono().post(
  '/GetTemporaryGluePartitionCredentials',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      TableArn: type('string').describe("The ARN of the partitions' table."),
      Partition: type({
        'Values?': type(ValueStringListSchema).and(
          type('unknown').describe('The list of partition values.'),
        ),
      }).describe('Contains a list of values defining partitions.'),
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
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
