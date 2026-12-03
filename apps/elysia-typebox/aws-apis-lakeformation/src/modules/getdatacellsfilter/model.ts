import { t, type UnwrapSchema } from 'elysia'

export const GetdatacellsfilterModel = {
  GetDataCellsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDataCellsFilterBody: t.Object({
    TableCatalogId: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the catalog to which the table belongs.',
    }),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'A database in the Glue Data Catalog.',
    }),
    TableName: t.String({ minLength: 1, maxLength: 255, description: 'A table in the database.' }),
    Name: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name given by the user to the data filter cell.',
    }),
  }),
} as const

export type GetdatacellsfilterModel = {
  [k in keyof typeof GetdatacellsfilterModel]: UnwrapSchema<(typeof GetdatacellsfilterModel)[k]>
}
