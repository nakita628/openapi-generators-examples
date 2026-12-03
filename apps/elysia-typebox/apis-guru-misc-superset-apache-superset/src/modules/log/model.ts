import { t, type UnwrapSchema } from 'elysia'
import {
  LogRestApiGetSchema,
  LogRestApiGetListSchema,
  LogRestApiPostSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
} from '../../components/schemas'

export const LogModel = {
  getLogQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getLogResponse200: t.Object({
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
      t.Array(LogRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getLogResponse400: t.Object({ message: t.Optional(t.String()) }),
  getLogResponse401: t.Object({ message: t.Optional(t.String()) }),
  getLogResponse422: t.Object({ message: t.Optional(t.String()) }),
  getLogResponse500: t.Object({ message: t.Optional(t.String()) }),
  postLogResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(LogRestApiPostSchema),
  }),
  postLogResponse400: t.Object({ message: t.Optional(t.String()) }),
  postLogResponse401: t.Object({ message: t.Optional(t.String()) }),
  postLogResponse422: t.Object({ message: t.Optional(t.String()) }),
  postLogResponse500: t.Object({ message: t.Optional(t.String()) }),
  getLogByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getLogByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getLogByPkResponse200: t.Object({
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
    result: t.Optional(LogRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getLogByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getLogByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getLogByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getLogByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getLogByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type LogModel = { [k in keyof typeof LogModel]: UnwrapSchema<(typeof LogModel)[k]> }
