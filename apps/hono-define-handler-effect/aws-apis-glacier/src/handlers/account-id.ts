import { Hono } from 'hono'
import {
  getAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler,
  putAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler,
  postAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler,
  deleteAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler,
  getAccountIdVaultsVaultNameLockPolicyHandler,
  postAccountIdVaultsVaultNameLockPolicyHandler,
  deleteAccountIdVaultsVaultNameLockPolicyHandler,
  postAccountIdVaultsVaultNameTagsOperationAddHandler,
  postAccountIdVaultsVaultNameLockPolicyLockIdHandler,
  getAccountIdVaultsVaultNameHandler,
  putAccountIdVaultsVaultNameHandler,
  deleteAccountIdVaultsVaultNameHandler,
  deleteAccountIdVaultsVaultNameArchivesArchiveIdHandler,
  getAccountIdVaultsVaultNameAccessPolicyHandler,
  putAccountIdVaultsVaultNameAccessPolicyHandler,
  deleteAccountIdVaultsVaultNameAccessPolicyHandler,
  getAccountIdVaultsVaultNameNotificationConfigurationHandler,
  putAccountIdVaultsVaultNameNotificationConfigurationHandler,
  deleteAccountIdVaultsVaultNameNotificationConfigurationHandler,
  getAccountIdVaultsVaultNameJobsJobIdHandler,
  getAccountIdPoliciesDataRetrievalHandler,
  putAccountIdPoliciesDataRetrievalHandler,
  getAccountIdVaultsVaultNameJobsJobIdOutputHandler,
  getAccountIdVaultsVaultNameJobsHandler,
  postAccountIdVaultsVaultNameJobsHandler,
  getAccountIdVaultsVaultNameMultipartUploadsHandler,
  postAccountIdVaultsVaultNameMultipartUploadsHandler,
  getAccountIdProvisionedCapacityHandler,
  postAccountIdProvisionedCapacityHandler,
  getAccountIdVaultsVaultNameTagsHandler,
  getAccountIdVaultsHandler,
  postAccountIdVaultsVaultNameTagsOperationRemoveHandler,
  postAccountIdVaultsVaultNameArchivesHandler,
} from '../routes'

export const accountIdHandler = new Hono()
  .get(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    getAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    putAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    postAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    deleteAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:accountId/vaults/:vaultName/lock-policy',
    getAccountIdVaultsVaultNameLockPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/vaults/:vaultName/lock-policy',
    postAccountIdVaultsVaultNameLockPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:accountId/vaults/:vaultName/lock-policy',
    deleteAccountIdVaultsVaultNameLockPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/vaults/:vaultName/tags#operation=add',
    postAccountIdVaultsVaultNameTagsOperationAddHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:accountId/vaults/:vaultName/lock-policy/:lockId',
    postAccountIdVaultsVaultNameLockPolicyLockIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName',
    getAccountIdVaultsVaultNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:accountId/vaults/:vaultName',
    putAccountIdVaultsVaultNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:accountId/vaults/:vaultName',
    deleteAccountIdVaultsVaultNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:accountId/vaults/:vaultName/archives/:archiveId',
    deleteAccountIdVaultsVaultNameArchivesArchiveIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/access-policy',
    getAccountIdVaultsVaultNameAccessPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:accountId/vaults/:vaultName/access-policy',
    putAccountIdVaultsVaultNameAccessPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:accountId/vaults/:vaultName/access-policy',
    deleteAccountIdVaultsVaultNameAccessPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/notification-configuration',
    getAccountIdVaultsVaultNameNotificationConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:accountId/vaults/:vaultName/notification-configuration',
    putAccountIdVaultsVaultNameNotificationConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/:accountId/vaults/:vaultName/notification-configuration',
    deleteAccountIdVaultsVaultNameNotificationConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs/:jobId',
    getAccountIdVaultsVaultNameJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/policies/data-retrieval',
    getAccountIdPoliciesDataRetrievalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:accountId/policies/data-retrieval',
    putAccountIdPoliciesDataRetrievalHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs/:jobId/output',
    getAccountIdVaultsVaultNameJobsJobIdOutputHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs',
    getAccountIdVaultsVaultNameJobsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/vaults/:vaultName/jobs',
    postAccountIdVaultsVaultNameJobsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/multipart-uploads',
    getAccountIdVaultsVaultNameMultipartUploadsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/vaults/:vaultName/multipart-uploads',
    postAccountIdVaultsVaultNameMultipartUploadsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/provisioned-capacity',
    getAccountIdProvisionedCapacityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/provisioned-capacity',
    postAccountIdProvisionedCapacityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults/:vaultName/tags',
    getAccountIdVaultsVaultNameTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:accountId/vaults',
    getAccountIdVaultsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:accountId/vaults/:vaultName/tags#operation=remove',
    postAccountIdVaultsVaultNameTagsOperationRemoveHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:accountId/vaults/:vaultName/archives',
    postAccountIdVaultsVaultNameArchivesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
