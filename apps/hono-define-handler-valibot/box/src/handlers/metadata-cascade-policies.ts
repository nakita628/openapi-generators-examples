import { Hono } from 'hono'
import {
  getMetadataCascadePoliciesHandler,
  postMetadataCascadePoliciesHandler,
  getMetadataCascadePoliciesMetadataCascadePolicyIdHandler,
  deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler,
  postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler,
} from '../routes'

export const metadataCascadePoliciesHandler = new Hono()
  .get(
    '/metadata_cascade_policies',
    getMetadataCascadePoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_cascade_policies',
    postMetadataCascadePoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    getMetadataCascadePoliciesMetadataCascadePolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_cascade_policies/:metadata_cascade_policy_id/apply',
    postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
