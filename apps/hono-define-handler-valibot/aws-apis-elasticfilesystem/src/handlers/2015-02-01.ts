import { Hono } from 'hono'
import {
  get20150201AccessPointsHandler,
  post20150201AccessPointsHandler,
  get20150201FileSystemsHandler,
  post20150201FileSystemsHandler,
  get20150201MountTargetsHandler,
  post20150201MountTargetsHandler,
  post20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler,
  delete20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler,
  post20150201CreateTagsFileSystemIdHandler,
  delete20150201AccessPointsAccessPointIdHandler,
  put20150201FileSystemsFileSystemIdHandler,
  delete20150201FileSystemsFileSystemIdHandler,
  get20150201FileSystemsFileSystemIdPolicyHandler,
  put20150201FileSystemsFileSystemIdPolicyHandler,
  delete20150201FileSystemsFileSystemIdPolicyHandler,
  delete20150201MountTargetsMountTargetIdHandler,
  post20150201DeleteTagsFileSystemIdHandler,
  get20150201AccountPreferencesHandler,
  put20150201AccountPreferencesHandler,
  get20150201FileSystemsFileSystemIdBackupPolicyHandler,
  put20150201FileSystemsFileSystemIdBackupPolicyHandler,
  get20150201FileSystemsFileSystemIdLifecycleConfigurationHandler,
  put20150201FileSystemsFileSystemIdLifecycleConfigurationHandler,
  get20150201MountTargetsMountTargetIdSecurityGroupsHandler,
  put20150201MountTargetsMountTargetIdSecurityGroupsHandler,
  get20150201FileSystemsReplicationConfigurationsHandler,
  get20150201TagsFileSystemIdIndexHandler,
  get20150201ResourceTagsResourceIdHandler,
  post20150201ResourceTagsResourceIdHandler,
  delete20150201ResourceTagsResourceIdTagKeysHandler,
} from '../routes'

export const _20150201Handler = new Hono()
  .get(
    '/2015-02-01/access-points',
    get20150201AccessPointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/access-points',
    post20150201AccessPointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/file-systems',
    get20150201FileSystemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/file-systems',
    post20150201FileSystemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/mount-targets',
    get20150201MountTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/mount-targets',
    post20150201MountTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration',
    post20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration',
    delete20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2015-02-01/create-tags/:FileSystemId',
    post20150201CreateTagsFileSystemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-02-01/access-points/:AccessPointId',
    delete20150201AccessPointsAccessPointIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-02-01/file-systems/:FileSystemId',
    put20150201FileSystemsFileSystemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-02-01/file-systems/:FileSystemId',
    delete20150201FileSystemsFileSystemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/file-systems/:FileSystemId/policy',
    get20150201FileSystemsFileSystemIdPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-02-01/file-systems/:FileSystemId/policy',
    put20150201FileSystemsFileSystemIdPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-02-01/file-systems/:FileSystemId/policy',
    delete20150201FileSystemsFileSystemIdPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-02-01/mount-targets/:MountTargetId',
    delete20150201MountTargetsMountTargetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/delete-tags/:FileSystemId',
    post20150201DeleteTagsFileSystemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/account-preferences',
    get20150201AccountPreferencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-02-01/account-preferences',
    put20150201AccountPreferencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/file-systems/:FileSystemId/backup-policy',
    get20150201FileSystemsFileSystemIdBackupPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-02-01/file-systems/:FileSystemId/backup-policy',
    put20150201FileSystemsFileSystemIdBackupPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration',
    get20150201FileSystemsFileSystemIdLifecycleConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration',
    put20150201FileSystemsFileSystemIdLifecycleConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2015-02-01/mount-targets/:MountTargetId/security-groups',
    get20150201MountTargetsMountTargetIdSecurityGroupsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-02-01/mount-targets/:MountTargetId/security-groups',
    put20150201MountTargetsMountTargetIdSecurityGroupsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2015-02-01/file-systems/replication-configurations',
    get20150201FileSystemsReplicationConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/tags/:FileSystemId/',
    get20150201TagsFileSystemIdIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-02-01/resource-tags/:ResourceId',
    get20150201ResourceTagsResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-02-01/resource-tags/:ResourceId',
    post20150201ResourceTagsResourceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-02-01/resource-tags/:ResourceId#tagKeys',
    delete20150201ResourceTagsResourceIdTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
