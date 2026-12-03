import { Hono } from 'hono'
import {
  getOwnerOwnerIDContextContextDecisionHandler,
  postOwnerOwnerIDContextContextDecisionHandler,
  getOwnerOwnerIDContextContextDecisionSettingsHandler,
  patchOwnerOwnerIDContextContextDecisionSettingsHandler,
  getOwnerOwnerIDContextContextDecisionDecisionIDHandler,
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler,
  getOwnerOwnerIDContextContextPolicyBundleHandler,
  postOwnerOwnerIDContextContextPolicyBundleHandler,
  getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler,
} from '../routes'

export const ownerHandler = new Hono()
  .get(
    '/owner/:ownerID/context/:context/decision',
    getOwnerOwnerIDContextContextDecisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/owner/:ownerID/context/:context/decision',
    postOwnerOwnerIDContextContextDecisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owner/:ownerID/context/:context/decision/settings',
    getOwnerOwnerIDContextContextDecisionSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/owner/:ownerID/context/:context/decision/settings',
    patchOwnerOwnerIDContextContextDecisionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID',
    getOwnerOwnerIDContextContextDecisionDecisionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle',
    getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle',
    getOwnerOwnerIDContextContextPolicyBundleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/owner/:ownerID/context/:context/policy-bundle',
    postOwnerOwnerIDContextContextPolicyBundleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle/:policyName',
    getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
