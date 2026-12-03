import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PermissionSchema, AuditContextStringSchema, PermissionTypeSchema } from '../components'

export const getTemporaryGlueTableCredentialsHandler = new Hono().post(
  '/GetTemporaryGlueTableCredentials',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      TableArn: Type.String({
        description:
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
      }),
      Permissions: Type.Optional(
        Type.Array(PermissionSchema, {
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        }),
      ),
      DurationSeconds: Type.Optional(
        Type.Integer({
          minimum: 900,
          maximum: 43200,
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        }),
      ),
      AuditContext: Type.Optional(
        Type.Object(
          {
            AdditionalAuditContext: Type.Optional(
              Type.Intersect([
                AuditContextStringSchema,
                Type.Any({
                  description:
                    "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                }),
              ]),
            ),
          },
          {
            description: 'A structure used to include auditing information on the privileged API. ',
          },
        ),
      ),
      SupportedPermissionTypes: Type.Array(PermissionTypeSchema, {
        minItems: 1,
        maxItems: 255,
        description:
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
