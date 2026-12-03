import { Hono } from 'hono'
import {
  getBackupVaultsBackupVaultNameHandler,
  putBackupVaultsBackupVaultNameHandler,
  deleteBackupVaultsBackupVaultNameHandler,
  getBackupVaultsBackupVaultNameAccessPolicyHandler,
  putBackupVaultsBackupVaultNameAccessPolicyHandler,
  deleteBackupVaultsBackupVaultNameAccessPolicyHandler,
  putBackupVaultsBackupVaultNameVaultLockHandler,
  deleteBackupVaultsBackupVaultNameVaultLockHandler,
  getBackupVaultsBackupVaultNameNotificationConfigurationHandler,
  putBackupVaultsBackupVaultNameNotificationConfigurationHandler,
  deleteBackupVaultsBackupVaultNameNotificationConfigurationHandler,
  getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler,
  postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler,
  deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler,
  postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateHandler,
  deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationHandler,
  getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataHandler,
  getBackupVaultsIndexHandler,
  getBackupVaultsBackupVaultNameRecoveryPointsIndexHandler,
} from '../routes'

export const backupVaultsHandler = new Hono()
  .get(
    '/backup-vaults/:backupVaultName',
    getBackupVaultsBackupVaultNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup-vaults/:backupVaultName',
    putBackupVaultsBackupVaultNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backup-vaults/:backupVaultName',
    deleteBackupVaultsBackupVaultNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup-vaults/:backupVaultName/access-policy',
    getBackupVaultsBackupVaultNameAccessPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup-vaults/:backupVaultName/access-policy',
    putBackupVaultsBackupVaultNameAccessPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backup-vaults/:backupVaultName/access-policy',
    deleteBackupVaultsBackupVaultNameAccessPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup-vaults/:backupVaultName/vault-lock',
    putBackupVaultsBackupVaultNameVaultLockHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backup-vaults/:backupVaultName/vault-lock',
    deleteBackupVaultsBackupVaultNameVaultLockHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup-vaults/:backupVaultName/notification-configuration',
    getBackupVaultsBackupVaultNameNotificationConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/backup-vaults/:backupVaultName/notification-configuration',
    putBackupVaultsBackupVaultNameNotificationConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/backup-vaults/:backupVaultName/notification-configuration',
    deleteBackupVaultsBackupVaultNameNotificationConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/disassociate',
    postBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnDisassociateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/parentAssociation',
    deleteBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnParentAssociationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/restore-metadata',
    getBackupVaultsBackupVaultNameRecoveryPointsRecoveryPointArnRestoreMetadataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/backup-vaults/',
    getBackupVaultsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup-vaults/:backupVaultName/recovery-points/',
    getBackupVaultsBackupVaultNameRecoveryPointsIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
