import { t, type UnwrapSchema } from 'elysia'

export const DeletedatacellsfilterModel = {
  DeleteDataCellsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDataCellsFilterBody: t.Object({
    TableCatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The ID of the catalog to which the table belongs.',
      }),
    ),
    DatabaseName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'A database in the Glue Data Catalog.',
      }),
    ),
    TableName: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'A table in the database.' }),
    ),
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name given by the user to the data filter cell.',
      }),
    ),
  }),
} as const

export type DeletedatacellsfilterModel = {
  [k in keyof typeof DeletedatacellsfilterModel]: UnwrapSchema<
    (typeof DeletedatacellsfilterModel)[k]
  >
}
