import { Hono } from 'hono'
import {
  getApplicationsHandler,
  postApplicationsHandler,
  putApplicationsApplicationIdVersionsSemanticVersionHandler,
  postApplicationsApplicationIdChangesetsHandler,
  postApplicationsApplicationIdTemplatesHandler,
  getApplicationsApplicationIdHandler,
  deleteApplicationsApplicationIdHandler,
  patchApplicationsApplicationIdHandler,
  getApplicationsApplicationIdPolicyHandler,
  putApplicationsApplicationIdPolicyHandler,
  getApplicationsApplicationIdTemplatesTemplateIdHandler,
  getApplicationsApplicationIdDependenciesHandler,
  getApplicationsApplicationIdVersionsHandler,
  postApplicationsApplicationIdUnshareHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    getApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications',
    postApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/applications/:applicationId/versions/:semanticVersion',
    putApplicationsApplicationIdVersionsSemanticVersionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/applications/:applicationId/changesets',
    postApplicationsApplicationIdChangesetsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:applicationId/templates',
    postApplicationsApplicationIdTemplatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId',
    getApplicationsApplicationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/applications/:applicationId',
    deleteApplicationsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/applications/:applicationId',
    patchApplicationsApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId/policy',
    getApplicationsApplicationIdPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/applications/:applicationId/policy',
    putApplicationsApplicationIdPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId/templates/:templateId',
    getApplicationsApplicationIdTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId/dependencies',
    getApplicationsApplicationIdDependenciesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId/versions',
    getApplicationsApplicationIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:applicationId/unshare',
    postApplicationsApplicationIdUnshareHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
