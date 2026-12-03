import { Hono } from 'hono'
import {
  getAppsHandler,
  postAppsHandler,
  getAppsAppIdBackendenvironmentsHandler,
  postAppsAppIdBackendenvironmentsHandler,
  getAppsAppIdBranchesHandler,
  postAppsAppIdBranchesHandler,
  postAppsAppIdBranchesBranchNameDeploymentsHandler,
  getAppsAppIdDomainsHandler,
  postAppsAppIdDomainsHandler,
  getAppsAppIdWebhooksHandler,
  postAppsAppIdWebhooksHandler,
  getAppsAppIdHandler,
  postAppsAppIdHandler,
  deleteAppsAppIdHandler,
  getAppsAppIdBackendenvironmentsEnvironmentNameHandler,
  deleteAppsAppIdBackendenvironmentsEnvironmentNameHandler,
  getAppsAppIdBranchesBranchNameHandler,
  postAppsAppIdBranchesBranchNameHandler,
  deleteAppsAppIdBranchesBranchNameHandler,
  getAppsAppIdDomainsDomainNameHandler,
  postAppsAppIdDomainsDomainNameHandler,
  deleteAppsAppIdDomainsDomainNameHandler,
  getAppsAppIdBranchesBranchNameJobsJobIdHandler,
  deleteAppsAppIdBranchesBranchNameJobsJobIdHandler,
  postAppsAppIdAccesslogsHandler,
  getAppsAppIdBranchesBranchNameJobsJobIdArtifactsHandler,
  getAppsAppIdBranchesBranchNameJobsHandler,
  postAppsAppIdBranchesBranchNameJobsHandler,
  postAppsAppIdBranchesBranchNameDeploymentsStartHandler,
  deleteAppsAppIdBranchesBranchNameJobsJobIdStopHandler,
} from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps',
    postAppsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/backendenvironments',
    getAppsAppIdBackendenvironmentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/backendenvironments',
    postAppsAppIdBackendenvironmentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/branches',
    getAppsAppIdBranchesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/branches',
    postAppsAppIdBranchesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments',
    postAppsAppIdBranchesBranchNameDeploymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/domains',
    getAppsAppIdDomainsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/domains',
    postAppsAppIdDomainsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/webhooks',
    getAppsAppIdWebhooksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/webhooks',
    postAppsAppIdWebhooksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId',
    getAppsAppIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId',
    postAppsAppIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId',
    deleteAppsAppIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/backendenvironments/:environmentName',
    getAppsAppIdBackendenvironmentsEnvironmentNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/backendenvironments/:environmentName',
    deleteAppsAppIdBackendenvironmentsEnvironmentNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/branches/:branchName',
    getAppsAppIdBranchesBranchNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/branches/:branchName',
    postAppsAppIdBranchesBranchNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/branches/:branchName',
    deleteAppsAppIdBranchesBranchNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/domains/:domainName',
    getAppsAppIdDomainsDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/domains/:domainName',
    postAppsAppIdDomainsDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/domains/:domainName',
    deleteAppsAppIdDomainsDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    getAppsAppIdBranchesBranchNameJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    deleteAppsAppIdBranchesBranchNameJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accesslogs',
    postAppsAppIdAccesslogsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId/artifacts',
    getAppsAppIdBranchesBranchNameJobsJobIdArtifactsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs',
    getAppsAppIdBranchesBranchNameJobsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/branches/:branchName/jobs',
    postAppsAppIdBranchesBranchNameJobsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments/start',
    postAppsAppIdBranchesBranchNameDeploymentsStartHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId/stop',
    deleteAppsAppIdBranchesBranchNameJobsJobIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
