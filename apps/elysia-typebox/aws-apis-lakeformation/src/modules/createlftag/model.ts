import { t, type UnwrapSchema } from 'elysia'
import { LFTagValueSchema } from '../../components/schemas'

export const CreatelftagModel = {
  CreateLFTagHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLFTagBody: t.Object({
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
      description: 'The key-name for the LF-tag.',
    }),
    TagValues: t.Array(LFTagValueSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of possible values an attribute can take.',
    }),
  }),
} as const

export type CreatelftagModel = {
  [k in keyof typeof CreatelftagModel]: UnwrapSchema<(typeof CreatelftagModel)[k]>
}
