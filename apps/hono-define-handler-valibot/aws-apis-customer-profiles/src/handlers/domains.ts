import { Hono } from 'hono'
import {
  postDomainsDomainNameProfilesKeysHandler,
  getDomainsDomainNameHandler,
  putDomainsDomainNameHandler,
  postDomainsDomainNameHandler,
  deleteDomainsDomainNameHandler,
  postDomainsDomainNameWorkflowsIntegrationsHandler,
  putDomainsDomainNameProfilesHandler,
  postDomainsDomainNameProfilesHandler,
  postDomainsDomainNameIntegrationsDeleteHandler,
  postDomainsDomainNameProfilesDeleteHandler,
  postDomainsDomainNameProfilesKeysDeleteHandler,
  postDomainsDomainNameProfilesObjectsDeleteHandler,
  getDomainsDomainNameObjectTypesObjectTypeNameHandler,
  putDomainsDomainNameObjectTypesObjectTypeNameHandler,
  deleteDomainsDomainNameObjectTypesObjectTypeNameHandler,
  getDomainsDomainNameWorkflowsWorkflowIdHandler,
  deleteDomainsDomainNameWorkflowsWorkflowIdHandler,
  postDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewHandler,
  getDomainsDomainNameIdentityResolutionJobsJobIdHandler,
  getDomainsDomainNameIntegrationsHandler,
  putDomainsDomainNameIntegrationsHandler,
  postDomainsDomainNameIntegrationsHandler,
  getDomainsDomainNameMatchesHandler,
  getDomainsDomainNameWorkflowsWorkflowIdStepsHandler,
  getDomainsHandler,
  getDomainsDomainNameIdentityResolutionJobsHandler,
  getDomainsDomainNameObjectTypesHandler,
  putDomainsDomainNameProfilesObjectsHandler,
  postDomainsDomainNameProfilesObjectsHandler,
  postDomainsDomainNameWorkflowsHandler,
  postDomainsDomainNameProfilesObjectsMergeHandler,
  postDomainsDomainNameProfilesSearchHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .post(
    '/domains/:DomainName/profiles/keys',
    postDomainsDomainNameProfilesKeysHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName',
    getDomainsDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:DomainName',
    putDomainsDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName',
    postDomainsDomainNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:DomainName',
    deleteDomainsDomainNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/workflows/integrations',
    postDomainsDomainNameWorkflowsIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:DomainName/profiles',
    putDomainsDomainNameProfilesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles',
    postDomainsDomainNameProfilesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/integrations/delete',
    postDomainsDomainNameIntegrationsDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/delete',
    postDomainsDomainNameProfilesDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/keys/delete',
    postDomainsDomainNameProfilesKeysDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/objects/delete',
    postDomainsDomainNameProfilesObjectsDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    getDomainsDomainNameObjectTypesObjectTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    putDomainsDomainNameObjectTypesObjectTypeNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    deleteDomainsDomainNameObjectTypesObjectTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId',
    getDomainsDomainNameWorkflowsWorkflowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:DomainName/workflows/:WorkflowId',
    deleteDomainsDomainNameWorkflowsWorkflowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/identity-resolution-jobs/auto-merging-preview',
    postDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs/:JobId',
    getDomainsDomainNameIdentityResolutionJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/integrations',
    getDomainsDomainNameIntegrationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:DomainName/integrations',
    putDomainsDomainNameIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/integrations',
    postDomainsDomainNameIntegrationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/matches',
    getDomainsDomainNameMatchesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId/steps',
    getDomainsDomainNameWorkflowsWorkflowIdStepsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains',
    getDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs',
    getDomainsDomainNameIdentityResolutionJobsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:DomainName/object-types',
    getDomainsDomainNameObjectTypesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:DomainName/profiles/objects',
    putDomainsDomainNameProfilesObjectsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/objects',
    postDomainsDomainNameProfilesObjectsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/workflows',
    postDomainsDomainNameWorkflowsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/objects/merge',
    postDomainsDomainNameProfilesObjectsMergeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:DomainName/profiles/search',
    postDomainsDomainNameProfilesSearchHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
