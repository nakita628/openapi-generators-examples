import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  PermissionSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../../components/schemas'

export const RevokepermissionsModel = {
  RevokePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokePermissionsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    Principal: t.Object(
      {
        DataLakePrincipalIdentifier: t.Optional(
          t.Intersect([DataLakePrincipalStringSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
      },
    ),
    Resource: t.Object(
      {
        Catalog: t.Optional(t.Intersect([CatalogResourceSchema, t.Unknown()])),
        Database: t.Optional(t.Intersect([DatabaseResourceSchema, t.Unknown()])),
        Table: t.Optional(t.Intersect([TableResourceSchema, t.Unknown()])),
        TableWithColumns: t.Optional(t.Intersect([TableWithColumnsResourceSchema, t.Unknown()])),
        DataLocation: t.Optional(t.Intersect([DataLocationResourceSchema, t.Unknown()])),
        DataCellsFilter: t.Optional(t.Intersect([DataCellsFilterResourceSchema, t.Unknown()])),
        LFTag: t.Optional(t.Intersect([LFTagKeyResourceSchema, t.Unknown()])),
        LFTagPolicy: t.Optional(t.Intersect([LFTagPolicyResourceSchema, t.Unknown()])),
      },
      { description: 'A structure for the resource.' },
    ),
    Permissions: t.Array(PermissionSchema, {
      description:
        'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
    }),
    PermissionsWithGrantOption: t.Optional(
      t.Array(PermissionSchema, {
        description:
          'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
      }),
    ),
  }),
} as const

export type RevokepermissionsModel = {
  [k in keyof typeof RevokepermissionsModel]: UnwrapSchema<(typeof RevokepermissionsModel)[k]>
}
