import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, OperationsSchema } from '../../components/schemas'

export const OperationsModel = {
  getOperationsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getOperationsResponse200: t.Object({
    data: t.Optional(t.Array(OperationsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getOperationsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getOperationsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createOperationQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createOperationBody: OperationsSchema,
  createOperationResponse200: t.Object({ data: t.Optional(OperationsSchema) }),
  createOperationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createOperationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteOperationsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateOperationsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateOperationsBody: t.Object({
    data: t.Optional(OperationsSchema),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateOperationsResponse200: t.Object({ data: t.Optional(t.Array(OperationsSchema)) }),
  updateOperationsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getOperationParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  getOperationResponse200: t.Object({ data: t.Optional(OperationsSchema) }),
  getOperationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getOperationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteOperationParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  deleteOperationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteOperationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateOperationParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  updateOperationQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateOperationBody: OperationsSchema,
  updateOperationResponse200: t.Object({ data: t.Optional(OperationsSchema) }),
  updateOperationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateOperationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type OperationsModel = {
  [k in keyof typeof OperationsModel]: UnwrapSchema<(typeof OperationsModel)[k]>
}
