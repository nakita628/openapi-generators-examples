import { Hono } from 'hono'
import {
  postV1alpha1GroupAddAssetsHandler,
  postV1alpha1GroupRemoveAssetsHandler,
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  getV1alpha1NameLocationsHandler,
  getV1alpha1NameOperationsHandler,
  postV1alpha1NameCancelHandler,
  postV1alpha1NameRunHandler,
  postV1alpha1NameValidateHandler,
  getV1alpha1ParentAssetsHandler,
  postV1alpha1ParentAssetsAggregateValuesHandler,
  postV1alpha1ParentAssetsBatchDeleteHandler,
  postV1alpha1ParentAssetsBatchUpdateHandler,
  postV1alpha1ParentAssetsReportAssetFramesHandler,
  getV1alpha1ParentGroupsHandler,
  postV1alpha1ParentGroupsHandler,
  getV1alpha1ParentImportDataFilesHandler,
  postV1alpha1ParentImportDataFilesHandler,
  getV1alpha1ParentImportJobsHandler,
  postV1alpha1ParentImportJobsHandler,
  getV1alpha1ParentPreferenceSetsHandler,
  postV1alpha1ParentPreferenceSetsHandler,
  getV1alpha1ParentReportConfigsHandler,
  postV1alpha1ParentReportConfigsHandler,
  getV1alpha1ParentReportsHandler,
  postV1alpha1ParentReportsHandler,
  getV1alpha1ParentSourcesHandler,
  postV1alpha1ParentSourcesHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .post(
    '/v1alpha1/:group:addAssets',
    postV1alpha1GroupAddAssetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:group:removeAssets',
    postV1alpha1GroupRemoveAssetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name',
    patchV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/locations',
    getV1alpha1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/operations',
    getV1alpha1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:cancel',
    postV1alpha1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:run',
    postV1alpha1NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:validate',
    postV1alpha1NameValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/assets',
    getV1alpha1ParentAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/assets:aggregateValues',
    postV1alpha1ParentAssetsAggregateValuesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/assets:batchDelete',
    postV1alpha1ParentAssetsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/assets:batchUpdate',
    postV1alpha1ParentAssetsBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/assets:reportAssetFrames',
    postV1alpha1ParentAssetsReportAssetFramesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/groups',
    getV1alpha1ParentGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/groups',
    postV1alpha1ParentGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/importDataFiles',
    getV1alpha1ParentImportDataFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/importDataFiles',
    postV1alpha1ParentImportDataFilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/importJobs',
    getV1alpha1ParentImportJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/importJobs',
    postV1alpha1ParentImportJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/preferenceSets',
    getV1alpha1ParentPreferenceSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/preferenceSets',
    postV1alpha1ParentPreferenceSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/reportConfigs',
    getV1alpha1ParentReportConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/reportConfigs',
    postV1alpha1ParentReportConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/reports',
    getV1alpha1ParentReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/reports',
    postV1alpha1ParentReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/sources',
    getV1alpha1ParentSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/sources',
    postV1alpha1ParentSourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
