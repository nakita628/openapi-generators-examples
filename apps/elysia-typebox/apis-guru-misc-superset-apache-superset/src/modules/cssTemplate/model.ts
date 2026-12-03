import { t, type UnwrapSchema } from 'elysia'
import {
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const CssTemplateModel = {
  getCss_templateQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getCss_templateResponse200: t.Object({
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
      t.Array(CssTemplateRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getCss_templateResponse400: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  postCss_templateResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(CssTemplateRestApiPostSchema),
  }),
  postCss_templateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postCss_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  postCss_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  postCss_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteCss_templateResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  getCss_template_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getCss_template_infoResponse200: t.Object({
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
  getCss_template_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getCss_template_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getCss_template_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getCss_template_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getCss_templateRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getCss_templateRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getCss_templateByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getCss_templateByPkResponse200: t.Object({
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
    result: t.Optional(CssTemplateRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getCss_templateByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getCss_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putCss_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putCss_templateByPkResponse200: t.Object({ result: t.Optional(CssTemplateRestApiPutSchema) }),
  putCss_templateByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putCss_templateByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putCss_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putCss_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putCss_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteCss_templateByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteCss_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type CssTemplateModel = {
  [k in keyof typeof CssTemplateModel]: UnwrapSchema<(typeof CssTemplateModel)[k]>
}
