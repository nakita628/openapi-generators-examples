import { Hono } from 'hono'
import {
  getServicesHandler,
  postServicesHandler,
  getServicesServiceIdHandler,
  deleteServicesServiceIdHandler,
  patchServicesServiceIdHandler,
  postServicesServiceIdCachePurgeHandler,
  getServicesServiceIdDeploysHandler,
  postServicesServiceIdDeploysHandler,
  getServicesServiceIdDeploysDeployIdHandler,
  postServicesServiceIdDeploysDeployIdCancelHandler,
  postServicesServiceIdRollbackHandler,
  getServicesServiceIdEnvVarsHandler,
  putServicesServiceIdEnvVarsHandler,
  getServicesServiceIdEnvVarsEnvVarKeyHandler,
  putServicesServiceIdEnvVarsEnvVarKeyHandler,
  deleteServicesServiceIdEnvVarsEnvVarKeyHandler,
  getServicesServiceIdSecretFilesHandler,
  putServicesServiceIdSecretFilesHandler,
  getServicesServiceIdSecretFilesEnvVarKeyHandler,
  putServicesServiceIdSecretFilesEnvVarKeyHandler,
  deleteServicesServiceIdSecretFilesEnvVarKeyHandler,
  getServicesServiceIdEventsHandler,
  getServicesServiceIdHeadersHandler,
  putServicesServiceIdHeadersHandler,
  postServicesServiceIdHeadersHandler,
  deleteServicesServiceIdHeadersHeaderIdHandler,
  getServicesServiceIdRoutesHandler,
  putServicesServiceIdRoutesHandler,
  postServicesServiceIdRoutesHandler,
  deleteServicesServiceIdRoutesRouteIdHandler,
  patchServicesServiceIdRoutesRouteIdHandler,
  getServicesServiceIdCustomDomainsHandler,
  postServicesServiceIdCustomDomainsHandler,
  getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler,
  deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler,
  postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler,
  postServicesServiceIdSuspendHandler,
  postServicesServiceIdResumeHandler,
  postServicesServiceIdRestartHandler,
  postServicesServiceIdScaleHandler,
  putServicesServiceIdAutoscalingHandler,
  deleteServicesServiceIdAutoscalingHandler,
  postServicesServiceIdPreviewHandler,
  getServicesServiceIdJobsHandler,
  postServicesServiceIdJobsHandler,
  getServicesServiceIdJobsJobIdHandler,
  postServicesServiceIdJobsJobIdCancelHandler,
  getServicesServiceIdInstancesHandler,
  getServicesServiceIdOutboundIpsHandler,
} from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services',
    getServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services',
    postServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId',
    getServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId',
    deleteServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/services/:serviceId',
    patchServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/cache/purge',
    postServicesServiceIdCachePurgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/deploys',
    getServicesServiceIdDeploysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/deploys',
    postServicesServiceIdDeploysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/deploys/:deployId',
    getServicesServiceIdDeploysDeployIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/deploys/:deployId/cancel',
    postServicesServiceIdDeploysDeployIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/rollback',
    postServicesServiceIdRollbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/env-vars',
    getServicesServiceIdEnvVarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/env-vars',
    putServicesServiceIdEnvVarsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/env-vars/:envVarKey',
    getServicesServiceIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/env-vars/:envVarKey',
    putServicesServiceIdEnvVarsEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/env-vars/:envVarKey',
    deleteServicesServiceIdEnvVarsEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/secret-files',
    getServicesServiceIdSecretFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/secret-files',
    putServicesServiceIdSecretFilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/secret-files/:envVarKey',
    getServicesServiceIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/secret-files/:envVarKey',
    putServicesServiceIdSecretFilesEnvVarKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/secret-files/:envVarKey',
    deleteServicesServiceIdSecretFilesEnvVarKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/events',
    getServicesServiceIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/headers',
    getServicesServiceIdHeadersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/headers',
    putServicesServiceIdHeadersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/headers',
    postServicesServiceIdHeadersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/headers/:headerId',
    deleteServicesServiceIdHeadersHeaderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/routes',
    getServicesServiceIdRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/routes',
    putServicesServiceIdRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/routes',
    postServicesServiceIdRoutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/routes/:routeId',
    deleteServicesServiceIdRoutesRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/services/:serviceId/routes/:routeId',
    patchServicesServiceIdRoutesRouteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/custom-domains',
    getServicesServiceIdCustomDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/custom-domains',
    postServicesServiceIdCustomDomainsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/custom-domains/:customDomainNameOrID/verify',
    postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/suspend',
    postServicesServiceIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/resume',
    postServicesServiceIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/restart',
    postServicesServiceIdRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/scale',
    postServicesServiceIdScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:serviceId/autoscaling',
    putServicesServiceIdAutoscalingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:serviceId/autoscaling',
    deleteServicesServiceIdAutoscalingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/preview',
    postServicesServiceIdPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/jobs',
    getServicesServiceIdJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/jobs',
    postServicesServiceIdJobsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/jobs/:jobId',
    getServicesServiceIdJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/services/:serviceId/jobs/:jobId/cancel',
    postServicesServiceIdJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/instances',
    getServicesServiceIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:serviceId/outbound-ips',
    getServicesServiceIdOutboundIpsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
