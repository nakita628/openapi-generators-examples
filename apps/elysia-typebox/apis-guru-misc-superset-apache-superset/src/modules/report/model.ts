import { t, type UnwrapSchema } from 'elysia'
import {
  ReportExecutionLogRestApiGetSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const ReportModel = {
  getReportQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getReportResponse200: t.Object({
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
      t.Array(ReportScheduleRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getReportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReportResponse422: t.Object({ message: t.Optional(t.String()) }),
  getReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postReportResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ReportScheduleRestApiPostSchema),
  }),
  postReportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postReportResponse404: t.Object({ message: t.Optional(t.String()) }),
  postReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteReportQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteReportResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteReportResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteReportResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getReport_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getReport_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getReport_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReport_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReport_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getReport_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getReportRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getReportRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getReportRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReportRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReportRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getReportRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getReportByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getReportByPkResponse200: t.Object({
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
    result: t.Optional(ReportScheduleRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getReportByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putReportByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ReportScheduleRestApiPutSchema),
  }),
  putReportByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putReportByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putReportByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteReportByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteReportByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteReportByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getReportByPkLogQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getReportByPkLogResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    ids: t.Optional(t.Array(t.String(), { description: 'A list of log ids' })),
    result: t.Optional(
      t.Array(ReportExecutionLogRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getReportByPkLogResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogResponse422: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogResponse500: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogByLog_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    log_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getReportByPkLogByLog_idQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getReportByPkLogByLog_idResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The log id' })),
    result: t.Optional(ReportExecutionLogRestApiGetSchema),
  }),
  getReportByPkLogByLog_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogByLog_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogByLog_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogByLog_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  getReportByPkLogByLog_idResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type ReportModel = { [k in keyof typeof ReportModel]: UnwrapSchema<(typeof ReportModel)[k]> }
