import { Elysia } from 'elysia'
import { UserAccessReportModel } from './model'

export const userAccessReport = new Elysia().get(
  '/:namespace/:repo/user-access-report',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: UserAccessReportModel.getByNamespaceByRepoUserAccessReportParams,
    response: { 200: UserAccessReportModel.getByNamespaceByRepoUserAccessReportResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Export access report',
      description: 'Export a report of all access requests for a gated repository',
      operationId: 'getByNamespaceByRepoUserAccessReport',
    },
  },
)
