import { Elysia, t } from 'elysia'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    ActionResponse: ActionResponseSchema,
    AssetFileMetadata: AssetFileMetadataSchema,
    FileExtractRequest: FileExtractRequestSchema,
    TaskLocator: TaskLocatorSchema,
  })
  .post('/cms/source-code/2026-09/extract/async', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FileExtractRequest',
    response: { 202: 'TaskLocator', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Extract a zip file',
      description:
        'Extract a zip file in the developer file system. Extraction status can be checked with the `/extract/async/tasks/taskId/status` endpoint below.',
      operationId: 'post-/cms/source-code/2026-09/extract/async_doAsync',
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    },
  })
  .get('/cms/source-code/2026-09/extract/async/tasks/:taskId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusGetAsyncStatusParams,
    response: { 200: 'ActionResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Get extraction status',
      description:
        'Get the status of an extraction by the `taskId` returned from the initial `extract/async` request.',
      operationId:
        'get-/cms/source-code/2026-09/extract/async/tasks/{taskId}/status_getAsyncStatus',
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    },
  })
  .get('/cms/source-code/2026-09/:environment/content/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsSourceCode202609EnvironmentContentPathDownloadParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Download a file',
      description:
        'Downloads the byte contents of the file at the specified path in the specified environment.',
      operationId: 'get-/cms/source-code/2026-09/{environment}/content/{path}_download',
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .put('/cms/source-code/2026-09/:environment/content/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.putCmsSourceCode202609EnvironmentContentPathCreateOrUpdateParams,
    body: CmsModel.putCmsSourceCode202609EnvironmentContentPathCreateOrUpdateBody,
    response: { 200: 'AssetFileMetadata', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create or update a file',
      description:
        'Upserts a file at the specified path in the specified environment. Accepts multipart/form-data content type.',
      operationId: 'put-/cms/source-code/2026-09/{environment}/content/{path}_createOrUpdate',
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/cms/source-code/2026-09/:environment/content/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsSourceCode202609EnvironmentContentPathCreateParams,
    body: CmsModel.postCmsSourceCode202609EnvironmentContentPathCreateBody,
    response: { 200: 'AssetFileMetadata', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create a file',
      description:
        'Creates a file at the specified path in the specified environment. Accepts multipart/form-data content type. Throws an error if a file already exists at the specified path.',
      operationId: 'post-/cms/source-code/2026-09/{environment}/content/{path}_create',
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .delete('/cms/source-code/2026-09/:environment/content/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsSourceCode202609EnvironmentContentPathArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a file',
      description: 'Deletes the file at the specified path in the specified environment.',
      operationId: 'delete-/cms/source-code/2026-09/{environment}/content/{path}_archive',
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/cms/source-code/2026-09/:environment/metadata/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsSourceCode202609EnvironmentMetadataPathGetParams,
    query: CmsModel.getCmsSourceCode202609EnvironmentMetadataPathGetQuery,
    response: { 200: 'AssetFileMetadata', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get the metadata for a file',
      description:
        'Gets the metadata object for the file at the specified path in the specified environment.',
      operationId: 'get-/cms/source-code/2026-09/{environment}/metadata/{path}_get',
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/cms/source-code/2026-09/:environment/validate/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsSourceCode202609EnvironmentValidatePathDoValidateParams,
    body: CmsModel.postCmsSourceCode202609EnvironmentValidatePathDoValidateBody,
    response: { default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Validate the contents of a file',
      description:
        'Validates the file contents passed to the endpoint given a specified path and environment. Accepts multipart/form-data content type.',
      operationId: 'post-/cms/source-code/2026-09/{environment}/validate/{path}_doValidate',
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    },
  })
