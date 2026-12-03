import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogIdStringSchema,
  NameStringSchema,
  TableWildcardSchema,
} from '../../components/schemas'

export const ListdatacellsfilterModel = {
  ListDataCellsFilterQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataCellsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDataCellsFilterBody: t.Object({
    Table: t.Optional(
      t.Object(
        {
          CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
          DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
          Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
          TableWildcard: t.Optional(t.Intersect([TableWildcardSchema, t.Unknown()])),
        },
        {
          description:
            'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        },
      ),
    ),
    NextToken: t.Optional(
      t.String({ description: 'A continuation token, if this is a continuation call.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum size of the response.' }),
    ),
  }),
} as const

export type ListdatacellsfilterModel = {
  [k in keyof typeof ListdatacellsfilterModel]: UnwrapSchema<(typeof ListdatacellsfilterModel)[k]>
}
