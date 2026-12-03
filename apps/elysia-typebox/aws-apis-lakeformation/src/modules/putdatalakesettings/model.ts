import { t, type UnwrapSchema } from 'elysia'
import {
  AuthorizedSessionTagValueListSchema,
  DataLakePrincipalListSchema,
  NullableBooleanSchema,
  ParametersMapSchema,
  PrincipalPermissionsListSchema,
  TrustedResourceOwnersSchema,
} from '../../components/schemas'

export const PutdatalakesettingsModel = {
  PutDataLakeSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutDataLakeSettingsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    DataLakeSettings: t.Object(
      {
        DataLakeAdmins: t.Optional(t.Intersect([DataLakePrincipalListSchema, t.Unknown()])),
        CreateDatabaseDefaultPermissions: t.Optional(
          t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
        ),
        CreateTableDefaultPermissions: t.Optional(
          t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
        ),
        Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
        TrustedResourceOwners: t.Optional(t.Intersect([TrustedResourceOwnersSchema, t.Unknown()])),
        AllowExternalDataFiltering: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
        ExternalDataFilteringAllowList: t.Optional(
          t.Intersect([DataLakePrincipalListSchema, t.Unknown()]),
        ),
        AuthorizedSessionTagValueList: t.Optional(
          t.Intersect([AuthorizedSessionTagValueListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
      },
    ),
  }),
} as const

export type PutdatalakesettingsModel = {
  [k in keyof typeof PutdatalakesettingsModel]: UnwrapSchema<(typeof PutdatalakesettingsModel)[k]>
}
