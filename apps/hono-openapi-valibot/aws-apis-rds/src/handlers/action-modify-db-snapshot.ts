import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DBSnapshotNotFoundFaultSchema, ModifyDBSnapshotResultSchema } from '../components'

export const actionModifyDbSnapshotHandler = new Hono()
  .get(
    '/#Action=ModifyDBSnapshot',
    describeRoute({
      operationId: 'GET_ModifyDBSnapshot',
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBSnapshotIdentifier: v.string(),
        EngineVersion: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        Action: v.literal('ModifyDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyDBSnapshot',
    describeRoute({
      operationId: 'POST_ModifyDBSnapshot',
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyDBSnapshot'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
