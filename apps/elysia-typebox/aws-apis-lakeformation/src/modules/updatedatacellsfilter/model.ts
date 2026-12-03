import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  NameStringSchema,
  RowFilterSchema,
  VersionStringSchema,
} from '../../components/schemas'

export const UpdatedatacellsfilterModel = {
  UpdateDataCellsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataCellsFilterBody: t.Object({
    TableData: t.Object(
      {
        TableCatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
        DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
        TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
        Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
        RowFilter: t.Optional(t.Intersect([RowFilterSchema, t.Unknown()])),
        ColumnNames: t.Optional(t.Intersect([ColumnNamesSchema, t.Unknown()])),
        ColumnWildcard: t.Optional(t.Intersect([ColumnWildcardSchema, t.Unknown()])),
        VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
      },
      { description: 'A structure that describes certain columns on certain rows.' },
    ),
  }),
} as const

export type UpdatedatacellsfilterModel = {
  [k in keyof typeof UpdatedatacellsfilterModel]: UnwrapSchema<
    (typeof UpdatedatacellsfilterModel)[k]
  >
}
