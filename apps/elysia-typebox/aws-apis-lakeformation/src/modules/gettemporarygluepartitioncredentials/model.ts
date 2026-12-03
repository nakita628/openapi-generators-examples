import { t, type UnwrapSchema } from 'elysia'
import {
  AuditContextStringSchema,
  PermissionSchema,
  PermissionTypeSchema,
  ValueStringListSchema,
} from '../../components/schemas'

export const GettemporarygluepartitioncredentialsModel = {
  GetTemporaryGluePartitionCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTemporaryGluePartitionCredentialsBody: t.Object({
    TableArn: t.String({ description: "The ARN of the partitions' table." }),
    Partition: t.Object(
      { Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])) },
      { description: 'Contains a list of values defining partitions.' },
    ),
    Permissions: t.Optional(
      t.Array(PermissionSchema, {
        description:
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
      }),
    ),
    DurationSeconds: t.Optional(
      t.Integer({
        minimum: 900,
        maximum: 43200,
        description:
          'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
      }),
    ),
    AuditContext: t.Optional(
      t.Object(
        {
          AdditionalAuditContext: t.Optional(t.Intersect([AuditContextStringSchema, t.Unknown()])),
        },
        { description: 'A structure used to include auditing information on the privileged API. ' },
      ),
    ),
    SupportedPermissionTypes: t.Array(PermissionTypeSchema, {
      minItems: 1,
      maxItems: 255,
      description:
        'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
    }),
  }),
} as const

export type GettemporarygluepartitioncredentialsModel = {
  [k in keyof typeof GettemporarygluepartitioncredentialsModel]: UnwrapSchema<
    (typeof GettemporarygluepartitioncredentialsModel)[k]
  >
}
