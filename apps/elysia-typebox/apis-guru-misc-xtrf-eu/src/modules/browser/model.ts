import { t, type UnwrapSchema } from 'elysia'

export const BrowserModel = {
  browseJSONQuery: t.Object({
    viewId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    additionalOrder: t.Optional(t.String()),
    useDeferredColumns: t.Optional(t.String()),
    maxRows: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  browseCSVQuery: t.Object({
    viewId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    separator: t.Optional(t.String()),
    secondarySeparator: t.Optional(t.String()),
    additionalOrder: t.Optional(t.String()),
  }),
  getCurrentViewDetailsParams: t.Object({ className: t.String() }),
  getCurrentViewDetailsQuery: t.Object({ placeName: t.Optional(t.String({ default: 'default' })) }),
  getViewDetailsParams: t.Object({
    className: t.String(),
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getViewDetailsQuery: t.Object({ placeName: t.Optional(t.String({ default: 'default' })) }),
  selectViewAndGetItsDetailsParams: t.Object({
    className: t.String(),
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  selectViewAndGetItsDetailsQuery: t.Object({
    'place name (denotes specific place in system with the table)': t.Optional(
      t.String({ default: 'default' }),
    ),
  }),
  getViewsBriefParams: t.Object({ className: t.String() }),
  getViewsBriefQuery: t.Object({ placeName: t.Optional(t.String({ default: 'default' })) }),
  createParams: t.Object({ className: t.String() }),
  getParams: t.Object({ viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateParams: t.Object({ viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  deleteModuleParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getColumnsParams: t.Object({ viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateColumnsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteColumnParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    columnName: t.String(),
  }),
  getColumnSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    columnName: t.String(),
  }),
  updateColumnSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    columnName: t.String(),
  }),
  updateColumnSettingsBody: t.Object({}),
  getFilterParams: t.Object({ viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateFilterParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFilterPropertyParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    filterProperty: t.String(),
  }),
  getOrderParams: t.Object({ viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateOrderParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPermissionsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updatePermissionsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getLocalSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateLocalSettingsParams: t.Object({
    viewId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type BrowserModel = {
  [k in keyof typeof BrowserModel]: UnwrapSchema<(typeof BrowserModel)[k]>
}
