import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPairSchema,
  LFTagPolicyResourceSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../../components/schemas'

export const RemovelftagsfromresourceModel = {
  RemoveLFTagsFromResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveLFTagsFromResourceBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
      }),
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
    LFTags: t.Array(LFTagPairSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The LF-tags to be removed from the resource.',
    }),
  }),
} as const

export type RemovelftagsfromresourceModel = {
  [k in keyof typeof RemovelftagsfromresourceModel]: UnwrapSchema<
    (typeof RemovelftagsfromresourceModel)[k]
  >
}
