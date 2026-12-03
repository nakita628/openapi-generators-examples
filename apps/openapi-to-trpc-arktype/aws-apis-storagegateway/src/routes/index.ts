import { initTRPC } from '@trpc/server'
import { XAmzTargetStorageGateway20130630ActivateGatewayRouter } from './x-amz-target-storage-gateway20130630-activate-gateway'
import { XAmzTargetStorageGateway20130630AddCacheRouter } from './x-amz-target-storage-gateway20130630-add-cache'
import { XAmzTargetStorageGateway20130630AddTagsToResourceRouter } from './x-amz-target-storage-gateway20130630-add-tags-to-resource'
import { XAmzTargetStorageGateway20130630AddUploadBufferRouter } from './x-amz-target-storage-gateway20130630-add-upload-buffer'
import { XAmzTargetStorageGateway20130630AddWorkingStorageRouter } from './x-amz-target-storage-gateway20130630-add-working-storage'
import { XAmzTargetStorageGateway20130630AssignTapePoolRouter } from './x-amz-target-storage-gateway20130630-assign-tape-pool'
import { XAmzTargetStorageGateway20130630AssociateFileSystemRouter } from './x-amz-target-storage-gateway20130630-associate-file-system'
import { XAmzTargetStorageGateway20130630AttachVolumeRouter } from './x-amz-target-storage-gateway20130630-attach-volume'
import { XAmzTargetStorageGateway20130630CancelArchivalRouter } from './x-amz-target-storage-gateway20130630-cancel-archival'
import { XAmzTargetStorageGateway20130630CancelRetrievalRouter } from './x-amz-target-storage-gateway20130630-cancel-retrieval'
import { XAmzTargetStorageGateway20130630CreateCachediSCSIVolumeRouter } from './x-amz-target-storage-gateway20130630-create-cachedi-scsi-volume'
import { XAmzTargetStorageGateway20130630CreateNFSFileShareRouter } from './x-amz-target-storage-gateway20130630-create-nfs-file-share'
import { XAmzTargetStorageGateway20130630CreateSMBFileShareRouter } from './x-amz-target-storage-gateway20130630-create-smb-file-share'
import { XAmzTargetStorageGateway20130630CreateSnapshotRouter } from './x-amz-target-storage-gateway20130630-create-snapshot'
import { XAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointRouter } from './x-amz-target-storage-gateway20130630-create-snapshot-from-volume-recovery-point'
import { XAmzTargetStorageGateway20130630CreateStorediSCSIVolumeRouter } from './x-amz-target-storage-gateway20130630-create-storedi-scsi-volume'
import { XAmzTargetStorageGateway20130630CreateTapePoolRouter } from './x-amz-target-storage-gateway20130630-create-tape-pool'
import { XAmzTargetStorageGateway20130630CreateTapeWithBarcodeRouter } from './x-amz-target-storage-gateway20130630-create-tape-with-barcode'
import { XAmzTargetStorageGateway20130630CreateTapesRouter } from './x-amz-target-storage-gateway20130630-create-tapes'
import { XAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyRouter } from './x-amz-target-storage-gateway20130630-delete-automatic-tape-creation-policy'
import { XAmzTargetStorageGateway20130630DeleteBandwidthRateLimitRouter } from './x-amz-target-storage-gateway20130630-delete-bandwidth-rate-limit'
import { XAmzTargetStorageGateway20130630DeleteChapCredentialsRouter } from './x-amz-target-storage-gateway20130630-delete-chap-credentials'
import { XAmzTargetStorageGateway20130630DeleteFileShareRouter } from './x-amz-target-storage-gateway20130630-delete-file-share'
import { XAmzTargetStorageGateway20130630DeleteGatewayRouter } from './x-amz-target-storage-gateway20130630-delete-gateway'
import { XAmzTargetStorageGateway20130630DeleteSnapshotScheduleRouter } from './x-amz-target-storage-gateway20130630-delete-snapshot-schedule'
import { XAmzTargetStorageGateway20130630DeleteTapeRouter } from './x-amz-target-storage-gateway20130630-delete-tape'
import { XAmzTargetStorageGateway20130630DeleteTapeArchiveRouter } from './x-amz-target-storage-gateway20130630-delete-tape-archive'
import { XAmzTargetStorageGateway20130630DeleteTapePoolRouter } from './x-amz-target-storage-gateway20130630-delete-tape-pool'
import { XAmzTargetStorageGateway20130630DeleteVolumeRouter } from './x-amz-target-storage-gateway20130630-delete-volume'
import { XAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestRouter } from './x-amz-target-storage-gateway20130630-describe-availability-monitor-test'
import { XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitRouter } from './x-amz-target-storage-gateway20130630-describe-bandwidth-rate-limit'
import { XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleRouter } from './x-amz-target-storage-gateway20130630-describe-bandwidth-rate-limit-schedule'
import { XAmzTargetStorageGateway20130630DescribeCacheRouter } from './x-amz-target-storage-gateway20130630-describe-cache'
import { XAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesRouter } from './x-amz-target-storage-gateway20130630-describe-cachedi-scsi-volumes'
import { XAmzTargetStorageGateway20130630DescribeChapCredentialsRouter } from './x-amz-target-storage-gateway20130630-describe-chap-credentials'
import { XAmzTargetStorageGateway20130630DescribeFileSystemAssociationsRouter } from './x-amz-target-storage-gateway20130630-describe-file-system-associations'
import { XAmzTargetStorageGateway20130630DescribeGatewayInformationRouter } from './x-amz-target-storage-gateway20130630-describe-gateway-information'
import { XAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeRouter } from './x-amz-target-storage-gateway20130630-describe-maintenance-start-time'
import { XAmzTargetStorageGateway20130630DescribeNFSFileSharesRouter } from './x-amz-target-storage-gateway20130630-describe-nfs-file-shares'
import { XAmzTargetStorageGateway20130630DescribeSMBFileSharesRouter } from './x-amz-target-storage-gateway20130630-describe-smb-file-shares'
import { XAmzTargetStorageGateway20130630DescribeSMBSettingsRouter } from './x-amz-target-storage-gateway20130630-describe-smb-settings'
import { XAmzTargetStorageGateway20130630DescribeSnapshotScheduleRouter } from './x-amz-target-storage-gateway20130630-describe-snapshot-schedule'
import { XAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesRouter } from './x-amz-target-storage-gateway20130630-describe-storedi-scsi-volumes'
import { XAmzTargetStorageGateway20130630DescribeTapeArchivesRouter } from './x-amz-target-storage-gateway20130630-describe-tape-archives'
import { XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter } from './x-amz-target-storage-gateway20130630-describe-tape-recovery-points'
import { XAmzTargetStorageGateway20130630DescribeTapesRouter } from './x-amz-target-storage-gateway20130630-describe-tapes'
import { XAmzTargetStorageGateway20130630DescribeUploadBufferRouter } from './x-amz-target-storage-gateway20130630-describe-upload-buffer'
import { XAmzTargetStorageGateway20130630DescribeVTLDevicesRouter } from './x-amz-target-storage-gateway20130630-describe-vtl-devices'
import { XAmzTargetStorageGateway20130630DescribeWorkingStorageRouter } from './x-amz-target-storage-gateway20130630-describe-working-storage'
import { XAmzTargetStorageGateway20130630DetachVolumeRouter } from './x-amz-target-storage-gateway20130630-detach-volume'
import { XAmzTargetStorageGateway20130630DisableGatewayRouter } from './x-amz-target-storage-gateway20130630-disable-gateway'
import { XAmzTargetStorageGateway20130630DisassociateFileSystemRouter } from './x-amz-target-storage-gateway20130630-disassociate-file-system'
import { XAmzTargetStorageGateway20130630JoinDomainRouter } from './x-amz-target-storage-gateway20130630-join-domain'
import { XAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesRouter } from './x-amz-target-storage-gateway20130630-list-automatic-tape-creation-policies'
import { XAmzTargetStorageGateway20130630ListFileSharesRouter } from './x-amz-target-storage-gateway20130630-list-file-shares'
import { XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter } from './x-amz-target-storage-gateway20130630-list-file-system-associations'
import { XAmzTargetStorageGateway20130630ListGatewaysRouter } from './x-amz-target-storage-gateway20130630-list-gateways'
import { XAmzTargetStorageGateway20130630ListLocalDisksRouter } from './x-amz-target-storage-gateway20130630-list-local-disks'
import { XAmzTargetStorageGateway20130630ListTagsForResourceRouter } from './x-amz-target-storage-gateway20130630-list-tags-for-resource'
import { XAmzTargetStorageGateway20130630ListTapePoolsRouter } from './x-amz-target-storage-gateway20130630-list-tape-pools'
import { XAmzTargetStorageGateway20130630ListTapesRouter } from './x-amz-target-storage-gateway20130630-list-tapes'
import { XAmzTargetStorageGateway20130630ListVolumeInitiatorsRouter } from './x-amz-target-storage-gateway20130630-list-volume-initiators'
import { XAmzTargetStorageGateway20130630ListVolumeRecoveryPointsRouter } from './x-amz-target-storage-gateway20130630-list-volume-recovery-points'
import { XAmzTargetStorageGateway20130630ListVolumesRouter } from './x-amz-target-storage-gateway20130630-list-volumes'
import { XAmzTargetStorageGateway20130630NotifyWhenUploadedRouter } from './x-amz-target-storage-gateway20130630-notify-when-uploaded'
import { XAmzTargetStorageGateway20130630RefreshCacheRouter } from './x-amz-target-storage-gateway20130630-refresh-cache'
import { XAmzTargetStorageGateway20130630RemoveTagsFromResourceRouter } from './x-amz-target-storage-gateway20130630-remove-tags-from-resource'
import { XAmzTargetStorageGateway20130630ResetCacheRouter } from './x-amz-target-storage-gateway20130630-reset-cache'
import { XAmzTargetStorageGateway20130630RetrieveTapeArchiveRouter } from './x-amz-target-storage-gateway20130630-retrieve-tape-archive'
import { XAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointRouter } from './x-amz-target-storage-gateway20130630-retrieve-tape-recovery-point'
import { XAmzTargetStorageGateway20130630SetLocalConsolePasswordRouter } from './x-amz-target-storage-gateway20130630-set-local-console-password'
import { XAmzTargetStorageGateway20130630SetSMBGuestPasswordRouter } from './x-amz-target-storage-gateway20130630-set-smb-guest-password'
import { XAmzTargetStorageGateway20130630ShutdownGatewayRouter } from './x-amz-target-storage-gateway20130630-shutdown-gateway'
import { XAmzTargetStorageGateway20130630StartAvailabilityMonitorTestRouter } from './x-amz-target-storage-gateway20130630-start-availability-monitor-test'
import { XAmzTargetStorageGateway20130630StartGatewayRouter } from './x-amz-target-storage-gateway20130630-start-gateway'
import { XAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyRouter } from './x-amz-target-storage-gateway20130630-update-automatic-tape-creation-policy'
import { XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitRouter } from './x-amz-target-storage-gateway20130630-update-bandwidth-rate-limit'
import { XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleRouter } from './x-amz-target-storage-gateway20130630-update-bandwidth-rate-limit-schedule'
import { XAmzTargetStorageGateway20130630UpdateChapCredentialsRouter } from './x-amz-target-storage-gateway20130630-update-chap-credentials'
import { XAmzTargetStorageGateway20130630UpdateFileSystemAssociationRouter } from './x-amz-target-storage-gateway20130630-update-file-system-association'
import { XAmzTargetStorageGateway20130630UpdateGatewayInformationRouter } from './x-amz-target-storage-gateway20130630-update-gateway-information'
import { XAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowRouter } from './x-amz-target-storage-gateway20130630-update-gateway-software-now'
import { XAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeRouter } from './x-amz-target-storage-gateway20130630-update-maintenance-start-time'
import { XAmzTargetStorageGateway20130630UpdateNFSFileShareRouter } from './x-amz-target-storage-gateway20130630-update-nfs-file-share'
import { XAmzTargetStorageGateway20130630UpdateSMBFileShareRouter } from './x-amz-target-storage-gateway20130630-update-smb-file-share'
import { XAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityRouter } from './x-amz-target-storage-gateway20130630-update-smb-file-share-visibility'
import { XAmzTargetStorageGateway20130630UpdateSMBLocalGroupsRouter } from './x-amz-target-storage-gateway20130630-update-smb-local-groups'
import { XAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyRouter } from './x-amz-target-storage-gateway20130630-update-smb-security-strategy'
import { XAmzTargetStorageGateway20130630UpdateSnapshotScheduleRouter } from './x-amz-target-storage-gateway20130630-update-snapshot-schedule'
import { XAmzTargetStorageGateway20130630UpdateVTLDeviceTypeRouter } from './x-amz-target-storage-gateway20130630-update-vtl-device-type'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetStorageGateway20130630ActivateGateway:
    XAmzTargetStorageGateway20130630ActivateGatewayRouter,
  XAmzTargetStorageGateway20130630AddCache: XAmzTargetStorageGateway20130630AddCacheRouter,
  XAmzTargetStorageGateway20130630AddTagsToResource:
    XAmzTargetStorageGateway20130630AddTagsToResourceRouter,
  XAmzTargetStorageGateway20130630AddUploadBuffer:
    XAmzTargetStorageGateway20130630AddUploadBufferRouter,
  XAmzTargetStorageGateway20130630AddWorkingStorage:
    XAmzTargetStorageGateway20130630AddWorkingStorageRouter,
  XAmzTargetStorageGateway20130630AssignTapePool:
    XAmzTargetStorageGateway20130630AssignTapePoolRouter,
  XAmzTargetStorageGateway20130630AssociateFileSystem:
    XAmzTargetStorageGateway20130630AssociateFileSystemRouter,
  XAmzTargetStorageGateway20130630AttachVolume: XAmzTargetStorageGateway20130630AttachVolumeRouter,
  XAmzTargetStorageGateway20130630CancelArchival:
    XAmzTargetStorageGateway20130630CancelArchivalRouter,
  XAmzTargetStorageGateway20130630CancelRetrieval:
    XAmzTargetStorageGateway20130630CancelRetrievalRouter,
  XAmzTargetStorageGateway20130630CreateCachediSCSIVolume:
    XAmzTargetStorageGateway20130630CreateCachediSCSIVolumeRouter,
  XAmzTargetStorageGateway20130630CreateNFSFileShare:
    XAmzTargetStorageGateway20130630CreateNFSFileShareRouter,
  XAmzTargetStorageGateway20130630CreateSMBFileShare:
    XAmzTargetStorageGateway20130630CreateSMBFileShareRouter,
  XAmzTargetStorageGateway20130630CreateSnapshot:
    XAmzTargetStorageGateway20130630CreateSnapshotRouter,
  XAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint:
    XAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointRouter,
  XAmzTargetStorageGateway20130630CreateStorediSCSIVolume:
    XAmzTargetStorageGateway20130630CreateStorediSCSIVolumeRouter,
  XAmzTargetStorageGateway20130630CreateTapePool:
    XAmzTargetStorageGateway20130630CreateTapePoolRouter,
  XAmzTargetStorageGateway20130630CreateTapeWithBarcode:
    XAmzTargetStorageGateway20130630CreateTapeWithBarcodeRouter,
  XAmzTargetStorageGateway20130630CreateTapes: XAmzTargetStorageGateway20130630CreateTapesRouter,
  XAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy:
    XAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyRouter,
  XAmzTargetStorageGateway20130630DeleteBandwidthRateLimit:
    XAmzTargetStorageGateway20130630DeleteBandwidthRateLimitRouter,
  XAmzTargetStorageGateway20130630DeleteChapCredentials:
    XAmzTargetStorageGateway20130630DeleteChapCredentialsRouter,
  XAmzTargetStorageGateway20130630DeleteFileShare:
    XAmzTargetStorageGateway20130630DeleteFileShareRouter,
  XAmzTargetStorageGateway20130630DeleteGateway:
    XAmzTargetStorageGateway20130630DeleteGatewayRouter,
  XAmzTargetStorageGateway20130630DeleteSnapshotSchedule:
    XAmzTargetStorageGateway20130630DeleteSnapshotScheduleRouter,
  XAmzTargetStorageGateway20130630DeleteTape: XAmzTargetStorageGateway20130630DeleteTapeRouter,
  XAmzTargetStorageGateway20130630DeleteTapeArchive:
    XAmzTargetStorageGateway20130630DeleteTapeArchiveRouter,
  XAmzTargetStorageGateway20130630DeleteTapePool:
    XAmzTargetStorageGateway20130630DeleteTapePoolRouter,
  XAmzTargetStorageGateway20130630DeleteVolume: XAmzTargetStorageGateway20130630DeleteVolumeRouter,
  XAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest:
    XAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestRouter,
  XAmzTargetStorageGateway20130630DescribeBandwidthRateLimit:
    XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitRouter,
  XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitSchedule:
    XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleRouter,
  XAmzTargetStorageGateway20130630DescribeCache:
    XAmzTargetStorageGateway20130630DescribeCacheRouter,
  XAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes:
    XAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesRouter,
  XAmzTargetStorageGateway20130630DescribeChapCredentials:
    XAmzTargetStorageGateway20130630DescribeChapCredentialsRouter,
  XAmzTargetStorageGateway20130630DescribeFileSystemAssociations:
    XAmzTargetStorageGateway20130630DescribeFileSystemAssociationsRouter,
  XAmzTargetStorageGateway20130630DescribeGatewayInformation:
    XAmzTargetStorageGateway20130630DescribeGatewayInformationRouter,
  XAmzTargetStorageGateway20130630DescribeMaintenanceStartTime:
    XAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeRouter,
  XAmzTargetStorageGateway20130630DescribeNFSFileShares:
    XAmzTargetStorageGateway20130630DescribeNFSFileSharesRouter,
  XAmzTargetStorageGateway20130630DescribeSMBFileShares:
    XAmzTargetStorageGateway20130630DescribeSMBFileSharesRouter,
  XAmzTargetStorageGateway20130630DescribeSMBSettings:
    XAmzTargetStorageGateway20130630DescribeSMBSettingsRouter,
  XAmzTargetStorageGateway20130630DescribeSnapshotSchedule:
    XAmzTargetStorageGateway20130630DescribeSnapshotScheduleRouter,
  XAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes:
    XAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesRouter,
  XAmzTargetStorageGateway20130630DescribeTapeArchives:
    XAmzTargetStorageGateway20130630DescribeTapeArchivesRouter,
  XAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints:
    XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter,
  XAmzTargetStorageGateway20130630DescribeTapes:
    XAmzTargetStorageGateway20130630DescribeTapesRouter,
  XAmzTargetStorageGateway20130630DescribeUploadBuffer:
    XAmzTargetStorageGateway20130630DescribeUploadBufferRouter,
  XAmzTargetStorageGateway20130630DescribeVTLDevices:
    XAmzTargetStorageGateway20130630DescribeVTLDevicesRouter,
  XAmzTargetStorageGateway20130630DescribeWorkingStorage:
    XAmzTargetStorageGateway20130630DescribeWorkingStorageRouter,
  XAmzTargetStorageGateway20130630DetachVolume: XAmzTargetStorageGateway20130630DetachVolumeRouter,
  XAmzTargetStorageGateway20130630DisableGateway:
    XAmzTargetStorageGateway20130630DisableGatewayRouter,
  XAmzTargetStorageGateway20130630DisassociateFileSystem:
    XAmzTargetStorageGateway20130630DisassociateFileSystemRouter,
  XAmzTargetStorageGateway20130630JoinDomain: XAmzTargetStorageGateway20130630JoinDomainRouter,
  XAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies:
    XAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesRouter,
  XAmzTargetStorageGateway20130630ListFileShares:
    XAmzTargetStorageGateway20130630ListFileSharesRouter,
  XAmzTargetStorageGateway20130630ListFileSystemAssociations:
    XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter,
  XAmzTargetStorageGateway20130630ListGateways: XAmzTargetStorageGateway20130630ListGatewaysRouter,
  XAmzTargetStorageGateway20130630ListLocalDisks:
    XAmzTargetStorageGateway20130630ListLocalDisksRouter,
  XAmzTargetStorageGateway20130630ListTagsForResource:
    XAmzTargetStorageGateway20130630ListTagsForResourceRouter,
  XAmzTargetStorageGateway20130630ListTapePools:
    XAmzTargetStorageGateway20130630ListTapePoolsRouter,
  XAmzTargetStorageGateway20130630ListTapes: XAmzTargetStorageGateway20130630ListTapesRouter,
  XAmzTargetStorageGateway20130630ListVolumeInitiators:
    XAmzTargetStorageGateway20130630ListVolumeInitiatorsRouter,
  XAmzTargetStorageGateway20130630ListVolumeRecoveryPoints:
    XAmzTargetStorageGateway20130630ListVolumeRecoveryPointsRouter,
  XAmzTargetStorageGateway20130630ListVolumes: XAmzTargetStorageGateway20130630ListVolumesRouter,
  XAmzTargetStorageGateway20130630NotifyWhenUploaded:
    XAmzTargetStorageGateway20130630NotifyWhenUploadedRouter,
  XAmzTargetStorageGateway20130630RefreshCache: XAmzTargetStorageGateway20130630RefreshCacheRouter,
  XAmzTargetStorageGateway20130630RemoveTagsFromResource:
    XAmzTargetStorageGateway20130630RemoveTagsFromResourceRouter,
  XAmzTargetStorageGateway20130630ResetCache: XAmzTargetStorageGateway20130630ResetCacheRouter,
  XAmzTargetStorageGateway20130630RetrieveTapeArchive:
    XAmzTargetStorageGateway20130630RetrieveTapeArchiveRouter,
  XAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint:
    XAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointRouter,
  XAmzTargetStorageGateway20130630SetLocalConsolePassword:
    XAmzTargetStorageGateway20130630SetLocalConsolePasswordRouter,
  XAmzTargetStorageGateway20130630SetSMBGuestPassword:
    XAmzTargetStorageGateway20130630SetSMBGuestPasswordRouter,
  XAmzTargetStorageGateway20130630ShutdownGateway:
    XAmzTargetStorageGateway20130630ShutdownGatewayRouter,
  XAmzTargetStorageGateway20130630StartAvailabilityMonitorTest:
    XAmzTargetStorageGateway20130630StartAvailabilityMonitorTestRouter,
  XAmzTargetStorageGateway20130630StartGateway: XAmzTargetStorageGateway20130630StartGatewayRouter,
  XAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy:
    XAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyRouter,
  XAmzTargetStorageGateway20130630UpdateBandwidthRateLimit:
    XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitRouter,
  XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitSchedule:
    XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleRouter,
  XAmzTargetStorageGateway20130630UpdateChapCredentials:
    XAmzTargetStorageGateway20130630UpdateChapCredentialsRouter,
  XAmzTargetStorageGateway20130630UpdateFileSystemAssociation:
    XAmzTargetStorageGateway20130630UpdateFileSystemAssociationRouter,
  XAmzTargetStorageGateway20130630UpdateGatewayInformation:
    XAmzTargetStorageGateway20130630UpdateGatewayInformationRouter,
  XAmzTargetStorageGateway20130630UpdateGatewaySoftwareNow:
    XAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowRouter,
  XAmzTargetStorageGateway20130630UpdateMaintenanceStartTime:
    XAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeRouter,
  XAmzTargetStorageGateway20130630UpdateNFSFileShare:
    XAmzTargetStorageGateway20130630UpdateNFSFileShareRouter,
  XAmzTargetStorageGateway20130630UpdateSMBFileShare:
    XAmzTargetStorageGateway20130630UpdateSMBFileShareRouter,
  XAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility:
    XAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityRouter,
  XAmzTargetStorageGateway20130630UpdateSMBLocalGroups:
    XAmzTargetStorageGateway20130630UpdateSMBLocalGroupsRouter,
  XAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy:
    XAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyRouter,
  XAmzTargetStorageGateway20130630UpdateSnapshotSchedule:
    XAmzTargetStorageGateway20130630UpdateSnapshotScheduleRouter,
  XAmzTargetStorageGateway20130630UpdateVTLDeviceType:
    XAmzTargetStorageGateway20130630UpdateVTLDeviceTypeRouter,
})
