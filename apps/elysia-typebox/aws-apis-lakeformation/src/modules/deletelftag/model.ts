import { t, type UnwrapSchema } from 'elysia'

export const DeletelftagModel = {
  DeleteLFTagHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLFTagBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
    ),
    TagKey: t.String({
      pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$',
      minLength: 1,
      maxLength: 128,
      description: 'The key-name for the LF-tag to delete.',
    }),
  }),
} as const

export type DeletelftagModel = {
  [k in keyof typeof DeletelftagModel]: UnwrapSchema<(typeof DeletelftagModel)[k]>
}
