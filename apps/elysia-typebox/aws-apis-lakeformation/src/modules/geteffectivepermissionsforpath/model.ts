import { t, type UnwrapSchema } from 'elysia'

export const GeteffectivepermissionsforpathModel = {
  GetEffectivePermissionsForPathQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetEffectivePermissionsForPathHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEffectivePermissionsForPathBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    ResourceArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
    }),
    NextToken: t.Optional(
      t.String({
        description: 'A continuation token, if this is not the first call to retrieve this list.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of results to return.',
      }),
    ),
  }),
} as const

export type GeteffectivepermissionsforpathModel = {
  [k in keyof typeof GeteffectivepermissionsforpathModel]: UnwrapSchema<
    (typeof GeteffectivepermissionsforpathModel)[k]
  >
}
