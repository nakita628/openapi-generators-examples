import { Hono } from 'hono'
import {
  getV1KeyRetrieveLegacySecretKeyHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameAnnotateHandler,
  postV1NameMigrateHandler,
  postV1ParentAssessmentsHandler,
  getV1ParentFirewallpoliciesHandler,
  postV1ParentFirewallpoliciesHandler,
  getV1ParentKeysHandler,
  postV1ParentKeysHandler,
  getV1ParentMembershipsHandler,
  getV1ParentRelatedaccountgroupsHandler,
  postV1ProjectRelatedaccountgroupmembershipsSearchHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:key:retrieveLegacySecretKey',
    getV1KeyRetrieveLegacySecretKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:annotate',
    postV1NameAnnotateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:migrate',
    postV1NameMigrateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/assessments',
    postV1ParentAssessmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/firewallpolicies',
    getV1ParentFirewallpoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/firewallpolicies',
    postV1ParentFirewallpoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/keys',
    getV1ParentKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/keys',
    postV1ParentKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/memberships',
    getV1ParentMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/relatedaccountgroups',
    getV1ParentRelatedaccountgroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:project/relatedaccountgroupmemberships:search',
    postV1ProjectRelatedaccountgroupmembershipsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
