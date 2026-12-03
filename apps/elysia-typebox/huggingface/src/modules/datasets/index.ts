import { Elysia } from 'elysia'
import { DatasetsModel } from './model'

export const datasets = new Elysia()
  .get('/datasets/:namespace/:repo/resolve/:rev/:path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathParams,
    headers: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathHeaders,
    response: {
      200: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathResponse200,
      302: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathResponse302,
      304: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathResponse304,
      307: DatasetsModel.getDatasetsByNamespaceByRepoResolveByRevByPathResponse307,
    },
    detail: {
      tags: ['datasets'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getDatasetsByNamespaceByRepoResolveByRevByPath',
    },
  })
  .post('/datasets/:namespace/:repo/ask-access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.postDatasetsByNamespaceByRepoAskAccessParams,
    body: DatasetsModel.postDatasetsByNamespaceByRepoAskAccessBody,
    response: { 303: DatasetsModel.postDatasetsByNamespaceByRepoAskAccessResponse303 },
    detail: {
      tags: ['datasets'],
      summary: 'Request access',
      description:
        'Request access to a gated repository. The fields requested by repository card metadata (https://huggingface.co/docs/hub/en/models-gated#customize-requested-information)',
      operationId: 'postDatasetsByNamespaceByRepoAskAccess',
    },
  })
  .get('/datasets/:namespace/:repo/user-access-report', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.getDatasetsByNamespaceByRepoUserAccessReportParams,
    response: { 200: DatasetsModel.getDatasetsByNamespaceByRepoUserAccessReportResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Export access report',
      description: 'Export a report of all access requests for a gated repository',
      operationId: 'getDatasetsByNamespaceByRepoUserAccessReport',
    },
  })
