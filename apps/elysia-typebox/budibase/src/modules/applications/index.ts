import { Elysia, t } from 'elysia'
import {
  AppExportSchema,
  ApplicationSchema,
  ApplicationOutputSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  NameSearchSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    AppExport: AppExportSchema,
    Application: ApplicationSchema,
    ApplicationOutput: ApplicationOutputSchema,
    ApplicationSearch: ApplicationSearchSchema,
    DeploymentOutput: DeploymentOutputSchema,
    NameSearch: NameSearchSchema,
  })
  .post('/applications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApplicationsModel.appCreateHeaders,
    body: 'Application',
    response: { 200: 'ApplicationOutput' },
    detail: { tags: ['applications'], summary: 'Create an application', operationId: 'appCreate' },
  })
  .get('/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appGetByIdParams,
    response: { 200: 'ApplicationOutput' },
    detail: {
      tags: ['applications'],
      summary: 'Retrieve an application',
      operationId: 'appGetById',
    },
  })
  .put('/applications/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appUpdateParams,
    body: 'Application',
    response: { 200: 'ApplicationOutput' },
    detail: { tags: ['applications'], summary: 'Update an application', operationId: 'appUpdate' },
  })
  .delete('/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appDestroyParams,
    response: { 200: 'ApplicationOutput' },
    detail: { tags: ['applications'], summary: 'Delete an application', operationId: 'appDestroy' },
  })
  .post('/applications/:appId/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appUnpublishParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['applications'],
      summary: 'Unpublish an application',
      operationId: 'appUnpublish',
    },
  })
  .post('/applications/:appId/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appPublishParams,
    response: { 200: 'DeploymentOutput' },
    detail: {
      tags: ['applications'],
      summary: 'Publish an application',
      operationId: 'appPublish',
    },
  })
  .post('/applications/:appId/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appImportParams,
    body: ApplicationsModel.appImportBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['applications'],
      summary: 'Import an app to an existing app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      operationId: 'appImport',
    },
  })
  .post('/applications/:appId/export', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.appExportParams,
    body: 'AppExport',
    response: { 200: t.Void() },
    detail: {
      tags: ['applications'],
      summary: 'Export an app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      operationId: 'appExport',
    },
  })
  .post('/applications/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NameSearch',
    response: { 200: 'ApplicationSearch' },
    detail: {
      tags: ['applications'],
      summary: 'Search for applications',
      description: 'Based on application properties (currently only name) search for applications.',
      operationId: 'appSearch',
    },
  })
