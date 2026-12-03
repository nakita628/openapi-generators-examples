import { t, type UnwrapSchema } from 'elysia'
import {
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const AnnotationLayerModel = {
  getAnnotation_layerQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getAnnotation_layerResponse200: t.Object({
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
      t.Array(AnnotationLayerRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getAnnotation_layerResponse400: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerResponse422: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationLayerRestApiPostSchema),
  }),
  postAnnotation_layerResponse400: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerResponse404: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteAnnotation_layerResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layer_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getAnnotation_layer_infoResponse200: t.Object({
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
  getAnnotation_layer_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layer_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layer_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layer_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getAnnotation_layerRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getAnnotation_layerRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getAnnotation_layerByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getAnnotation_layerByPkResponse200: t.Object({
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
    result: t.Optional(AnnotationLayerRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getAnnotation_layerByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putAnnotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putAnnotation_layerByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationLayerRestApiPutSchema),
  }),
  putAnnotation_layerByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putAnnotation_layerByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putAnnotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putAnnotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAnnotation_layerByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAnnotation_layerByPkAnnotationQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getAnnotation_layerByPkAnnotationResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    ids: t.Optional(t.Array(t.String(), { description: 'A list of annotation ids' })),
    result: t.Optional(
      t.Array(AnnotationRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getAnnotation_layerByPkAnnotationResponse400: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkAnnotationResponse401: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkAnnotationResponse422: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkAnnotationResponse500: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postAnnotation_layerByPkAnnotationResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationRestApiPostSchema),
  }),
  postAnnotation_layerByPkAnnotationResponse400: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerByPkAnnotationResponse401: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerByPkAnnotationResponse404: t.Object({ message: t.Optional(t.String()) }),
  postAnnotation_layerByPkAnnotationResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAnnotation_layerByPkAnnotationQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteAnnotation_layerByPkAnnotationResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkAnnotationResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkAnnotationResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkAnnotationResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteAnnotation_layerByPkAnnotationResponse500: t.Object({ message: t.Optional(t.String()) }),
  getAnnotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idQuery: t.Object({
    q: t.Optional(GetItemSchemaSchema),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The item id' })),
    result: t.Optional(AnnotationRestApiGetSchema),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getAnnotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationRestApiPutSchema),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  putAnnotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteAnnotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteAnnotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
} as const

export type AnnotationLayerModel = {
  [k in keyof typeof AnnotationLayerModel]: UnwrapSchema<(typeof AnnotationLayerModel)[k]>
}
