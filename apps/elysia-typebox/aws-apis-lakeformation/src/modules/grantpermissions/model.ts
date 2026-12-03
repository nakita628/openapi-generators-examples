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

export const GrantpermissionsModel = {
  GrantPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GrantPermissionsBody: t.Object({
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
        'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
    }),
    PermissionsWithGrantOption: t.Optional(
      t.Array(PermissionSchema, {
        description:
          'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
      }),
    ),
  }),
} as const

export type GrantpermissionsModel = {
  [k in keyof typeof GrantpermissionsModel]: UnwrapSchema<(typeof GrantpermissionsModel)[k]>
}
