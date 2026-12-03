import { Hono } from 'hono'
import {
  postClustersNameEncryptionConfigAssociateHandler,
  postClustersNameIdentityProviderConfigsAssociateHandler,
  getClustersNameAddonsHandler,
  postClustersNameAddonsHandler,
  getClustersHandler,
  postClustersHandler,
  getClustersNameFargateProfilesHandler,
  postClustersNameFargateProfilesHandler,
  getClustersNameNodeGroupsHandler,
  postClustersNameNodeGroupsHandler,
  getClustersNameAddonsAddonNameHandler,
  deleteClustersNameAddonsAddonNameHandler,
  getClustersNameHandler,
  deleteClustersNameHandler,
  getClustersNameFargateProfilesFargateProfileNameHandler,
  deleteClustersNameFargateProfilesFargateProfileNameHandler,
  getClustersNameNodeGroupsNodegroupNameHandler,
  deleteClustersNameNodeGroupsNodegroupNameHandler,
  postClustersNameIdentityProviderConfigsDescribeHandler,
  getClustersNameUpdatesUpdateIdHandler,
  postClustersNameIdentityProviderConfigsDisassociateHandler,
  getClustersNameIdentityProviderConfigsHandler,
  getClustersNameUpdatesHandler,
  postClustersNameUpdatesHandler,
  postClustersNameAddonsAddonNameUpdateHandler,
  postClustersNameUpdateConfigHandler,
  postClustersNameNodeGroupsNodegroupNameUpdateConfigHandler,
  postClustersNameNodeGroupsNodegroupNameUpdateVersionHandler,
} from '../routes'

export const clustersHandler = new Hono()
  .post(
    '/clusters/:name/encryption-config/associate',
    postClustersNameEncryptionConfigAssociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/identity-provider-configs/associate',
    postClustersNameIdentityProviderConfigsAssociateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:name/addons',
    getClustersNameAddonsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/addons',
    postClustersNameAddonsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters',
    getClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters',
    postClustersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/fargate-profiles',
    getClustersNameFargateProfilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/fargate-profiles',
    postClustersNameFargateProfilesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/node-groups',
    getClustersNameNodeGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/node-groups',
    postClustersNameNodeGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/addons/:addonName',
    getClustersNameAddonsAddonNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:name/addons/:addonName',
    deleteClustersNameAddonsAddonNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name',
    getClustersNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:name',
    deleteClustersNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/fargate-profiles/:fargateProfileName',
    getClustersNameFargateProfilesFargateProfileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:name/fargate-profiles/:fargateProfileName',
    deleteClustersNameFargateProfilesFargateProfileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/node-groups/:nodegroupName',
    getClustersNameNodeGroupsNodegroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:name/node-groups/:nodegroupName',
    deleteClustersNameNodeGroupsNodegroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/identity-provider-configs/describe',
    postClustersNameIdentityProviderConfigsDescribeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:name/updates/:updateId',
    getClustersNameUpdatesUpdateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/identity-provider-configs/disassociate',
    postClustersNameIdentityProviderConfigsDisassociateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/clusters/:name/identity-provider-configs',
    getClustersNameIdentityProviderConfigsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:name/updates',
    getClustersNameUpdatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/updates',
    postClustersNameUpdatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/addons/:addonName/update',
    postClustersNameAddonsAddonNameUpdateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/update-config',
    postClustersNameUpdateConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clusters/:name/node-groups/:nodegroupName/update-config',
    postClustersNameNodeGroupsNodegroupNameUpdateConfigHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/clusters/:name/node-groups/:nodegroupName/update-version',
    postClustersNameNodeGroupsNodegroupNameUpdateVersionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
