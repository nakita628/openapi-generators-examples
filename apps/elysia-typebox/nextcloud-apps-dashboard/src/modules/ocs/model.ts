import { t, type UnwrapSchema } from 'elysia'
import {
  OCSMetaSchema,
  WidgetSchema,
  WidgetItemSchema,
  WidgetItemsSchema,
} from '../../components/schemas'

export const OcsModel = {
  dashboardApiGetWidgetItemsQuery: t.Object({
    sinceIds: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 30, default: 7 })),
    'widgets[]': t.Optional(t.Array(t.String(), { default: [] })),
  }),
  dashboardApiGetWidgetItemsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiGetWidgetItemsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(WidgetItemSchema)) }),
  }),
  dashboardApiGetWidgetItemsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiGetWidgetItemsV2Query: t.Object({
    sinceIds: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 30, default: 7 })),
    'widgets[]': t.Optional(t.Array(t.String(), { default: [] })),
  }),
  dashboardApiGetWidgetItemsV2Headers: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiGetWidgetItemsV2Response200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), WidgetItemsSchema) }),
  }),
  dashboardApiGetWidgetItemsV2Response401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiGetWidgetsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiGetWidgetsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), WidgetSchema) }),
  }),
  dashboardApiGetWidgetsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiGetLayoutHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiGetLayoutResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ layout: t.Array(t.String()) }) }),
  }),
  dashboardApiGetLayoutResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiUpdateLayoutHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiUpdateLayoutBody: t.Object({
    layout: t.Array(t.String(), { description: 'The new layout' }),
  }),
  dashboardApiUpdateLayoutResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ layout: t.Array(t.String()) }) }),
  }),
  dashboardApiUpdateLayoutResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiGetStatusesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiGetStatusesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ statuses: t.Array(t.String()) }) }),
  }),
  dashboardApiGetStatusesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  dashboardApiUpdateStatusesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  dashboardApiUpdateStatusesBody: t.Object({
    statuses: t.Array(t.String(), { description: 'The new statuses' }),
  }),
  dashboardApiUpdateStatusesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ statuses: t.Array(t.String()) }) }),
  }),
  dashboardApiUpdateStatusesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
