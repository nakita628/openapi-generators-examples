import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../../components/schemas'

export const GetresourcelftagsModel = {
  GetResourceLFTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetResourceLFTagsBody: t.Object({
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
    ShowAssignedLFTags: t.Optional(
      t.Boolean({ description: 'Indicates whether to show the assigned LF-tags.' }),
    ),
  }),
} as const

export type GetresourcelftagsModel = {
  [k in keyof typeof GetresourcelftagsModel]: UnwrapSchema<(typeof GetresourcelftagsModel)[k]>
}
