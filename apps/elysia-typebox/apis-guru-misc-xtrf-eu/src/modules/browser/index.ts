import { Elysia, t } from 'elysia'
import {
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
} from '../../components/schemas'
import { BrowserModel } from './model'

export const browser = new Elysia()
  .model({
    FilterPropertyDTO: FilterPropertyDTOSchema,
    LocalSettingsDTO: LocalSettingsDTOSchema,
    PermissionsDTO: PermissionsDTOSchema,
    SettingsDTO: SettingsDTOSchema,
  })
  .get('/browser', ({ query }) => { throw new Error('Not implemented') }, {
    query: BrowserModel.browseJSONQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
      description: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
      operationId: 'browseJSON',
    },
  })
  .get('/browser/csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: BrowserModel.browseCSVQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
      description: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
      operationId: 'browseCSV',
    },
  })
  .get('/browser/views/details/for/:className', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getCurrentViewDetailsParams,
    query: BrowserModel.getCurrentViewDetailsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns current view's detailed information, suitable for browser.",
      description: "Returns current view's detailed information, suitable for browser.",
      operationId: 'getCurrentViewDetails',
    },
  })
  .get('/browser/views/details/for/:className/:viewId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getViewDetailsParams,
    query: BrowserModel.getViewDetailsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's detailed information, suitable for browser.",
      description: "Returns view's detailed information, suitable for browser.",
      operationId: 'getViewDetails',
    },
  })
  .post('/browser/views/details/for/:className/:viewId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.selectViewAndGetItsDetailsParams,
    query: BrowserModel.selectViewAndGetItsDetailsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      description:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      operationId: 'selectViewAndGetItsDetails',
    },
  })
  .get('/browser/views/for/:className', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getViewsBriefParams,
    query: BrowserModel.getViewsBriefQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns views' brief.",
      description: "Returns views' brief.",
      operationId: 'getViewsBrief',
    },
  })
  .post('/browser/views/for/:className', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.createParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Creates view for given class.',
      description: 'Creates view for given class.',
      operationId: 'create',
    },
  })
  .get('/browser/views/:viewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns all view's information.",
      description: "Returns all view's information (ie. name, columns, filters, etc).",
      operationId: 'get',
    },
  })
  .put('/browser/views/:viewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates all view's information.",
      description: "Updates all view's information (ie. name, columns, filters, etc).",
      operationId: 'update',
    },
  })
  .delete('/browser/views/:viewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.deleteModuleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Removes a view.',
      description: 'Removes a view. No content is returned upon success (204).',
      operationId: 'delete',
    },
  })
  .get('/browser/views/:viewId/columns', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getColumnsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Returns columns defined in view.',
      description: 'Returns columns defined in view.',
      operationId: 'getColumns',
    },
  })
  .put('/browser/views/:viewId/columns', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateColumnsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Updates columns in view.',
      description: 'Updates columns in view.',
      operationId: 'updateColumns',
    },
  })
  .delete('/browser/views/:viewId/columns/:columnName', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.deleteColumnParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: 'Deletes a single column from view.',
      description: 'Deletes a single column from view.',
      operationId: 'deleteColumn',
    },
  })
  .get('/browser/views/:viewId/columns/:columnName/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getColumnSettingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns column's specific settings.",
      description:
        "Returns column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
      operationId: 'getColumnSettings',
    },
  })
  .put('/browser/views/:viewId/columns/:columnName/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateColumnSettingsParams,
    body: BrowserModel.updateColumnSettingsBody,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates column's specific settings.",
      description:
        "Updates column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
      operationId: 'updateColumnSettings',
    },
  })
  .get('/browser/views/:viewId/filter', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getFilterParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's filter.",
      description: "Returns view's filter.",
      operationId: 'getFilter',
    },
  })
  .put('/browser/views/:viewId/filter', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateFilterParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's filter.",
      description: "Updates view's filter.",
      operationId: 'updateFilter',
    },
  })
  .put('/browser/views/:viewId/filter/:filterProperty', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateFilterPropertyParams,
    body: 'FilterPropertyDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's filter property.",
      description: "Updates view's filter property.",
      operationId: 'updateFilterProperty',
    },
  })
  .get('/browser/views/:viewId/order', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getOrderParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's order settings.",
      description: "Returns view's order settings.",
      operationId: 'getOrder',
    },
  })
  .put('/browser/views/:viewId/order', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateOrderParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's order settings.",
      description: "Updates view's order settings.",
      operationId: 'updateOrder',
    },
  })
  .get('/browser/views/:viewId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getPermissionsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's permissions.",
      description: "Returns view's permissions.",
      operationId: 'getPermissions',
    },
  })
  .put('/browser/views/:viewId/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updatePermissionsParams,
    body: 'PermissionsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's permissions.",
      description: "Updates view's permissions.",
      operationId: 'updatePermissions',
    },
  })
  .get('/browser/views/:viewId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getSettingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's settings.",
      description: "Returns view's settings (ie. name).",
      operationId: 'getSettings',
    },
  })
  .put('/browser/views/:viewId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateSettingsParams,
    body: 'SettingsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's settings.",
      description: "Updates view's settings.",
      operationId: 'updateSettings',
    },
  })
  .get('/browser/views/:viewId/settings/local', ({ params }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.getLocalSettingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Returns view's local settings (for current user).",
      description: "Returns view's local settings (for current user).",
      operationId: 'getLocalSettings',
    },
  })
  .put('/browser/views/:viewId/settings/local', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BrowserModel.updateLocalSettingsParams,
    body: 'LocalSettingsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Browser'],
      summary: "Updates view's local settings (for current user).",
      description: "Updates view's local settings (for current user).",
      operationId: 'updateLocalSettings',
    },
  })
