import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, FlowsSchema, MetadataSchema } from '../../components/schemas'

export const FlowsModel = {
  getFlowsQuery: t.Object({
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
  getFlowsResponse200: t.Object({
    data: t.Optional(t.Array(FlowsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getFlowsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFlowsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFlowQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createFlowBody: FlowsSchema,
  createFlowResponse200: t.Object({ data: t.Optional(FlowsSchema) }),
  createFlowResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFlowResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFlowsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFlowsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateFlowsBody: t.Object({
    data: t.Optional(FlowsSchema),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateFlowsResponse200: t.Object({ data: t.Optional(t.Array(FlowsSchema)) }),
  updateFlowsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFlowParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getFlowResponse200: t.Object({ data: t.Optional(FlowsSchema) }),
  getFlowResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFlowResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFlowParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  deleteFlowResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFlowResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFlowParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  updateFlowQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateFlowBody: FlowsSchema,
  updateFlowResponse200: t.Object({ data: t.Optional(FlowsSchema) }),
  updateFlowResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFlowResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type FlowsModel = { [k in keyof typeof FlowsModel]: UnwrapSchema<(typeof FlowsModel)[k]> }
