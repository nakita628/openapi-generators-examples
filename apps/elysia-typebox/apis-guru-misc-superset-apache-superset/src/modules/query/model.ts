import { t, type UnwrapSchema } from 'elysia'
import {
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const QueryModel = {
  getQueryQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getQueryResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(QueryRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getQueryResponse400: t.Object({ message: t.Optional(t.String()) }),
  getQueryResponse401: t.Object({ message: t.Optional(t.String()) }),
  getQueryResponse422: t.Object({ message: t.Optional(t.String()) }),
  getQueryResponse500: t.Object({ message: t.Optional(t.String()) }),
  getQueryDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getQueryDistinctByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getQueryDistinctByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getQueryDistinctByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getQueryDistinctByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getQueryDistinctByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getQueryRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getQueryRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getQueryRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getQueryRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getQueryRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getQueryRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getQueryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getQueryByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getQueryByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(QueryRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getQueryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getQueryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getQueryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getQueryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getQueryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
