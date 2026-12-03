import { Hono } from 'hono'
import {
  getCoreNetworksHandler,
  postCoreNetworksHandler,
  getCoreNetworksCoreNetworkIdHandler,
  deleteCoreNetworksCoreNetworkIdHandler,
  patchCoreNetworksCoreNetworkIdHandler,
  deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdHandler,
  postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteHandler,
  getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdHandler,
  getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdHandler,
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler,
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler,
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsHandler,
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreHandler,
} from '../routes'

export const coreNetworksHandler = new Hono()
  .get(
    '/core-networks',
    getCoreNetworksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core-networks',
    postCoreNetworksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core-networks/:coreNetworkId',
    getCoreNetworksCoreNetworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core-networks/:coreNetworkId',
    deleteCoreNetworksCoreNetworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/core-networks/:coreNetworkId',
    patchCoreNetworksCoreNetworkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/core-networks/:coreNetworkId/core-network-policy-versions/:policyVersionId',
    deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/core-networks/:coreNetworkId/core-network-change-sets/:policyVersionId/execute',
    postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/core-networks/:coreNetworkId/core-network-change-events/:policyVersionId',
    getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/core-networks/:coreNetworkId/core-network-change-sets/:policyVersionId',
    getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/core-networks/:coreNetworkId/core-network-policy',
    getCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/core-networks/:coreNetworkId/core-network-policy',
    postCoreNetworksCoreNetworkIdCoreNetworkPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/core-networks/:coreNetworkId/core-network-policy-versions',
    getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/core-networks/:coreNetworkId/core-network-policy-versions/:policyVersionId/restore',
    postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
