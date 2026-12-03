import { Hono } from 'hono'
import {
  getSitesHandler,
  postSitesHandler,
  getSitesFrameworksHandler,
  getSitesSpecificationsHandler,
  getSitesSiteIdHandler,
  putSitesSiteIdHandler,
  deleteSitesSiteIdHandler,
  patchSitesSiteIdDeploymentHandler,
  getSitesSiteIdDeploymentsHandler,
  postSitesSiteIdDeploymentsHandler,
  postSitesSiteIdDeploymentsDuplicateHandler,
  postSitesSiteIdDeploymentsTemplateHandler,
  postSitesSiteIdDeploymentsVcsHandler,
  getSitesSiteIdDeploymentsDeploymentIdHandler,
  deleteSitesSiteIdDeploymentsDeploymentIdHandler,
  getSitesSiteIdDeploymentsDeploymentIdDownloadHandler,
  patchSitesSiteIdDeploymentsDeploymentIdStatusHandler,
  getSitesSiteIdLogsHandler,
  getSitesSiteIdLogsLogIdHandler,
  deleteSitesSiteIdLogsLogIdHandler,
  getSitesSiteIdVariablesHandler,
  postSitesSiteIdVariablesHandler,
  getSitesSiteIdVariablesVariableIdHandler,
  putSitesSiteIdVariablesVariableIdHandler,
  deleteSitesSiteIdVariablesVariableIdHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    getSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites',
    postSitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/frameworks',
    getSitesFrameworksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/specifications',
    getSitesSpecificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId',
    getSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:siteId',
    putSitesSiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteId',
    deleteSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:siteId/deployment',
    patchSitesSiteIdDeploymentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/deployments',
    getSitesSiteIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteId/deployments',
    postSitesSiteIdDeploymentsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteId/deployments/duplicate',
    postSitesSiteIdDeploymentsDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteId/deployments/template',
    postSitesSiteIdDeploymentsTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteId/deployments/vcs',
    postSitesSiteIdDeploymentsVcsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId',
    getSitesSiteIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteId/deployments/:deploymentId',
    deleteSitesSiteIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId/download',
    getSitesSiteIdDeploymentsDeploymentIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:siteId/deployments/:deploymentId/status',
    patchSitesSiteIdDeploymentsDeploymentIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/logs',
    getSitesSiteIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/logs/:logId',
    getSitesSiteIdLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteId/logs/:logId',
    deleteSitesSiteIdLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/variables',
    getSitesSiteIdVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:siteId/variables',
    postSitesSiteIdVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:siteId/variables/:variableId',
    getSitesSiteIdVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:siteId/variables/:variableId',
    putSitesSiteIdVariablesVariableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:siteId/variables/:variableId',
    deleteSitesSiteIdVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
