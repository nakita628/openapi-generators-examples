import { initTRPC } from '@trpc/server'
import { XAmzTargetBaldrApiServiceCopyBackupToRegionRouter } from './x-amz-target-baldr-api-service-copy-backup-to-region'
import { XAmzTargetBaldrApiServiceCreateClusterRouter } from './x-amz-target-baldr-api-service-create-cluster'
import { XAmzTargetBaldrApiServiceCreateHsmRouter } from './x-amz-target-baldr-api-service-create-hsm'
import { XAmzTargetBaldrApiServiceDeleteBackupRouter } from './x-amz-target-baldr-api-service-delete-backup'
import { XAmzTargetBaldrApiServiceDeleteClusterRouter } from './x-amz-target-baldr-api-service-delete-cluster'
import { XAmzTargetBaldrApiServiceDeleteHsmRouter } from './x-amz-target-baldr-api-service-delete-hsm'
import { XAmzTargetBaldrApiServiceDescribeBackupsRouter } from './x-amz-target-baldr-api-service-describe-backups'
import { XAmzTargetBaldrApiServiceDescribeClustersRouter } from './x-amz-target-baldr-api-service-describe-clusters'
import { XAmzTargetBaldrApiServiceInitializeClusterRouter } from './x-amz-target-baldr-api-service-initialize-cluster'
import { XAmzTargetBaldrApiServiceListTagsRouter } from './x-amz-target-baldr-api-service-list-tags'
import { XAmzTargetBaldrApiServiceModifyBackupAttributesRouter } from './x-amz-target-baldr-api-service-modify-backup-attributes'
import { XAmzTargetBaldrApiServiceModifyClusterRouter } from './x-amz-target-baldr-api-service-modify-cluster'
import { XAmzTargetBaldrApiServiceRestoreBackupRouter } from './x-amz-target-baldr-api-service-restore-backup'
import { XAmzTargetBaldrApiServiceTagResourceRouter } from './x-amz-target-baldr-api-service-tag-resource'
import { XAmzTargetBaldrApiServiceUntagResourceRouter } from './x-amz-target-baldr-api-service-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetBaldrApiServiceCopyBackupToRegion: XAmzTargetBaldrApiServiceCopyBackupToRegionRouter,
  XAmzTargetBaldrApiServiceCreateCluster: XAmzTargetBaldrApiServiceCreateClusterRouter,
  XAmzTargetBaldrApiServiceCreateHsm: XAmzTargetBaldrApiServiceCreateHsmRouter,
  XAmzTargetBaldrApiServiceDeleteBackup: XAmzTargetBaldrApiServiceDeleteBackupRouter,
  XAmzTargetBaldrApiServiceDeleteCluster: XAmzTargetBaldrApiServiceDeleteClusterRouter,
  XAmzTargetBaldrApiServiceDeleteHsm: XAmzTargetBaldrApiServiceDeleteHsmRouter,
  XAmzTargetBaldrApiServiceDescribeBackups: XAmzTargetBaldrApiServiceDescribeBackupsRouter,
  XAmzTargetBaldrApiServiceDescribeClusters: XAmzTargetBaldrApiServiceDescribeClustersRouter,
  XAmzTargetBaldrApiServiceInitializeCluster: XAmzTargetBaldrApiServiceInitializeClusterRouter,
  XAmzTargetBaldrApiServiceListTags: XAmzTargetBaldrApiServiceListTagsRouter,
  XAmzTargetBaldrApiServiceModifyBackupAttributes:
    XAmzTargetBaldrApiServiceModifyBackupAttributesRouter,
  XAmzTargetBaldrApiServiceModifyCluster: XAmzTargetBaldrApiServiceModifyClusterRouter,
  XAmzTargetBaldrApiServiceRestoreBackup: XAmzTargetBaldrApiServiceRestoreBackupRouter,
  XAmzTargetBaldrApiServiceTagResource: XAmzTargetBaldrApiServiceTagResourceRouter,
  XAmzTargetBaldrApiServiceUntagResource: XAmzTargetBaldrApiServiceUntagResourceRouter,
})
